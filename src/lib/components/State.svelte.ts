export enum project_selection {
    none,
    cat_tower,
    landlord
}

export const project = $state({
    selection: project_selection.none,
    select(project: project_selection) {
        this.selection = project;
    }
})
