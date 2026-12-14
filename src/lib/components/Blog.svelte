<script lang="ts">
    import {project, project_selection} from './State.svelte';
    import BlogPosts from '../assets/BlogPosts.json';

    let blog_post = $state("");
    let text_color = $derived.by(() => {
        if (project.selection == project_selection.none) {
            return "#000000";
        } else {
            return "#FFFFFF";
        }
    });

    function setBlogPost(post: String[]) {
        blog_post = post.join();
    }
</script>

<div class="">
    <button onclick={() => setBlogPost(BlogPosts.intro)}>what's this? :,&gt;</button>
</div>

<div class="center post">
    <p class="" style:--text_color={text_color}>{blog_post}</p>
</div>

<style>
    .center {
        position: absolute;
        top: 0;
        left: 20%;
        height: 100%;
        width: 60%;

        display: flex;
        align-items: center;
        justify-content: center;
    }

    .post {
        pointer-events: none;
    }

    p {
        font-family: 'Courier New', Courier, monospace;
        color: var(--text_color);
        mix-blend-mode: exclusion;
    }
</style>
