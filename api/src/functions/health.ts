import { app, HttpRequest, HttpResponseInit } from '@azure/functions';

export async function health(_request: HttpRequest): Promise<HttpResponseInit> {
  return {
    status: 200,
    headers: { 'Cache-Control': 'no-store' },
    jsonBody: {
      status: 'ok',
      runtime: 'Azure Functions v4 (Node.js TypeScript)',
      databaseConfigured: Boolean(process.env.DATABASE_URL?.trim()),
      timestamp: new Date().toISOString(),
    },
  };
}

app.http('health', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'health',
  handler: health,
});
