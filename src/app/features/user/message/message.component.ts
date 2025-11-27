import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MessageContent } from 'src/app/core/interface/message-content';
import { MessageRoom } from 'src/app/core/interface/message-room';
import { MessageRoomMember } from 'src/app/core/interface/message-room-member';
import { User } from 'src/app/core/interface/user';
import { MessageRoomServiceService } from 'src/app/core/services/message-room-service.service';
import { ThemeServiceService } from 'src/app/core/services/theme-service.service';
import { UserService } from 'src/app/core/services/user.service';

@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.css']
})
export class MessageComponent implements OnInit {

  currentUser: User = {};
  
  activeUsersSubscription:any
  
  isShowDialogChat: boolean=false;

  selectedMessageRoom: MessageRoom = {};

  messageToSend: any={};

  messageRooms: MessageRoom[]=[];


  themeMode: boolean = this.themeService.themeMode === 'dark' ? true : false;
  
  themeColor = this.themeService.getGetThemeColorObject(this.themeService.themeColor);
  
  themeColors = this.themeService.themeColors;


  isShowDialogAddMember: boolean = false;

  isShowEditMember: boolean = false;
  
  selectedMember: undefined | MessageRoomMember = {};

  constructor(
    public userService: UserService,
    private messageRoomSService: MessageRoomServiceService,
    private router: Router,
    private messageRoomMemberService: MessageRoomServiceService,
    private themeService: ThemeServiceService,
    ) { }

  ngOnInit(): void {
    
    this.currentUser = this.userService.getFromLocalStorage();
    
    this.userService.connect(this.currentUser);

    this.activeUsersSubscription = this.userService.subscribeActiveUsers().subscribe({
      next: (user: User) =>{
        console.log(user);
      },
      error(err){
        console.log(err);
      }
    })
  
  }

  logout(){

  }

  selectMessageRoom(room:MessageRoom){
    
    console.log(room);

    if(this.selectedMessageRoom.id){

    }
  }

  scrollToUnseenBreakpoint(){

  }

  sendMessage(){

  }

  switchMode(mode: string) {
    this.themeService.switchMode(mode);
  }

  switchColor(color: string) {
    this.themeService.switchColor(color);
  }

  leaveGroup(){
    
  }

}
