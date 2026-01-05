import {NewTodo, Todo, TodoStatus} from './types';

let nextId = 1;

export function createTodo(input: NewTodo): Todo {
    const id = nextId;
    nextId += 1;
    return {
        id,
        title: input.title,
        description: input.description,
        status: TodoStatus.PENDING,
        createdAt: new Date(),
    };
}
