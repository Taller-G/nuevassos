// Entities
export { User } from './entities/User.js';

// Value Objects
export { UserId } from './value-objects/UserId.js';
export { Email } from './value-objects/Email.js';

// Repository Interfaces
export type { UserRepository } from './repositories/UserRepository.js';

// Domain Services
export { UserDomainService } from './services/UserDomainService.js';

// Exceptions
export {
  DomainException,
  EntityNotFoundException,
  DuplicateEntityException,
  BusinessRuleViolationException,
} from './exceptions/DomainException.js';
