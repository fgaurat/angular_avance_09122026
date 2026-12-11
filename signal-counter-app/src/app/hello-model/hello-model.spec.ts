import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HelloModel } from './hello-model';

describe('HelloModel', () => {
  let component: HelloModel;
  let fixture: ComponentFixture<HelloModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelloModel],
    }).compileComponents();

    fixture = TestBed.createComponent(HelloModel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
