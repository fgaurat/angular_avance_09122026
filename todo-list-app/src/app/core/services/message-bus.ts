import { Service } from '@angular/core';
import { Subject } from 'rxjs';
import { Action } from '../models/action';

@Service()
export class MessageBus {

    private bus:Subject<Action> = new Subject<Action>()
    bus$ = this.bus.asObservable()

    dispatch(action:Action){
        console.log("MessageBus",action)
        this.bus.next(action)
    }


}
