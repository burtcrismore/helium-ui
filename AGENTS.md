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
- Keep Helium framework functions, mixins and generators in `tools/` generic and configurable. Keep website branding and decorative treatments out of reusable component defaults.
- Keep website design independent of framework utility development. A website treatment alone does not justify a new framework utility.

## Code Quality

- Write clean, readable, and maintainable code.
- Follow existing naming conventions and formatting.
- Avoid duplicate code, unnecessary complexity, and overengineering.
- Use native Astro, HTML, JavaScript, and SCSS features where appropriate.
- Follow existing SCSS architecture, including established variables, mixins, functions, and nesting conventions.
- Preserve accessibility and responsive behavior.
- Place each prop on a separate line when an Astro component has multiple props.
- Preserve existing indentation, whitespace, and section commenting conventions.
- Reference existing files for formatting conventions before creating new files.

## Stylesheet Architecture

- Keep website styles in `site/src/styles/`. Reuse the stylesheet that owns the responsibility. Name SCSS partials in lowercase kebab-case with a leading underscore.
- Use external SCSS only. Do not use Astro scoped styles, embedded `<style>` blocks (including `is:global`) or inline styles in components, layouts or pages.
- Load shared styles through `styles.scss`. Import selectively loaded partials in the corresponding Astro component, layout or page.

| Directory | Responsibility |
|---|---|
| `base/` | Settings, resets and document defaults |
| `tokens/` | Design values and semantic mappings |
| `helpers/` | Sass helpers and shared layout infrastructure |
| `content/` | Foundational text, links, images and tables |
| `structure/` | Layout and content structure such as ContentGrid and ContentBlock |
| `components/` | Independent components and their variants |
| `patterns/` | Reusable compositions of components and content. A page section alone does not qualify. |
| `regions/` | Website regions such as the header and footer |
| `themes/` | Shared, opt-in website design treatments loaded through the global stylesheet |
| `utilities/` | Focused, reusable styling utilities |
| `examples/` | Documentation example presentation |

Name theme classes by visual purpose, independent of the first page or component that uses them. Apply them explicitly and leave layout and spacing to the consumer. Keep these treatments distinct from light and dark modes and explicit inverse variants.

## Development Principles

- **HTML-first architecture.** Design around clean, semantic HTML and CSS. Astro provides reusable markup and property management, and the resulting HTML must remain usable independently of Astro.
- **Component independence.** Components must work independently of a particular parent component or layout. Avoid unnecessary wrappers, classes and dependencies. Follow BEM ownership conventions.
- **Styling ownership.** Consuming components may control placement, alignment and surrounding spacing. Changes to the visual styling or interaction states of foundation elements or other reusable components require explicit approval.
- **Documentation examples.** Display only the code necessary to demonstrate the component or feature. Include documentation-specific imports, layout wrappers and utilities only when relevant to the example.

## Styling Ownership and Contextual Overrides

- Define default styles at their source so reusable components provide a consistent foundation across implementations.
- Scope contextual overrides to the consuming component or pattern and respect the styling approval boundaries above.
- Avoid blanket resets that unnecessarily replace established default styles.
- Prefer stylesheet-based contextual overrides over introducing component props solely for styling adjustments.
- Use existing design tokens for both default styles and contextual overrides.

## Utility Conventions

- Introduce single-property or semantic utilities only for demonstrated, reusable needs. Generate only the variants and breakpoints those needs justify.
- Use utilities in moderation for readable HTML and simple layout composition. Keep cohesive styling in the owning stylesheet instead of assembling long utility lists.

## CSS Property Conventions

- Use traditional CSS properties for sizing, spacing, positioning,
  and borders.
- Reserve logical CSS properties for specific typography or
  writing-mode requirements.
- Do not introduce logical properties solely as modern
  alternatives to traditional properties.
- Obtain approval before introducing exceptions.

## Icon Conventions

