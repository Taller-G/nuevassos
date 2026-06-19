import { UserMapper } from '../../application/mappers/UserMapper.js';
import type { User } from '../../domain/entities/User.js';
import type { UserRepository } from '../../domain/repositories/UserRepository.js';
import type { Email } from '../../domain/value-objects/Email.js';
import type { UserId } from '../../domain/value-objects/UserId.js';

/**
 * Persisted user data structure for storage.
 */
interface PersistedUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

/**
 * In-memory implementation of UserRepository.
 * Useful for development, testing, and browser-based applications.
 */
export class InMemoryUserRepository implements UserRepository {
  private users: Map<string, PersistedUser> = new Map();

  async findById(id: UserId): Promise<User | null> {
    const data = this.users.get(id.value);
    if (!data) {
      return null;
    }
    return this.toDomain(data);
  }

  async findByEmail(email: Email): Promise<User | null> {
    for (const data of this.users.values()) {
      if (data.email.toLowerCase() === email.value.toLowerCase()) {
        return this.toDomain(data);
      }
    }
    return null;
  }

  async findAll(): Promise<User[]> {
    const users: User[] = [];
    for (const data of this.users.values()) {
      users.push(this.toDomain(data));
    }
    return users;
  }

  async save(user: User): Promise<void> {
    const data: PersistedUser = {
      id: user.id.value,
      name: user.name,
      email: user.email.value,
      createdAt: user.createdAt.toISOString(),
    };
    this.users.set(user.id.value, data);
  }

  async delete(id: UserId): Promise<void> {
    this.users.delete(id.value);
  }

  async existsByEmail(email: Email): Promise<boolean> {
    for (const data of this.users.values()) {
      if (data.email.toLowerCase() === email.value.toLowerCase()) {
        return true;
      }
    }
    return false;
  }

  /**
   * Convert persisted data to domain entity.
   */
  private toDomain(data: PersistedUser): User {
    return UserMapper.fromPersistence(
      data.id,
      data.name,
      data.email,
      new Date(data.createdAt)
    );
  }

  /**
   * Clear all data (useful for testing).
   */
  clear(): void {
    this.users.clear();
  }

  /**
   * Get the count of stored users.
   */
  count(): number {
    return this.users.size;
  }
}
