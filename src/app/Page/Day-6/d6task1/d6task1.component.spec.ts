import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D6task1Component } from './d6task1.component';

describe('D6task1Component', () => {
  let component: D6task1Component;
  let fixture: ComponentFixture<D6task1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D6task1Component]
    });
    fixture = TestBed.createComponent(D6task1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
