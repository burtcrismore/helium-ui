## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

Check the installed Astro version before applying documentation guidance.

# Helium UI Guidelines

## Architecture

- Inspect existing code and conventions before proposing changes.
- Reuse established components, design tokens, Sass utilities, and patterns.
- Prefer simple, maintainable solutions over unnecessary abstractions.
- Do not introduce new dependencies or change existing architecture without approval.

## Code Quality

- Write clean, readable, and maintainable code.
- Follow existing naming conventions and formatting.
- Avoid duplicate code, unnecessary complexity, and overengineering.
- Use native Astro, HTML, JavaScript, and SCSS features where appropriate.
- Follow existing SCSS architecture, including established variables, mixins, functions, and nesting conventions.
- Preserve accessibility and responsive behavior.

## Approval & Workflow

- Review relevant existing code before suggesting changes.
- Explain the proposed approach and any significant tradeoffs.
- Wait for explicit approval before modifying files.
- Make only the approved changes; avoid unrelated refactoring.
- Do not commit, push, or deploy without explicit approval.
- Summarize changes and validation results for review.

## Testing & Validation

- Run relevant existing project checks after making changes.
- Verify that changes don't break existing functionality.
- Check components for accessibility and responsive behavior where applicable.
- Report any errors, warnings, or tests that couldn't be completed.
- Never claim code has been tested unless the checks were actually performed.