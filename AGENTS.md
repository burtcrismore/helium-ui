# Helium UI Guidelines

## Project Knowledge

- Refer to [README.md](README.md) for Helium's purpose, design philosophy, and guiding principles.
- Consult [AI-assisted development](docs/ai-assisted-development.md) when planning project adoption, translating designs into components, or evaluating reuse and adaptation.
- Review relevant project knowledge, existing source code, and established conventions before recommending changes.
- Distinguish established decisions, current implementation details, and exploratory ideas. An existing implementation alone does not establish a permanent architectural requirement.
- Identify significant decisions worth preserving and recommend appropriate documentation updates.
- Recommend separating documentation when its scope, size, or frequency of use justifies doing so.
- Keep project knowledge discoverable and avoid duplication.

## Architecture and Development Principles

- **HTML-first architecture.** Design around semantic HTML and CSS. Astro provides reusable markup and property management. The resulting HTML must remain usable independently of Astro.
- **Component independence.** Components must work independently of a particular parent component or layout. Avoid unnecessary wrappers, classes, and dependencies. Follow BEM ownership conventions.
- **Framework independence.** Keep framework functions, mixins, and generators in `tools/` generic and configurable. Keep website branding and decorative treatments out of reusable component defaults.
- **Website development.** Keep website design independent of framework utility development. A website treatment alone does not justify a new framework utility.
- **Reuse.** Prefer established components, design tokens, Sass utilities, and patterns when they satisfy the requirements.
- **Simplicity.** Favor maintainable solutions that address demonstrated needs and avoid unnecessary abstractions.
- **Accessibility.** Preserve semantic structure, accessibility, and responsive behavior throughout development.
- **Documentation examples.** Display only the code necessary to demonstrate a component or feature. Include documentation-specific imports, layout wrappers, and utilities only when relevant to the example.

## Code Quality

- Write clean, readable, maintainable code and avoid unnecessary duplication.
- Use native Astro, HTML, JavaScript, and SCSS capabilities where appropriate.
- Follow established naming conventions, formatting, indentation, whitespace, and section commenting.
- Reference existing files for conventions before creating new files.
- Follow existing SCSS architecture, including established variables, mixins, functions, and nesting conventions.
- Place each prop on a separate line when an Astro component has multiple props.

## Stylesheet Architecture

- Keep website styles in `site/src/styles/`.
- Reuse the stylesheet that owns the responsibility.
- Name SCSS partials in lowercase kebab-case with a leading underscore.
- Use external SCSS only. Do not use Astro scoped styles, embedded `<style>` blocks (including `is:global`), or inline styles in components, layouts, or pages.
- Load shared styles through `styles.scss`.
- Import selectively loaded partials in the corresponding Astro component, layout, or page.

| Directory | Responsibility |
|---|---|
| `base/` | Settings, resets, and document defaults |
| `tokens/` | Design values and semantic mappings |
| `helpers/` | Sass helpers and shared layout infrastructure |
| `content/` | Foundational text, links, images, and tables |
| `structure/` | Layout and content structure such as ContentGrid and ContentBlock |
| `components/` | Independent components and their variants |
| `patterns/` | Reusable compositions of components and content. A page section alone does not qualify. |
| `regions/` | Website regions such as the header and footer |
| `themes/` | Shared, opt-in website design treatments loaded through the global stylesheet |
| `utilities/` | Focused, reusable styling utilities |
| `examples/` | Documentation example presentation |

### Themes

- Name theme classes by visual purpose, independent of the first page or component that uses them.
- Apply themes explicitly and leave layout and spacing to the consumer.
- Keep shared visual treatments distinct from light and dark modes and explicit inverse variants.

## Styling Ownership

- Define default styles at their source so reusable components provide a consistent foundation across implementations.
- Consuming components may control placement, alignment, and surrounding spacing.
- Scope contextual overrides to the consuming component or pattern.
- Prefer stylesheet-based contextual overrides over introducing component props solely for styling adjustments.
- Avoid blanket resets that unnecessarily replace established default styles.
- Use existing design tokens for default styles and contextual overrides.
- Obtain explicit approval before changing the visual styling or interaction states of foundation elements or other reusable components.

## Design Tokens

Treat Helium's design token system as the single source of truth for design values.

### Usage

- Use existing design tokens wherever applicable, including color, typography, spacing, sizing, radius, elevation, motion, and opacity.
- Use the established `token()` function when referencing design tokens in SCSS.
- Use spacing tokens for padding, margins, and gaps.
- Use sizing tokens for explicit element dimensions, including width, height, and minimum and maximum dimensions.
- Use one shared sizing token family for icon artwork, interactive targets, and other small UI elements.
- Use typography tokens for text sizing.
- Do not use spacing and sizing tokens interchangeably, even when their values match.
- Prefer natural element dimensions, padding, and CSS layout over unnecessary explicit dimensions.
- Do not introduce hardcoded design values where an appropriate token exists.
- Do not introduce component-specific CSS custom properties.
- Do not introduce `calc()` expressions without explicit approval.

