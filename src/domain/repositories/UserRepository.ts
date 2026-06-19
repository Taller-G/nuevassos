import type { User } from '../entities/User.js';
import type { Email } from '../value-objects/Email.js';
import type { UserId } from '../value-objects/UserId.js';

/**
 * UserRepository interface - defines the contract for User persistence.
 * Repository interfaces belong in the domain layer.
 * Implementations belong in the infrastructure layer.
 */
export interface UserRepository {
  /**
   * Find a user by their unique identifier.
   */
  findById(id: UserId): Promise<User | null>;

  /**
   * Find a user by their email address.
   */
  findByEmail(email: Email): Promise<User | null>;

  /**
   * Get all users in the system.
   */
  findAll(): Promise<User[]>;

  /**
   * Persist a new user or update an existing one.
   */
  save(user: User): Promise<void>;

  /**
   * Remove a user from persistence.
   */
  delete(id: UserId): Promise<void>;

  /**
   * Check if a user with the given email exists.
   */
  existsByEmail(email: Email): Promise<boolean>;
}
