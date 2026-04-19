import { Auth0Client } from "@auth0/nextjs-auth0/server";

// Helper to extract domain from issuer URL (must be protocol-less for v4)
const getDomain = () => {
  const issuer = process.env.AUTH0_ISSUER_BASE_URL || "";
  if (process.env.AUTH0_DOMAIN) return process.env.AUTH0_DOMAIN;
  return issuer.replace(/^https?:\/\//, "").replace(/\/$/, "");
};

const domain = getDomain();

export const auth0 = new Auth0Client({
  domain,
  clientId: process.env.AUTH0_CLIENT_ID,
  clientSecret: process.env.AUTH0_CLIENT_SECRET,
  // v4 uses 'appBaseUrl' instead of 'baseURL'
  appBaseUrl: process.env.AUTH0_BASE_URL || process.env.APP_BASE_URL || 'http://localhost:3000',
  secret: process.env.AUTH0_SECRET,
});
