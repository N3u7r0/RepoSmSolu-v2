import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActualizarTareas } from './actualizar-tareas';

describe('ActualizarTareas', () => {
  let component: ActualizarTareas;
  let fixture: ComponentFixture<ActualizarTareas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActualizarTareas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActualizarTareas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
