<script lang="ts">
    import type { Face } from '@peacestay/arcade-core';
    
    interface Props { face: Face }

    let { face }: Props = $props();

    const PIPS: Record<Face, [number, number][]> = {
        1: [[50, 50]],
        2: [[25, 25], [75, 75]],
        3: [[25, 25], [50, 50], [75, 75]],
        4: [[25, 25], [25, 75], [75, 25], [75, 75]],
        5: [[25, 25], [25, 75], [50, 50], [75, 25], [75, 75]],
        6: [[25, 25], [25, 50], [25, 75], [75, 25], [75, 50], [75, 75]]
    };

</script>

<svg viewBox="0 0 100 100" role="img" aria-label={ `die showing ${face}` }>
    <rect x="4" y="4" width="92" height="92" rx="16" />
    {#each PIPS[face] as [x, y]}
        <circle cx={x} cy={y} r="9" />
    {/each}
</svg>

<style>
    svg {
        width: var(--die-size);
        height: var(--die-size);
        display: block;
    }
    circle { fill: var(--color-pip); }

    rect { 
        fill: var(--color-die);
        stroke: var(--color-die-edge);
        stroke-width: 4;
    }
</style>