import type {
  CreateUserDTO,
  UpdateUserDTO,
  UserListOutputDTO,
  UserOutputDTO,
} from '../../../application/dtos/UserDTO.js';
import type { CreateUserUseCase } from '../../../application/use-cases/CreateUserUseCase.js';
import type { DeleteUserUseCase } from '../../../application/use-cases/DeleteUserUseCase.js';
import type { GetUserUseCase } from '../../../application/use-cases/GetUserUseCase.js';
import type { ListUsersUseCase } from '../../../application/use-cases/ListUsersUseCase.js';
import type { UpdateUserUseCase } from '../../../application/use-cases/UpdateUserUseCase.js';

/**
 * Result type for controller operations.
 */
export interface ControllerResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * UserController - handles user-related UI interactions.
 * Controllers are thin: validate input → call use case → return result.
 */
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase
  ) {}

  /**
   * Create a new user.
   */
  async createUser(
    name: string,
    email: string
  ): Promise<ControllerResult<UserOutputDTO>> {
    // Input validation
    if (!name || name.trim().length === 0) {
      return { success: false, error: 'Name is required' };
    }
    if (!email || email.trim().length === 0) {
      return { success: false, error: 'Email is required' };
    }
    if (!this.isValidEmail(email)) {
      return { success: false, error: 'Invalid email format' };
    }

    try {
      const dto: CreateUserDTO = { name: name.trim(), email: email.trim() };
      const user = await this.createUserUseCase.execute(dto);
      return { success: true, data: user };
    } catch (error) {
      return { success: false, error: this.getErrorMessage(error) };
    }
  }

  /**
   * Get a user by ID.
   */
  async getUser(id: string): Promise<ControllerResult<UserOutputDTO>> {
    if (!id || id.trim().length === 0) {
      return { success: false, error: 'User ID is required' };
    }

    try {
      const user = await this.getUserUseCase.execute({ id });
      return { success: true, data: user };
    } catch (error) {
      return { success: false, error: this.getErrorMessage(error) };
    }
  }

  /**
   * List all users.
   */
  async listUsers(): Promise<ControllerResult<UserListOutputDTO>> {
    try {
      const result = await this.listUsersUseCase.execute();
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: this.getErrorMessage(error) };
    }
  }

  /**
   * Update a user.
   */
  async updateUser(
    id: string,
    name?: string
  ): Promise<ControllerResult<UserOutputDTO>> {
    if (!id || id.trim().length === 0) {
      return { success: false, error: 'User ID is required' };
    }

    try {
      const dto: UpdateUserDTO = { id, name: name?.trim() };
      const user = await this.updateUserUseCase.execute(dto);
      return { success: true, data: user };
    } catch (error) {
      return { success: false, error: this.getErrorMessage(error) };
    }
  }

  /**
   * Delete a user.
   */
  async deleteUser(id: string): Promise<ControllerResult<void>> {
    if (!id || id.trim().length === 0) {
      return { success: false, error: 'User ID is required' };
    }

    try {
      await this.deleteUserUseCase.execute({ id });
      return { success: true };
    } catch (error) {
      return { success: false, error: this.getErrorMessage(error) };
    }
  }

  /**
   * Basic email validation for input.
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Extract error message from unknown error type.
   */
  private getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }
    return 'An unexpected error occurred';
  }
}
