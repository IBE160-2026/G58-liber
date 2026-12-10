import { toNextJsHandler } from 'better-auth/next-js';
import { getAuth } from '@/server/auth';

// Better Auth needs its own API route (AD-1, AD-9).
export const { GET, POST } = toNextJsHandler((request) => getAuth().handler(request));
