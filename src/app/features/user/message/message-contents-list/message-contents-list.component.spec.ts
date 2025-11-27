import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageContentsListComponent } from './message-contents-list.component';

describe('MessageContentsListComponent', () => {
  let component: MessageContentsListComponent;
  let fixture: ComponentFixture<MessageContentsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MessageContentsListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MessageContentsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
