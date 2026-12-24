<script lang="ts">
    import {project, project_selection} from './State.svelte.ts';

    import img_0 from "../assets/cat_tower/audreyoh_0.jpg";
    import img_1 from "../assets/cat_tower/audreyoh_1.jpg";
    import img_2 from "../assets/cat_tower/audreyoh_2.jpg";
    import img_3 from "../assets/cat_tower/audreyoh_3.jpg";
    import img_4 from "../assets/cat_tower/audreyoh_4.jpg";
    import img_5 from "../assets/cat_tower/jaydawang_0.jpg";
    import img_6 from "../assets/cat_tower/jaydawang_1.jpg";

    const images = $derived.by(() => {
        switch (project.selection) {
            case project_selection.cat_tower:
                return [img_0, img_1, img_2, img_3, img_4, img_5, img_6];
        }
    });
    const photographer: String = $derived.by(() => {
        switch (project.selection) {
            case project_selection.cat_tower:
                return "Audrey Oh and Jayda Wang";
            default:
                return "";
        }
    })
</script>

{#if photographer}
    <p>Photos taken by {photographer}.</p>
{/if}
{#each images as image}
    <img src={image} draggable="false"/>
{/each}

<style>
    img {
        width: 50%;
        /* mix-blend-mode: exclusion; */
        filter: invert(100%);
    }
    p {
        font-family: 'Courier New', Courier, monospace;
        color: #FFFFFF;
        text-align: justify;
        text-align-last: justify;
    }
</style>