### Management

- Respect the distinction between base and semantic tokens.
- Create tokens only for actual design requirements.
- Do not add, modify, or remove design tokens without explicit approval.
- If an appropriate token does not exist, stop and discuss the requirement before proposing a workaround.

### Semantic Colors

- Name semantic colors by usage first, following `color-{usage}[-{role}][-{qualifier}][-{prominence}][-{context}][-{state}]`.
- Include only necessary qualifiers and keep interaction states last, as in `color-action-content-primary-inverse-hover`.
- Use `content` for text and icons and `surface` for backgrounds and filled decorative surfaces.
- Use `accent` only as an expressive role within a usage category, as in `color-content-accent-ion`, `color-surface-accent-ion-subtle`, and `color-surface-accent-gradient-spectrum`.
- Keep expressive palettes distinct from functional and neutral palettes.
- Select tokens by their intended use, even when values match.

## Utility Conventions

- Introduce single-property or semantic utilities only for demonstrated, reusable needs.
- Generate only the variants and breakpoints those needs justify.
- Use utilities in moderation for readable HTML and simple layout composition.
- Keep cohesive styling in the owning stylesheet instead of assembling long utility lists.

## CSS Property Conventions

- Use traditional CSS properties for sizing, spacing, positioning, and borders.
- Reserve logical CSS properties for specific typography or writing-mode requirements.
- Do not introduce logical properties solely as modern alternatives to traditional properties.
- Obtain approval before introducing exceptions.

## Icon Conventions

- Prefer Font Awesome's native capabilities over custom CSS overrides.
- Allow icons to inherit font size and color unless an explicit size or color is required.
- Use sizing tokens through `font-size` when explicit icon sizing is required.
- Rely on Font Awesome's native SVG dimensions and sizing utilities. Do not override SVG width and height.
- Use `fa-width-auto` for icons alongside text when precise spacing is needed.
- Retain the default fixed-width canvas when consistent alignment or interchangeable icons are needed.
- Prefer native CSS layout techniques for icon alignment.
- Avoid unnecessary fixed dimensions and add icon wrappers only when they serve a specific styling, layout, or behavioral purpose.
- Size interactive targets independently of the icon artwork using appropriate padding or explicit element dimensions.
- Provide accessible names for icon-only controls and hide decorative icons from assistive technology.
- Verify icon availability in the existing Font Awesome assets before use.
- Avoid global Font Awesome overrides and unnecessary icon abstractions.

## Production Assets

- Preserve existing SCSS and JavaScript import conventions.
- Maintain external, hashed stylesheets and selective component loading.
- Follow the asset naming conventions in `astro.config.mjs`.
- Use lowercase, kebab-case filenames for standalone component stylesheets.
- Preserve Lightning CSS, PurgeCSS, and cache invalidation.
- Validate that required styles, including dynamically applied classes, survive production optimization.

## Development Environment

Run Astro development and validation commands from `site/`.

Start the development server in background mode.

```sh
astro dev --background
```

Manage the background server using the following commands.

```sh
astro dev stop
astro dev status
astro dev logs
```

## Documentation References

Full Astro documentation is available at https://docs.astro.build.

Check the installed Astro version before applying documentation guidance. Consult the relevant guides before working on related tasks.

- [Pages, dynamic routes, and middleware](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Framework components](https://docs.astro.build/en/guides/framework-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling and Tailwind](https://docs.astro.build/en/guides/styling/)
- [Internationalization](https://docs.astro.build/en/guides/internationalization/)

## Approval and Workflow

- Explain proposed changes, affected files, and significant tradeoffs before implementation.
- Obtain explicit approval before modifying files.
- Do not introduce dependencies or change existing architecture without explicit approval.
- Obtain explicit approval before creating, relocating, renaming, or removing stylesheets or directories. A visual change alone does not authorize these operations.
- Identify affected paths, ownership, rationale, and import changes when proposing stylesheet or directory operations.
- Make only approved changes and avoid unrelated refactoring.
- Do not commit, push, or deploy without explicit approval.

## Testing and Validation

- Run relevant existing project checks after making changes.
- Verify existing functionality, accessibility, and responsive behavior where applicable.
- Run `npm run check` to validate Astro and TypeScript changes without generating a production build.
- Run `npm run build` to validate and generate the production site. This command includes TypeScript validation.
- Do not bypass type checking or suppress errors to achieve a successful build.
- Do not resolve unrelated validation issues without approval.
- Summarize completed changes and validation results, including errors, warnings, hints, and checks that could not be completed.
- Never claim code has been tested unless the checks were actually performed.
