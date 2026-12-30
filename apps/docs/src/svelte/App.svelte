<script lang="ts">
  import type { Component } from 'svelte'
  import { Button, Nav, Search, SegmentedControl } from '@ggary/svelte'
  import { FRAMEWORKS, LOGO, currentPage, demoSurface, keepDemoRoute, goToFramework, navGroups, onRouteChange } from '../site'
  import { MODES, getDensity, setDensity, getMode, onModeChange, setMode, type Mode } from '../theme'

  /** Each page's Svelte demo, loaded when it is first read. */
  const demos = import.meta.glob<{ default: Component }>('../pages/*/*.svelte')
  const load = (id: string) => Object.entries(demos).find(([path]) => path.startsWith(`../pages/${id}/`))?.[1]

  const capital = (text: string) => text[0].toUpperCase() + text.slice(1)

  let page = $state(currentPage())
  let density = $state(getDensity())
  function toggleDensity() {
    density = density === 'compact' ? 'regular' : 'compact'
    setDensity(density)
  }
  let mode = $state<Mode>(getMode())
  let navigationQuery = $state('')
  let side = $state<HTMLElement | null>(null)
  function showNarrowNavigation() {
    const navigation = document.getElementById('side')
    if (navigation && getComputedStyle(navigation).display === 'none') navigation.showPopover()
  }
  $effect(() => onRouteChange((next) => (page = next)))
  $effect(() => onModeChange((next) => (mode = next)))
  $effect(() => {
    const input = document.querySelector<HTMLInputElement>('#component-search-svelte')
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return
      if ((event.target as Element | null)?.closest('input, textarea, select, [contenteditable="true"]')) return
      event.preventDefault()
      showNarrowNavigation()
      input?.focus()
    }
    window.addEventListener('keydown', focusSearch)
    return () => {
      window.removeEventListener('keydown', focusSearch)
    }
  })
  const demo = $derived(load(page.id)?.())
  const groups = $derived(navGroups(page, navigationQuery))

  function closeOnLink(event: MouseEvent) {
    if ((event.target as Element).closest('a') && side?.matches(':popover-open')) side.hidePopover()
  }

  function guardNavigation(node: HTMLElement) {
    node.addEventListener('click', keepDemoRoute)
    node.addEventListener('auxclick', keepDemoRoute)
    return { destroy() {
      node.removeEventListener('click', keepDemoRoute)
      node.removeEventListener('auxclick', keepDemoRoute)
    } }
  }
</script>

<div class="site">
  <header class="bar">
    <Button class="nav-button" size="sm" emphasis="low" aria-label="Components" popovertarget="side">
      <span data-icon="menu" aria-hidden="true"></span>
    </Button>
    <a class="brand" href="#/">
      <span class="brand-mark">{@html LOGO}</span>
      GGary
    </a>
    <div class="bar-search">
      <Search
        id="component-search-svelte"
        size="sm"
        label="Search components"
        placeholder="Search components…"
        bind:value={navigationQuery}
        onclick={showNarrowNavigation}
        onkeydown={(event: KeyboardEvent) => {
          if (event.key === 'Escape' && navigationQuery) {
            event.preventDefault()
            navigationQuery = ''
          }
        }}
      />
      <kbd aria-hidden="true">/</kbd>
    </div>
    <div class="bar-end">
      <Button size="sm" emphasis="subtle" class="density-toggle" aria-pressed={density === 'compact'} aria-label="Compact layout" title={density === 'compact' ? 'Switch to regular spacing' : 'Switch to compact spacing'} onclick={toggleDensity}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 8h10M6 3l2 2 2-2M6 13l2-2 2 2" /></svg>
        <span>Compact</span>
      </Button>
      <SegmentedControl label="Framework" size="sm" items={FRAMEWORKS} value="svelte" onValueChange={goToFramework} />
      <SegmentedControl label="Colour mode" size="sm" items={MODES.map((value) => ({ value, label: capital(value) }))} value={mode} onValueChange={(value: string) => setMode(value as Mode)} />
    </div>
  </header>
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
  <aside class="side" data-gg-scroll="" id="side" popover="" bind:this={side} onclick={closeOnLink}>
    {#if groups.length}
      <Nav label="Components" numbered={!navigationQuery.trim()} {groups} />
    {:else}
      <p class="side-empty" role="status">No components found</p>
    {/if}
  </aside>
  <main class="main">
    {#key page.id}
      <article use:guardNavigation class="page" data-stage={demoSurface(page.id)} data-page={page.id}>
        <h1 class="page-title">{page.title}</h1>
        {#if ['dialog', 'sheet', 'select', 'combobox', 'popover', 'tooltip', 'menu', 'context-menu', 'menubar', 'popconfirm', 'command-palette', 'tabs', 'accordion', 'slider', 'range-slider', 'chip-group', 'toolbar', 'ribbon', 'calendar', 'date-picker', 'time-picker'].includes(page.id)}<span class="implementation-badge">Built with Bits UI</span>{/if}
        {#await demo then loaded}
          {#if loaded}<loaded.default />{/if}
        {/await}
      </article>
    {/key}
  </main>
</div>
