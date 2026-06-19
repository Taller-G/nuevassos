/**
 * Email value object - represents a valid email address.
 * Value objects are immutable and compared by value.
 */
export class Email {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  private constructor(private readonly _value: string) {
    this.validate(_value);
  }

  static create(value: string): Email {
    return new Email(value.toLowerCase().trim());
  }

  get value(): string {
    return this._value;
  }

  get domain(): string {
    const parts = this._value.split('@');
    return parts[1] ?? '';
  }

  get localPart(): string {
    const parts = this._value.split('@');
    return parts[0] ?? '';
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new Error('Email cannot be empty');
    }
    if (!Email.EMAIL_REGEX.test(value)) {
      throw new Error('Invalid email format');
    }
  }
}
