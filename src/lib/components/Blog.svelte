<script lang="ts">
    import BlogPosts from '../assets/BlogPosts.json';
    import { blog_state } from './State.svelte.ts';
    let { blog_post }: {blog_post: keyof typeof BlogPosts } = $props();
    const blog = new blog_state();


</script>

<div class="">
    <button onclick={() => blog.post.setBlogPost(BlogPosts[blog_post])}>what's this? :,&gt;</button>
</div>

<div class="center post">
    <p>{blog.post.selection}</p>
</div>

<style>
    .center {
        position: absolute;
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
