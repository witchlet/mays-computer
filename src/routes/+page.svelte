<script lang="ts">
    import { project, project_selection } from '../lib/components/State.svelte.ts';
    import Images from '../lib/components/Images.svelte';

    setTimeout(() => {
    }, 2000);
</script>

<h1>hi i am may this is my computer</h1>
<button onclick={() => project.select(project_selection.cat_tower)}>Cat Tower PU3000 40 Denier Ripstop Nylon Voted Best Cat Tower in America Ultra-Light Portable No Refunds or Returns</button>

<Images />

<style>
    h1 {
        color: blue;
    }

    .center {
        position: fixed;
        top: 0;
        left: 0;
        height: 100vh;
        width: 100vw;

        display: flex;
        align-items: center;
        justify-content: center;
    }
</style>
