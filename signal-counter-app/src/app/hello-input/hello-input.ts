import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hello-input',
  styleUrl: './hello-input.css',
  templateUrl: './hello-input.html',
})
export class HelloInput {

  name = input.required<string>()
}
