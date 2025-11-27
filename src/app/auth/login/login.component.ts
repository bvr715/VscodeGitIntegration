import { Component, OnInit } from '@angular/core';
import { User } from '../../core/interface/user';
import { UserService } from 'src/app/core/services/user.service';
import { error } from 'console';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  user:User={
    username: "",
    password: "",
  }

  constructor(private userService: UserService,private router:Router) { }

  ngOnInit(): void {
  }


  login(){

    if(!this.user.username || !this.user.password)return;

    this.user.username = this.user.username.trim()
    
    this.user.password = this.user.password.trim()

    this.userService.login(this.user).subscribe({
     
      next: (response:User)=>{
     
        console.log(response);
     
        this.userService.saveToLocalStorage(response);
     
        this.router.navigate(['/']);
     
      },
     
      error : (error:any) =>{
     
        console.log(error);
     
      }
    
    });
  }
}
