import type { Email } from '../value-objects/Email.js';
import type { UserId } from '../value-objects/UserId.js';

/**
 * User entity - represents a user in the system.
 * Entities have identity and lifecycle.
 */
export class User {
  private constructor(
    private readonly _id: UserId,
    private _name: string,
    private readonly _email: Email,
    private readonly _createdAt: Date
  ) {
    this.validateName(_name);
  }

  /**
   * Factory method to create a new User.
   */
  static create(id: UserId, name: string, email: Email): User {
    return new User(id, name, email, new Date());
  }

  /**
   * Factory method to reconstitute a User from persistence.
   */
  static reconstitute(id: UserId, name: string, email: Email, createdAt: Date): User {
    return new User(id, name, email, createdAt);
  }

  get id(): UserId {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get email(): Email {
    return this._email;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  /**
   * Update the user's name.
   */
  updateName(newName: string): void {
    this.validateName(newName);
    this._name = newName;
  }

  private validateName(name: string): void {
    if (!name || name.trim().length === 0) {
      throw new Error('User name cannot be empty');
    }
    if (name.length > 100) {
      throw new Error('User name cannot exceed 100 characters');
    }
  }
}
