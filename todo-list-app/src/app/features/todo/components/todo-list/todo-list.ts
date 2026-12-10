import { AfterViewInit, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo';
import { Todo, Todos } from '../../models/todo';
import { createLinkedSignal } from '@angular/core/primitives/signals';
import { EMPTY, filter, merge, Observable, switchMap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessageBus } from '../../../../core/services/message-bus';
import { Action } from '../../../../core/enums/action';
import { Action as ActionMessage } from '../../../../core/models/action';

@Component({
  imports: [AsyncPipe,FormsModule],
  selector: 'app-todo-list',
  styleUrl: './todo-list.css',
  templateUrl: './todo-list.html',
})
export class TodoList implements OnInit,AfterViewInit{
  
  private changeDetectorRef = inject(ChangeDetectorRef)
  private todoService = inject(TodoService)
  messageBus = inject(MessageBus)
  

  todos$:Observable<Todos> = EMPTY
  
  constructor(){
    const new$ = this.messageBus.bus$.pipe(
      filter((action:ActionMessage) => action.type === Action.NEW_TODO ),
      switchMap((action:ActionMessage) => this.todoService.save(action.payload))

    )

    const delete$ = this.messageBus.bus$.pipe(
      filter((action:ActionMessage) => action.type === Action.DELETE_TODO ),
      switchMap((action:ActionMessage) => this.todoService.delete(action.payload))


    )

    const load$ = this.messageBus.bus$.pipe(
      filter(action => action.type === Action.LOAD_TODOS )
    )

    this.todos$ = merge(new$,delete$,load$).pipe(
      switchMap(()=>this.todoService.findAll())
    );

  }
  ngAfterViewInit(): void {
    this.messageBus.dispatch({type:Action.LOAD_TODOS})
  }
  
  ngOnInit(): void {
    // this.todos$  = this.todoService.findAll()
    // this.todoService.findAll().subscribe(data => {
    //   this.todos= data
    //   this.changeDetectorRef.markForCheck()
    // })
  }

  delete(todo:Todo){
    // this.todoService.delete(todo).subscribe(()=>{
    //   this.todos$  = this.todoService.findAll()
    //   this.changeDetectorRef.markForCheck()
    // })
    this.messageBus.dispatch({type:Action.DELETE_TODO,payload:todo})
  }
  

}
