import type { LayoutServerLoad } from './$types';
import { REALTIME_URL } from '#lib/server/api.js';

export const load: LayoutServerLoad = async ({ locals }) => {
    return {
        user: locals.user,
        realtimeUrl: REALTIME_URL
    };
};