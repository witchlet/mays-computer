const num_selfies = 12;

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

export class blog_state {
    post = $state({
        selection: "",
        setBlogPost(post: string[]) {
            this.selection = post.join('\n');
        }
    })

    visible: boolean = $state(false);

    constructor() {
        this.post;
    }
}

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
