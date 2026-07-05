import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from './user.logger';
import type { createUserDto } from '../dto/create-user.dto';

interface User{
    id:number,
    name:string,
    email:string
}

@Injectable()
export class UserService {
    constructor (private readonly loggerService:LoggerService){}
    private users:User[]=[
        { id:1, name:"John", email:"john@emample.com"},
        { id:2, name:"Jane", email:"jane@example.com"},
        { id:3, name:"Hrit", email:"hrit@example.com"},
    ];

    findAllUsers(name:string=""){
        this.loggerService.log("Finding all users");

        const user=this.users.find((user)=>user.name.toLowerCase()===name.toLowerCase());

        if(!user){
            throw new NotFoundException("User not found");
        }

        return user;
    }

    findUserById(id:number){
        this.loggerService.log("Finding user by id");

        const user=this.users.find((user)=>user.id===id);

        if(!user){
            throw new NotFoundException("User Not Found");
        }

        return user;
    }

    createUser(dto:createUserDto){
        this.loggerService.log("Creating user");

        const newUser:User ={id:this.users.length+1, email:"", name:""};

        this.users.push(newUser);

        return newUser;
    }

    deleteUser(id:number){
        this.loggerService.log("Deleting user");

        const deleteUser:User[]=this.users.filter((user)=>user.id!==id);

        this.users=deleteUser;
        return this.users;
    }
}
