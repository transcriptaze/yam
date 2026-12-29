export class Pads extends HTMLElement {
  #last = {
    beat: Math.NaN,
  }

  constructor() {
    super()

    const template = document.querySelector('#template-pads')
    const stylesheet = document.createElement('link')
    const content = template.content
    const shadow = this.attachShadow({ mode: 'open' })
    const clone = content.cloneNode(true)

    stylesheet.setAttribute('rel', 'stylesheet')
    stylesheet.setAttribute('href', '/css/widgets.css')

    shadow.appendChild(stylesheet)
    shadow.appendChild(clone)
  }

  layout(v) {
    const pads = v.toSorted((p, q) => {
      return parseFloat(p.beat) - parseFloat(q.beat)
    })

    const children = pads.map((v) => {
      const pad = document.createElement('yam-beat')

      pad.beat = v.beat
      pad.classList.add('beat')

      switch (v.pad) {
        case 'diamond':
          pad.classList.add('diamond')
          break

        case 'small-block':
          pad.classList.add('small-block')
          break

        default:
          pad.classList.add('block')
      }

      return pad
    })

    this.shadowRoot.querySelector('div.pads').replaceChildren(...children)
  }

  click(beat) {
    if (!Number.isNaN(beat) && beat !== this.#last.beat) {
      const shadow = this.shadowRoot
      const pads = shadow.querySelectorAll('.beat')

      pads.forEach((e) => e.redraw(beat))

      this.#last.beat = beat
    }
  }
}

customElements.define('yam-pads', Pads)
