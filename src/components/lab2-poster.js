class Lab2Poster extends HTMLElement {
  static get observedAttributes() {
    return [
      'badge1',
      'badge2',
      'badge3',
      'mensaje1',
      'mensaje2',
      'qr-texto',
      'imagen',
      'footer-titulo',
      'footer-subtitulo',
    ];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  _attr(name, fallback = '') {
    const value = this.getAttribute(name);
    return value === null ? fallback : value;
  }

  render() {
    const badge1 = this._attr('badge1', '¡LA SEDE');
    const badge2 = this._attr('badge2', 'TE');
    const badge3 = this._attr('badge3', 'ACOMPAÑA!');
    const mensaje1 = this._attr('mensaje1', 'El respeto no se negocia');
    const mensaje2 = this._attr('mensaje2', '¡Pará ya de acosar!');
    const qrTexto = this._attr(
      'qr-texto',
      'Si necesitas ayuda<br>escanea este QR'
    );
    const imagen = this._attr('imagen', 'imagenes/imagenchicos.png');
    const footerTitulo = this._attr(
      'footer-titulo',
      'UCR Libre de<br>Acoso Sexual'
    );
    const footerSubtitulo = this._attr(
      'footer-subtitulo',
      'SG Sede de<br>Guanacaste'
    );

    this.innerHTML = `
      <div class="poster">
        <div class="poster-header">
          <span class="badge badge-morado">${badge1}</span>
          <span class="badge badge-verde">${badge2}</span>
          <span class="badge badge-morado">${badge3}</span>
        </div>
        <p class="poster-texto">${mensaje1}</p>
        <p class="poster-texto negrita">${mensaje2}</p>
        <div class="poster-qr">
          <p>${qrTexto}</p>
          <div class="qr-placeholder"></div>
        </div>
        <div class="poster-imagen">
          <img src="${imagen}" alt="poster">
        </div>
        <div class="poster-footer">
          <span class="footer-ucr">UCR</span>
          <div class="footer-divider"></div>
          <span class="footer-texto">${footerTitulo}</span>
          <div class="footer-divider"></div>
          <span class="footer-texto">${footerSubtitulo}</span>
        </div>
      </div>
    `;
  }
}

customElements.define('lab2-poster', Lab2Poster);
