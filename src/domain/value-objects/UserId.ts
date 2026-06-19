/**
 * UserId value object - represents a unique identifier for a User.
 * Value objects are immutable and compared by value.
 */
export class UserId {
  private constructor(private readonly _value: string) {
    this.validate(_value);
  }

  static create(value: string): UserId {
    return new UserId(value);
  }

  static generate(): UserId {
    const timestamp = Date.now().toString(36);
    const randomPart = Math.random().toString(36).substring(2, 15);
    return new UserId(`${timestamp}-${randomPart}`);
  }

  get value(): string {
    return this._value;
  }

  equals(other: UserId): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new Error('UserId cannot be empty');
    }
  }
}
