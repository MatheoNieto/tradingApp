# Shared form components plan

Status: Deferred until the prerequisite work is complete. This plan does not authorize implementation yet.

Create reusable React Hook Form components with Zod validation for the shared presentation layer, then simplify the login UI to use them.

## Structure

```text
src/shared/ui/components/forms/
├── Form.tsx
├── inputs/
│   └── FormInput.tsx
├── constants/
│   └── validationMessages.ts
└── index.ts
```

## Implementation steps

1. Create a generic `Form` accepting a Zod schema, default values, a submission callback, and children. Configure React Hook Form and expose context through `FormProvider`. Provide validated submission to child controls.
2. Create `FormInput` using form context, `Controller`, and the shared `Input`. Handle field binding, labels, and validation messages. Keep the base `Input` independent of React Hook Form.
3. Extract reusable validation messages, such as required fields and invalid email addresses, into `validationMessages.ts`. Keep feature-specific messages within their feature.
4. Update the login schema to reference the shared validation messages.
5. Refactor `LoginContainer` to supply the schema, default values, and a local submission callback. Refactor `LoginForm` to define its layout with shared form inputs and remove duplicated field wiring.
6. Export the reusable form components through the shared UI entry point.
7. Run TypeScript and lint checks only.

## Boundaries

- Use existing dependencies; never install dependencies.
- Keep the implementation minimal.
- Do not add testing code or run the test suite.
- Keep submission local and limited to validation; no authentication, API, repository, or navigation integration.
- Keep login-specific schemas, layout, defaults, and submission behavior in `features/Auth/presentation`.
- Keep shared form infrastructure independent of feature logic and theme definitions.
- Report unrelated issues for approval before changing them.
