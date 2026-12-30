export const num_draggables = 10;
export const num_selfies = 12;
import BlogPosts from '../assets/BlogPosts.json';
const num_posts = Object.keys(BlogPosts).length;

export enum project_selection {
    none,
    smears,
    heart_blast,
    landlord,
    fps,
    back_of_the_head,
    altar,
    body,
    neurosis,
    cat_tower,
}

export const project = $state({
    selection: project_selection.none,
    select(project: project_selection) {
        this.selection = project;
    }
})

export const selfie = $state({
    i: -1,
    next() {
        this.i = (this.i + 1) % num_selfies;
    }
})

export const blogs = $state({
    posts: Array<string>(num_posts),
    visible: Array<boolean>(num_posts),
    i: 0,
    
    setBlogPost(post: string[]) {
        this.posts[this.i] = post.join('\n');
    }
})

export class draggable {
    moving: boolean = $state(false);
    left: number = $state(0);
    top: number = $state(0);

    onMouseDown() {
        this.moving = true;
    }

    onMouseMove(left: number, top: number) {
        if (this.moving) {
            this.left += left;
            this.top += top;
        }
    }

    onMouseUp() {
        this.moving = false;
    }

    constructor(left: number, top: number) {
        this.moving = false;
        this.left = left;
        this.top = top;
    }
}

// export const draggables = $state({
//     moving: Array<boolean>(num_draggables),
//     left: Array<number>(num_draggables),
//     top: Array<number>(num_draggables),
//     i: 0,
//
//     onMouseDown() {
//         this.moving[this.i] = true;
//     },
//
//     onMouseMove(left: number, top: number) {
//         if (this.moving[this.i]) {
//             this.left[this.i] += left;
//             this.top[this.i] += top;
//         }
//     },
//
//     onMouseUp() {
//         this.moving[this.i] = false;
//     }
// })
