import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D3task2Component } from './d3task2.component';

describe('D3task2Component', () => {
  let component: D3task2Component;
  let fixture: ComponentFixture<D3task2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D3task2Component]
    });
    fixture = TestBed.createComponent(D3task2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
