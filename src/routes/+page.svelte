<script lang="ts">
    import { onMount } from 'svelte';
    import { draggable } from '../lib/components/State.svelte.ts';
    import { project, project_selection } from '../lib/components/State.svelte.ts';
    import Images from '../lib/components/Images.svelte';
    import Blog from '../lib/components/Blog.svelte';
    
    let width = $state(0);
    let height = $state(0);
    let draggables = $state<draggable[]>([]);
    let mounted: boolean = $state(false);
    onMount(() => {
        draggables = Array.from({length: 4}, () => new draggable(Math.random() * width, Math.random() * height));
        mounted = true;
    })

    let current_draggable: draggable = $state(new draggable(0, 0));

    function onMouseDown() {
        // console.log(current_element.moving);
        // console.log("hawk");
        current_draggable.onMouseDown();
    }

    function onMouseMove(e: MouseEvent) {
        // console.log(current_element.left);
        // console.log(current_element.top);
        current_draggable.onMouseMove(e.movementX, e.movementY);
    }

    function onMouseUp() {
        // console.log(current_element.moving);
        // console.log("tuah");
        current_draggable.onMouseUp();
    }

    function setElement(new_draggable: draggable) {
        current_draggable = new_draggable;
        onMouseDown();
    }
</script>

{#if mounted}
    <div class="body">
        <div
            class="draggable"
            role="button"
            tabindex="0"
            onpointerdown={() => setElement(draggables[0])}
            style:left="{draggables[0].left}px"
            style:top="{draggables[0].top}px"
        >
            <button onclick={() => project.select(project_selection.cat_tower)}>Cat Tower PU3000 40 Denier Ripstop Nylon Voted Best Cat Tower in America Ultra-Light Portable No Refunds or Returns</button>
        </div>

        <div
            class="draggable"
            role="button"
            tabindex="0"
            onpointerdown={() => setElement(draggables[1])}
            style:left="{draggables[1].left}px"
            style:top="{draggables[1].top}px"
        >
            <Blog blog_post="intro"/>
        </div>


        <div
            class="draggable"
            role="button"
            tabindex="0"
            onpointerdown={() => setElement(draggables[2])}
            style:left="{draggables[2].left}px"
            style:top="{draggables[2].top}px"
        >
            <Blog blog_post="about_me"/>
        </div>

        <div
            class="draggable"
            role="button"
            tabindex="0"
            onpointerdown={() => setElement(draggables[3])}
            style:left="{draggables[3].left}px"
            style:top="{draggables[3].top}px"
            style:z-index="-99"
            style:mix-blend-mode="exclusion"
        >
            <Images />
        </div>
    </div>
{/if}

<svelte:window
    on:pointerup={onMouseUp}
    on:pointermove={onMouseMove}
    bind:innerWidth={width}
    bind:innerHeight={height}/>
<style>
    :global(html), :global(body) {
        overflow: hidden !important;
        overscroll-behavior: none;
    }

    .body {
        background-color: #FFFFFF;
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        z-index: -999;
    }

    button {
        z-index: 0;
    }

    h1 {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .draggable {
        position: absolute;
        width: 50%;
        touch-action: none;
        user-select: none;
        cursor: grab;
    }
</style>
