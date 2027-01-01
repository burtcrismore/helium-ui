# AI-assisted development with Helium UI

Helium gives designers, developers, and AI collaborators a shared reference for translating designs into independent websites. Each project owns its design tokens and component implementations. Changes to Helium leave existing sites untouched unless their owners choose to adopt them.

## Why start with a reference?

A Figma design can show how a button looks without specifying how it behaves. Should it submit a form, trigger an action, or navigate to another page? How will a screen reader announce it if only an icon is visible?

Helium's [Button implementation](../site/src/components/Button.astro) shows how to choose between a native button and a link, and how to retain an accessible label for an icon-only control. The [Button examples](../site/src/pages/components/button.astro) show the HTML and Astro side by side.

Starting from a validated implementation reduces the number of decisions an AI collaborator has to reconstruct from a prompt. It can preserve tested behavior across projects while leaving room for different visual identities. A shared reference also gives reviewers a familiar starting point for understanding what changed and why.

## Reuse, adapt, or create

Compare the design and interaction requirements with the project's existing components first. Then consult the relevant Helium source and examples. Identify what fits, what differs, and which decisions need discussion before implementation.

1. **Reuse** an implementation when its semantics, behavior, and dependencies fit the project.
2. **Adapt** it when the underlying behavior fits but the design differs. Start with project tokens for shared visual changes. Keep component adjustments focused on the remaining differences.
3. **Create** a solution when adapting an existing component would compromise the design, accessibility, or maintainability. Use Helium's HTML-first principles to guide new work.

For example, a different button color may need only a project token change. A control that opens a menu needs additional interaction and keyboard behavior. Discuss that gap before deciding how much of the button to reuse.

## Validate in the project

Check what the reference has actually been tested for. Verify the adopted solution against the design, including responsive layouts and interaction states. Check semantic HTML, accessible names, keyboard behavior, and the styles and scripts the component depends on. Run the project's relevant checks and report anything that remains unverified.

## Learn from real projects

Challenge a convention when it adds unnecessary work or makes the result harder to maintain. Explain the tradeoff and discuss alternatives. Keep site-specific choices local. Bring broadly useful improvements back to Helium for separate review.

Judge Helium by how much repeated explanation, implementation, and review it saves, including the time spent finding and adapting references. Look for fewer recurring defects, consistent behavior, and designs that retain their own identity. If a reference repeatedly takes more work to adapt than it saves, revisit it.
