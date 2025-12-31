import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D3task1Component } from './d3task1.component';

describe('D3task1Component', () => {
  let component: D3task1Component;
  let fixture: ComponentFixture<D3task1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D3task1Component]
    });
    fixture = TestBed.createComponent(D3task1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
