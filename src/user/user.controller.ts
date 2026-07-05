import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from '@nestjs/common';
import { createUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserService } from './user.service';
import { RoleGuard } from '../guards/role.guard';

interface User{
    id:number,
    name:string,
    email:string
}

@Controller('user')
export class UserController {
    constructor(private readonly userService:UserService){}
    @Get("all") //user/all
    getUsersAll(){
        return [
            { id:1, name:"Hrit Amatya" },
            { id:2, name:"Sam Hari" },
            { id:3, name:"Manual Johnson" }
        ]
    }

    // //Get/user
    // @Get()
    // getUsers(){
    //     return [
    //         { id:1, name:'John Doe'},
    //         { id:2, name: "Hrit Amatya"}
    //     ]
    // }

    @Get("/name")
    getUsers(@Query('name') name: string):any {
        return this.userService.findAllUsers(name);  
    }

    @Get(':id')
    GetUserById(@Param('id') id:number):any{
        return this.userService.findUserById(id);
    }

    @Post()
    createUser(@Body() body: createUserDto):any{
        return this.userService.createUser(body);
    }

    @Put(":id")
    updateUser(@Body() body: UpdateUserDto){
        return {data:UpdateUserDto, message:"User updated successfully"}
    }

    @Delete(":id")
    @UseGuards(RoleGuard)
    deleteUser(@Param('id') id:string):any{
        return this.userService.deleteUser(Number(id));
    }
}
