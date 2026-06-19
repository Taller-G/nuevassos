/**
 * Input DTO for creating a new user.
 */
export interface CreateUserDTO {
  readonly name: string;
  readonly email: string;
}

/**
 * Input DTO for updating a user.
 */
export interface UpdateUserDTO {
  readonly id: string;
  readonly name?: string;
}

/**
 * Input DTO for getting a user by ID.
 */
export interface GetUserDTO {
  readonly id: string;
}

/**
 * Output DTO representing a user.
 */
export interface UserOutputDTO {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly createdAt: string;
}

/**
 * Output DTO for a list of users.
 */
export interface UserListOutputDTO {
  readonly users: UserOutputDTO[];
  readonly total: number;
}
