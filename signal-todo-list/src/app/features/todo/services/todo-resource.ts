import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Service, Signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { NewTodo, Todo, Todos } from '../models/todo';
import { firstValueFrom } from 'rxjs';

@Service()
export class TodoService {
  private http = inject(HttpClient);

  private readonly todosResource = httpResource<Todos>(
    () => 
      `${environment.baseUrl}/todos`
    ,
    { defaultValue: [] },
  );

  readonly todos = this.todosResource.value.asReadonly();
  readonly isLoading = this.todosResource.isLoading;
  readonly error = this.todosResource.error;
  
  
  todoById(id: Signal<number | undefined>): HttpResourceRef<Todo | undefined> {
    return httpResource<Todo>(() => {
      const value = id();
      // Si la fonction renvoie undefined, aucune requête n'est envoyée
      return value ? `${environment.baseUrl}/todos/${value}` : undefined;
    });
  }

  async delete(todo:Todo){
    const url = `${environment.baseUrl}/todos/${todo.id}`
    await firstValueFrom(this.http.delete<void>(url))
    //performance
    this.todosResource.value.update(todos => todos.filter(t=> t.id !== todo.id))
    
    //freshness
    // this.todosResource.reload()

  }

  async save(todo:NewTodo){
    const url = `${environment.baseUrl}/todos`
    const newTodo = await firstValueFrom(this.http.post<Todo>(url,todo))
    //performance
    this.todosResource.value.update(todos => [...todos,newTodo])
    
    //freshness
    // this.todosResource.reload()

  }
}