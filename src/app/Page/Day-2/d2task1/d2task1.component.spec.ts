import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D2task1Component } from './d2task1.component';

describe('D2task1Component', () => {
  let component: D2task1Component;
  let fixture: ComponentFixture<D2task1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D2task1Component]
    });
    fixture = TestBed.createComponent(D2task1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
