import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D4task2Component } from './d4task2.component';

describe('D4task2Component', () => {
  let component: D4task2Component;
  let fixture: ComponentFixture<D4task2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D4task2Component]
    });
    fixture = TestBed.createComponent(D4task2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
