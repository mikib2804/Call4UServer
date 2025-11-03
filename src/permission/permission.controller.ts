import { Controller, Get, Query, Param } from '@nestjs/common';

@Controller('users')
export class PermissionController {
  // Example 1: simple GET request
  @Get()
  getAllUsers() {
    return { message: 'Here are all users' };
  }

  // Example 2: GET request with a route param
  @Get(':id')
  getUserById(@Param('id') id: string) {
    return { message: `User with ID ${id}` };
  }

  // Example 3: GET request with query params
  // Example: /users/search?name=Michael
  @Get('search')
  searchUser(@Query('name') name: string) {
    return { message: `Searching for user with name: ${name}` };
  }
}
