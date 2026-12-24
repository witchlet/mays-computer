<script lang="ts">
    import { onMount } from 'svelte';
    import BlogPosts from '../assets/BlogPosts.json';
    import { blogs } from './State.svelte.ts';
    
    let { blog_post, visible = false }: {blog_post: keyof typeof BlogPosts, visible: boolean } = $props();

    blogs.setBlogPost(BlogPosts[blog_post]);
    const blogs_i = blogs.i++;

    // $effect(() => {
    //     console.log(`blogs_i: ${blogs_i}, blogs.i: ${blogs.i}`);
    //     console.log(`blogs.visible[blogs_i]: ${blogs.visible[blogs_i]}`);
    // })

</script>

<!-- <input type="checkbox" bind:checked={blogs.visible[blogs_i]} /> -->

{#if blogs.visible[blogs_i]}
    <div class="center post">
        <p>{blogs.posts[blogs_i]}</p>
    </div>
{/if}

<style>
    .center {
        /* position: absolute; */
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;

        display: flex;
        align-items: center;
        justify-content: center;
    }

    .post {
        pointer-events: none;
        user-select: none;
    }

    p {
        font-family: 'Courier New', Courier, monospace;
        color: #FFFFFF;
        mix-blend-mode: exclusion;
        text-align: justify;
        text-align-last: justify;
        white-space: pre-line;
    }
</style>
