# Trading App Lab

A React Native and TypeScript learning lab for understanding how trading applications work on Android and iOS. The project will use Alpaca as its API provider and serve as a practical environment for developing mobile engineering skills throughout the full application lifecycle.

## Project goals

The following are learning goals and planned architectural choices. They do not describe completed capabilities.

- **Mobile architecture and lifecycle:** Design and implement Android and iOS applications, covering development, testing, debugging, builds, release preparation, and maintenance.
- **React Native fundamentals:** Understand core principles, component composition, React's virtual tree and reconciliation, and how rendering translates to native UI.
- **JavaScript and TypeScript:** Strengthen knowledge of types, asynchronous programming, promises, async/await, ES6 and ES10 language features, and JSX.
- **Mobile libraries:** Gain practical experience with networking, asynchronous workflows, image loading, and other common mobile application needs.
- **Application structure:** Practice code reuse, state management, and routing architecture within React Native.
- **Consistent design:** Build a shared design system with Shopify Restyle so screens across all features follow the same visual standards.
- **Performance:** Learn to profile and optimize rendering, manage memory, and reduce startup and data-loading times.
- **Trading workflows:** Explore capabilities such as market data, portfolio tracking, and order management through the planned Alpaca integration.

## Architecture

The application combines **Clean Architecture** boundaries with **feature-based code organization**. Features group code by capability, while the layers inside each feature separate business contracts, external integrations, and UI behavior.

### Application areas

```text
src/
├── app/
│   ├── config/
│   ├── dependencies/
│   └── navigation/
├── features/
│   ├── Account/
│   ├── Auth/
│   ├── Market/
│   ├── Orders/
│   └── Portfolio/
└── shared/
    ├── infrastructure/
    │   └── http/
    └── ui/
        ├── components/
        └── theme/
```

| Area | Responsibility |
| --- | --- |
| `app/config` | Read and validate configuration for external services. |
| `app/dependencies` | Create concrete clients and repositories, configure credentials and base URLs, and connect dependencies. |
| `app/navigation` | Compose feature routes, authentication guards, and the main tab navigator. |
| `features` | Group code by capability. Each feature owns its domain, data, and presentation layers as needed. |
| `shared/infrastructure` | Provide reusable technical implementations and abstractions, such as the HTTP client and HTTP errors. |
| `shared/ui` | Provide reusable components, forms, theme tokens, and visual variants used across features. |

The application entry point, `src/index.tsx`, composes providers and supplies application dependencies to features. Feature-specific behavior stays within its feature; shared code has no knowledge of individual features or application composition.

### Layers inside a feature

The following is a folder convention. Create folders when a feature needs them; empty folders are not required. For example, Account currently has domain and data layers, while its presentation queries are still pending.

```text
features/<Feature>/
├── domain/
│   ├── models/
│   ├── repositories/
│   └── useCases/
├── data/
│   ├── dtos/
│   ├── mappers/
│   └── repositories/
└── presentation/
    ├── screens/
    ├── containers/
    ├── components/
    ├── hooks/
    ├── context/
    ├── queries/
    ├── mutations/
    └── navigation/
```

| Layer / folder | Responsibility |
| --- | --- |
| `domain/models` | Application-owned data structures, such as `Account`, independent of API payload formats. |
| `domain/repositories` | Interfaces describing the data operations the feature needs, such as `AccountRepository`. |
| `domain/useCases` | Business operations and rules that coordinate domain behavior when needed. No dedicated use cases have been introduced yet. |
| `data/dtos` | External API request and response structures, preserving provider field names and types. |
| `data/mappers` | Convert external data into domain models and application input into request DTOs where needed. Validate and normalize mapped values. |
| `data/repositories` | Implement domain repository interfaces using injected HTTP clients or SDKs. |
| `presentation/screens` | Screen entry points rendered by navigation. |
| `presentation/containers` | Coordinate UI, asynchronous actions, loading states, and errors. |
| `presentation/components` | UI components specific to the feature. |
| `presentation/hooks` | Reusable React logic specific to the feature. |
| `presentation/context` | Providers and hooks that expose state and actions to a component tree. |
| `presentation/queries` | TanStack Query options for retrieving and caching server data. |
| `presentation/mutations` | TanStack Query mutation options for asynchronous actions. |
| `presentation/navigation` | Feature-owned routes and screen-specific options. |

### Dependency direction

Arrows mean **imports or depends on**, rather than the order in which functions execute:

```text
Between application areas:
app → features → shared
app → shared

Inside a feature:
presentation → domain
data → domain
presentation → shared/ui
data → shared/infrastructure
```

- **App** knows the concrete implementations and connects them at the composition boundary.
- **Presentation** depends on domain contracts and receives dependencies through arguments or props. It does not import concrete data implementations or `app` modules.
- **Data** implements domain contracts and uses shared infrastructure. It does not import presentation or application composition code.
- **Domain** stays independent of data, presentation, React Native, SDKs, HTTP, and styling.
- **Shared** does not import features or app modules.

For example, `app/dependencies/account.ts` creates an `AlpacaAccountRepository` with a configured HTTP client and exports it as `AccountRepository`. Presentation can accept that interface while the app supplies the concrete instance. Receiving an object from the app does not create an import dependency back to the app.

Configuration follows the same direction. Neither features nor shared code may import configuration from `app/config`. Choose its owner according to how it is used:

