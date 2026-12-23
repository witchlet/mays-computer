<script lang="ts">
    import { project, project_selection } from '../lib/components/State.svelte.ts';
    import Images from '../lib/components/Images.svelte';
    import Blog from '../lib/components/Blog.svelte';
</script>

<div class="body">
    <h1>hi i am may this is my computer</h1>
    <button onclick={() => project.select(project_selection.cat_tower)}>Cat Tower PU3000 40 Denier Ripstop Nylon Voted Best Cat Tower in America Ultra-Light Portable No Refunds or Returns</button>
    <button onclick={() => project.select(project_selection.none)}>empty it out brother</button>

    <Blog blog_post="intro"/>
    <Blog blog_post="about_me"/>
    <Images />
</div>

<style>
    .body {
        background-color: #FFFFFF;
        position: absolute;
        top: 0;
        left: 0;
        height: 100vh;
        width: 100vw;
    }
    button {
        z-index: 0;
    }
</style>
