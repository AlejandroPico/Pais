export function aboutContent(version:string,base:string){
  return `
    <header class="about-header">
      <img class="about-project-icon" src="${base}favicon.svg" width="64" height="64" alt="">
      <div class="about-heading">
        <p>Atlas abierto de España</p>
        <h2>El país</h2>
      </div>
    </header>
    <div class="about-layout">
      <aside class="about-index" aria-label="Ficha del proyecto">
        <h3>El proyecto</h3>
        <dl>
          <div><dt>Versión</dt><dd>${version}</dd></div>
          <div><dt>Cobertura</dt><dd>Península, Baleares, Canarias, Ceuta, Melilla y demás territorios de España</dd></div>
          <div><dt>Fuentes</dt><dd>Organismos estatales, autonómicos y locales</dd></div>
        </dl>
      </aside>
      <div class="about-copy">
        <h3 class="about-lead">Cartografía y datos públicos</h3>
        <p>El país reúne cartografía oficial e indicadores en un atlas donde puedes consultar qué cambia de un lugar a otro y cómo ha evolucionado con el tiempo.</p>
        <dl class="about-purpose">
          <div><dt>Mapa</dt><dd>Alterna entre ortofoto, relieve, callejero y mapas históricos. Busca municipios, comarcas y direcciones.</dd></div>
          <div><dt>Datos</dt><dd>Combina capas, abre una ficha territorial y recorre los periodos disponibles para cada indicador.</dd></div>
          <div><dt>Procedencia</dt><dd>Consulta el organismo, la cobertura y la unidad de cada serie. Descarga los datos disponibles desde su ficha.</dd></div>
        </dl>
        <details class="about-history">
          <summary>Historial de cambios</summary>
          <p>La versión 0.8.15 ordena los mapas históricos por fecha y renueva esta ficha. La 0.8.14 incorporó las 49 hojas del Ebro de 1927.</p>
          <a href="https://github.com/AlejandroPico/Pais/commits/main/" target="_blank" rel="noopener noreferrer">Ver historial en GitHub ↗</a>
        </details>
      </div>
    </div>
    <nav class="about-links" aria-label="Enlaces del proyecto">
      <a href="https://alejandropico.github.io/Portfolio/" target="_blank" rel="noopener noreferrer">
        <span>Porfolio</span><strong>Alejandro Pico</strong><b aria-hidden="true">↗</b>
      </a>
      <a href="https://github.com/AlejandroPico/Pais" target="_blank" rel="noopener noreferrer">
        <span>Repositorio</span><strong>El país · GitHub</strong><b aria-hidden="true">↗</b>
      </a>
    </nav>
    <div class="about-spectrum" aria-hidden="true"></div>`;
}
