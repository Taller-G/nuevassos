import { UserMapper } from '../../application/mappers/UserMapper.js';
import type { User } from '../../domain/entities/User.js';
import type { UserRepository } from '../../domain/repositories/UserRepository.js';
import type { Email } from '../../domain/value-objects/Email.js';
import type { UserId } from '../../domain/value-objects/UserId.js';

/**
 * Persisted user data structure for localStorage.
 */
interface PersistedUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

/**
 * LocalStorage implementation of UserRepository.
 * Persists data to browser's localStorage.
 */
export class LocalStorageUserRepository implements UserRepository {
  private readonly storageKey = 'nuevasooo_users';

  async findById(id: UserId): Promise<User | null> {
    const users = this.loadUsers();
    const data = users.find((u) => u.id === id.value);
    if (!data) {
      return null;
    }
    return this.toDomain(data);
  }

  async findByEmail(email: Email): Promise<User | null> {
    const users = this.loadUsers();
    const data = users.find(
      (u) => u.email.toLowerCase() === email.value.toLowerCase()
    );
    if (!data) {
      return null;
    }
    return this.toDomain(data);
  }

  async findAll(): Promise<User[]> {
    const users = this.loadUsers();
    return users.map((data) => this.toDomain(data));
  }

  async save(user: User): Promise<void> {
    const users = this.loadUsers();
    const existingIndex = users.findIndex((u) => u.id === user.id.value);

    const data: PersistedUser = {
      id: user.id.value,
      name: user.name,
      email: user.email.value,
      createdAt: user.createdAt.toISOString(),
    };

    if (existingIndex >= 0) {
      users[existingIndex] = data;
    } else {
      users.push(data);
    }

    this.saveUsers(users);
  }

  async delete(id: UserId): Promise<void> {
    const users = this.loadUsers();
    const filteredUsers = users.filter((u) => u.id !== id.value);
    this.saveUsers(filteredUsers);
  }

  async existsByEmail(email: Email): Promise<boolean> {
    const users = this.loadUsers();
    return users.some(
      (u) => u.email.toLowerCase() === email.value.toLowerCase()
    );
  }

  /**
   * Load users from localStorage.
   */
  private loadUsers(): PersistedUser[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }
    const data = localStorage.getItem(this.storageKey);
    if (!data) {
      return [];
    }
    try {
      return JSON.parse(data) as PersistedUser[];
    } catch {
      return [];
    }
  }

  /**
   * Save users to localStorage.
   */
  private saveUsers(users: PersistedUser[]): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.setItem(this.storageKey, JSON.stringify(users));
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
   * Clear all data from localStorage.
   */
  clear(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.storageKey);
    }
  }
}
