import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComposeAiComponent } from './compose-ai.component';

describe('ComposeAiComponent', () => {
  let component: ComposeAiComponent;
  let fixture: ComponentFixture<ComposeAiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComposeAiComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ComposeAiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
