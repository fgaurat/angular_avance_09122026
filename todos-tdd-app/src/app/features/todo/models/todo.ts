export interface Todo {

    id:number
    userId:number
    title:string
    completed:boolean

}

export type NewTodo = Omit<Todo,"id"|"userId">
// export type NewTodo = Partial<Todo>

export type Todos = Todo[]