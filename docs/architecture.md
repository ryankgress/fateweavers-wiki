# FateWeavers Wiki — Application Architecture

**Version:** 0.1  
**Status:** Initial architectural design

## 1. Architectural Goals

- Maintainable and reusable components.
- Separation of presentation, business logic, and data access.
- Type-safe domain models.
- Incremental feature development.
- Testable business logic and application behavior.
- Secure campaign isolation and authorization.
- Minimal unnecessary dependencies.

## 2. Architectural Approach

FateWeavers is a client-side single-page application built with React, TypeScript, and Vite.

The application uses a feature-based architecture with shared domain models and an independent data access layer.

### Presentation Layer

Responsible for React components, pages, navigation, styling, and user interaction.

### Application and Domain Layer

Responsible for domain models, business rules, permissions, validation, fictional date calculations, and application behavior.

### Data Access Layer

Responsible for retrieving and modifying application data through repository interfaces.

## 3. Source Organization

| Directory       | Responsibility                                |
| --------------- | --------------------------------------------- |
| `src/app/`      | Application layout, routing, and providers    |
| `src/assets/`   | Application-owned static assets               |
| `src/domain/`   | Shared domain models and business rules       |
| `src/features/` | Feature-specific components, pages, and hooks |
| `src/data/`     | Repository contracts and implementations      |
| `src/shared/`   | Reusable components, hooks, and utilities     |
| `src/styles/`   | Global styling and design tokens              |

Directories are introduced incrementally as needed.

## 4. Data Access

Repository interfaces define consistent asynchronous operations for accessing campaign resources.

The local prototype uses mock repository implementations and fictional data.

Production implementations integrate Firebase services.

React presentation components should not directly depend on Firestore queries or storage-specific data structures.

External data must be validated and converted into application domain models where appropriate.

## 5. Routing

React Router provides client-side routing.

Campaign-specific routes include a campaign identifier.

Article routes reference stable article identifiers.

Shared campaign layouts provide navigation and render nested pages through route outlets.

Routing supports direct navigation and browser history.

Production hosting must support single-page application route fallback.

## 6. State Management

- Component-local state uses React hooks.
- Shared application state may use React Context.
- Navigation state is represented through routes and URL parameters.
- Persistent data is accessed through repositories and data-fetching hooks.
- Derived information is calculated rather than unnecessarily duplicated.

Additional state management libraries are deferred until justified by application complexity.

## 7. Styling

Global CSS defines foundational typography, design tokens, and default element behavior.

CSS Modules provide locally scoped component styles.

Interfaces should support responsive layouts, keyboard navigation, visible focus indicators, and semantic HTML.

## 8. Backend Services

The planned backend uses:

- Firebase Authentication.
- Cloud Firestore.
- Firebase Cloud Storage.
- Trusted backend operations where required for sensitive or multi-resource changes.

The initial prototype does not require backend connectivity.

## 9. Security

Backend authorization is authoritative.

Permissions are determined through authenticated identity, campaign membership, roles, resource ownership, and visibility.

Shared and GM-only information must be separated where required to prevent unauthorized retrieval.

Private information must not be exposed through search, article references, revision history, timeline events, or aggregated contribution views.

Publishing private information must be atomic.

Markdown and other user-generated content must be rendered securely.

Mock permissions are for demonstration only and do not provide actual security.

## 10. Testing and Quality Assurance

The planned testing approach includes:

- Unit tests for domain logic and date calculations.
- Component tests for user interaction and rendering.
- Repository tests for data access behavior.
- Integration tests for important application workflows.
- Firebase security rule tests using the Emulator Suite.

ESLint, TypeScript validation, production builds, and automated tests will be incorporated into GitHub Actions.

## 11. Development Principles

- Implement features incrementally.
- Prefer simple solutions over speculative abstractions.
- Introduce dependencies only when justified.
- Keep production services separate from prototype fixtures.
- Document significant architectural decisions.
- Follow GitHub Flow and meaningful commit conventions.
- Never commit credentials, private campaign information, or unauthorized copyrighted assets.

## 12. Deferred Architectural Decisions

The following will be finalized during their respective implementation phases:

- Firestore collection structure.
- Real-time synchronization and caching.
- Detailed fantasy calendar representation.
- Article revision storage.
- Search indexing.
- Markdown editing and internal link conventions.
- Invitation and membership workflows.
- Deployment infrastructure.
