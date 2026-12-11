import { ChangeDetectorRef, Component, inject, input, Signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-page-03',
  styleUrl: './page-03.css',
  templateUrl: './page-03.html',
})
export class Page03 {

  firstName:Signal<string> = input<string>("")

  // changeDetectorRef = inject(ChangeDetectorRef)
  // constructor(route:ActivatedRoute){
  //   route.params.subscribe(
  //     p => {
  //       this.firstName = p['firstName']
  //       this.changeDetectorRef.markForCheck()
  //     })
  // }

}
