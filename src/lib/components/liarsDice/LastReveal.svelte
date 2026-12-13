<script lang="ts">
    import type { Reveal, PublicPlayer } from '@peacestay/arcade-core';
    import Die from './Die.svelte';

    interface Props { reveal: Reveal; players: PublicPlayer[]; }

    let { reveal, players }: Props = $props();

    const nameOf = (id: string) => players.find(p => p.id === id)?.username ?? 'unknown';
</script>



<section class="reveal">
    <h3>Last round</h3>

    <p>
        {nameOf(reveal.bidderId)} bid {reveal.bid.quantity} of {reveal.bid.face}.
        {nameOf(reveal.challengerId)} challenged. There were {reveal.actualCount},
        so {nameOf(reveal.loserId)} lost a die.
    </p>

    <ul>
        {#each Object.entries(reveal.actualDice) as [id, dice] (id)}
            {#if dice.length > 0}
                <li>
                    {nameOf(id)}
                    {#each dice as face}<Die {face} />{/each}
                </li>
            {/if}
        {/each}
    </ul>
</section>


<style>
    .reveal {
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius);
        padding: var(--space-4);
    }

    ul {
        list-style: none;
        padding: 0;
        display: grid;
        gap: var(--space-2);
    }

    li {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-2);
    }
</style>