import { Pipe, PipeTransform } from '@angular/core';
import { User } from '../interface/user';
import { UserService } from '../services/user.service';
import { MessageRoom } from '../interface/message-room';

@Pipe({
  name: 'messageRoomName'
})
export class MessageRoomNamePipe implements PipeTransform {

  constructor(private userService:UserService){}

  currentUser: User =this.userService.getFromLocalStorage();

  transform(room?: MessageRoom): string | undefined {
    
    if(!room)return '';

    if(room.name){
      return room.name;
    }
    else{
      return room.members?.filter(m=>{
        if(room.isGroup || m.username !==this.currentUser.username){
          return m;
        }
        return null;
      }).map(u => u.username).join(',')
    }
  }
}
