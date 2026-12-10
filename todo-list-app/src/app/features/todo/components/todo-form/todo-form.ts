import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTodo } from '../../models/todo';
import { TodoService } from '../../services/todo';
import { MessageBus } from '../../../../core/services/message-bus';
import { Action } from '../../../../core/enums/action';

@Component({
  imports: [FormsModule],
  selector: 'app-todo-form',
  styleUrl: './todo-form.css',
  templateUrl: './todo-form.html',
})
export class TodoForm {
  todoService = inject(TodoService)
  bus = inject(MessageBus)


  todoFormModel:NewTodo={
    title:"",
    completed:false
  }

  submit(){
    // console.log(this.todoFormModel)
    // this.todoService.save(this.todoFormModel).subscribe()
    this.bus.dispatch({type:Action.NEW_TODO,payload:this.todoFormModel})
  }


}
