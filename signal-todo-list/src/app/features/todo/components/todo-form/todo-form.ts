import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TodoService } from '../../services/todo';
import { NewTodo } from '../../models/todo';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-todo-form',
  styleUrl: './todo-form.css',
  templateUrl: './todo-form.html',
})
export class TodoForm {

  private fb = inject(FormBuilder).nonNullable
  private todoService = inject(TodoService)
  todoForm = this.fb.group({
    title:["",Validators.required],
    completed:[false],
  })

  submit(){
    const newTodo:NewTodo = this.todoForm.getRawValue()
    this.todoService.save(newTodo)
  }
}
