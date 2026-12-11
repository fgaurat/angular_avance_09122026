import { Service, signal, WritableSignal } from '@angular/core';

@Service()
export class CounterService {

    private readonly _count:WritableSignal<number> = signal(0)


    // o.getCount()
    // o.count
    get count(){
        return this._count.asReadonly()
    }

    inc(){
        this._count.update(v =>v+1)
    }
}
