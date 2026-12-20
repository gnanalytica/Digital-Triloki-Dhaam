import { BlobPreconditionFailedError, get, put } from '@vercel/blob';

export type LaunchState = { enabled: boolean; opensAt: number | null };

export function parseLaunchState(value: unknown): LaunchState {
  if (!value || typeof value !== 'object' || !('enabled' in value) || typeof value.enabled !== 'boolean' ||
      !('opensAt' in value) || (value.opensAt !== null && (typeof value.opensAt !== 'number' || !Number.isSafeInteger(value.opensAt) || value.opensAt < 0))) {
    throw new Error('Invalid shared launch status');
  }
  return { enabled: value.enabled, opensAt: value.opensAt as number | null };
}

const PATH = 'launch.json';
let cached: { state: LaunchState; until: number } | undefined;
let inFlight: Promise<LaunchState> | undefined;

async function readSharedState() {
  const result = await get(PATH, { access: 'private', storeId: process.env.LAUNCH_STORE_ID, useCache: false, abortSignal: AbortSignal.timeout(5000) });
  if (!result || result.statusCode !== 200) throw new Error('Launch status unavailable');
  return { state: parseLaunchState(await new Response(result.stream).json()), etag: result.blob.etag };
}

/** Workload identity grants access only to the connected private store. No Vercel account token is stored. */
export async function getLaunchState(): Promise<LaunchState> {
  if (!process.env.LAUNCH_STORE_ID) return { enabled: false, opensAt: null };
  if (cached && Date.now() < cached.until) return cached.state;
  if (inFlight) return inFlight;
  inFlight = (async () => {
    const { state } = await readSharedState();
    cached = { state, until: state.opensAt !== null ? Infinity : Date.now() + 1000 };
    return state;
  })();
  try { return await inFlight; } finally { inFlight = undefined; }
}

/** ETag compare-and-set makes the shared countdown idempotent, including simultaneous organisers. */
export async function startSharedLaunch(): Promise<LaunchState> {
  if (!process.env.LAUNCH_STORE_ID) throw new Error('Launch control unavailable');
  for (let attempt = 0; attempt < 3; attempt++) {
    const { state: current, etag } = await readSharedState();
    if (current.opensAt !== null) return current;
    if (!current.enabled) throw new Error('Launch gate is not enabled');
    const next = { enabled: true, opensAt: Date.now() + 10_000 };
    try {
      await put(PATH, JSON.stringify(next), { access: 'private', storeId: process.env.LAUNCH_STORE_ID,
        contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, ifMatch: etag,
        abortSignal: AbortSignal.timeout(5000),
      });
      cached = { state: next, until: Infinity };
      return next;
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) continue;
      throw error;
    }
  }
  throw new Error('Launch status changed; try again');
}
