import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D5task1Component } from './d5task1.component';

describe('D5task1Component', () => {
  let component: D5task1Component;
  let fixture: ComponentFixture<D5task1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D5task1Component]
    });
    fixture = TestBed.createComponent(D5task1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
