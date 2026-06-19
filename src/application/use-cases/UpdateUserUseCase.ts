import { EntityNotFoundException } from '../../domain/exceptions/DomainException.js';
import type { UserRepository } from '../../domain/repositories/UserRepository.js';
import { UserId } from '../../domain/value-objects/UserId.js';

import type { UpdateUserDTO, UserOutputDTO } from '../dtos/UserDTO.js';
import { UserMapper } from '../mappers/UserMapper.js';

/**
 * Use case for updating an existing user.
 */
export class UpdateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  /**
   * Execute the use case to update a user.
   * @param dto - The input data for updating a user
   * @returns The updated user as an output DTO
   * @throws EntityNotFoundException if user is not found
   */
  async execute(dto: UpdateUserDTO): Promise<UserOutputDTO> {
    const userId = UserId.create(dto.id);
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new EntityNotFoundException('User', dto.id);
    }

    // Update name if provided
    if (dto.name !== undefined) {
      user.updateName(dto.name);
    }

    // Persist the changes
    await this.userRepository.save(user);

    return UserMapper.toDTO(user);
  }
}
