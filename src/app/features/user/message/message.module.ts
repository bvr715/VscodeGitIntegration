import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MessageRoutingModule } from './message-routing.module';
import { MessageComponent } from './message.component';
import { SharedModule } from '../../shared/shared.module';
import { UserModule } from '../user.module';
import { MessageRoomNamePipe } from 'src/app/core/pipes/message-room-name.pipe';
import { ActiveUsersListComponent } from './active-users-list/active-users-list.component';
import { ConversationsListComponent } from './conversations-list/conversations-list.component';
import { MessageContentsListComponent } from './message-contents-list/message-contents-list.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    MessageComponent,
    MessageRoomNamePipe,
    ActiveUsersListComponent,
    ConversationsListComponent,
    MessageContentsListComponent
    
  ],
  imports: [
    CommonModule,
    MessageRoutingModule,
    SharedModule,
    FormsModule
  ]
})
export class MessageModule { }
