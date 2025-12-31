import { ComponentFixture, TestBed } from '@angular/core/testing';

import { D6task2Component } from './d6task2.component';

describe('D6task2Component', () => {
  let component: D6task2Component;
  let fixture: ComponentFixture<D6task2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [D6task2Component]
    });
    fixture = TestBed.createComponent(D6task2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
