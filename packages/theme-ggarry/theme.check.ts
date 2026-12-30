/**
 * GGarry's contrast promises.
 *
 * Written against the colours GGarry's component CSS actually paints with — the
 * coverage rule in @ggary/checks lists any it misses — and on the stacks
 * those colours actually sit on.
 */
import { LARGE, STEP, TEXT, defineThemeCheck, type Pair } from '@ggary/checks'

const pairs: Pair[] = [
  // The six series of a chart. A series is a MARK, not text: 3:1, and never
  // used for a label. They are told apart by hue AND by lightness, so they
  // survive colour blindness and a black-and-white print.
  { label: 'chart: series 1 on surface', fg: '--ggarry-chart-1', bg: ['--ggarry-bg-surface', '--ggarry-bg-canvas'], min: LARGE },
  { label: 'chart: series 2 on surface', fg: '--ggarry-chart-2', bg: ['--ggarry-bg-surface', '--ggarry-bg-canvas'], min: LARGE },
  { label: 'chart: series 3 on surface', fg: '--ggarry-chart-3', bg: ['--ggarry-bg-surface', '--ggarry-bg-canvas'], min: LARGE },
  { label: 'chart: series 4 on surface', fg: '--ggarry-chart-4', bg: ['--ggarry-bg-surface', '--ggarry-bg-canvas'], min: LARGE },
  { label: 'chart: series 5 on surface', fg: '--ggarry-chart-5', bg: ['--ggarry-bg-surface', '--ggarry-bg-canvas'], min: LARGE },
  { label: 'chart: series 6 on surface', fg: '--ggarry-chart-6', bg: ['--ggarry-bg-surface', '--ggarry-bg-canvas'], min: LARGE },

  // Body text on every surface a component stands on.
  { label: 'text: default on canvas', fg: '--ggarry-text-default', bg: ['--ggarry-bg-canvas'], min: TEXT },
  { label: 'text: default on surface', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'text: default on subtle', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'text: default on muted (chip)', fg: '--ggarry-text-default', bg: ['--ggarry-bg-muted'], min: TEXT },

  // Labels: select and chip-group labels are read, so the text threshold.
  { label: 'label: muted on surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'label: muted on canvas', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: TEXT },

  // A placeholder and an empty state are READ, so they take readable text and
  // owe the text threshold. The first gate run found both on subtle text
  // (2.56:1); subtle is now decoration only, as Instrument's faint step is.
  { label: 'placeholder: muted in trigger', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'empty state: muted on canvas', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: TEXT },

  // Subtle text is decoration: a disabled option, which WCAG exempts from the
  // text threshold. It still has to be visible as present, so 3:1.
  { label: 'decor: disabled option, subtle on surface', fg: '--ggarry-text-subtle', bg: ['--ggarry-bg-surface'], min: LARGE },

  // Accent text: low-emphasis button, selected-row-free accent labels.
  { label: 'accent: text on its tint (low button)', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface', '--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'accent: text on surface', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface'], min: TEXT },

  // High-emphasis actions.
  { label: 'on accent: label on fill', fg: '--ggarry-text-on-accent', bg: ['--ggarry-bg-accent'], min: TEXT },
  { label: 'on accent: label on hover fill', fg: '--ggarry-text-on-accent', bg: ['--ggarry-bg-accent-hover'], min: TEXT },
  // A destructive action at high emphasis, including its hover state.
  { label: 'on danger: label on fill', fg: '--ggarry-text-on-danger', bg: ['--ggarry-bg-danger'], min: TEXT },
  { label: 'on danger: label on hover fill', fg: '--ggarry-text-on-danger', bg: ['--ggarry-bg-danger-hover'], min: TEXT },

  // High-emphasis danger: GGarry's solid red button.
  { label: 'danger: white label on fill', fg: '--ggarry-color-white', bg: ['--ggarry-bg-danger'], min: TEXT },
  { label: 'danger: white label on hover fill', fg: '--ggarry-color-white', bg: ['--ggarry-color-danger-700'], min: TEXT },

  // Danger text on the surfaces and on the 10% tint low emphasis uses. The tint
  // is written in button.css rather than as a token, so the pair spells it out.
  { label: 'summary: title on alert', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-danger-subtle'], min: TEXT },
  { label: 'summary: link hover on alert', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-danger-subtle'], min: TEXT },
  { label: 'note: body on status fills', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle', '--ggarry-bg-accent-subtle', '--ggarry-bg-success-subtle', '--ggarry-bg-warning-subtle', '--ggarry-bg-danger-subtle'], min: TEXT },
  { label: 'danger: text on surface', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'danger: text on canvas', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-canvas'], min: TEXT },
  // Check each text role on the surface that actually carries it.
  ...['bg-canvas', 'bg-surface', 'bg-subtle', 'bg-muted', 'bg-raised', 'bg-overlay', 'bg-inset', 'interaction-hover', 'interaction-selected', 'interaction-selected-hover', 'interaction-pressed'].flatMap(surface =>
    ['default', 'muted', 'accent', 'danger', 'warning', 'success'].map(ink => ({
      label: 'interaction: ' + ink + ' on ' + surface,
      fg: '--ggarry-text-' + ink, bg: ['--ggarry-' + surface], min: TEXT,
    }))
  ),
  { label: 'combobox: field edge against chip', fg: '--ggarry-border-control', bg: ['--ggarry-bg-muted'], min: LARGE },
  { label: 'subtle button: hover off rest', fg: '--ggarry-border-default', bg: ['--ggarry-bg-muted'], min: STEP },
  { label: 'chip: selected', fg: '--ggarry-text-accent', bg: ['--ggarry-interaction-selected'], min: TEXT },
  { label: 'chip: selected hover', fg: '--ggarry-text-accent', bg: ['--ggarry-interaction-selected-hover'], min: TEXT },
  { label: 'keyboard: active option marker', fg: '--ggarry-border-accent', bg: ['--ggarry-interaction-selected'], min: LARGE },
  // An opaque background stack is composited, so each ground needs its own pair.
  ...['bg-raised', 'bg-overlay', 'bg-inset', 'bg-subtle', 'interaction-hover', 'interaction-selected', 'interaction-selected-hover', 'interaction-pressed'].flatMap(surface =>
    ['focus-ring', 'border-control'].map(mark => ({
      label: mark + ' on ' + surface, fg: '--ggarry-' + mark, bg: ['--ggarry-' + surface], min: LARGE,
    }))
  ),
  ...['bg-canvas', 'bg-surface', 'bg-raised'].flatMap(surface =>
    ['hover', 'selected'].map(state => ({
      label: state + ' off ' + surface, fg: '--ggarry-interaction-' + state, bg: ['--ggarry-' + surface], min: STEP,
    }))
  ),
  { label: 'selected hover off selection', fg: '--ggarry-interaction-selected-hover', bg: ['--ggarry-interaction-selected'], min: STEP },
  { label: 'press off hover', fg: '--ggarry-interaction-pressed', bg: ['--ggarry-interaction-hover'], min: STEP },
  { label: 'menu: shortcut on surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'badge: neutral word on its plate', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  // A metric's tile is the subtle ground, on the page or on a card's surface.
  { label: 'metric: value on its tile', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: TEXT },
  { label: 'metric: label and unit on its tile', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: TEXT },
  { label: 'metric: running delta on its tile', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: TEXT },
  { label: 'metric: ok delta on its tile', fg: '--ggarry-text-success', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: TEXT },
  { label: 'metric: warn delta on its tile', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: TEXT },
  { label: 'metric: error delta on its tile', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: TEXT },
  { label: 'metric: the hairline of a joined band', fg: '--ggarry-border-default', bg: ['--ggarry-bg-subtle'], min: STEP },
  { label: 'kv: a name on the surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'kv: a name on the subtle ground', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  // File change: the outline is a mark (3:1), the sign is text (4.5:1).
  { label: 'file change: added outline', fg: '--ggarry-text-success', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'file change: modified outline', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'file change: deleted outline', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'file change: renamed outline', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'file change: added outline on a hovered row', fg: '--ggarry-text-success', bg: ['--ggarry-bg-subtle'], min: LARGE },
  { label: 'file change: deleted outline on a hovered row', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-subtle'], min: LARGE },
  { label: 'file change: the sign', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'file change: the sign on a hovered row', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'file change: a conflict, outline and sign', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'file change: a conflict on the page', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-canvas'], min: TEXT },
  { label: 'badge: running word on its plate', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'badge: ok word on its plate', fg: '--ggarry-text-success', bg: ['--ggarry-bg-success-subtle'], min: TEXT },
  { label: 'badge: warn word on its plate', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-warning-subtle'], min: TEXT },
  { label: 'badge: error word on its plate', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-danger-subtle'], min: TEXT },
  { label: 'badge: count on its fill', fg: '--ggarry-text-on-accent', bg: ['--ggarry-bg-accent'], min: TEXT },
  { label: 'badge: plain dot on its plate', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: LARGE },
  // The tone mark: a dot with no label of its own, so the non-text threshold, on the grounds a dot stands on.
  { label: 'dot: neutral mark on the surface', fg: '--ggarry-mark-neutral', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'dot: running mark on the surface', fg: '--ggarry-mark-running', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'dot: ok mark on the surface', fg: '--ggarry-mark-ok', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'dot: warn mark on the surface', fg: '--ggarry-mark-warn', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'dot: error mark on the surface', fg: '--ggarry-mark-error', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'dot: running mark on the canvas', fg: '--ggarry-mark-running', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'dot: ok mark on the canvas', fg: '--ggarry-mark-ok', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'dot: warn mark on the canvas', fg: '--ggarry-mark-warn', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'caret: the cursor on the surface', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'timeline: the time and the detail on the surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'timeline: the thread off the surface', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'avatar: initials on the disc', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  // The arc against the surface, not the track: the arc says busy, the track only draws the circle.
  { label: 'spinner: arc on the surface', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'skeleton: bar off the surface', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  // A meter and a ring: the fill and the arc ARE the reading, so they take the
  // mark threshold against what they stand on — not against the track, which
  // only draws the room out and is held to a step. The fill takes the kit's
  // tone marks, so each tone is measured where a meter is put.
  { label: 'meter: the fill on the surface', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'meter: the fill on the page', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'meter: an ok fill on the surface', fg: '--ggarry-mark-ok', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'meter: a warn fill on the surface', fg: '--ggarry-mark-warn', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'meter: an error fill on the surface', fg: '--ggarry-mark-error', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'meter: the track off the surface', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'meter: the reading beside the label', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'ring: the arc on the surface', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'ring: a warn arc on the surface', fg: '--ggarry-mark-warn', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'ring: the track off the surface', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  // The figure inside a ring is SVG text, which the coverage rule cannot see:
  // it is measured here by hand, at the floor of the type scale.
  { label: 'ring: the figure at the centre', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'grid filters: the column on its chip', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'grid bulk: the count on the band', fg: '--ggarry-text-default', bg: ['--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'grid bulk: the offer of everything', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'grid bulk: the band edge', fg: '--ggarry-border-accent', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'grid: a header on its band', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'grid: a cell on a hovered row', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'grid: a cell on a selected row', fg: '--ggarry-text-default', bg: ['--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'grid: the error over the body', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'grid: the line between rows', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'status bar: a reading on the strip', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'status bar: an error on the strip', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'status bar: a warning on the strip', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'status bar: done on the strip', fg: '--ggarry-text-success', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'status bar: running on the strip', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'rail: a section name', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'rail: a section name, hovered', fg: '--ggarry-text-default', bg: ['--ggarry-bg-muted'], min: TEXT },
  { label: 'rail: the current section', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-subtle', '--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'rail: the count on its dot', fg: '--ggarry-text-on-accent', bg: ['--ggarry-bg-accent'], min: TEXT },
  { label: 'split: the line between panes', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'split: the held line', fg: '--ggarry-border-accent', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'grid edit: a failed cell on its tint', fg: '--ggarry-text-default', bg: ['--ggarry-bg-danger-subtle'], min: TEXT },
  { label: 'grid edit: the reason under the editor', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'grid edit: the editor ring on a cell', fg: '--ggarry-focus-ring', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'breadcrumbs: the path on the page', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: TEXT },
  { label: 'breadcrumbs: the chevron between crumbs', fg: '--ggarry-text-subtle', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'nav: a resting item on the column', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'nav: the current item on its tint', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'nav: a count on its plate', fg: '--ggarry-text-default', bg: ['--ggarry-bg-muted'], min: TEXT },
  { label: 'pagination: a resting page on the canvas', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: TEXT },
  { label: 'pagination: the current page on its tint', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'steps: the name of a step', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: TEXT },
  { label: 'steps: the bar of a step to come', fg: '--ggarry-border-control', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'steps: the bar of a step reached', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'toolbar: its line under the strip', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  // A divider is a line and no more; its label is muted text, measured with every muted label.
  // A mark in text: the default ink on the warning ground.
  // A result's glyph is a mark on the page it fills.
  { label: 'result: an ok glyph on the page', fg: '--ggarry-text-success', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'result: a warn glyph on the page', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'result: an error glyph on the page', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'result: a neutral glyph or a code on the page', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'result: its details on their plate', fg: '--ggarry-text-default', bg: ['--ggarry-bg-canvas', '--ggarry-bg-subtle'], min: TEXT },
  // A popconfirm: the muted line and a failure, on the floating surface.
  { label: 'popconfirm: what follows, on its surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'popconfirm: a failure, on its surface', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: TEXT },
  // A context menu's target keeps an accent edge while its menu is out.
  { label: 'context menu: the edge of an open target', fg: '--ggarry-border-accent', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'text: a mark on the highlight', fg: '--ggarry-text-default', bg: ['--ggarry-bg-highlight'], min: TEXT },
  { label: 'text: the highlight off the surface', fg: '--ggarry-bg-highlight', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'divider: the line off the surface', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'divider: the medium line off the surface', fg: '--ggarry-border-strong', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'choice card: description on its ground', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'choice card: description on the chosen ground', fg: '--ggarry-text-muted', bg: ['--ggarry-interaction-selected'], min: TEXT },
  { label: 'search: the magnifier on the field', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'input group: affix on its plate', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'file drop: hint on the zone', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'file drop: hint on the zone under a drag', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-accent-subtle'], min: LARGE },
  { label: 'file drop: dashed edge on the zone', fg: '--ggarry-border-control', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'button group: the seam between buttons', fg: '--ggarry-border-default', bg: ['--ggarry-bg-subtle'], min: STEP },
  { label: 'segmented: resting label on the track', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'segmented: label on its hover plate', fg: '--ggarry-text-default', bg: ['--ggarry-bg-muted'], min: TEXT },
  { label: 'segmented: chosen label', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'calendar: enabled arrow', fg: '--ggarry-text-default', bg: ['--ggarry-action-subtle'], min: LARGE },
  { label: 'calendar: disabled arrow', fg: '--ggarry-text-subtle', bg: ['--ggarry-bg-subtle'], min: LARGE },
  { label: 'calendar: disabled fill off enabled', fg: '--ggarry-action-subtle', bg: ['--ggarry-bg-subtle'], min: STEP },
  { label: 'segmented: disabled label on the track', fg: '--ggarry-text-subtle', bg: ['--ggarry-bg-subtle'], min: LARGE },
  // The unfilled track and the thumb's ring are the slider's boundary: 3:1.
  { label: 'slider: unfilled track on surface', fg: '--ggarry-border-control', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'slider: fill on surface', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'slider: thumb ring on its white', fg: '--ggarry-bg-accent', bg: ['--ggarry-color-white'], min: LARGE },
  { label: 'number field: axis letter on surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'number field: readonly value', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'region: support title on its ground', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'banner: detail on a plain ground', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'banner: detail on the running ground', fg: '--ggarry-text-default', bg: ['--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'banner: detail on the ok ground', fg: '--ggarry-text-default', bg: ['--ggarry-bg-success-subtle'], min: TEXT },
  { label: 'banner: detail on the warn ground', fg: '--ggarry-text-default', bg: ['--ggarry-bg-warning-subtle'], min: TEXT },
  { label: 'banner: detail on the error ground', fg: '--ggarry-text-default', bg: ['--ggarry-bg-danger-subtle'], min: TEXT },
  { label: 'banner: error icon on its ground', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-danger-subtle'], min: LARGE },
  { label: 'banner: warn icon on its ground', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-warning-subtle'], min: LARGE },
  { label: 'banner: ok icon on its ground', fg: '--ggarry-text-success', bg: ['--ggarry-bg-success-subtle'], min: LARGE },
  { label: 'note: text on the page', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: TEXT },
  { label: 'toast: detail text on the surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'toast: action on the surface', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'toast: action on its hover tint', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface', '--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'toast: ok icon', fg: '--ggarry-text-success', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'toast: warn icon', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'toast: error icon', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'toast: running icon', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'tabs: resting label on surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'tabs: bar under the selected tab', fg: '--ggarry-border-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'tabs: resting chip label on the track', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'tabs: chip label on its hover plate', fg: '--ggarry-text-default', bg: ['--ggarry-bg-muted'], min: TEXT },
  { label: 'tabs: unsaved dot on the selected chip', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'tabs: unsaved dot on the track', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-subtle'], min: LARGE },
  { label: 'menubar: item on its hover and open plate', fg: '--ggarry-text-default', bg: ['--ggarry-bg-muted'], min: TEXT },
  { label: 'menu: submenu chevron on the open row plate', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-muted'], min: LARGE },
  // Disabled text is exempt from 1.4.3; it is held to the decor tier, as the
  // disabled option above. subtle on this plate failed even that (2.89:1).
  { label: 'menu: disabled row', fg: '--ggarry-text-subtle', bg: ['--ggarry-bg-raised'], min: LARGE },
  {
    label: 'danger: text on its tint (low button)',
    fg: '--ggarry-text-danger',
    bg: ['--ggarry-bg-surface', 'color-mix(in oklab, var(--ggarry-bg-danger) 10%, transparent)'],
    min: TEXT,
  },

  // The low-emphasis chip is a plate and nothing else — no border — so its fill
  // has to stand off the surface it sits on, and hover has to be a visible step.
  { label: 'chip: low plate off the surface', fg: '--ggarry-bg-muted', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'chip: hover step from the plate', fg: '--ggarry-border-default', bg: ['--ggarry-bg-muted'], min: STEP },
  // The neutral hover: a quiet fill at rest (subtle) steps to the next (muted)
  // under the pointer — the segmented control, the tab chips, a step's head, the
  // rail, the board's add button, the copy buttons. Equal in dark mode, the
  // hover in all of them was there and drew nothing.
  { label: 'hover: the muted fill off the subtle one', fg: '--ggarry-bg-muted', bg: ['--ggarry-bg-subtle'], min: STEP },
  { label: 'chip: label on hover plate', fg: '--ggarry-text-default', bg: ['--ggarry-border-default'], min: TEXT },

  // The high-emphasis chip: inverted plate.
  { label: 'chip: label on inverted plate', fg: '--ggarry-text-on-inverted', bg: ['--ggarry-bg-inverted'], min: TEXT },

  // Load-bearing boundary: a select trigger is recognised by its border, which
  // is therefore a non-text contrast requirement (WCAG 1.4.11), not decoration.
  // It has its own token, border-control; a button's outline is decoration (its
  // label identifies it) and keeps the quieter border-strong.
  { label: 'field: trigger border on surface', fg: '--ggarry-border-control', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'field: trigger border on canvas', fg: '--ggarry-border-control', bg: ['--ggarry-bg-canvas'], min: LARGE },

  // An invalid input's red border carries the error state on its own (the
  // message may be absent), so it is load-bearing too.
  { label: 'field: invalid border on surface', fg: '--ggarry-border-danger', bg: ['--ggarry-bg-surface'], min: LARGE },
  // Readonly inputs sit on the subtle surface and keep full-colour, readable text.
  { label: 'field: readonly text on subtle', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },

  // Choice controls. The checked fill IS the state, so it holds 3:1 on the
  // surface; the unchecked box is its border-control edge, measured above. The
  // switch track is filled with border-control when off, and the white thumb
  // has to read against both tracks — it is the part that says where it is.
  { label: 'choice: checked fill on surface', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'choice: checked fill on canvas', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'choice: mark on checked fill', fg: '--ggarry-text-on-accent', bg: ['--ggarry-bg-accent'], min: LARGE },
  { label: 'switch: off track on surface', fg: '--ggarry-border-control', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'switch: thumb on off track', fg: '--ggarry-color-white', bg: ['--ggarry-border-control'], min: LARGE },
  { label: 'switch: thumb on on track', fg: '--ggarry-color-white', bg: ['--ggarry-bg-accent'], min: LARGE },

  // Dialog: its text sits on the surface, covered above; the description is
  // muted text on it. The scrim is decoration, the dialog's border is not the
  // boundary (its surface and shadow are).
  { label: 'dialog: description on surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'dialog: close glyph on its hover', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: LARGE },

  // Tooltip: small text on the inverted plate, read at a glance.
  { label: 'tooltip: text on inverted plate', fg: '--ggarry-text-on-inverted', bg: ['--ggarry-bg-inverted'], min: TEXT },

  // Code and copyable values. A line number is read, so the text threshold;
  // the copy glyph is a control that is read too. Its answer is a coloured
  // glyph beside words in the live region, so the glyph tier.
  { label: 'code: line number on the block', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'code: copy glyph on the block', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'code: copy glyph on its hover', fg: '--ggarry-text-default', bg: ['--ggarry-bg-muted'], min: TEXT },
  { label: 'code: copied glyph on the block', fg: '--ggarry-text-success', bg: ['--ggarry-bg-subtle'], min: LARGE },
  { label: 'code: failed glyph on the block', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-subtle'], min: LARGE },
  { label: 'copyable: copied glyph on surface', fg: '--ggarry-text-success', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'copyable: failed glyph on surface', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'inserts: label on its recessed plate', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },

  // A share bar: its parts are marks — a tone or a series, both measured
  // above on the grounds a mark stands on — and the empty strip is the track,
  // which is not load-bearing and only has to read as room.
  { label: 'share: the track off the surface', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'share: the track off the canvas', fg: '--ggarry-border-default', bg: ['--ggarry-bg-canvas'], min: STEP },

  // The heatmap's ramp. The steps are marks and are not held to 3:1 — a step
  // twice as dark is not a different sign — but the empty cell has to read as
  // a cell, and the first step has to be told from it.
  { label: 'heatmap: the empty cell on the canvas', fg: '--ggarry-bg-muted', bg: ['--ggarry-bg-canvas'], min: STEP },
  { label: 'heatmap: the empty cell on the surface', fg: '--ggarry-bg-muted', bg: ['--ggarry-bg-surface'], min: STEP },
  {
    label: 'heatmap: the first step off the empty cell',
    fg: 'color-mix(in oklab, var(--ggarry-bg-accent) 25%, var(--ggarry-bg-muted))',
    bg: ['--ggarry-bg-muted'],
    min: STEP,
  },
  { label: 'heatmap: the busiest day on the canvas', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-canvas'], min: LARGE },
  { label: 'heatmap: a month name on the canvas', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: TEXT },

  // The agent layer. A turn takes the recessed ground already measured above;
  // what is new is the error block and the two machine-string plates, each of
  // which stands on a ground of its own.
  { label: 'failure: the head on the surface', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'failure: the reason on its plate', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'failure: what was tried', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'failure: its leading edge', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'approval: the head glyph on the surface', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'approval: the action on its plate', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: TEXT },
  // The one accent GGarry puts on a block's edge: it has to read as a mark.
  { label: 'approval: the waiting edge on the surface', fg: '--ggarry-border-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  // Every accent edge is border-accent, at size-edge or size-indicator, and owes 3:1 on each ground it marks.
  { label: 'edge: a current nav item on its tint', fg: '--ggarry-border-accent', bg: ['--ggarry-bg-accent-subtle'], min: LARGE },
  { label: 'edge: a bordered list’s current row on its tint', fg: '--ggarry-border-accent', bg: ['--ggarry-bg-accent-subtle'], min: LARGE },
  { label: 'edge: the grid’s open row on the surface', fg: '--ggarry-border-accent', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'composer: the glyph on the send disc', fg: '--ggarry-text-on-accent', bg: ['--ggarry-bg-accent'], min: TEXT },
  { label: 'thinking: the aside on the canvas', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: TEXT },
  // The agent layer. A run's units and a history's marks take the kit's tone
  // marks, measured above on the grounds a mark stands on; what is new is the
  // absence of an outcome. A unit that has not begun and a mark with no result
  // are not marks at all — they only have to read as room, so they are held to
  // a step rather than to 3:1.
  { label: 'run: a unit not begun, on the surface', fg: '--ggarry-border-strong', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'run: a unit not begun, on the canvas', fg: '--ggarry-border-strong', bg: ['--ggarry-bg-canvas'], min: STEP },
  { label: 'run: the reading beside the units', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'history: a mark with no outcome, on the surface', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'history: a mark with no outcome, on the canvas', fg: '--ggarry-border-default', bg: ['--ggarry-bg-canvas'], min: STEP },
  { label: 'history: the ruler under the strip', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },

  // The queue. The chosen row is a tint and has to be seen as one; the titles
  // are read on it, and a phase colours the title it belongs to.
  { label: 'queue: the chosen row off the surface', fg: '--ggarry-bg-accent-subtle', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'queue: a title on the chosen row', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface', '--ggarry-bg-accent-subtle'], min: TEXT },
  { label: 'queue: a title on a hovered row', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'queue: a running title', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'queue: a finished title, stepped back', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'queue: the caption and the time', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },

  // The budget's forecast: quiet by default, and in the tone's ink once the
  // spending means something — the colour is never the only carrier, but it
  // still has to be readable.
  { label: 'budget: the forecast on the surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'budget: a warning forecast', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'budget: a forecast that is spent', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface'], min: TEXT },
  // The agent layer. A step's head, a log's columns, a diff's lines and the
  // lanes of its workers — all of it small text on the recessed grounds these
  // components use, and the two tints a diff paints a changed line with.
  { label: 'step: the tool name on the surface', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'step: the argument and the time', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'step: the argument on a hovered head', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'step: the name of a running call', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: TEXT },
  { label: 'step: the name of a call that failed', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface', '--ggarry-bg-subtle'], min: TEXT },
  { label: 'step: the output on its recessed frame', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'step: the offer to unfold the output', fg: '--ggarry-text-accent', bg: ['--ggarry-bg-subtle'], min: TEXT },

  { label: 'log: the time on the stream', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'log: an ordinary message', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'log: a warning level', fg: '--ggarry-text-warning', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'log: an error, level and message', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-subtle'], min: TEXT },

  { label: 'diff: the path on its header band', fg: '--ggarry-text-default', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'diff: the count of added lines', fg: '--ggarry-text-success', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'diff: the count of deleted lines', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-subtle'], min: TEXT },
  { label: 'diff: code on an added line', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface', '--ggarry-bg-added'], min: TEXT },
  { label: 'diff: code on a deleted line', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface', '--ggarry-bg-removed'], min: TEXT },
  { label: 'diff: added fragment', fg: '--ggarry-text-default', bg: ['--ggarry-bg-added', 'color-mix(in oklab, var(--ggarry-text-success) 23%, transparent)'], min: TEXT },
  { label: 'diff: removed fragment', fg: '--ggarry-text-default', bg: ['--ggarry-bg-removed', 'color-mix(in oklab, var(--ggarry-text-danger) 23%, transparent)'], min: TEXT },
  // The signs are the carriers colour is not allowed to replace, so they are
  // held to the threshold of text rather than of a mark.
  { label: 'diff: the plus of an addition', fg: '--ggarry-text-success', bg: ['--ggarry-bg-surface', '--ggarry-bg-added'], min: TEXT },
  { label: 'diff: the minus of a deletion', fg: '--ggarry-text-danger', bg: ['--ggarry-bg-surface', '--ggarry-bg-removed'], min: TEXT },
  { label: 'diff: a number beside an added line', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface', '--ggarry-bg-added'], min: TEXT },
  { label: 'diff: a number beside a deleted line', fg: '--ggarry-text-default', bg: ['--ggarry-bg-surface', '--ggarry-bg-removed'], min: TEXT },
  { label: 'diff: a number beside an unchanged line', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'diff: a skipped stretch', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-subtle'], min: TEXT },

  { label: 'lanes: the worker on the surface', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-surface'], min: TEXT },
  { label: 'lanes: the worker on the page', fg: '--ggarry-text-muted', bg: ['--ggarry-bg-canvas'], min: TEXT },
  { label: 'lanes: the axis off the surface', fg: '--ggarry-border-default', bg: ['--ggarry-bg-surface'], min: STEP },
  { label: 'lanes: a segment on the surface', fg: '--ggarry-bg-accent', bg: ['--ggarry-bg-surface'], min: LARGE },

  // Focus ring against what it stands on.
  { label: 'focus: ring on surface', fg: '--ggarry-focus-ring', bg: ['--ggarry-bg-surface'], min: LARGE },
  { label: 'focus: ring on canvas', fg: '--ggarry-focus-ring', bg: ['--ggarry-bg-canvas'], min: LARGE },
]

export default defineThemeCheck({
  name: 'GGarry',
  dir: 'theme-ggarry',
  contexts: [
    { label: 'light', attributes: {} },
    { label: 'dark', attributes: { 'data-mode': 'dark' } },
  ],
  pairs,
})
