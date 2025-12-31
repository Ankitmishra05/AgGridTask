import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D2task2Component } from './d2task2.component';

describe('D2task2Component', () => {
  let component: D2task2Component;
  let fixture: ComponentFixture<D2task2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D2task2Component]
    });
    fixture = TestBed.createComponent(D2task2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
