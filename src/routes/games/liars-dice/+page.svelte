<script lang="ts">
    import type { PageProps } from './$types';
    import { enhance } from '$app/forms';
    let creating = $state(false);
    let joining = $state(false);
    let { form }: PageProps = $props();
</script>

<svelte:head>
    <title>Liar's Dice - Zhiyuan Zhao's Arcade</title>
</svelte:head>

<h1>Liar's Dice</h1>

<form 
    method="POST" 
    use:enhance={() => {
        creating = true;
        return async ({ update }) => {
            await update();
            creating = false;
        };
    }}
    action="?/create">
    <button class="button" disabled={creating}>
        {creating ? 'Creating room...' : 'Create Room'}
    </button>
</form>

<h2>Join Room</h2>
<form class="form" method="POST" 
    use:enhance={() => {
        joining = true;
        return async ({ update }) => {
            await update();
            joining = false;
        };
    }}
    action="?/join">
    <label for="code">Room Code:</label>
    <input id="code" name="code" autocomplete="off" maxlength="6" />
    <button class="button" disabled={joining}>
        {joining ? 'Joining room...' : 'Join'}
    </button>
</form>

{#if form?.message}
    <p role="alert">{form.message}</p>
{/if}

<h2>How to play</h2>
<ul>
    <li>3 or more players. Everyone starts with 5 dice and rolls them in secret.</li>
    <li>On your turn, bid how many dice of one face are on the whole table, or challenge the last bid.</li>
    <li>A bid must be higher: more dice, or the same number of dice with a higher face.</li>
    <li>Ones are wild: they count as any face. You can only bid on faces 2 to 6.</li>
    <li>A bid may be higher than the number of dice on the table; it just loses any challenge.</li>
    <li>On a challenge, everyone shows their dice. If the bid is true, the challenger loses a die; if not, the bidder does.</li>
    <li>The loser starts the next round. A player with no dice is out, and the last player with dice wins.</li>
    <li>If you leave a game for more than 60 seconds, you're out.</li>
</ul>

<style>
    li {
        max-width: var(--measure);
    }
</style>