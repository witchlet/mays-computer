<script lang="ts">
    import { selfie, num_selfies } from './State.svelte.ts';
    import { photo_captions } from '../assets/BlogPosts.json';

    import img_0 from '../assets/me/0.jpg';
    import img_1 from '../assets/me/1.jpg';
    import img_2 from '../assets/me/2.jpg';
    import img_3 from '../assets/me/3.jpg';
    import img_4 from '../assets/me/4.jpg';
    import img_5 from '../assets/me/5.jpg';
    import img_6 from '../assets/me/6.jpg';
    import img_7 from '../assets/me/7.jpg';
    import img_8 from '../assets/me/8.jpg';
    import img_9 from '../assets/me/9.jpg';
    import img_10 from '../assets/me/10.jpg';
    import img_11 from '../assets/me/11.jpg';

    const images = [img_0, img_1, img_2, img_3, img_4, img_5, img_6, img_7, img_8, img_9, img_10, img_11];

    let current_img = $derived(images[selfie.i]);

    // const captions: string[] = [photo_captions[0], photo_captions[1]];
    const current_caption = $derived(photo_captions[(selfie.i) % (photo_captions.length - 1) + 1].join('\n'));

</script>

<img src={current_img} draggable="false"/>
<p>{current_caption}</p>

<style>
    img {
        width: 100%;
        /* mix-blend-mode: exclusion; */
        filter: invert(100%);
    }

    p {
        width: 50%;
        transform: scale(200%) translateX(25%) translateY(25%);
        font-family: 'Courier New', Courier, monospace;
        color: #FFFFFF;
        text-align: justify;
        text-align-last: justify;
        white-space: pre-line;
    }
</style>
