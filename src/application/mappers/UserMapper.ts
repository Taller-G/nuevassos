import { User } from '../../domain/entities/User.js';
import { Email } from '../../domain/value-objects/Email.js';
import { UserId } from '../../domain/value-objects/UserId.js';

import type { UserOutputDTO } from '../dtos/UserDTO.js';

/**
 * Mapper for converting between User domain entity and DTOs.
 */
export class UserMapper {
  /**
   * Convert a User entity to an output DTO.
   */
  static toDTO(user: User): UserOutputDTO {
    return {
      id: user.id.value,
      name: user.name,
      email: user.email.value,
      createdAt: user.createdAt.toISOString(),
    };
  }

  /**
   * Convert multiple User entities to output DTOs.
   */
  static toDTOList(users: User[]): UserOutputDTO[] {
    return users.map((user) => UserMapper.toDTO(user));
  }

  /**
   * Create a new User entity from raw input data.
   */
  static toDomain(name: string, email: string): User {
    const userId = UserId.generate();
    const emailVO = Email.create(email);
    return User.create(userId, name, emailVO);
  }

  /**
   * Reconstitute a User entity from persistence data.
   */
  static fromPersistence(
    id: string,
    name: string,
    email: string,
    createdAt: Date
  ): User {
    const userId = UserId.create(id);
    const emailVO = Email.create(email);
    return User.reconstitute(userId, name, emailVO, createdAt);
  }
}