- Keep application-specific configuration in `app` and inject the values into the feature or shared service that needs them. For example, the app supplies API credentials and base URLs when constructing HTTP clients.
- Keep reusable defaults in `shared` when they belong to a shared utility, such as default currency, locale, or date formatting settings. Features and app code can then use that utility directly.

Moving defaults into `shared` transfers ownership of those values to `shared`; it does not allow shared code to read them from `app`. A shared formatter that accepts options also remains independent of `app`, even when the app supplies those options.

### Design patterns used

Clean Architecture describes the dependency boundaries, and feature-based organization describes how capabilities are grouped. The following patterns support that architecture:

| Pattern | Purpose | Current example |
| --- | --- | --- |
| **Repository** | Define data operations independently of their implementation. | `AccountRepository` / `AlpacaAccountRepository` and `AuthRepository` / `Auth0AuthRepository`. |
| **Dependency Injection** | Supply dependencies from outside a class or component. | HTTP client injected into `AlpacaAccountRepository`; repository passed to `AuthProvider` through props. |
| **Adapter** | Make an external library satisfy an application interface. | `AxiosHttpRequest` wraps Axios; `Auth0AuthRepository` wraps the Auth0 SDK. |
| **DTO and Mapper** | Separate external payload formats from application models. | `AlpacaAccountDto` is converted into `Account` by `mapAlpacaAccount`. |
| **Provider / Context** | Share state and actions through a React component tree. | `AuthProvider` and `useAuth`. |
| **Container Component** | Coordinate presentation behavior and asynchronous actions. | `LoginContainer` connects authentication actions to loading state and UI. |
| **Composition Root** | Centralize creation and wiring of dependencies. | `app/dependencies` constructs clients and repositories; `src/index.tsx` supplies providers. |

### When to use interfaces and types

Use `interface` for object contracts: domain models, repository contracts, request parameters, and API DTOs. This makes named object structures easy to recognize and allows related contracts to extend one another with `extends`.

```ts
interface StockHistoryPoint {
  x: number;
  y: number;
}

interface MarketRepository {
  getHistory(request: StockHistoryRequest): Promise<StockHistoryPoint[]>;
}
```

Use `type` for unions, combinations, and types derived from existing definitions. Type aliases can express alternatives and transformations that interfaces cannot directly represent.

```ts
type SortOrder = 'asc' | 'desc';

type AlpacaBar = AlpacaHistoricalBarsDto['bars'][number];
```

Use `interface` to describe the fields or methods an object must provide. Use `type` to express allowed alternatives or derive a type from another definition.

### Alpaca DTOs and mapping

The account integration represents Alpaca responses with `AlpacaAccountDto` in the data layer. `mapAlpacaAccount` converts the response into the domain's `Account` model, including monetary strings into finite numbers. Invalid monetary values cause an error identifying the affected field.

This boundary keeps API-specific field names and response formats out of business logic and UI components. Mappers are stateless functions. Money formatting belongs in the UI; the shared formatter is still planned.

`AlpacaAccountRepository` retrieves the account through the injected HTTP abstraction and returns the mapped model. Its authenticated client and repository instance are wired in `app/dependencies`. Account query options and screen integration are still pending.

### Authentication

Authentication is integrated through the Auth0 native SDK using **OAuth 2.0 Authorization Code Flow with PKCE (Proof Key for Code Exchange)**. `Auth0AuthRepository` implements the domain contract, while `AuthProvider` exposes session restoration, sign-in, sign-out, and session status to presentation code. `app/dependencies` creates the configured SDK and repository instances.

### Navigation and feature ownership

Navigation uses **React Navigation's static API**. The application layer composes feature routes and applies authentication guards:

- **Public group:** The login screen, whose action opens Auth0's hosted login/sign-up flow, available when signed out.
- **Private group:** A bottom tab navigator with Market, Orders, and Portfolio, available when signed in.
- **Session restoration:** A loading view appears before navigation mounts while authentication state is being restored.

Authentication hooks read session status from the presentation provider. When that status changes, the root navigator conditionally exposes the appropriate group. The navigator consumes authentication state without importing the Auth0 SDK directly.

The navigation structure is:

```text
src/
  app/navigation/
    RootNavigator.tsx
    PrivateTabs.tsx
  features/
    Auth/presentation/navigation/routes.ts
    Market/presentation/navigation/routes.ts
    Orders/presentation/navigation/routes.ts
    Portfolio/presentation/navigation/routes.ts
```

Each feature owns its screen route definitions and screen-specific options under `presentation/navigation`. The root navigator and bottom tab composition live in `app/navigation` because they determine which features the application includes and how users access them. Add a feature-owned nested navigator when independent navigation history or behavior is needed.

Reusable navigation UI, such as tab icons, can use `shared/ui`. Domain and data layers stay independent of navigation.

### Shared design system with Shopify Restyle

The application uses **Shopify Restyle** as the foundation for consistent styling across Android and iOS. The shared design system includes:

- A central theme defining design tokens for colors, spacing, typography, border radii, and other shared visual values.
- Reusable UI components such as `Box`, `Text`, `Button`, and `Input` built around the shared theme.
- Defined component variants and states to keep appearance and behavior consistent across screens.
- Screens composed from shared tokens and components to preserve the application's design as new features are added.

The theme and reusable UI components live in `shared/ui`, accessible to all features. Feature-specific UI stays within its feature and follows the same design system. Domain and data layers stay independent of styling.
