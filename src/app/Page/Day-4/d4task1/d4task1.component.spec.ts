import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D4task1Component } from './d4task1.component';

describe('D4task1Component', () => {
  let component: D4task1Component;
  let fixture: ComponentFixture<D4task1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D4task1Component]
    });
    fixture = TestBed.createComponent(D4task1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
