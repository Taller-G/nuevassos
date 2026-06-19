import type { UserRepository } from '../../domain/repositories/UserRepository.js';

import type { UserListOutputDTO } from '../dtos/UserDTO.js';
import { UserMapper } from '../mappers/UserMapper.js';

/**
 * Use case for listing all users.
 */
export class ListUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  /**
   * Execute the use case to list all users.
   * @returns A list of all users as output DTOs
   */
  async execute(): Promise<UserListOutputDTO> {
    const users = await this.userRepository.findAll();

    return {
      users: UserMapper.toDTOList(users),
      total: users.length,
    };
  }
}
