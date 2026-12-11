import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CounterInc } from './counter-inc';

describe('CounterInc', () => {
  let component: CounterInc;
  let fixture: ComponentFixture<CounterInc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterInc],
    }).compileComponents();

    fixture = TestBed.createComponent(CounterInc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
