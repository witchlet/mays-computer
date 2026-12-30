<script lang="ts">
    import { onMount } from 'svelte';
    import { num_draggables, draggable, project, project_selection, selfie, blogs } from '../lib/components/State.svelte.ts';
    import Images from '../lib/components/Images.svelte';
    import Blog from '../lib/components/Blog.svelte';
    import Selfies from '../lib/components/Selfies.svelte';
    
    let width = $state(0);
    let height = $state(0);

    let draggables = $state<draggable[]>([]);
    let mounted: boolean = $state(false);

    function draggableProps(i: number) {
        return {
            class: 'draggable',
            role: 'button',
            tabindex: 0,
            onpointerdown: () => setElement(draggables[i]),
            style: `left: ${draggables[i].left}px; top: ${draggables[i].top}px;`
        };
    }

    onMount(() => {
        draggables = Array.from({length: num_draggables}, () => new draggable(Math.random() * width / 1.5, Math.random() * height / 1.5));
        mounted = true;
    })

    let current_draggable: draggable = $state(new draggable(0, 0));

    function onMouseDown() {
        current_draggable.onMouseDown();
    }

    function onMouseMove(e: PointerEvent) {
        current_draggable.onMouseMove(e.movementX, e.movementY);
    }

    function onMouseUp() {
        current_draggable.onMouseUp();
    }

    function setElement(new_draggable: draggable) {
        current_draggable = new_draggable;
        onMouseDown();
    }
</script>

{#if mounted}
    <div class="body">
        <div {...draggableProps(0)}>
            <button onclick={() => project.select(project_selection.cat_tower)}>Cat Tower PU3000 40 Denier Ripstop Nylon Voted Best Cat Tower in America Ultra-Light Portable No Refunds or Returns</button>
        </div>
        <div {...draggableProps(1)} style:mix-blend-mode="exclusion" style:z-index="-99">
            <Images />
        </div>

        <div {...draggableProps(2)}>
            <input type="checkbox" bind:checked={blogs.visible[0]} />
        </div>
        <div {...draggableProps(3)}>
            <Blog blog_post="intro"/>
        </div>

        <div {...draggableProps(4)}>
            <input type="checkbox" bind:checked={blogs.visible[1]} />
        </div>
        <div {...draggableProps(5)}>
            <Blog blog_post="about_me"/>
        </div>

        <div {...draggableProps(6)}>
            <button onclick={() => selfie.next()}>do you desire a perverse form of renewal?</button>
        </div>
        <div {...draggableProps(7)} id="selfies">
            <Selfies />
        </div>

        <div {...draggableProps(8)}>
            <input type="checkbox" bind:checked={blogs.visible[2]} />
        </div>
        <div {...draggableProps(9)}>
            <Blog blog_post="bowling_alley"/>
        </div>
    </div>
{/if}

<svelte:window
    on:pointerup={onMouseUp}
    on:pointermove={onMouseMove}
    bind:innerWidth={width}
    bind:innerHeight={height}
/>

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

    .draggable {
        position: absolute;
        width: 50%;
        touch-action: none;
        user-select: none;
        cursor: grab;
    }

    #selfies {
        transform: scale(50%);
        mix-blend-mode: exclusion;
        z-index: -98;
    }

</style>