- Prefer Font Awesome's native capabilities over custom CSS overrides.
- Allow icons to inherit font size and color unless an explicit size or color is required.
- Use sizing tokens through font-size when explicit Font Awesome icon sizing is required.
- Rely on Font Awesome's native SVG dimensions and sizing utilities. Do not override SVG width and height.
- Use fa-width-auto for icons alongside text when precise spacing is needed.
- Retain Font Awesome's default fixed-width canvas when consistent alignment or interchangeable icons are needed.
- Prefer native CSS layout techniques for icon alignment.
- Avoid unnecessary fixed dimensions and add icon wrappers only when they serve a specific styling, layout or behavioral purpose.
- Size interactive targets independently of the icon artwork. Use padding or explicit element dimensions where necessary to provide an appropriate interactive target.
- Provide accessible names for icon-only controls and hide decorative icons from assistive technology.
- Verify icon availability in the existing Font Awesome assets before use.
- Avoid global Font Awesome overrides and unnecessary icon abstractions.

## Production Assets

- Preserve existing SCSS and JavaScript import conventions.
- Maintain external, hashed stylesheets and selective component loading.
- Follow the existing asset naming conventions in astro.config.mjs. Use lowercase, kebab-case filenames for standalone component stylesheets.
- Preserve Lightning CSS, PurgeCSS and cache invalidation.
- Validate that required styles, including dynamically applied classes, survive production optimization.

## Design Tokens

- Treat Helium's design token system as the single source of truth for design values.
- Always use existing design tokens where applicable, including color, typography, spacing, sizing, radius, elevation, motion, and opacity.
- Use the established token() function when referencing design tokens in SCSS.
- Use spacing tokens for padding, margins and gaps.
- Use one shared sizing token family for icon artwork, interactive targets and other small UI elements.
- Use sizing tokens for explicit element dimensions, including width, height, and minimum and maximum dimensions.
- Use typography tokens for text sizing.
- Do not use spacing and sizing tokens interchangeably, even when their values match.
- Prefer natural element dimensions, padding and CSS layout over unnecessary explicit dimensions.
- Do not introduce hardcoded design values where an appropriate token exists.
- Do not introduce component-specific CSS custom properties.
- Do not introduce calc() expressions without explicit approval.
- Do not add, modify, or remove design tokens without explicit approval.
- If an appropriate token does not exist, stop and discuss the requirement before proposing a workaround.
- Respect the existing distinction between base and semantic tokens.
- Name semantic colors by purpose first. Follow `color-` with the role (`surface`, `content`, `border`, `action`, `brand` or `accent`), then any treatment and qualifiers, as in `color-surface-gradient-spectrum` and `color-accent-gradient-spectrum`.
- Preserve qualifier order, including `inverse` before `hover`. Select tokens by their intended role even when values match.

## Approval & Workflow

- Review relevant existing code before suggesting changes.
- Explain the proposed approach and any significant tradeoffs.
- Wait for explicit approval before modifying files.
- Obtain explicit approval before creating, relocating, renaming or removing stylesheets or directories. A visual change alone does not authorize these operations. Identify affected paths, ownership, rationale and import changes in the proposal.
- Make only the approved changes; avoid unrelated refactoring.
- Do not commit, push, or deploy without explicit approval.
- Summarize changes and validation results for review.

## Testing & Validation

- Run relevant existing project checks after making changes.
- Verify that changes don't break existing functionality.
- Check components for accessibility and responsive behavior where applicable.
- Report any errors, warnings, or tests that couldn't be completed.
- Never claim code has been tested unless the checks were actually performed.
- Run Astro validation commands from the `site/` directory.
- Run `npm run check` when validating Astro and TypeScript changes without generating a production build.
- Run `npm run build` to validate and generate the production site. This command includes TypeScript validation.
- Report any errors, warnings, or hints encountered during validation.
- Do not bypass type checking or suppress errors to achieve a successful build.
- Do not resolve unrelated validation issues without approval.