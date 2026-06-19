import type { UserOutputDTO } from '../../../application/dtos/UserDTO.js';
import type { UserController } from '../controllers/UserController.js';

/**
 * AppView - handles DOM manipulation and user interactions.
 * This is the view layer that binds UI elements to controller actions.
 */
export class AppView {
  private userListElement: HTMLElement | null = null;
  private formElement: HTMLFormElement | null = null;
  private nameInput: HTMLInputElement | null = null;
  private emailInput: HTMLInputElement | null = null;
  private messageElement: HTMLElement | null = null;
  private userCountElement: HTMLElement | null = null;

  constructor(private readonly controller: UserController) {}

  /**
   * Initialize the view and bind event listeners.
   */
  initialize(): void {
    this.cacheElements();
    this.bindEvents();
    void this.refreshUserList();
  }

  /**
   * Cache DOM elements for later use.
   */
  private cacheElements(): void {
    this.userListElement = document.getElementById('user-list');
    this.formElement = document.getElementById('user-form') as HTMLFormElement;
    this.nameInput = document.getElementById('name-input') as HTMLInputElement;
    this.emailInput = document.getElementById('email-input') as HTMLInputElement;
    this.messageElement = document.getElementById('message');
    this.userCountElement = document.getElementById('user-count');
  }

  /**
   * Bind event listeners to DOM elements.
   */
  private bindEvents(): void {
    this.formElement?.addEventListener('submit', (e) => {
      e.preventDefault();
      void this.handleCreateUser();
    });

    this.userListElement?.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const userId = target.dataset['userId'];

      if (target.classList.contains('delete-btn') && userId) {
        void this.handleDeleteUser(userId);
      }
    });
  }

  /**
   * Handle user creation from form submission.
   */
  private async handleCreateUser(): Promise<void> {
    const name = this.nameInput?.value ?? '';
    const email = this.emailInput?.value ?? '';

    const result = await this.controller.createUser(name, email);

    if (result.success) {
      this.showMessage('User created successfully!', 'success');
      this.clearForm();
      await this.refreshUserList();
    } else {
      this.showMessage(result.error ?? 'Failed to create user', 'error');
    }
  }

  /**
   * Handle user deletion.
   */
  private async handleDeleteUser(userId: string): Promise<void> {
    const result = await this.controller.deleteUser(userId);

    if (result.success) {
      this.showMessage('User deleted successfully!', 'success');
      await this.refreshUserList();
    } else {
      this.showMessage(result.error ?? 'Failed to delete user', 'error');
    }
  }

  /**
   * Refresh the user list display.
   */
  private async refreshUserList(): Promise<void> {
    const result = await this.controller.listUsers();

    if (result.success && result.data) {
      this.renderUserList(result.data.users);
      this.updateUserCount(result.data.total);
    } else {
      this.showMessage(result.error ?? 'Failed to load users', 'error');
    }
  }

  /**
   * Render the list of users.
   */
  private renderUserList(users: UserOutputDTO[]): void {
    if (!this.userListElement) return;

    if (users.length === 0) {
      this.userListElement.innerHTML = `
        <div class="empty-state">
          <p>No users yet. Create your first user above!</p>
        </div>
      `;
      return;
    }

    const html = users
      .map(
        (user) => `
        <div class="user-card" data-user-id="${user.id}">
          <div class="user-info">
            <h3 class="user-name">${this.escapeHtml(user.name)}</h3>
            <p class="user-email">${this.escapeHtml(user.email)}</p>
            <p class="user-date">Created: ${this.formatDate(user.createdAt)}</p>
          </div>
          <div class="user-actions">
            <button class="delete-btn" data-user-id="${user.id}">Delete</button>
          </div>
        </div>
      `
      )
      .join('');

    this.userListElement.innerHTML = html;
  }

  /**
   * Update the user count display.
   */
  private updateUserCount(count: number): void {
    if (this.userCountElement) {
      this.userCountElement.textContent = `${count} user${count !== 1 ? 's' : ''}`;
    }
  }

  /**
   * Show a message to the user.
   */
  private showMessage(message: string, type: 'success' | 'error'): void {
    if (!this.messageElement) return;

    this.messageElement.textContent = message;
    this.messageElement.className = `message ${type}`;
    this.messageElement.style.display = 'block';

    setTimeout(() => {
      if (this.messageElement) {
        this.messageElement.style.display = 'none';
      }
    }, 3000);
  }

  /**
   * Clear the form inputs.
   */
  private clearForm(): void {
    if (this.nameInput) this.nameInput.value = '';
    if (this.emailInput) this.emailInput.value = '';
  }

  /**
   * Format a date string for display.
   */
  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  /**
   * Escape HTML to prevent XSS.
   */
  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
