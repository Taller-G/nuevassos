# nuevasooo

A production-ready TypeScript application built following **Clean Architecture** principles. This project demonstrates a browser-based user management system with proper separation of concerns across architectural layers.

## 🏗️ Architecture Overview

This project follows Clean Architecture (also known as Hexagonal Architecture or Ports & Adapters), which ensures:

- **Independence of frameworks**: The architecture doesn't depend on the existence of any library or framework.
- **Testability**: Business rules can be tested without UI, database, or external elements.
- **Independence of UI**: The UI can change easily without changing the rest of the system.
- **Independence of database**: Business rules are not bound to the database.
- **Independence of external agencies**: Business rules don't know anything about the outside world.

### Layer Structure

```
src/
├── domain/           → Enterprise Business Rules
├── application/      → Application Business Rules
├── infrastructure/   → Frameworks & Drivers
└── interfaces/       → Interface Adapters
```

### Layer Responsibilities

#### 🔵 Domain Layer (`src/domain/`)
The innermost layer containing enterprise-wide business rules.

**Contains:**
- **Entities**: Objects with identity and lifecycle (e.g., `User`)
- **Value Objects**: Immutable objects compared by value (e.g., `Email`, `UserId`)
- **Repository Interfaces**: Abstractions for data persistence (e.g., `UserRepository`)
- **Domain Services**: Business logic that doesn't belong to a single entity
- **Domain Exceptions**: Business rule violation errors

**Rules:**
- Zero external dependencies
- No imports from other layers
- Pure business logic only

#### 🟢 Application Layer (`src/application/`)
Contains application-specific business rules and orchestrates domain objects.

**Contains:**
- **Use Cases**: Single-purpose classes with `execute(dto)` method
- **DTOs**: Data Transfer Objects for input/output
- **Mappers**: Convert between domain entities and DTOs

**Rules:**
- Can only import from `domain/`
- Orchestrates, doesn't implement infrastructure
- Returns DTOs, never raw entities

#### 🟡 Infrastructure Layer (`src/infrastructure/`)
Implements interfaces defined in domain/application layers.

**Contains:**
- **Repository Implementations**: Concrete persistence (e.g., `LocalStorageUserRepository`)
- **External Service Adapters**: HTTP clients, database connections, etc.

**Rules:**
- Implements domain interfaces
- Can import from `domain/` and `application/`
- All I/O operations live here

#### 🔴 Interfaces Layer (`src/interfaces/`)
Entry points to the application.

**Contains:**
- **Controllers**: Handle input validation and response formatting
- **Views**: DOM manipulation and user interaction
- **Web Entry Point**: Application bootstrap and dependency injection

**Rules:**
- Can only import from `application/`
- Thin controllers: validate → call use case → format response
- No business logic

### Dependency Rule

Dependencies must ONLY point inward:

```
interfaces → application → domain
                ↑
infrastructure ─┘
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd nuevasooo

# Install dependencies
npm install
```

### Development

```bash
# Build the TypeScript files
npm run build

# Watch mode for development
npm run build:watch

# Start development server (requires build first)
npm run dev

# Or simply build and open dist/index.html in a browser
npm run build
open dist/index.html
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run build:watch` | Compile in watch mode |
| `npm run start` | Run the compiled application |
| `npm run dev` | Watch mode + live server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues automatically |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run typecheck` | Type-check without emitting |
| `npm run clean` | Remove dist directory |

## 📁 Project Structure

```
nuevasooo/
├── src/
│   ├── domain/
│   │   ├── entities/
│   │   │   └── User.ts
│   │   ├── value-objects/
│   │   │   ├── Email.ts
│   │   │   └── UserId.ts
│   │   ├── repositories/
│   │   │   └── UserRepository.ts
│   │   ├── services/
│   │   │   └── UserDomainService.ts
│   │   ├── exceptions/
│   │   │   └── DomainException.ts
│   │   └── index.ts
│   │
│   ├── application/
│   │   ├── dtos/
│   │   │   └── UserDTO.ts
│   │   ├── mappers/
│   │   │   └── UserMapper.ts
│   │   ├── use-cases/
│   │   │   ├── CreateUserUseCase.ts
│   │   │   ├── GetUserUseCase.ts
│   │   │   ├── ListUsersUseCase.ts
│   │   │   ├── UpdateUserUseCase.ts
│   │   │   └── DeleteUserUseCase.ts
│   │   └── index.ts
│   │
│   ├── infrastructure/
│   │   ├── repositories/
│   │   │   ├── InMemoryUserRepository.ts
│   │   │   └── LocalStorageUserRepository.ts
│   │   └── index.ts
│   │
│   └── interfaces/
│       ├── web/
│       │   ├── controllers/
│       │   │   └── UserController.ts
│       │   ├── views/
│       │   │   └── AppView.ts
│       │   ├── styles/
│       │   │   └── main.css
│       │   └── index.ts
│       └── index.ts
│
├── dist/
│   └── index.html
│
├── package.json
├── tsconfig.json
├── .eslintrc.json
├── .prettierrc
├── .gitignore
├── CLAUDE.md
├── architecture.json
└── README.md
```

## 🧪 Testing

The clean architecture makes testing straightforward:

```typescript
// Example: Testing a use case with a mock repository
const mockRepository = {
  save: jest.fn(),
  existsByEmail: jest.fn().mockResolvedValue(false),
  // ... other methods
};

const useCase = new CreateUserUseCase(mockRepository);
const result = await useCase.execute({ name: 'John', email: 'john@example.com' });
```

## 🔧 Configuration

### TypeScript Configuration

The `tsconfig.json` includes:
- Strict type checking enabled
- Path aliases for clean imports (`@domain/*`, `@application/*`, etc.)
- ES2022 target with ESM modules

### ESLint Configuration

The `.eslintrc.json` includes:
- TypeScript-specific rules
- Import ordering enforcement
- **Layer boundary enforcement** - prevents imports that violate clean architecture

## 📝 Code Examples

### Creating a new entity

```typescript
// domain/entities/Product.ts
import type { ProductId } from '../value-objects/ProductId.js';
import type { Money } from '../value-objects/Money.js';

export class Product {
  private constructor(
    private readonly _id: ProductId,
    private _name: string,
    private _price: Money
  ) {}

  static create(id: ProductId, name: string, price: Money): Product {
    return new Product(id, name, price);
  }

  // ... getters and business methods
}
```

### Creating a new use case

```typescript
// application/use-cases/GetProductUseCase.ts
import type { ProductRepository } from '../../domain/repositories/ProductRepository.js';
import type { GetProductDTO, ProductOutputDTO } from '../dtos/ProductDTO.js';

export class GetProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(dto: GetProductDTO): Promise<ProductOutputDTO> {
    // Implementation
  }
}
```

## 📄 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Ensure your code follows the clean architecture principles
4. Run linting and type checks (`npm run lint && npm run typecheck`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request
