import { Component, Input, OnInit } from '@angular/core';
import { MessageRoom } from 'src/app/core/interface/message-room';
import { User } from 'src/app/core/interface/user';

@Component({
  selector: 'app-message-contents-list',
  templateUrl: './message-contents-list.component.html',
  styleUrls: ['./message-contents-list.component.css']
})
export class MessageContentsListComponent implements OnInit {

  @Input() selectedMessageRoom?: MessageRoom;
  @Input() currentUser?: User;

  constructor() { }

  ngOnInit(): void {
  }

}
