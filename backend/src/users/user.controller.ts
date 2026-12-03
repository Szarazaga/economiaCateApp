import { Controller, Get, Post, Body, Put, Param } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}
    // GET /user
    @Get()
    //getUsers(){
      //  return this.userService.getUsers();
    //}

    // POST /user
    @Post()
    createUser(@Body() createUserDto: CreateUserDto){
        return { data: createUserDto, message: 'User created successfully'};
    }

    @Put(':id')
    updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto){
        return { 
            data: { id, ...updateUserDto},
            message: 'User updated successfully',
        };
    }
}
