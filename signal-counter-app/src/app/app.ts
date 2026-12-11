import { Component, computed, effect, linkedSignal, Signal, signal, untracked, WritableSignal } from '@angular/core';
import { HelloInput } from './hello-input/hello-input';
import { HelloModel } from './hello-model/hello-model';
import { CounterInc } from './counter-inc/counter-inc';
import { CounterShow } from './counter-show/counter-show';
import { httpResource } from '@angular/common/http';

@Component({
  imports: [HelloInput,HelloModel,CounterInc,CounterShow],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('signal-counter-app');

  readonly count:WritableSignal<number> = signal(0)
  readonly count2:WritableSignal<number> = signal(0)

  readonly doubleCount:Signal<number> = computed(()=>this.count()*2)
  
  readonly doubleCountValue = this.count()*2

  readonly linkedCount = linkedSignal( ()=>this.count())

  name = "Fred"


  readonly todos = httpResource<any>(()=>'http://localhost:3000/todos')




  constructor(){

    effect(()=>{
      // console.log(`count: ${this.count()}, count2: ${ this.count2()}`)
      console.log(`count: ${this.count()}, count2: ${ untracked(this.count2)}`)
    })
  }

  setTo12(){
    this.count.set(12)
  }

  inc(){
    this.count.update(v => v+1)
  }

  inc2(){
    this.count2.update(v => v+1)
  }

  incLinkedCount(){
    this.linkedCount.update(v => v+1)
  }
}
