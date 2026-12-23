export enum project_selection {
    none,
    smears,
    heart_blast,
    landlord,
    fps,
    back_of_the_head,
    altar,
    body,
    neurotic,
    cat_tower,
}

export const project = $state({
    selection: project_selection.none,
    select(project: project_selection) {
        this.selection = project;
    }
})

export class blog_state {
    post = $state({
        selection: "",
        setBlogPost(post: string[]) {
            this.selection = post.join('\n');
        }
    })

    constructor() {
        this.post;
    }
}
