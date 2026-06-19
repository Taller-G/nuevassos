import { DuplicateEntityException } from '../../domain/exceptions/DomainException.js';
import type { UserRepository } from '../../domain/repositories/UserRepository.js';
import { Email } from '../../domain/value-objects/Email.js';

import type { CreateUserDTO, UserOutputDTO } from '../dtos/UserDTO.js';
import { UserMapper } from '../mappers/UserMapper.js';

/**
 * Use case for creating a new user.
 * Each use case has a single responsibility and an execute method.
 */
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  /**
   * Execute the use case to create a new user.
   * @param dto - The input data for creating a user
   * @returns The created user as an output DTO
   * @throws DuplicateEntityException if email already exists
   */
  async execute(dto: CreateUserDTO): Promise<UserOutputDTO> {
    // Check if email already exists
    const email = Email.create(dto.email);
    const existingUser = await this.userRepository.existsByEmail(email);

    if (existingUser) {
      throw new DuplicateEntityException('User', 'email', dto.email);
    }

    // Create the user entity
    const user = UserMapper.toDomain(dto.name, dto.email);

    // Persist the user
    await this.userRepository.save(user);

    // Return the DTO
    return UserMapper.toDTO(user);
  }
}
