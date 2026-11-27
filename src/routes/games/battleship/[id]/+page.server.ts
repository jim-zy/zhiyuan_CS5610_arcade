import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { API_URL } from '#lib/server/api.js';
import type { BattleshipBoard } from '@peacestay/arcade-core'

interface GameView {
    id: string;
    status: 'waiting' | 'active' | 'finished';
    players: {
        username: string;
        isYou: boolean;
        board: BattleshipBoard;
    }[];
    turn?: boolean;
    winner: string | null;
}


export const load: PageServerLoad = async ({ params, fetch }) => {
    const res = await fetch(API_URL + `/api/games/${params.id}`);
    const body = await res.json();
    if (!res.ok) error(res.status, 'Could not load game: ' + body.error);
    const game: GameView = body;
    return { game };
};