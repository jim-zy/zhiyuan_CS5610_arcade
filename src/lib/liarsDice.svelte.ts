import type { ClientMessage, ServerMessage, PlayerView } from '@peacestay/arcade-core';

type LobbyPayload = Extract<ServerMessage, { type: 'lobby' }>['payload'];

// The one socket for the open room page. 
// Pages read `live` and send through sendMessage; nothing else touches the socket.
interface LiveState {
    status: 'idle' | 'connecting' | 'open' | 'closed';
    lobby: LobbyPayload | null;
    view: PlayerView | null;
    error: string;
}

export const live = $state<LiveState>({
    status: 'idle',
    lobby: null,
    view: null,
    error: ''
});

let ws: WebSocket | null = null;
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let socketUrl = '';
let roomId = '';
let active = false; // true while a room page is open; disconnect() sets it back to false

export async function connect(realtimeUrl: string, id: string): Promise<void> {
    socketUrl = realtimeUrl;
    roomId = id;
    active = true;
    live.status = 'connecting';

    const ticket = await getTicket();
    if (!active) return; // the player left while the ticket was loading
    if (!ticket) return scheduleRetry(); // offline, or the API is waking up

    const socket = new WebSocket(socketUrl.replace(/^http/, 'ws') + '/ws');
    ws = socket;
    socket.onopen = () => {
        live.status = 'open';
        sendMessage({ type: 'auth', payload: { ticket } });
    };
    socket.onmessage = (e) => {
        handle(JSON.parse(e.data) as ServerMessage);
    };
    socket.onclose = () => {
        if (ws !== socket) return; // an old socket closing: ignore
        ws = null;
        scheduleRetry();
    };
    socket.onerror = () => {
        console.error('Socket error; onclose will follow');
    };
}

// Returns a new ticket, or null if it could not get one.
async function getTicket(): Promise<string | null> {
    try {
        const res = await fetch(`/games/liars-dice/${roomId}/ticket`, { method: 'POST' });
        if (!res.ok) return null;
        const body = (await res.json()) as { ticket: string };
        return body.ticket;
    } catch {
        return null;
    }
}

function scheduleRetry(): void {
    if (!active) return; // left on purpose: don't come back
    if (live.view?.status === 'finished') return; // game is over: don't come back
    live.status = 'closed';
    retryTimer = setTimeout(() => void connect(socketUrl, roomId), 3000);
}

function handle(msg: ServerMessage): void {
    switch (msg.type) {
        case 'lobby':
            live.lobby = msg.payload;
            break;
        case 'state':
            live.view = msg.payload;
            live.lobby = null;
            live.error = '';
            break;
        case 'error':
            live.error = msg.payload.message;
            break;
        default: {
            const unreachable: never = msg;
            console.error('Unknown message type:', unreachable);
        }
    }
}

export function sendMessage(msg: ClientMessage): void {
    if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(msg));
    } else {
        live.error = 'Cannot send message, not connected.';
    }
}

// Leaving on purpose: close the socket and don't reconnect.
export function disconnect(): void {
    active = false;
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = null;
    if (ws) {
        ws.onclose = null;
        ws.close();
        ws = null;
    }
    live.status = 'idle';
    live.lobby = null;
    live.view = null;
    live.error = '';
}
