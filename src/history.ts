interface Action {
    undo(): void;
    redo(): void;
}

export class History {
    private undoStack: Action[][] = [];
    private redoStack: Action[][] = [];
    private open: Action[] = [];

    addAction(action: Action): void {
        this.open.push(action);
        this.redoStack = [];
    }

    addFence(): void {
        if (this.open.length) {
            this.undoStack.push(this.open);
            this.open = [];
        }
    }

    undo(): void {
        this.addFence();
        const group = this.undoStack.pop();

        if (!group) {
            return;
        }

        for (let i = group.length - 1; i >= 0; i--) {
            group[i].undo();
        }

        this.redoStack.push(group);
    }

    redo(): void {
        const group = this.redoStack.pop();

        if (!group) {
            return;
        }

        for (const action of group) {
            action.redo();
        }

        this.undoStack.push(group);
    }
}
