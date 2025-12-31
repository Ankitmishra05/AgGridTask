import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D7task1Component } from './d7task1.component';

describe('D7task1Component', () => {
  let component: D7task1Component;
  let fixture: ComponentFixture<D7task1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D7task1Component]
    });
    fixture = TestBed.createComponent(D7task1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
