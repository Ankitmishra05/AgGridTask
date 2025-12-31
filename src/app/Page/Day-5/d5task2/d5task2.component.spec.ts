import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D5task2Component } from './d5task2.component';

describe('D5task2Component', () => {
  let component: D5task2Component;
  let fixture: ComponentFixture<D5task2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D5task2Component]
    });
    fixture = TestBed.createComponent(D5task2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
