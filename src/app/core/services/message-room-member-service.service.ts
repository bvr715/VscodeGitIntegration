import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { MessageRoomMember } from '../interface/message-room-member';
import { MeasureMemoryMode } from 'vm';

@Injectable({
  providedIn: 'root'
})
export class MessageRoomMemberServiceService {

  constructor(private http:HttpClient) { }

  private apiUrl = environment.apiUrl + environment.apiVersion + 'messageroommember'

  updateLastSeen(roomId?:string,username?:string):Observable<MessageRoomMember>{
   
    const url = this.apiUrl + '/update-last-seen/' + roomId +'/' + username;
   
    return this.http.post<MessageRoomMember>(url,{});
  
  }

  addMembers(roomId?:string,member?:MessageRoomMember[]):Observable<MessageRoomMember[]>{

    const url = this.apiUrl + '/add-members' + roomId;
    
    return this.http.post<MessageRoomMember[]>(url,member);
  
  }

  removeMember(roomId?:string,memberId?:string):Observable<Boolean>{
    
    const url = this.apiUrl + '/remove-member' + roomId + '/' + memberId;

    return this.http.delete<Boolean>(url,{});

  }

  makeAdmin(roomId?:string,memberId?:string):Observable<MessageRoomMember>{
    
    const url = this.apiUrl + '/make-admin' + roomId + '/' + memberId;

    return this.http.post<MessageRoomMember>(url,{});

  }
  removeAdmin(roomId?:string , memberId?:string):Observable<MessageRoomMember>{
    
    const url = this.apiUrl + '/remove-admin' + roomId + '/' + memberId;

    return this.http.post<MessageRoomMember>(url,{});
    
  }
}
