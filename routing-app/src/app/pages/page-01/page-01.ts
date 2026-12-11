import { Component, signal } from '@angular/core';
import { LargeComponent } from '../../large-component/large-component';

@Component({
  imports: [LargeComponent],
  selector: 'app-page-01',
  styleUrl: './page-01.css',
  templateUrl: './page-01.html',
})
export class Page01 {

  toggle = signal(false)

  onToggle(){
    this.toggle.update(v=>!v)
  }

}
