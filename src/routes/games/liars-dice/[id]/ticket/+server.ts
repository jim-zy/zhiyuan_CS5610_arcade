import type { RequestHandler } from './$types';
import { API_URL } from '#lib/server/api.js';

export const POST: RequestHandler = async ({ params, fetch }) => {
    const res = await fetch(API_URL + `/api/rooms/${params.id}/tickets`, { method: 'POST' });
    return Response.json(await res.json(), { status: res.status });
};