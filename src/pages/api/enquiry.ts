// POST /api/enquiry: website enquiry form. Each enquiry is sent, server to server,
// to Aspect's CRM (aspect-crm), where it becomes a new deal in Lead.
// See "Website leads" in the aspect-crm README.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

const DEFAULT_CRM_URL = 'https://crm.aspectprojects.co.nz';

function clean(v: FormDataEntryValue | null, max = 500): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function reply(request: Request, status: number, body: { ok: boolean; message?: string; error?: string }) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  if (wantsJson) return Response.json(body, { status });
  // Without JavaScript the form posts normally: send people on to a thank-you page.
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

  const name = clean(form.get('name'), 200);
  const email = clean(form.get('email'), 200).toLowerCase();
  const message = clean(form.get('message'), 8000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return reply(request, 400, { ok: false, error: 'Please fill in your name, a valid email and a few words about your project.' });
  }
  const intent = clean(form.get('intent'), 60);
  const role = clean(form.get('role'), 80);
  const optin = form.get('optin') === 'yes';

  const vars = env as unknown as Record<string, string | undefined>;
  const key = vars.CRM_LEADS_KEY;
  const crmUrl = (vars.CRM_URL || DEFAULT_CRM_URL).replace(/\/$/, '');
  if (!key) {
    console.log('Enquiry received (CRM not connected yet)', { email, intent });
    return reply(request, 200, { ok: true, message: 'Thanks, your enquiry has been received. (Preview site: the CRM is not connected yet, so it was not stored.)' });
  }

  const lead = {
    source: 'https://www.aspectprojects.co.nz/',
    full_name: name,
    email_address: email,
    phone_number: clean(form.get('phone'), 60),
    company: clean(form.get('company'), 200),
    requested_service: intent || 'Discuss a project',
    project_type: clean(form.get('projectType'), 80),
    client_message: [
      message,
      '',
      role && `I am a: ${role}`,
      `Email updates: ${optin ? 'Yes (sent to the email platform to confirm)' : 'No'}`,
    ].filter((l) => l !== false && l !== null).join('\n').trim(),
  };

  try {
    const res = await fetch(`${crmUrl}/api/leads/web`, {
      method: 'POST',
      headers: { 'x-crm-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    });
    if (!res.ok) throw new Error(`CRM ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error('Enquiry could not be sent to the CRM', (err as Error).message);
    return reply(request, 502, { ok: false, error: 'Sorry, your enquiry could not be sent just now.' });
  }

  return reply(request, 200, { ok: true, message: 'Thanks, we’ve received your enquiry and will be in touch shortly.' });
};
