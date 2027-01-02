// Adds DOM matchers such as toBeInTheDocument() and toBeDisabled() to Vitest's expect
import '@testing-library/jest-dom/vitest'

// jsdom has no showModal() or close(), so these simple versions stand in for them.
// Focus handling and the Escape key only work in a real browser.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
HTMLDialogElement.prototype.close = function () {
  this.open = false
}

// jsdom can't scroll, so this stops it reporting an error on every page change
window.scrollTo = () => {}
