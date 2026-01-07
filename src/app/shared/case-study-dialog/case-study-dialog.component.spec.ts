import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseStudyDialog } from './case-study-dialog.component';

describe('CaseStudyDialog', () => {
  let component: CaseStudyDialog;
  let fixture: ComponentFixture<CaseStudyDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseStudyDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CaseStudyDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
