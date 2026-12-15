import { createElement } from 'react'

// All children here are generated during static rendering with no client reconciliation.
export function h(type, props, ...children) {
  return createElement(type, props, ...children.flat(Infinity))
}
