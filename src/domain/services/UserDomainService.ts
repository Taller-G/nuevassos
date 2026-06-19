import type { User } from '../entities/User.js';
import type { Email } from '../value-objects/Email.js';

/**
 * UserDomainService - contains domain logic that doesn't belong to a single entity.
 * Domain services are stateless and operate on domain objects.
 */
export class UserDomainService {
  /**
   * Check if a user can be updated with a new email.
   * This is a business rule that involves checking against existing users.
   */
  canUpdateEmail(currentUser: User, newEmail: Email, existingUsers: User[]): boolean {
    // User can keep their current email
    if (currentUser.email.equals(newEmail)) {
      return true;
    }

    // Check if email is already taken by another user
    const emailTaken = existingUsers.some(
      (user) => user.email.equals(newEmail) && !user.id.equals(currentUser.id)
    );

    return !emailTaken;
  }

  /**
   * Validate that a user meets the minimum requirements for activation.
   */
  isUserValid(user: User): boolean {
    return user.name.trim().length >= 2;
  }

  /**
   * Generate a display name for a user.
   */
  getDisplayName(user: User): string {
    const nameParts = user.name.trim().split(' ');
    if (nameParts.length > 1) {
      const firstName = nameParts[0] ?? '';
      const lastInitial = nameParts[nameParts.length - 1]?.charAt(0) ?? '';
      return `${firstName} ${lastInitial}.`;
    }
    return user.name;
  }
}
