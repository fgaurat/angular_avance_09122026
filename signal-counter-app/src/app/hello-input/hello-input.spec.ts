import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HelloInput } from './hello-input';

describe('HelloInput', () => {
  let component: HelloInput;
  let fixture: ComponentFixture<HelloInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelloInput],
    }).compileComponents();

    fixture = TestBed.createComponent(HelloInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
