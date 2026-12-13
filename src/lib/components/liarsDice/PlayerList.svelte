<script lang="ts">
    import type { PublicPlayer } from '@peacestay/arcade-core';
    
    interface Props { players: PublicPlayer[]; turnPlayerId: string; yourId: string; }

    let { players, turnPlayerId, yourId }: Props = $props();
</script>

<ol>
    {#each players as p (p.id)}
        <li class={p.id === turnPlayerId ? 'turn' : ''}>
            {p.username} {p.id === yourId ? '(you)' : ''}
            {p.diceCount === 0 ? 'out' : ` ${p.diceCount} dice`}
            {p.connected ? '✓ connected' : '✗ disconnected'}
            {p.id === turnPlayerId ? '← turn' : ''}
        </li>
    {/each}
</ol>

<style>
    ol {
        list-style: none;
        padding: 0;
        display: grid;
        gap: var(--space-2);
    }

    li {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2) var(--space-4);
        padding: var(--space-3);
        border: 1px solid var(--color-border);
        border-radius: var(--radius);
        background: var(--color-surface);
    }

    li.turn {
        border-color: var(--color-turn);
        border-left-width: 6px;
    }
</style>