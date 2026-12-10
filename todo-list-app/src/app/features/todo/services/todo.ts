import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { NewTodo, Todo, Todos } from '../models/todo';
import { Observable } from 'rxjs';

@Service()
export class TodoService {

    readonly httpOptions = {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    }
    
    httpClient = inject(HttpClient)


    findAll():Observable<Todos>{
        const url = `${environment.baseUrl}/todos`
        return this.httpClient.get<Todos>(url)
    }

    delete(todo:Todo):Observable<void>{
        const url = `${environment.baseUrl}/todos/${todo.id}`
        return this.httpClient.delete<void>(url)

    }


    save(todo:NewTodo):Observable<Todo>{
        const url = `${environment.baseUrl}/todos`
        return this.httpClient.post<Todo>(url,todo,this.httpOptions)
    }

}
