import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageForbidden } from './page-forbidden';

describe('PageForbidden', () => {
  let component: PageForbidden;
  let fixture: ComponentFixture<PageForbidden>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageForbidden],
    }).compileComponents();

    fixture = TestBed.createComponent(PageForbidden);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
