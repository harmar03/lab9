class Lab2Cuadrado extends HTMLElement {
  static get observedAttributes() {
    return ['items', 'final'];
  }

  constructor() {
    super();
    this._items = [];
    this._final = 'UCR';
  }

  connectedCallback() {
    this._parseAttributes();
    this.render();
  }

  attributeChangedCallback() {
    this._parseAttributes();
    this.render();
  }

  set items(value) {
    this._items = Array.isArray(value) ? value : [];
    this.render();
  }

  get items() {
    return this._items;
  }

  set final(value) {
    this._final = String(value ?? '');
    this.render();
  }

  get final() {
    return this._final;
  }

  _parseAttributes() {
    const raw = this.getAttribute('items');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) this._items = parsed;
      } catch {
        this._items = raw.split('|').map((s) => s.trim()).filter(Boolean);
      }
    }
    const finalAttr = this.getAttribute('final');
    if (finalAttr !== null) this._final = finalAttr;
  }

  render() {
    const filas = this._items
      .map(
        (texto) =>
          `<div class="fila"><span>${texto}</span><span>&#10140;</span></div>`
      )
      .join('');

    this.innerHTML = `
      <div class="cuadrado">
        ${filas}
        <div class="fila"><span>${this._final}</span></div>
      </div>
    `;
  }
}

customElements.define('lab2-cuadrado', Lab2Cuadrado);
