import { TestBed } from '@angular/core/testing';
import { MessageBus } from './message-bus';

describe('MessageBus', () => {
  let service: MessageBus;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MessageBus);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
