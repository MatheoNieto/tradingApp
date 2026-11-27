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

### Shared design system with Shopify Restyle

The application will use **Shopify Restyle** as the foundation for consistent styling across Android and iOS. The design system will include:

- A central theme defining design tokens for colors, spacing, typography, border radii, and other shared visual values.
- Reusable UI components such as text, buttons, inputs, and cards built around the shared theme.
- Defined component variants and states to keep appearance and behavior consistent across screens.
- Screens composed from shared tokens and components to preserve the application's design as new features are added.

The theme and reusable UI components will live in a shared presentation area accessible to all features. Feature-specific UI will remain within its feature and follow the same design system. Domain and data layers will remain independent of styling.

Shopify Restyle is a planned choice; the theme and component library have not yet been implemented. Networking, state management, navigation, and image-loading libraries will be selected as the corresponding features are developed.
