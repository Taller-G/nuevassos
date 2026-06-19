import { CreateUserUseCase } from '../../application/use-cases/CreateUserUseCase.js';
import { DeleteUserUseCase } from '../../application/use-cases/DeleteUserUseCase.js';
import { GetUserUseCase } from '../../application/use-cases/GetUserUseCase.js';
import { ListUsersUseCase } from '../../application/use-cases/ListUsersUseCase.js';
import { UpdateUserUseCase } from '../../application/use-cases/UpdateUserUseCase.js';
import { LocalStorageUserRepository } from '../../infrastructure/repositories/LocalStorageUserRepository.js';

import { UserController } from './controllers/UserController.js';
import { AppView } from './views/AppView.js';

/**
 * Application entry point.
 * This is where dependency injection happens - we wire everything together.
 */
function bootstrap(): void {
  // Infrastructure layer - concrete implementations
  const userRepository = new LocalStorageUserRepository();

  // Application layer - use cases with injected dependencies
  const createUserUseCase = new CreateUserUseCase(userRepository);
  const getUserUseCase = new GetUserUseCase(userRepository);
  const listUsersUseCase = new ListUsersUseCase(userRepository);
  const updateUserUseCase = new UpdateUserUseCase(userRepository);
  const deleteUserUseCase = new DeleteUserUseCase(userRepository);

  // Interface layer - controller with injected use cases
  const userController = new UserController(
    createUserUseCase,
    getUserUseCase,
    listUsersUseCase,
    updateUserUseCase,
    deleteUserUseCase
  );

  // View layer - binds UI to controller
  const appView = new AppView(userController);

  // Initialize the application
  appView.initialize();
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
