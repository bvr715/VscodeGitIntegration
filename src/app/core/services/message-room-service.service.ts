import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { MessageRoom } from '../interface/message-room';

@Injectable({
  providedIn: 'root'
})
export class MessageRoomServiceService {

  private apiUrl = environment.apiUrl + environment.apiVersion + 'messagerooms';

  constructor( private http: HttpClient) { }

  findMessageRoomByMembers(members:string[]):Observable<MessageRoom>{

    const url = this.apiUrl + '/find-chat-room';

    const params = {
      members:members
    };
   
    return this.http.get<MessageRoom>(url,{params})
  
  }

createChatRoom(currentUsername:string , member:string[]):Observable<MessageRoom>{
  
  const url = this.apiUrl + '/create-chat-room';

  const params = new HttpParams().set('username',currentUsername)
                    .set('members',member.join(','));

                    return this.http.post(url, null, { params })
                 
 }

 findMessageRoomAtLeastOneContent(username: string): Observable<MessageRoom[]> {
  const url = this.apiUrl + '/find-chat-room-at-least-one-content/' + username;
  return this.http.get<MessageRoom[]>(url);
}




findById(roomId?: string): Observable<MessageRoom> {
  const url = this.apiUrl + '/' + roomId;
  return this.http.get<MessageRoom>(url);
}



updateGroupName(id?: string, name?: string) {
  const url = this.apiUrl + '/update-group-name/' + id;
  return this.http.post<MessageRoom>(url, name);
}


}
