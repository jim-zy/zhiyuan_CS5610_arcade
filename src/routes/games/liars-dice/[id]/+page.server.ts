import type { PageServerLoad } from './$types';
import { error, redirect } from '@sveltejs/kit';
import { API_URL } from '#lib/server/api.js';

interface RoomView {
    id: string;
    status: 'waiting' | 'playing' | 'finished';
    players: { userId: string; username: string }[];
    winner: { userId: string; username: string } | null;
}

export const load: PageServerLoad = async ({ locals, params, fetch, url }) => {
    if (!locals.user)  redirect(303, '/login?redirect=' + encodeURIComponent(url.pathname));

    const res = await fetch(API_URL + '/api/rooms/' + params.id);
    const body = await res.json();

    if (!res.ok) {
        error(res.status, body.error);
    } else {
        const room: RoomView = body;
        return { room };
    }
};

