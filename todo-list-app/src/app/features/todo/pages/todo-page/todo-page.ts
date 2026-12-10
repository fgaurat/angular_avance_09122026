import { Component } from '@angular/core';
import { TodoList } from '../../components/todo-list/todo-list';
import { TodoForm } from '../../components/todo-form/todo-form';

@Component({
  imports: [TodoList,TodoForm],
  selector: 'app-todo-page',
  styleUrl: './todo-page.css',
  templateUrl: './todo-page.html',
})
export class TodoPage {}
