import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoPage } from './features/todo/pages/todo-page/todo-page';

@Component({
  imports: [RouterOutlet, TodoPage],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('signal-todo-list');
}
