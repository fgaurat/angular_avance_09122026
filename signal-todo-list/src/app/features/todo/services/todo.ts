import { HttpClient, HttpHeaders } from '@angular/common/http';
import { computed, inject, Service, Signal, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { NewTodo, Todo, Todos } from '../models/todo';
import { Observable } from 'rxjs';

@Service()
export class TodoService {

    readonly httpOptions = {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }
    
    httpClient = inject(HttpClient)

    private _todos:WritableSignal<Todos> = signal<Todos>([])
    completedTodos:Signal<Todos> = computed(()=> this._todos().filter(todo => todo.completed))

    get todos():Signal<Todos>{
        return this._todos.asReadonly()
    }

    findAll():void{
        const url = `${environment.baseUrl}/todos`
        this.httpClient.get<Todos>(url).subscribe(todos=> this._todos.set(todos))
    }

    deleteFreshness(todo:Todo):void{
        const url = `${environment.baseUrl}/todos/${todo.id}`
        this.httpClient.delete<void>(url).subscribe(()=>this.findAll())

    }
    
    deletePerformance(todo:Todo):void{
        const url = `${environment.baseUrl}/todos/${todo.id}`
        this.httpClient.delete<void>(url).subscribe(()=>{
            this._todos.update(todos => todos.filter(t => t.id !== todo.id))
        })

    }


    save(todo:NewTodo):void{
        const url = `${environment.baseUrl}/todos`
        this.httpClient.post<Todo>(url,todo,this.httpOptions).subscribe((savedTodo:Todo)=>{
            this._todos.update(todos=>[...todos,savedTodo])
        })
    }

    

}
