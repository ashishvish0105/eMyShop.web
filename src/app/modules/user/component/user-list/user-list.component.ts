import { Component, OnInit } from '@angular/core';
import { UserService } from '../../user.service';
import {
  IUserListApiResponseModel,
  IUserModel,
} from '../../../../interface/user/IUser.Model';
import { DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [DatePipe, RouterModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  UserList: IUserModel[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.GetUserListData().subscribe((res: any) => {
      if (res.isSuccess) {
        this.UserList = res.payLoad;
        console.log(res);
      }
    });
  }
}
