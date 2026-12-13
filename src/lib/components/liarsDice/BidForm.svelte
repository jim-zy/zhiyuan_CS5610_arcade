<script lang="ts">
    import type { Bid, BidFace, PlayerView } from '@peacestay/arcade-core';

    interface Props {
        currentBid: PlayerView['currentBid'];
        yourTurn: boolean;
        onbid: (bid: Bid) => void;
        onchallenge: () => void;
    }
    let { currentBid, yourTurn, onbid, onchallenge }: Props = $props();

    let quantity = $state(1);
    let face = $state<BidFace>(2);
</script>



<form class="form" onsubmit={(e) => { e.preventDefault(); onbid({ quantity, face }); }}>
    <fieldset disabled={!yourTurn}>
        <legend>Your bid</legend>
        
        <p>Current bid: {currentBid ? `${currentBid.bid.quantity} x ${currentBid.bid.face}` : 'none'}</p>
        <label>Quantity: <input type="number" min="1" bind:value={quantity} /></label>
        <label>Face: <select bind:value={face}>
            {#each [2, 3, 4, 5, 6] as f}
                <option value={f}>{f}</option>
            {/each}
        </select></label>

        <div class="actions">
            <button class="button" type="submit">Bid</button>
            <button class="button" type="button" onclick={onchallenge} disabled={!currentBid}>Challenge</button>
        </div>
    </fieldset>
</form>

<style>
    fieldset {
        border: 1px solid var(--color-border);
        border-radius: var(--radius);
        padding: var(--space-4);
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-3);
        align-items: end;
    }

    /* line 1: "Current bid" */
    fieldset p {
        flex-basis: 100%;
        margin: 0;
    }

    /* line 2: Quantity and Face, each label above its control */
    fieldset label {
        display: grid;
        gap: var(--space-1);
    }

    fieldset input,
    fieldset select {
        width: 6rem;
        margin-bottom: 0;
    }

    fieldset input:disabled {
        opacity: 0.5;
    }

</style>