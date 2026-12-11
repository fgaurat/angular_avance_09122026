import { Component, inject, signal } from '@angular/core';
import { TodoService } from '../../services/todo';
import { NewTodo } from '../../models/todo';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [FormField, FormRoot,JsonPipe],
  selector: 'app-todo-signal-form',
  styleUrl: './todo-signal-form.css',
  templateUrl: './todo-signal-form.html',
})
export class TodoSignalForm {
  todoService = inject(TodoService)

  todoModel = signal<NewTodo>({
    title:"",
    completed:false
  })

  todoForm = form(this.todoModel,
    (schemaPath)=>{
      required(schemaPath.title,{message:"Title is required"})
    },
    {
      submission:{
        action:async (field)=>{
          this.todoService.save(field().value())
        }

      }
    }
  );


}
