<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import '#lib/styles/tokens.css';
	import '#lib/styles/base.css';
	import '#lib/styles/layout.css';
	import SiteHeader from '#lib/components/layout/SiteHeader.svelte';
	import SiteFooter from '#lib/components/layout/SiteFooter.svelte';
	import { onMount } from 'svelte';

	let { children, data }: LayoutProps = $props();

	onMount(() => {
		fetch(data.realtimeUrl + '/health', { mode: 'no-cors' }).catch(() => {});
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a class="skip-link" href="#main">Skip to main content</a>
<SiteHeader />
<main id="main">
    {@render children()}
</main>
<SiteFooter />
