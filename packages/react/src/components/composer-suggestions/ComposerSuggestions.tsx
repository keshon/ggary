import { suggestionsAnatomy } from '@ggary/core/composer-suggestions'
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { attachSuggestions, type SuggestionsOptions, type SuggestionList } from '@ggary/core/composer-suggestions'

export interface ComposerSuggestionsProps extends SuggestionsOptions {
  children: ReactNode
}

export function ComposerSuggestions(props: ComposerSuggestionsProps) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const latest = useRef(props)
  latest.current = props
  const controller = useRef<ReturnType<typeof attachSuggestions> | null>(null)
  const [list, setList] = useState<SuggestionList | null>(null)
  useLayoutEffect(() => {
    const api = attachSuggestions(root.current!, id, () => latest.current, setList)
    controller.current = api
    return () => api.destroy()
  }, [id])
  useLayoutEffect(() => controller.current?.refresh(), [props.items])
  return (
    <div ref={root} {...suggestionsAnatomy.attrs('root')}>
      {list && <div {...suggestionsAnatomy.attrs('panel')}>
        <div {...suggestionsAnatomy.attrs('heading')}>{list.label} · {list.items.length}</div>
        <div id={id} role="listbox" aria-label={list.label} {...suggestionsAnatomy.attrs('list')}>
          {list.items.map((item, index) => (
            <button type="button" key={item.value} role="option" tabIndex={-1} aria-selected={list.index === index}
              id={id + '-' + index} {...suggestionsAnatomy.attrs('option')}
              onMouseDown={event => event.preventDefault()} onClick={() => controller.current?.select(index)}>
              <code {...suggestionsAnatomy.attrs('value')}>{item.value}</code><span {...suggestionsAnatomy.attrs('description')}>{item.description}</span>
            </button>
          ))}
        </div>
        {!list.items.length && <div {...suggestionsAnatomy.attrs('empty')} role="status">{props.emptyLabel ?? 'No matches'}</div>}
      </div>}
      {props.children}
    </div>
  )
}
