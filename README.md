# GGary

**A React and Svelte UI kit for tools, agents and operations.**

Try the [workspace pilot](examples/pilot/README.md) to review a proposed
change, update a group of nodes, recover from a failed update and edit access.
Run `npm run pilot:install` after installing the repository dependencies,
then `npm run pilot`. The pilot uses private packed dependencies.

GGary is a component library for building application interfaces. It provides
React 19 and Svelte 5 components with shared DOM contracts, design tokens and
core utilities. Some components use the shared core directly; interaction-heavy
components also build on Base UI for React and Bits UI for Svelte.

One component model. Two framework adapters. One visual language.

## Components

Components cover application interfaces, from basic controls to complex data views.

**Actions and inputs**
Button, ButtonGroup, Input, Select, Combobox, DatePicker, TimePicker, Checkbox, Switch, RadioGroup, Slider, FileDrop and more.

**Navigation and layout**
Tabs, Breadcrumbs, Nav, Pagination, Steps, Toolbar, Grid, Stack, Split, Rail, Shell and more.

**Overlays and feedback**
Dialog, Sheet, Popover, Tooltip, Toast, Menu, ContextMenu, Banner, EmptyState, Skeleton and more.

**Data and application UI**
DataGrid, Table, Kanban, Gantt, CommandPalette, Timeline, Tree, Calendar, Form, CodeBlock, Diff, Log, Queue and more.

See the components in the sandbox:

* React: `npm run dev` → `/react.html`
* Svelte: `npm run dev` → `/svelte.html`

Both demos use the same component library and theme.

## Design

GGary separates component behaviour from rendering and appearance.

The default palette separates a neutral canvas from raised surfaces. Buttons use
flat fills, selection tracks are recessed and overlays use shadows. Light and
dark modes share the same spacing rules.

* **Shared contracts.** Core utilities and DOM/state contracts keep presentation
  coherent across adapters. Backend ownership depends on the component.
* **Explicit DOM contracts.** Components expose `data-scope`, `data-part`, and state attributes. Styling does not depend on generated class names.
* **Token-based styling.** Components consume design tokens rather than hardcoded visual values.
* **Intent-based variants.** Component APIs describe what an action means, not how it should look.
* **CSS without shadow DOM.** Application styles, theming, and SSR remain straightforward.
* **Accessibility.** Keyboard interaction, focus management, forced-colour support, and reduced-motion behaviour are part of the implementation.

The architecture is designed to keep behaviour consistent across frameworks without hiding the underlying markup.

Use `<Button emphasis="subtle">Save</Button>` in React or Svelte for a secondary
action that stays visible on a neutral background. A toggle can also set
`aria-pressed` to show selection. Use `minimal` for actions that only need
a background on hover.

### Compact layout

Add `data-density="compact"` to `<html>` to tighten spacing across the page,
including menus and dialogs mounted in portals. Remove the attribute or set
it to `regular` to restore the default. This works with either colour mode.

| Measurement | Regular | Compact |
| --- | ---: | ---: |
| Medium control | 34 px | 32 px |
| Large control | 40 px | 38 px |
| Card padding | 20 px | 16 px |
| Section gap | 32 px | 24 px |
| Default DataGrid row | 36 px | 32 px |

Small controls stay at 28 px. Text sizes and corner radii stay the same.
Use the public `--gg-space-content`, `--gg-space-block` and `--gg-space-section`
tokens in custom layouts so they follow the density setting.

The docs start in compact mode on wide screens with a fine pointer. The
**Compact** toggle remembers your preference across the React and Svelte pages.

### Surfaces and interactions

Use `--gg-page` for the canvas and `--gg-surface` for working areas.
Use `--gg-surface-inset` behind cards, `--gg-surface-raised` for elevated
content and `--gg-surface-overlay` for floating panels. In the catalogue,
React and Svelte share `demoSurface(id)`. Transparent controls and tracks
default to the working surface.

