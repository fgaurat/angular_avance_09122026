import { Component } from '@angular/core';
import { TodoForm } from '../../components/todo-form/todo-form';
import { TodoList } from '../../components/todo-list/todo-list';
import { TodoSignalForm } from '../../components/todo-signal-form/todo-signal-form';

@Component({
  imports: [TodoForm, TodoList,TodoSignalForm],
  selector: 'app-todo-page',
  styleUrl: './todo-page.css',
  templateUrl: './todo-page.html',
})
export class TodoPage {}
