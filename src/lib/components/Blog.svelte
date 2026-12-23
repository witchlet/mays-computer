<script lang="ts">
    import BlogPosts from '../assets/BlogPosts.json';
    import { blog_state } from './State.svelte.ts';
    
    let { blog_post }: {blog_post: keyof typeof BlogPosts } = $props();
    const blog = new blog_state();
    blog.post.setBlogPost(BlogPosts[blog_post]);

</script>

<div class="">
    <!-- <label> -->
        <input type="checkbox" bind:checked={blog.visible} />
    <!-- </label> -->
</div>

{#if blog.visible}
    <div class="center post">
        <p>{blog.post.selection}</p>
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
