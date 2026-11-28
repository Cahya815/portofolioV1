import type { HttpRequest } from '@azure/functions';

export interface AuthenticatedVisitor {
  id: string;
  name: string;
  handle: string;
  provider: string;
}

interface RawPrincipal {
  identityProvider?: string;
  userId?: string;
  userDetails?: string;
  claims?: Array<{ typ: string; val: string }>;
}

/**
 * Decodes the trusted `x-ms-client-principal` header injected by Azure Static Web Apps
 * after a visitor completes GitHub sign-in via `/.auth/login/github`.
 */
export function getAuthenticatedVisitor(request: HttpRequest): AuthenticatedVisitor | null {
  const encoded = request.headers.get('x-ms-client-principal');
  if (!encoded) return null;

  try {
    const json = Buffer.from(encoded, 'base64').toString('utf8');
    const principal = JSON.parse(json) as RawPrincipal;
    if (!principal.userId || !principal.userDetails) return null;

    const cleanHandle = principal.userDetails.replace(/^@/, '').slice(0, 40);
    const displayName = principal.claims?.find(
      (c) => c.typ === 'name' || c.typ === 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'
    )?.val;

    return {
      id: principal.userId,
      name: (displayName || cleanHandle).slice(0, 40),
      handle: `@${cleanHandle}`,
      provider: principal.identityProvider || 'github',
    };
  } catch {
    return null;
  }
}

export function isLocalPreviewAuthAllowed(): boolean {
  return process.env.ALLOW_LOCAL_PREVIEW_AUTH === 'true';
}
