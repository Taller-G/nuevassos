import { EntityNotFoundException } from '../../domain/exceptions/DomainException.js';
import type { UserRepository } from '../../domain/repositories/UserRepository.js';
import { UserId } from '../../domain/value-objects/UserId.js';

import type { GetUserDTO } from '../dtos/UserDTO.js';

/**
 * Use case for deleting a user.
 */
export class DeleteUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  /**
   * Execute the use case to delete a user.
   * @param dto - The input data containing the user ID
   * @throws EntityNotFoundException if user is not found
   */
  async execute(dto: GetUserDTO): Promise<void> {
    const userId = UserId.create(dto.id);
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new EntityNotFoundException('User', dto.id);
    }

    await this.userRepository.delete(userId);
  }
}
