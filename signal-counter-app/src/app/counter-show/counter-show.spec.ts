import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CounterShow } from './counter-show';

describe('CounterShow', () => {
  let component: CounterShow;
  let fixture: ComponentFixture<CounterShow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterShow],
    }).compileComponents();

    fixture = TestBed.createComponent(CounterShow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
