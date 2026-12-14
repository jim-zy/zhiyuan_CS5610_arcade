import type { Actions, PageServerLoad } from './$types';
import { API_URL } from '#lib/server/api.js';
import { redirect, fail } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ locals, url }) => {
    if (!locals.user) redirect(303, '/login?redirect=' + encodeURIComponent(url.pathname));

    return;
}

export const actions: Actions = {
    create: async function ({ fetch }) {
        const res = await fetch(API_URL + '/api/rooms', {
            method: 'POST',
            headers: { 'content-type': 'application/json' }
        });

        if (!res.ok) {
            const errorData = await res.json();
            return fail(res.status, { 
                message: 'Could not create game: ' + errorData.error
            });
        };

        const { id } = await res.json();
        redirect(303, '/games/liars-dice/' + id);
    },

    join: async function ({ request }) {
        const raw = (await request.formData()).get('code');
        if (typeof raw !== 'string') return fail(400, { message: 'Enter a valid room code' });

        const code = raw.trim().toUpperCase();
        if (code === '') return fail(400, { message: 'Enter a valid room code' });

        redirect(303, `/games/liars-dice/${code}`);
    }
}; 