import '@testing-library/jest-dom/vitest'

// jsdom has no layout, so it lacks the observer that popovers rely on.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// Radix Select captures the pointer on its trigger and scrolls the chosen option into view; jsdom has neither.
Element.prototype.hasPointerCapture ??= () => false
Element.prototype.releasePointerCapture ??= () => {}
Element.prototype.scrollIntoView ??= () => {}
