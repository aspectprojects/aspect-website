// POST /api/enquiry: website enquiry form. Records the person as a HubSpot contact,
// with the enquiry details attached as a note on their record.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

const HUBSPOT = 'https://api.hubapi.com';
// HubSpot's built-in association type for note → contact.
const NOTE_TO_CONTACT = 202;

function clean(v: FormDataEntryValue | null, max = 500): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function reply(request: Request, status: number, body: { ok: boolean; message?: string; error?: string }) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  if (wantsJson) return Response.json(body, { status });
  // Without JavaScript the form posts normally: send people back to the contact section.
  return Response.redirect(new URL(body.ok ? '/enquiry-sent' : '/#contact', request.url), 303);
}

export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, 400, { ok: false, error: 'Something went wrong.' });
  }

  // Bots: filled the hidden field, or submitted faster than a person could.
  const ts = Number(clean(form.get('ts'), 20));
  if (clean(form.get('website'))) return reply(request, 200, { ok: true });
  if (ts && Date.now() - ts < 3000) return reply(request, 200, { ok: true });

  const name = clean(form.get('name'), 120);
  const email = clean(form.get('email'), 200).toLowerCase();
  const message = clean(form.get('message'), 4000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return reply(request, 400, { ok: false, error: 'Please fill in your name, a valid email and a few words about your project.' });
  }
  const [firstname, ...rest] = name.split(/\s+/);
  const enquiry = {
    intent: clean(form.get('intent'), 60),
    company: clean(form.get('company'), 200),
    phone: clean(form.get('phone'), 60),
    role: clean(form.get('role'), 80),
    projectType: clean(form.get('projectType'), 80),
    optin: form.get('optin') === 'yes',
  };

  const token = (env as unknown as Record<string, string | undefined>).HUBSPOT_TOKEN;
  if (!token) {
    console.log('Enquiry received (HubSpot not connected yet)', { email, ...enquiry });
    return reply(request, 200, { ok: true, message: 'Thanks, your enquiry has been received. (Preview site: HubSpot is not connected yet, so it was not stored.)' });
  }

  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  try {
    // Create the contact, or update them if the email is already in HubSpot.
    const upsert = await fetch(`${HUBSPOT}/crm/v3/objects/contacts/batch/upsert`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        inputs: [{
          idProperty: 'email',
          id: email,
          properties: {
            email,
            firstname,
            lastname: rest.join(' '),
            ...(enquiry.phone && { phone: enquiry.phone }),
            ...(enquiry.company && { company: enquiry.company }),
          },
        }],
      }),
    });
    if (!upsert.ok) throw new Error(`HubSpot contact ${upsert.status}: ${await upsert.text()}`);
    const contactId = (await upsert.json() as { results: { id: string }[] }).results[0]?.id;

    const lines = [
      `<strong>Website enquiry: ${escapeHtml(enquiry.intent || 'Enquiry')}</strong>`,
      `Name: ${escapeHtml(name)}`,
      enquiry.company && `Company or school: ${escapeHtml(enquiry.company)}`,
      enquiry.phone && `Phone: ${escapeHtml(enquiry.phone)}`,
      `I am a: ${escapeHtml(enquiry.role)}`,
      `Project type: ${escapeHtml(enquiry.projectType)}`,
      `Email updates: ${enquiry.optin ? 'Yes (sent to the email platform for confirmation)' : 'No'}`,
      '',
      escapeHtml(message).replace(/\n/g, '<br>'),
    ].filter((l) => l !== false && l !== '');

    const note = await fetch(`${HUBSPOT}/crm/v3/objects/notes`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        properties: { hs_timestamp: new Date().toISOString(), hs_note_body: lines.join('<br>') },
        associations: contactId
          ? [{ to: { id: contactId }, types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: NOTE_TO_CONTACT }] }]
          : [],
      }),
    });
    if (!note.ok) throw new Error(`HubSpot note ${note.status}: ${await note.text()}`);
  } catch (err) {
    console.error('Enquiry could not be saved to HubSpot', (err as Error).message);
    return reply(request, 502, { ok: false, error: 'Sorry, your enquiry could not be sent just now.' });
  }

  return reply(request, 200, { ok: true, message: 'Thanks, we’ve received your enquiry and will be in touch shortly.' });
};