Use `--gg-hover`, `--gg-pressed`, `--gg-selected` and `--gg-selected-hover`
for interactive rows. Keep disabled rows quiet and keyboard focus visible.
Kit scroll areas use thin native bars that gain contrast on hover or
keyboard focus. Add `data-gg-scroll` to an application's own overflow
container to opt in. The browser and OS control overlay scrollbar visibility.

For a toolbar or filter where the surrounding context already identifies a
control, keep its label and wrap the control in an element with
`data-gg-hide-label`. The label remains available to screen readers.
The utility covers ChipGroup, RadioGroup, CheckboxGroup, Select, Combobox,
Cascader, DatePicker, TimePicker and RangeSlider. For an Input without a
visible label, supply `aria-label` directly.

## Composition

Let each parent own the space between its direct children. Both adapters share
the following markup and defaults.

```jsx
<Panel>
  <Stack>
    <h3>Sender profile</h3>
    <p>These details appear on outgoing messages.</p>
  </Stack>
  <Stack>
    <Field label="Name"><Input /></Field>
    <Field label="Signature"><Input /></Field>
  </Stack>
  <Cluster>
    <Button emphasis="high">Save</Button>
    <Button>Cancel</Button>
  </Cluster>
</Panel>
```

| Default | Use | Public CSS variable |
| --- | --- | --- |
| 4px | Stack containing just a heading followed by a paragraph or small text | `--gg-space-caption` |
| 8px | Tight stack or cluster | `--gg-space-option` |
| 12px | Cluster, Section body and siblings in a padded Panel | `--gg-space-content` |
| 16px | Stack, Grid and Columns | `--gg-space-block` |
| 20px | Panel body inset | `--gg-space-group` |
| 32px | Loose Stack or adjacent sections outside a layout | `--gg-space-section` |

Use `gap="none"`, `gap="tight"` or `gap="loose"` to override a Stack.
Native headings, paragraphs and lists directly inside a Stack drop their
browser margins. Nested prose keeps its own spacing. Use `body="flush"`
on Panel for edge-to-edge tables.

For horizontal page navigation, use `<nav data-gg-nav>` with direct links or
buttons and `aria-current="page"` on the selected item. The theme handles
wrapping, rounded hover surfaces and focus. Routing stays in the application.

## Packages

| Package               | Purpose                                                      |
| --------------------- | ------------------------------------------------------------ |
| `@ggary/core`         | Framework-independent state machines and component contracts |
| `@ggary/react`        | React 19 components                                          |
| `@ggary/svelte`       | Svelte 5 components                                          |
| `@ggary/icons`        | Shared icon set and icon compiler                            |
| `@ggary/structure`    | Structural CSS shared across themes                          |
| `@ggary/theme-ggarry` | GGarry design tokens and component styles                    |

Use each framework's component examples for its native event/composition API.
The workspace packages are private development packages, not a published release
installation contract. See [Using GGary](docs/running.md).

## Try the components

```bash
git clone https://github.com/keshon/ggary.git
cd ggary
npm install
npm run dev
```

Open the URL printed by Vite, then `/react.html` or `/svelte.html`. The sandbox
contains paired examples for each component. See [Using GGary](docs/running.md)
for React/Svelte imports, theme setup and local package boundaries.

## Documentation

| Guide | Contents |
|---|---|
| [Using GGary](docs/running.md) | Workspace setup, component examples, themes and consumer constraints |
| [Architecture](docs/architecture.md) | Shared contracts, adapter backends, CSS layers and package boundaries |
| [Conventions](docs/conventions.md) | Development checks, component changes and candidate package verification |

## Project status

GGary is under active development.

The current repository contains the component implementations, shared core, React and Svelte adapters, theme, sandbox, and test infrastructure.

The focus is on keeping the two framework implementations consistent while preserving the native conventions of each framework.

## License

[MIT](LICENSE) © Innokentiy Sokolov (Señor Mega / Big M)
