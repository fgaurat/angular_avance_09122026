import { Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../models/todo';

@Component({
  imports: [FormsModule],
  selector: 'app-todo-list',
  styleUrl: './todo-list.css',
  templateUrl: './todo-list.html',
})
export class TodoList {

  todoService = inject(TodoService)
  todos = this.todoService.todos
  completedTodos = this.todoService.completedTodos

  constructor(){
    this.todoService.findAll()
  }
  deletePerformance(todo:Todo){
    this.todoService.deletePerformance(todo)
  }
  deleteFreshness(todo:Todo){
    this.todoService.deleteFreshness(todo)
  }
}
