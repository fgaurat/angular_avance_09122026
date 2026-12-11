import { Component, input, Signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-page-04',
  styleUrl: './page-04.css',
  templateUrl: './page-04.html',
})
export class Page04 {

    todos:Signal<any> = input()

}
