/**
 * Base class for all domain exceptions.
 * Domain exceptions represent business rule violations.
 */
export class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainException';
    Object.setPrototypeOf(this, DomainException.prototype);
  }
}

/**
 * Exception thrown when an entity is not found.
 */
export class EntityNotFoundException extends DomainException {
  constructor(entityName: string, identifier: string) {
    super(`${entityName} with identifier '${identifier}' was not found`);
    this.name = 'EntityNotFoundException';
    Object.setPrototypeOf(this, EntityNotFoundException.prototype);
  }
}

/**
 * Exception thrown when a duplicate entity is detected.
 */
export class DuplicateEntityException extends DomainException {
  constructor(entityName: string, field: string, value: string) {
    super(`${entityName} with ${field} '${value}' already exists`);
    this.name = 'DuplicateEntityException';
    Object.setPrototypeOf(this, DuplicateEntityException.prototype);
  }
}

/**
 * Exception thrown when a business rule is violated.
 */
export class BusinessRuleViolationException extends DomainException {
  constructor(rule: string) {
    super(`Business rule violation: ${rule}`);
    this.name = 'BusinessRuleViolationException';
    Object.setPrototypeOf(this, BusinessRuleViolationException.prototype);
  }
}
