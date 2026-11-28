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

## Planned architecture

The application will combine **Clean Architecture** with **feature-based code organization**. Feature-based organization groups related capabilities together; Clean Architecture defines responsibilities and dependency boundaries within those features.

The dependency direction between application areas is:

```text
app → features → shared
```

The application composes features and connects their dependencies. Features use shared building blocks. Shared code does not import features or application composition code, and features do not import the application layer.

Each feature will separate:

- **Domain:** Application-owned models, business rules, use cases, and repository interfaces, independent of React Native and Alpaca.
- **Data:** API access, Alpaca request and response DTOs, mappers, and repository implementations that fulfill domain interfaces.
- **Presentation:** Screens, reusable UI components, hooks, and state management that expose use cases to the user.

Domain logic will remain independent of presentation and data implementations. Dependencies will be connected at the application composition boundary. Shared code will be extracted when it is useful across features.

### Alpaca DTOs and mapping

Alpaca payloads will be represented by explicit **Data Transfer Objects (DTOs)** in the data layer. Mappers will convert response DTOs into domain models and convert application input into request DTOs where needed.

This boundary will keep API-specific field names and response formats out of business logic and UI components, while providing a dedicated place to validate and normalize external data.

### Planned authentication

The application will use **OAuth 2.0 Authorization Code Flow with PKCE (Proof Key for Code Exchange)** as its authentication and authorization approach on Android and iOS. This flow is a planned implementation goal.

### Planned navigation and feature ownership

Navigation will use **React Navigation's static API**. The application layer will compose feature routes and apply authentication guards:

- **Public group:** Login and Register only, available when signed out.
- **Private group:** A bottom tab navigator with Market, Orders, and Portfolio, available when signed in.
- **Session restoration:** A loading view will appear before navigation mounts while authentication state is being restored.

Authentication hooks will read session status from a presentation provider. When that status changes, the root navigator will conditionally expose the appropriate group and remove the previous group's navigation history. The navigator will consume authentication state without importing the Auth0 SDK directly.

The planned structure is:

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

Each feature will own its screen route definitions and screen-specific options under `presentation/navigation`. The root navigator and bottom tab composition will live in `app/navigation` because they determine which features the application includes and how users access them. A feature will gain its own nested navigator only when it needs independent navigation history or behavior.

At the composition level, dependencies will flow from **app to features to shared**. Shared code will remain independent of feature implementations. Reusable navigation UI, such as headers and tab icons, may live in `shared/ui`; the root navigator will not. Domain and data layers will remain independent of navigation.

Presentation code will be split into containers, focused UI components, and hooks. Containers will coordinate screens, while hooks will connect to domain use cases and use TanStack Query for server state. Presentation will not import concrete data-layer implementations.

### Shared design system with Shopify Restyle

The application will use **Shopify Restyle** as the foundation for consistent styling across Android and iOS. The design system will include:

- A central theme defining design tokens for colors, spacing, typography, border radii, and other shared visual values.
- Reusable UI components such as text, buttons, inputs, and cards built around the shared theme.
- Defined component variants and states to keep appearance and behavior consistent across screens.
- Screens composed from shared tokens and components to preserve the application's design as new features are added.

The theme and reusable UI components will live in a shared presentation area accessible to all features. Feature-specific UI will remain within its feature and follow the same design system. Domain and data layers will remain independent of styling.

Shopify Restyle is a planned choice; the theme and component library have not yet been implemented. Additional library choices will be documented as the corresponding features are developed.
