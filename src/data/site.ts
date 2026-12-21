// Public settings for the website (not secrets).

// Aspect's email platform (aspect-email-platform on Cloudflare). Email sign-ups on the
// website are posted straight to `${EMAIL_PLATFORM_URL}/subscribe`, which handles double
// opt-in and spam protection. Set this to the platform's public address, e.g.
// "https://email-platform.<account>.workers.dev". While empty, sign-up forms show a notice.
export const EMAIL_PLATFORM_URL = '';

export const CONTACT = {
  email: 'hello@aspectprojects.co.nz',
  phone: '06 323 5557',
  phoneHref: 'tel:063235557',
};
