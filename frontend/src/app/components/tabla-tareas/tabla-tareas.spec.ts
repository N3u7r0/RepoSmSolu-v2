import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaTareas } from './tabla-tareas';

describe('TablaTareas', () => {
  let component: TablaTareas;
  let fixture: ComponentFixture<TablaTareas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaTareas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaTareas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
