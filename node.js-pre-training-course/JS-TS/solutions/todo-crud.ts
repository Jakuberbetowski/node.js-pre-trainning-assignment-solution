import { Todo } from './types';

export function addTodo(state: Todo[], todo: Todo): Todo[] {
    return [...state, todo]
}

export function updateTodo(state: Todo[], id: number, update: Partial<Omit<Todo, 'id' | 'createdAt'>>): Todo[] {
    let found = false
    const next: Todo[] = []

    for (const t of state) {
        if (t.id !== id) {
            next.push(t)
            continue
        }

        found = true
        next.push({
            ...t,
            ...update,
            id: t.id,
            createdAt: t.createdAt,
        })
    }

    if (!found) throw new Error(`Todo with id ${id} not found`)
    return next
}

export function removeTodo(state: Todo[], id: number): Todo[] {
    const next: Todo[] = []
    let removed = false

    for (const t of state) {
        if (t.id === id) {
            removed = true
            continue
        }
        next.push(t)
    }

    if (!removed) throw new Error(`Todo with id ${id} not found`)
    return next
}

export function getTodo(state: Todo[], id: number): Todo | undefined {
    for (const t of state) {
        if (t.id === id) return t
    }
    return undefined
}
