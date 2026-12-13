<script lang="ts">
    import type { PageProps } from './$types';
    import { page } from '$app/state';
    import { resolve } from '$app/paths';
    import { onMount } from 'svelte';
    import { live, connect, sendMessage, disconnect } from '#lib/liarsDice.svelte.js';
    import BidForm from '#lib/components/liarsDice/BidForm.svelte';
    import PlayerList from '#lib/components/liarsDice/PlayerList.svelte';
    import LastReveal from '#lib/components/liarsDice/LastReveal.svelte';
    import Die from '#lib/components/liarsDice/Die.svelte';
    
    let { data }: PageProps = $props();
    let copied = $state(false);

    const view = $derived(live.view);
    const lobby = $derived(live.lobby);
    const yourTurn = $derived(view !== null && view.turnPlayerId === view.yourId);
    const connectedCount = $derived(lobby?.players.filter(p => p.connected).length ?? 0);

    const statusText = $derived.by(() => {
        if (data.room.status === 'finished') {
            return `Game finished. Winner: ${data.room.winner?.username ?? 'unknown'}`;
        }
        if (view?.status === 'finished') {
            const winnerId = view.winnerId;
            const winner = view.players.find(p => p.id === winnerId);
            return winnerId === view.yourId ? 
            `You win!` : `${winner?.username ?? 'Someone'} wins!`;
        }
        if (lobby) {
            return "Waiting for players to connect…";
        }
        if (!view) {
            return "Connecting…";
        }
        if (yourTurn) {
            return "It's your turn!";
        } else {
            const turnPlayer = view.players.find(p => p.id === view.turnPlayerId);
            return `Waiting for ${turnPlayer?.username ?? 'someone'} to play…`;
        }
    });

    onMount(() => {
        if (data.room.status === 'finished') return;
        void connect(data.realtimeUrl, data.room.id);
        return disconnect; // runs when the player leaves the page
    });
</script>

<svelte:head>
    <title>Liar's Dice - Zhiyuan Zhao's Arcade</title>
</svelte:head>

<h1>Liar's Dice: room {data.room.id}</h1>

<p class="status" aria-live="polite">{statusText}</p>

{#if data.room.status === 'finished' || view?.status === 'finished'}
    <a href={resolve('/games/liars-dice')}>Back to lobby</a>
{/if}

{#if live.status === 'closed' && view?.status !== 'finished'}
    <p role="status">Connection lost. Reconnecting…</p>
{/if}

{#if live.error}<p role="alert">{live.error}</p>{/if}


{#if view}
    <section>
        <PlayerList players={view.players} turnPlayerId={view.turnPlayerId} yourId={view.yourId} />
    </section>

    <section class="dice" aria-label="Your dice">
        {#each view.dice as face}<Die {face} />{/each}
    </section>
    
    {#if view.status === 'playing'}
        <section>
            <BidForm currentBid={view.currentBid} yourTurn={yourTurn}
                 onbid={(bid) => sendMessage({ type: 'bid', payload: bid })}
                 onchallenge={() => sendMessage({ type: 'challenge', payload: {} })} />
        </section>
    {/if}

    {#if view.lastReveal}
    <section>
        <LastReveal reveal={view.lastReveal} players={view.players} />
    </section>
    {/if}

{:else if lobby}
    <ul class="lobby">
        {#each lobby.players as p (p.id)}
            <li>{p.username} {p.id === data.user?.id ? '(you)' : ''} 
                {p.connected ? '✓ connected' : '✗ disconnected'}</li>
        {/each}
    </ul>
    <p>Copy this link to invite others: {page.url.href}</p>
    <div class="actions">
        <button class="button" onclick={() => {
            navigator.clipboard.writeText(page.url.href).then(() => copied = true);
        }}>
            {copied ? 'Copied!' : 'Copy Link'}
        </button>

        <button class="button" disabled={connectedCount < 3} onclick={() => sendMessage({ type: 'start', payload: {} })}>
            Start Game
        </button>
    </div>
    
    {#if connectedCount < 3}
        <p>Waiting for at least 3 players to connect…({connectedCount} now)</p>
    {/if}
    
{/if}

<style>
    .status {
        font-size: var(--step-1);
        font-weight: 700;
    }

    p[role="alert"] {
        border-left: 4px solid var(--color-accent);
        padding: var(--space-2) var(--space-3);
        background: var(--color-surface);
    }

    section {
        margin-block: var(--space-5);
    }

    .dice {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
    }

    .lobby {
        list-style: none;
        padding: 0;
    }

    .lobby li {
        padding: var(--space-2) 0;
        border-bottom: 1px solid var(--color-border);
    }

    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-3);
    }
</style>
   