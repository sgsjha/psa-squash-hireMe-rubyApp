import { Controller } from "@hotwired/stimulus"

// data-controller="projects-carousel"
export default class extends Controller {
  static targets = ["slide", "dot"]

  connect() {
    this.index = 0
    this.show()
  }

  next() {
    this.index = (this.index + 1) % this.slideTargets.length
    this.show()
  }

  prev() {
    this.index = (this.index - 1 + this.slideTargets.length) % this.slideTargets.length
    this.show()
  }

  show() {
    this.slideTargets.forEach((el, i) => {
      if (i === this.index) {
        el.classList.add("active")
      } else {
        el.classList.remove("active")
      }
    })
    if (this.hasDotTarget) {
      this.dotTargets.forEach((dot, i) => {
        if (i === this.index) {
          dot.classList.add("active")
          dot.setAttribute("aria-current", "true")
        } else {
          dot.classList.remove("active")
          dot.removeAttribute("aria-current")
        }
      })
    }
  }

  goto(event) {
    const idx = parseInt(event.currentTarget.dataset.index, 10)
    if (!Number.isNaN(idx)) {
      this.index = idx
      this.show()
    }
  }
}
