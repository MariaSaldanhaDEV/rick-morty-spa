import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoryDisplay } from './history-display';

describe('HistoryDisplay', () => {
  let component: HistoryDisplay;
  let fixture: ComponentFixture<HistoryDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryDisplay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoryDisplay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
