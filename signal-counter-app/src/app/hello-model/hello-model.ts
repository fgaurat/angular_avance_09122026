import { Component, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hello-model',
  styleUrl: './hello-model.css',
  templateUrl: './hello-model.html',
})
export class HelloModel {

    name = model()

    onInput(event:Event){
      const target = event.target as HTMLInputElement
      const value = target.value
      this.name.set(value) 
    }

}
