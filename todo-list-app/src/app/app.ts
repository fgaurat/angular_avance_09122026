import { Component, signal } from '@angular/core';
import { TodoPage } from './features/todo/pages/todo-page/todo-page';

@Component({
  imports: [TodoPage],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('todo-list-app');
}
