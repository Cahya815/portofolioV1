import { createHash, randomUUID } from 'node:crypto';
import { Pool } from 'pg';

export type AvatarVariant =
  | 'secondary'
  | 'slate'
  | 'primary-container'
  | 'amber'
  | 'primary'
  | 'tertiary';

export interface GuestBookApiEntry {
  id: string;
  initials: string;
  name: string;
  handle: string;
  timeAgo: string;
  timestamp: number;
  message: string;
  node: string;
  sha: string;
  avatarVariant: AvatarVariant;
}

export type StorageMode = 'postgresql' | 'memory-preview';

const MAX_ENTRIES = 60;
const AVATAR_VARIANTS: AvatarVariant[] = [
  'primary',
  'secondary',
  'slate',
  'primary-container',
  'amber',
  'tertiary',
];

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const chars = parts.map((p) => p[0] || '').join('').slice(0, 2).toUpperCase();
  return chars || 'VI';
}

function formatTimeAgo(date: Date): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} min ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} hours ago`;
  if (diffSec < 2592000) return `${Math.floor(diffSec / 86400)} days ago`;
  return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Memory fallback ensures Azure SWA works on initial deploy even before Supabase is connected.
const memoryStore: GuestBookApiEntry[] = [
  {
    id: 'azure-seed-1',
    initials: 'IC',
    name: 'Irvan Cahya',
    handle: '@Cahya815',
    timeAgo: 'Pinned',
    timestamp: Math.floor(Date.UTC(2026, 10, 28, 10, 0, 0) / 1000),
    message: 'Welcome to my digital corner! Sign in with GitHub to leave a message on the wall.',
    node: 'ID-JOG',
    sha: 'cahya01',
    avatarVariant: 'primary',
  },
];

let pool: Pool | null = null;
let schemaReady = false;

function getPool(): Pool | null {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;

  if (!pool) {
    const isLocal = url.includes('localhost') || url.includes('127.0.0.1');
    pool = new Pool({
      connectionString: url,
      max: 3,
      idleTimeoutMillis: 15_000,
      connectionTimeoutMillis: 8_000,
      ssl: isLocal ? undefined : { rejectUnauthorized: false },
    });
  }
  return pool;
}

async function ensureSchema(db: Pool): Promise<void> {
  if (schemaReady) return;
  await db.query(`
    CREATE TABLE IF NOT EXISTS public.guestbook_entries (
      id TEXT PRIMARY KEY,
      name VARCHAR(40) NOT NULL,
      handle VARCHAR(60) NOT NULL,
      node VARCHAR(20) NOT NULL DEFAULT 'GLOBAL-WEB',
      sha VARCHAR(12) NOT NULL,
      avatar_variant VARCHAR(24) NOT NULL DEFAULT 'primary',
      message VARCHAR(500) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  schemaReady = true;
}

export async function listGuestbookEntries(): Promise<{
  entries: GuestBookApiEntry[];
  storageMode: StorageMode;
}> {
  const db = getPool();
  if (!db) {
    return {
      entries: [...memoryStore],
      storageMode: 'memory-preview',
    };
  }

  await ensureSchema(db);
  const res = await db.query<{
    id: string;
    name: string;
    handle: string;
    node: string;
    sha: string;
    avatar_variant: string;
    message: string;
    created_at: Date;
  }>(
    `SELECT id, name, handle, node, sha, avatar_variant, message, created_at
     FROM public.guestbook_entries
     ORDER BY created_at DESC
     LIMIT $1`,
    [MAX_ENTRIES]
  );

  return {
    entries: res.rows.map((row) => {
      const created = new Date(row.created_at);
      return {
        id: row.id,
        initials: computeInitials(row.name),
        name: row.name,
        handle: row.handle,
        timeAgo: formatTimeAgo(created),
        timestamp: Math.floor(created.getTime() / 1000),
        message: row.message,
        node: row.node,
        sha: row.sha,
        avatarVariant: AVATAR_VARIANTS.includes(row.avatar_variant as AvatarVariant)
          ? (row.avatar_variant as AvatarVariant)
          : 'primary',
      };
    }),
    storageMode: 'postgresql',
  };
}

export async function createGuestbookEntry(input: {
  name: string;
  handle: string;
  node: string;
  message: string;
}): Promise<{ entry: GuestBookApiEntry; storageMode: StorageMode }> {
  const id = `gb-${randomUUID()}`;
  const sha = createHash('sha256')
    .update(`${id}:${input.handle}:${input.message}`)
    .digest('hex')
    .slice(0, 6);
  const avatarVariant =
    AVATAR_VARIANTS[sha.charCodeAt(0) % AVATAR_VARIANTS.length] || 'primary';

  const db = getPool();
  if (!db) {
    const now = new Date();
    const entry: GuestBookApiEntry = {
      id,
      initials: computeInitials(input.name),
      name: input.name,
      handle: input.handle,
      timeAgo: 'Just now',
      timestamp: Math.floor(now.getTime() / 1000),
      message: input.message,
      node: input.node,
      sha,
      avatarVariant,
    };
    memoryStore.unshift(entry);
    if (memoryStore.length > MAX_ENTRIES) memoryStore.length = MAX_ENTRIES;
    return { entry, storageMode: 'memory-preview' };
  }

  await ensureSchema(db);
  const res = await db.query<{
    id: string;
    name: string;
    handle: string;
    node: string;
    sha: string;
    avatar_variant: string;
    message: string;
    created_at: Date;
  }>(
    `INSERT INTO public.guestbook_entries (id, name, handle, node, sha, avatar_variant, message)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, name, handle, node, sha, avatar_variant, message, created_at`,
    [id, input.name, input.handle, input.node, sha, avatarVariant, input.message]
  );

  const row = res.rows[0];
  const created = new Date(row.created_at);
  return {
    entry: {
      id: row.id,
      initials: computeInitials(row.name),
      name: row.name,
      handle: row.handle,
      timeAgo: 'Just now',
      timestamp: Math.floor(created.getTime() / 1000),
      message: row.message,
      node: row.node,
      sha: row.sha,
      avatarVariant,
    },
    storageMode: 'postgresql',
  };
}
