import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { z } from 'zod';
import { getAuthenticatedVisitor, isLocalPreviewAuthAllowed } from '../lib/auth';
import { createGuestbookEntry, listGuestbookEntries } from '../lib/db';
import { isRateLimited } from '../lib/rateLimit';

const stripControlChars = (val: string) =>
  val.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();

const GuestbookPayloadSchema = z.object({
  name: z
    .string()
    .optional()
    .transform((v) => (v ? stripControlChars(v).slice(0, 40) : undefined)),
  node: z
    .string()
    .optional()
    .transform((v) =>
      v ? stripControlChars(v).toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12) : 'GLOBAL-WEB'
    ),
  message: z
    .string()
    .transform(stripControlChars)
    .pipe(
      z
        .string()
        .min(5, 'Your note must be at least 5 characters.')
        .max(500, 'Your note cannot exceed 500 characters.')
    ),
});

function getClientIp(request: HttpRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return request.headers.get('x-client-ip') || 'local';
}

export async function guestbook(
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {
  if (request.method === 'GET') {
    try {
      const { entries, storageMode } = await listGuestbookEntries();
      return {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
        jsonBody: {
          entries,
          total: entries.length,
          storageMode,
        },
      };
    } catch (error) {
      context.error('Failed to read guestbook entries:', error);
      return {
        status: 500,
        jsonBody: { error: 'Failed to load guest book entries.' },
      };
    }
  }

  if (request.method === 'POST') {
    const visitor = getAuthenticatedVisitor(request);
    if (!visitor && !isLocalPreviewAuthAllowed()) {
      return {
        status: 401,
        jsonBody: { error: 'Please sign in with GitHub first to post on the Signature Wall.' },
      };
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return {
        status: 400,
        jsonBody: { error: 'Invalid JSON request body.' },
      };
    }

    const parsed = GuestbookPayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      return {
        status: 400,
        jsonBody: {
          error: parsed.error.issues[0]?.message || 'Invalid guestbook entry.',
        },
      };
    }

    const rateKey = `${getClientIp(request)}:${visitor?.id || 'local-preview'}`;
    if (isRateLimited(rateKey)) {
      return {
        status: 429,
        jsonBody: { error: 'Rate limit reached (max 3 entries per minute). Please wait a moment.' },
      };
    }

    const finalName =
      parsed.data.name && parsed.data.name.length >= 2
        ? parsed.data.name
        : visitor?.name || 'Visitor';
    const finalHandle = visitor?.handle || '@local-preview';
    const finalNode = parsed.data.node || 'GLOBAL-WEB';

    try {
      const { entry, storageMode } = await createGuestbookEntry({
        name: finalName,
        handle: finalHandle,
        node: finalNode,
        message: parsed.data.message,
      });

      return {
        status: 201,
        headers: { 'Cache-Control': 'no-store' },
        jsonBody: {
          entry,
          storageMode,
        },
      };
    } catch (error) {
      context.error('Failed to persist guestbook entry:', error);
      return {
        status: 500,
        jsonBody: { error: 'Could not save your guestbook entry.' },
      };
    }
  }

  return {
    status: 405,
    jsonBody: { error: 'Method not allowed.' },
  };
}

app.http('guestbook', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  route: 'guestbook',
  handler: guestbook,
});
