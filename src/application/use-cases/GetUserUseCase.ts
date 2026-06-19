import { EntityNotFoundException } from '../../domain/exceptions/DomainException.js';
import type { UserRepository } from '../../domain/repositories/UserRepository.js';
import { UserId } from '../../domain/value-objects/UserId.js';

import type { GetUserDTO, UserOutputDTO } from '../dtos/UserDTO.js';
import { UserMapper } from '../mappers/UserMapper.js';

/**
 * Use case for retrieving a user by ID.
 */
export class GetUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  /**
   * Execute the use case to get a user by ID.
   * @param dto - The input data containing the user ID
   * @returns The user as an output DTO
   * @throws EntityNotFoundException if user is not found
   */
  async execute(dto: GetUserDTO): Promise<UserOutputDTO> {
    const userId = UserId.create(dto.id);
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new EntityNotFoundException('User', dto.id);
    }

    return UserMapper.toDTO(user);
  }
}
