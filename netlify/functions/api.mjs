// Netlify Function: sve /api/* rute Balkan Legends sajta
import { getStore } from '@netlify/blobs';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { createApp } from '../lib/core.mjs';
import { createMailer } from '../lib/mail.mjs';

const GOOGLE_JWKS = createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'));

async function verifyGoogle(credential, clientId) {
  const { payload } = await jwtVerify(credential, GOOGLE_JWKS, {
    issuer: ['https://accounts.google.com', 'accounts.google.com'],
    audience: clientId,
  });
  return {
    email: payload.email,
    email_verified: payload.email_verified === true || payload.email_verified === 'true',
    name: payload.name,
    picture: payload.picture,
  };
}

let app = null;

export default async (req) => {
  if (!app) {
    app = createApp({
      store: getStore({ name: 'balkan-legends', consistency: 'strong' }),
      verifyGoogle,
      // emailovi preko Gmaila (potvrda naloga, nova lozinka); bez ovih varijabli sajt radi bez potvrde
      sendMail: createMailer({
        GMAIL_USER: Netlify.env.get('GMAIL_USER'),
        GMAIL_APP_PASSWORD: Netlify.env.get('GMAIL_APP_PASSWORD'),
        MAIL_FROM_NAME: Netlify.env.get('MAIL_FROM_NAME'),
      }),
      env: {
        SITE_URL: Netlify.env.get('SITE_URL'),
        GOOGLE_CLIENT_ID: Netlify.env.get('GOOGLE_CLIENT_ID'),
        FOUNDER_EMAILS: Netlify.env.get('FOUNDER_EMAILS'),
        SESSION_SECRET: Netlify.env.get('SESSION_SECRET'),
        FOUNDER_PASSWORD: Netlify.env.get('FOUNDER_PASSWORD'),
        TURN_URL: Netlify.env.get('TURN_URL'),
        TURN_USER: Netlify.env.get('TURN_USER'),
        TURN_PASS: Netlify.env.get('TURN_PASS'),
      },
    });
  }
  return app(req);
};

export const config = { path: '/api/*' };
