import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MessageRoom } from 'src/app/core/interface/message-room';
import { User } from 'src/app/core/interface/user';

@Component({
  selector: 'app-conversations-list',
  templateUrl: './conversations-list.component.html',
  styleUrls: ['./conversations-list.component.css']
})
export class ConversationsListComponent implements OnInit {


  @Input() currentUser: User = {};
  @Input() messageRooms: MessageRoom[] = [];
  @Input() selectedMessageRoomId: string | undefined = '';
  @Output() selectRoom = new EventEmitter<MessageRoom>();

  constructor() { }

  ngOnInit(): void {
  }

}
