# El país · Tareas para completar el atlas

Última revisión de partida: 15 de noviembre de 2026. Consulta [AGENTS.md](AGENTS.md) para el protocolo, la arquitectura y la estructura definitiva de los datos. Esta lista incluye todos los fascículos, las familias ya identificadas y la enumeración verificable de los inventarios. Añade las distribuciones, ediciones y lagunas concretas a medida que se comprueben. Las listas de familias siguientes no sustituyen la revisión fila a fila de los inventarios enlazados.

## Cómo utilizar esta lista

1. Abre la fase solicitada, marca la revisión y guarda una lista por organismo, operación, producto, distribución y edición. Identifica cada fila mediante su URL oficial o código, no por el título. Usa [fasciculos.json](docs/planning/fasciculos.json) y [la matriz de fuentes](docs/planning/COBERTURA_DE_FUENTES.md) para no perder organismos, temas derivados o archivos históricos.
2. Parte de la [guía de organismos](docs/research/GUIA_DE_FUENTES.md), [IOE por sector](docs/research/IOE_POR_TEMA.md), [IOE por organismo](docs/research/IOE_POR_ENTIDAD.md), [publicadores nacionales](docs/research/PUBLICADORES_NACIONALES.md) y [accesos pendientes](docs/research/ACCESOS_PENDIENTES.md). Contrasta esas capturas con los catálogos oficiales vigentes. La [investigación estructurada](datos/catalogo/investigacion/) contiene las tablas y CSV completos disponibles para enumeración sin depender del Markdown.
3. Inspecciona el [índice compilado](datos/catalogo/index.json) y sus archivos comprimidos. Lee `available.json.gz` para las fichas con acción activa, `ioe.json.gz`, `ine.json.gz` y `national.json.gz` para descubrimiento, y `territory.json.gz`, `demography.json.gz`, `welfare.json.gz`, `labor.json.gz`, `care.json.gz` y `housing.json.gz` para los inventarios específicos de las fases con capturas. Conserva y comprueba sus [decisiones editoriales](registry/reviews.json). Para enumerar lo pendiente, compara el inventario temático con los IDs de productos completos, con los IDs de sus ediciones en los manifiestos y con las decisiones justificadas.
4. Para cada fuente, revisa paginación, resultados publicados, ediciones discontinuadas y desgloses complementarios. Haz la misma ronda para las 17 comunidades y las dos ciudades autónomas, diputaciones, cabildos, consejos insulares, institutos estadísticos y ayuntamientos con series propias. Enlaza las publicaciones duplicadas y conserva las series territoriales complementarias dentro del tema.
5. Recorre las filas por su estado real. Continúa integrando cualquier fila que puedas resolver en el mismo encargo. Registra con evidencia los impedimentos y agota opciones oficiales como archivos históricos, servicios alternativos, descargas manuales legítimas o consulta tabular. Un ámbito sin mapa puede seguir teniendo ficha, filtros y exportación de serie. Una fase queda abierta mientras quede una edición pertinente sin integrar o un impedimento.
6. Sustituye cada casilla por evidencia concreta al cerrarla. Registra producto activo, ediciones, ámbitos, cifras de contraste, pruebas y enlaces a sus fuentes. Conserva el enlace a la revisión anterior cuando exista. La publicación por Actions se verifica aparte si forma parte del encargo.

## Mantenimiento de esta lista

En cada intervención, actualiza este archivo y AGENTS.md antes de subir a `main`. Anota los productos y rutas afectados, la revisión o edición, la evidencia comprobada y el estado restante. Mantén los datos bajo la carpeta temática establecida y enlaza aquí las nuevas fichas o inventarios.

## Estado de partida

| Fascículo | Estado al comienzo de esta revisión |
| --- | --- |
| F00 | Base de Fuentes operativa. Quedan clasificación individual de los inventarios amplios, licencias y distribuciones por verificar, relaciones de publicadores y el estado comprobable de cierre por fascículo. |
| F01 | Parcial. Está operativa la composición del atlas, la cartografía básica y territorial, capas locales, series históricas seleccionadas y una parte amplia del inventario de servicios. |
| F02 | Parcial. 93 cubos del INE con 134.786.751 observaciones, más el Nomenclátor y las fichas intercensales. |
| F03 | Parcial. 55 productos del INE, 214 respuestas tabulares y 7.456.745 observaciones, además del Anuario municipal de la AEAT con 3.994.480 celdas. |
| F04 | Parcial. 84 tablas del INE, 912.954 observaciones, tres productos del SEPE con 70.990.402 observaciones y 285 ediciones de afiliación de la TGSS. |
| F05 | Abierto. 95 tablas del INE con 238.792 observaciones, cinco anexos PNC del IMSERSO con 1.223 filas consultables y 34 nóminas IMV con 66.096 observaciones. [Cobertura](docs/F05.md). |
| F06 | Abierto. 157 tablas del INE, siete distribuciones del MIVAU y 17 capas verificadas del SIU. [Cobertura](docs/F06.md). |
| F07 | Abierto. 454 productos del INE y MITECO. [Cobertura, pruebas y faltantes](docs/F07.md). |
| F08 | Abierto. 664 productos del INE, BdE, DataComex y DGOJ. [Cobertura, verificaciones y faltantes](docs/F08.md). |
| F09 | Abierto. 91 productos de Hacienda, Banco de España, IGAE y AEAT. [Cobertura y comprobaciones](docs/F09.md). |
| F10 | Integrados el Registro de Contratos, dos canales PLACSP, anuncios TED, BDNS, operaciones regionales FEDER y financiación de cohesión. El detalle de cobertura y las tareas de cierre están en F10. |
| F11 | 1.643 tablas de EDUCAbase, UNIVbase, el INE y Eurostat, con 26 incidencias de distribución registradas. [Cobertura](docs/F11.md). |
| F12 | 727 productos del INE, Eurostat, EPO, CORDIS y CDTI. Las incidencias de las descargas de SICTI, OEPM y CDTI y los grupos pendientes quedan registrados. [Cobertura](docs/F12.md). |
| F13–F29 | Los inventarios de estos fascículos siguen por completar. F16, F22, F24 y F26 ya tienen referencias disponibles a algunas capas base o productos compartidos. Conserva esos enlaces y verifica cada nueva ficha individualmente. |

Los números proceden de la captura de trabajo. Diferentes inventarios se solapan y los recuentos de tablas, operaciones, fichas y observaciones miden cosas distintas. Confirma en Git y en el sitio público qué revisión está desplegada si el encargo incluye publicar.

## Revisión de F02–F04 · 15 de noviembre de 2026

- [x] F02. Series completas de las dos operaciones de estimación de nacimientos y defunciones y las quince referencias del Padrón de residentes en el extranjero, incluidas cuatro equivalencias verificadas por huella. Consulta de la geometría de una sección censal por código y edición desde la ficha. [Detalle y alcances](docs/F02.md)
- [x] F03. Distribuciones locales de Gini/P80-P20 y fuentes de ingresos del Atlas, más cuatro tablas autonómicas. Importadas las 112 columnas del CSV masivo de la AEAT de 2013–2024. Los códigos sin equivalencia inequívoca siguen consultables en tabla. [Detalle y alcances](docs/F03.md)
- [x] F04. Incorporados todos los ficheros mensuales de afiliación por régimen a fin de mes del catálogo de la TGSS, 2003M01–2026M09. Incorporadas 69 tablas nuevas de salarios y coste laboral. Los cinco CSV de la EAES que siguen vacíos se documentan en la ficha. [Detalle y alcances](docs/F04.md)

## F00 · Catálogo común · `datos/catalogo/`

Punto de partida: [estado de F00](docs/F00.md), [inventario compilado](datos/catalogo/index.json), [configuración de productos](registry/products.json), [revisiones](registry/reviews.json), [metadatos de investigación](datos/catalogo/investigacion/) y `scripts/build_registry.py`.

- [x] Actualizar «Acerca de» con el formato común de Relitree e Historicmap. Comprobar la ficha del proyecto, la versión, el historial y los enlaces fijos del pie en escritorio y móvil.
- [ ] Revisar las operaciones del IOE frente a INEbase y las publicaciones de sus responsables, conservando el código de operación y enlazando sus resultados, metodología, catálogo nacional y organismo real. La captura contiene 758 operaciones y 6.913 tablas INE. Completar los enlaces por código; tratar variantes y operaciones descontinuadas.
- [ ] Para los 116.236 títulos federados de la captura, comprobar cuáles siguen publicados, cubrir los cambios en el nuevo inventario y enumerar las distribuciones. Reintentar, entre otras, las 306 fichas sin coincidencia en la revisión de metadatos. Recuperar licencias, cobertura y periodicidad desde las fichas y distribuciones que las declaren. Revisar los posibles duplicados y relaciones entre organismos o publicadores del mismo recurso.
- [ ] Revisar los 238 publicadores federados y las 182 fichas editoriales, y completar lo que aporten los catálogos oficiales no federados. Confirmar los enlaces de las administraciones autonómicas y locales, responsables, cambios de nombre y alternativas oficiales de los accesos fallidos.
- [ ] Clasificar cada recurso por producto y tema a partir del contenido y las variables originales. Documentar destinos múltiples con una ficha canónica. Incorporar PEN e IDEE a la trazabilidad común cuando aporten información. Las tablas y capas asignadas se integran en su fascículo temático.
- [ ] Completar el estado de cierre verificable del catálogo. Distinguir metadatos revisados y producto integrado, y cotejar filtros, paginación, procedencia y enlaces de «Fuentes». Mantener cobertura e historial con el generador y validar los enlaces a acciones de mapa. Publicar inventarios fechados de revisión y método de actualización.

## F01 · Territorio, cartografía y mapa base · `datos/territorio/`

Punto de partida: [estado de F01](docs/F01.md), [geometría del atlas](docs/ATLAS.md), [inventario de servicios](datos/territorio/official-wms.json), [capas habilitadas](datos/territorio/official-layers.json), [manifiesto](datos/territorio/manifest.json) y [productos](registry/territory-products.json).

- [ ] Resolver las 250 entradas del inventario de servicios pendientes en la captura, incluidas las 133 capas con imagen que no se puede cargar desde el visor público. Revisar el diagnóstico por capa, URL, escala, cabeceras y origen. Probar WMS, WMTS, WFS, OGC API o descarga oficial compatible, y preservar las condiciones de uso. Anotar por separado disponibilidad de imagen y consulta de atributos.
- [ ] Inventariar y completar por organismo las ortofotos PNOA y autonómicas, vuelos y mosaicos históricos, relieve, MDT, curvas y puntos, superficies LiDAR, mapas topográficos, callejeros, etiquetas y mapas de contexto. Comprobar CRS, edición, resoluciones y escala útil. Incluir las distribuciones que publiquen los servicios oficiales completos, incluidos Fototeca y mosaicos. Conservar un selector global de mapas base, ajuste de tierra y mar, y controles utilizables en el visor.
- [x] Incorporar los mosaicos de 1927 de Madrid, 1927–1934 de Navarra, 1929–1930 del Segura, 1941 y 1943 de Madrid, la Serie A de Cataluña, Navarra y País Vasco y el plano de Barcelona de 1823–1827. Registrar la procedencia de los once planos de Madrid ya existentes y las otras cinco coberturas históricas verificadas del ICGC. Retirar «Consultar ortoimágenes disponibles» y el índice LiDAR del selector de bases. [Configuración reproducible](datos/territorio/historical-imagery.json).
- [x] Incorporar las 49 hojas MTN50 del Ebro de 1927 en un único mapa base. Captura oficial del CNIG verificada por código, tamaño, SHA-256, proyección EPSG:25830, píxel de 50 cm, imagen y transparencia por hoja. El visor solicita fragmentos de los originales y mantiene los huecos de la cobertura publicada. [Inventario de las 49 hojas](datos/territorio/ebro-1927/hojas.json) · [Procedencia y visualización](docs/F01.md#fotografía-aérea-y-planos-históricos).
- [x] Ordenar los vuelos, ortofotos y planos históricos de más reciente a más antiguo por el último año de su intervalo. Identificar las dos entradas de la Serie B de 1956–1957 con su procedencia y mantenerlas contiguas.
- [ ] Ampliar la búsqueda de mosaicos locales de 1930–1936 y de la Serie A. Verificar posicionamiento, licencia y cobertura por campaña. La Fototeca del CNIG publica fotogramas y huellas. Las respuestas GetMap de `anos30` y `americano_serie_a` no entregan un mosaico a la escala probada. El WMS de la ortofoto Serie A de Extremadura entrega imagen sin cabecera de acceso desde Pages. Revisar también el servicio de ortofotos del CARM para los vuelos murcianos de 1928, con la misma limitación de acceso web.
- [ ] Completar límites actuales e históricos, y las ediciones documentadas de municipios, provincias, comunidades, ciudades autónomas, islas y otros territorios. Partir de las 14 tablas de cada GeoPackage del CNIG de 2023 y 2024 ya integradas. Buscar nuevas ediciones y series anteriores, incluida la trazabilidad geográfica de códigos que cambian, se segregan o se fusionan. Revisar [decisiones y fuentes de las ediciones](registry/cnig-history.json) y `territory_cnig_history.py`. Diferenciar líneas oficiales de geometrías derivadas, límites en vigor y trazados históricos.
- [ ] Completar división supramunicipal, foral, comarcal, insular y local. Priorizar cuadrillas y concejos de Álava y el resto de divisiones advertidas en la ficha F01. Comprobar comunidad a comunidad los ámbitos administrativos, estadísticos y funcionales y cómo se diferencian por autoridad. Revisar los distritos, barrios y subdivisiones más pequeñas, sus versiones y equivalencias. Los paquetes comprobados de Madrid, Barcelona, València, Zaragoza, Málaga y Asturias dan modelos que deben mantenerse.
- [ ] Enumerar todo el archivo censal con [section-archives.json](registry/section-archives.json) y [section-vectors.json](datos/territorio/section-vectors.json). Contrastar las 25 descargas anunciadas y los archivos nacionales ya materializados de 2003–2006 con los servicios remotos de otras ediciones. Garantizar selección, descarga de geometría e identificación por año y código. Preparar la unión con los censos F02 y el Atlas de renta F03 con la misma fecha o correspondencia oficial.
- [ ] Completar direcciones, portales, edificios, núcleos, entidades de población y toponimia pública. Conciliar los códigos del Nomenclátor con CartoCiudad, NORA y otros callejeros autonómicos o locales, incluyendo registros sin coordenadas que sí se puedan consultar. Abordar parcelas, construcciones, direcciones y zonas de la DGC y cada catastro foral, con ámbito y licencias propios.
- [ ] Comprobar la representación diferenciada de cada jerarquía, posiciones originales en descarga, ficha, búsqueda, zoom útil y accesibilidad de los ajustes. Verificar arrastre y salida de los marcos al hacer zoom, y cobertura en península, archipiélagos y ciudades autónomas. Las delimitaciones marítimas oficiales se enlazan desde F19.

## F02 · Población, hogares y migraciones · `datos/poblacion/`

Punto de partida: [F02](docs/F02.md), [inventario INE](datos/poblacion/ine/inventory.json) de 2.173 tablas distintas de 18 operaciones en la captura, [índice implementado](datos/poblacion/ine/index.json), [configuración](registry/demography-tables.json) y `scripts/demography_collect.py`.

- [ ] Comparar por ID el inventario temático y el índice. Revisar el resto de tablas de censos y Padrón, composición y relaciones del hogar, estado civil, tipos de familia y convivencia, estructuras por sexo, edad, nacionalidad y nacimiento. Cubrir los años y escalas publicados, hayan aparecido o no en la primera selección.
- [ ] Completar Estadística Continua de Población, Nomenclátor y censos históricos frente a sus ediciones publicadas. Revisar municipios históricos y entidades singulares. Enlazar la serie por edición al polígono local de F01 cuando exista. Conservar la consulta por código aunque un municipio disuelto carezca de límite válido.
- [ ] Completar movimiento natural, natalidad, defunciones, mortalidad, fecundidad, nupcialidad e indicadores detallados, con unidades y bases publicadas. Completar migración interior y exterior, migraciones antiguas, cambios de metodología, saldos y otras proyecciones de población y hogares, incluidos todos los escenarios oficiales de sensibilidad.
- [ ] Enlazar las seis tablas nacionales de población por sección censal y las demás tablas de sección o distrito al seccionado de su edición. Revisar el significado de cada código, cubrir los desencajes con un registro auditable y conservar la consulta tabular. Comprobar los diferentes calendarios de censo, geometría, padrón y fecha de referencia.
- [ ] Incorporar los productos administrativos del [OPI](https://www.inclusion.gob.es/es/web/opi/estadisticas/catalogo) sobre residencia, estudios, concesiones y nacionalidad. Añadir las distribuciones oficiales de [Interior sobre asilo, protección internacional, apatridia y protección temporal](https://www.interior.gob.es/opencms/es/archivos-y-documentacion/documentacion-y-publicaciones/publicaciones/publicaciones-descargables/publicaciones-periodicas-anuarios-y-revistas/asilo-en-cifras/). Separar stocks, concesiones, personas, solicitudes y flujos por su unidad y definición.
- [ ] Completar los datos de institutos estadísticos y portales autonómicos, insulares y locales y los complementarios de Eurostat. Agrupar productos compatibles. Comprobar pirámides, densidad con denominador identificado, saldos, cronograma y series de los territorios de referencia.

## F03 · Renta, pobreza, consumo y condiciones de vida · `datos/renta/`

Punto de partida: [F03](docs/F03.md), [inventario INE](datos/renta/ine/inventory.json), [índice integrado](datos/renta/ine/index.json), [productos por grupo](registry/welfare-tables.json), [fichas externas](registry/welfare-external.json) y `scripts/welfare_collect.py`.

- [ ] Completar todas las familias locales del Atlas de distribución de renta, incluidos umbrales fijos y relativos e indicadores demográficos en municipios, distritos y secciones. Enumerar las publicaciones territoriales y revisar todas sus variables de sexo, edad, nacionalidad y hogares. La descarga técnica de la API y las fichas territoriales pueden tener coberturas distintas. Distinguirlas en la procedencia sin perder datos.
- [ ] Completar ECV y EPF por edición, módulos especiales, cambios metodológicos, series discontinuadas, gasto, composición, distribución, carencias y tasas. Mantener año de encuesta y año de ingresos separados, escalas de equivalencia y clasificadores COICOP, bases y precisión. Completar las demás tablas de calidad de vida, hábitos, equipamiento y uso del tiempo.
- [ ] Verificar las geometrías por edición para renta de distritos y secciones y enlazarlas a partir del trabajo F01. Mantener una ficha temporal territorial. Contrastar con valores oficiales nacionales, autonómicos, municipales y de sección antes de activar cada escala.
- [ ] Resolver el [Anuario masivo de AEAT](https://sede.agenciatributaria.gob.es/Sede/estadisticas/anuario-estadistico/acceso-descarga-masiva-datos.html) y los [anexos municipales de declarantes de IRPF](https://www3.agenciatributaria.gob.es/Sede/datosabiertos/catalogo/hacienda/Estadistica_de_los_declarantes_del_IRPF_por_municipios.shtml). Contrastar los códigos `MUNI_DEF` sin equivalencia inequívoca con anexos oficiales de cada ejercicio. El CSV y su diccionario ya están integrados. Contrastar totales con anexos oficiales. Evaluar ingestión directa por anexos u observaciones tabulares si el código municipal normalizado falta. Mantener renta por declaración, renta disponible, cobertura del régimen común y publicaciones forales con sus propios denominadores.
- [ ] Completar distribuciones de institutos autonómicos, haciendas forales y observatorios locales, incluidos los datos de territorios ausentes de operaciones estatales. Revisar CIS, servicios de consumo, Eurostat y OCDE por producto. Integrar solo las agregaciones publicadas, manteniendo muestras, comparabilidad y precisión.
- [ ] Probar todas las dimensiones, años, fuentes y CSV desde un único panel temático de Renta. Comprobar ausencia, solapamientos entre API y sedes oficiales y ruptura metodológica. Confirmar que cada ficha derivada usa el mapa, gráfico o tabla que corresponde a su ámbito real.

## F04 · Trabajo, empleo, salarios y relaciones laborales · `datos/trabajo/`

Punto de partida: [F04](docs/F04.md), [inventario INE](datos/trabajo/ine/inventory.json), [índice INE](datos/trabajo/ine/index.json), [índice SEPE](datos/trabajo/sepe/sepe.json), [configuración](registry/labor-tables.json), `labor_collect.py` y `sepe_collect.py`.

- [ ] Completar por ID las tablas restantes de la EPA y comprobar si el INE publica valores para los cinco identificadores vacíos de la EAES. La captura tiene 1.124 referencias en esas tres operaciones. Revisar tablas y clasificaciones anteriores, periodicidad anual y trimestral, salarios, SMI, desigualdad, jornada, vacantes y costes. La API devolvió una descarga vacía para la tabla INE 80180 en la revisión anterior; verificar la ficha web, exportaciones y fuentes oficiales alternativas y documentar el resultado.
- [ ] Resolver diciembre de 2020 en demandantes de empleo. Contrastar las distribuciones nacionales de [datos.gob.es](https://datos.gob.es/es/catalogo/ea0041513-demandantes-de-empleo-por-municipio), XLS semestrales, archivo mensual del [SEPE](https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/datos-estadisticos/municipios.html), anuarios y archivos autonómicos. El libro mensual conocido completó paro y contratos, ambos con 250 meses entre 2006M01 y 2026M10; demandantes dispone de 249. Incorporar solo las cifras oficiales verificadas con códigos, definición y URL de edición. Si falta una edición documenta el intento con URLs y cobertura, sin sustituirla por paro ni inventar cifras.
- [ ] Completar los productos del SEPE distintos de las tres series municipales, incluidos desgloses por ocupaciones y colectivos publicados, prestaciones laborales donde correspondan, contratación, temporalidad y movilidad. Integrar los servicios autonómicos de empleo. Enlazar prestaciones y beneficiarios a F05 según el indicador canónico. Preservar original y estados de supresión, incluido «<5».
- [ ] Completar los desgloses restantes de [Seguridad Social](https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios): afiliación, series diarias y mensuales en su ámbito, régimen y colectivos, autónomos/RETA y desgloses por sexo, edad, actividad y territorio cuando existan. Mantener afiliaciones, afiliados, medias y fin de mes como medidas distintas, así como centro de trabajo y residencia. Completar fuentes de empleo público y privado y enlazar directorios de F28.
- [ ] Incorporar las estadísticas de Trabajo sobre convenios, negociación colectiva, huelgas, expedientes de regulación y condiciones laborales; accidentes y enfermedades profesionales de Trabajo/INSST y las prestaciones de FOGASA. Reunir series autonómicas, Eurostat y OIT pertinentes, con unidades, códigos y ruptura oficial de las series.
- [ ] Probar cronograma por frecuencia, filtros por edición, desglose municipal y CSV con la fuente correcta. Verificar capas a escala municipal, consulta de códigos históricos, fechas sin dato, abreviaturas y contrastes entre paro registrado, tasa EPA y demandantes. Conservar como referencia Abla en 2020M12, 88 parados registrados y 18 contratos, con sus descargas oficiales.

## F05 · Pensiones, protección social, cuidados e igualdad · `datos/cuidados/`

- [x] Integrar las 95 tablas de la operación 215 del INE, con sus periodos, territorios, indicadores, ausencias y enlaces por consulta. El manifiesto y el inventario están en `datos/cuidados/ine/`.
- [x] Integrar los cinco anexos PNC del IMSERSO de la edición 2026M10. Conservar los cinco CSV originales, la nómina por territorio, los importes medios y las series nacionales. Contraste de octubre de 2026: 469.763 pensiones en España y 95.555 en Andalucía.
- [ ] Incorporar el [archivo histórico PNC y PSDP del IMSERSO](https://imserso.es/el-imserso/documentacion/estadisticas/pensiones-no-contributivas-jubilacion-invalidez-pnc/historico-informes-publicados-pnc-pspd). Enumerar las ediciones y distinguir las estadísticas históricas de las cinco descargas vigentes.
- [x] Integrar las 34 nóminas del IMV de 2024M01 a 2026M10 de las páginas anuales de la Seguridad Social. Se incluyen los 27 campos de cada edición; julio de 2024 se extrae del PDF oficial porque el enlace rotulado XLS devuelve el PDF. Contraste de octubre de 2026: 911.274 prestaciones y 2.781.679 personas beneficiarias. Verificada en navegador la ficha nacional con selector mensual, notas de la edición y botón de CSV.
- [ ] Enumerar las nóminas anteriores a 2024 y los dosieres del [Ingreso Mínimo Vital](https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/cbe2fda1-3ac7-4bc8-a5ec-06c178839e11/d1fee385-f3ad-4e58-a129-d8818d93ea4b/531c050e-e879-4de4-bff7-099af492edd7?changeLanguage=es). Contrastar hogares y personas en el nivel geográfico de publicación, y distinguir cobertura mensual y acumulada.
- [ ] Enumerar publicaciones históricas y mensuales del [SAAD](https://imserso.es/el-imserso/documentacion/estadisticas/sistema-autonomia-atencion-dependencia-saad) y resultados de la [encuesta EDAD](https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176782&idp=1254735573175&menu=resultados), incluido el ámbito de centros. El inventario de tablas INE de partida no devuelve tablas para las operaciones 142, 150, 252 y 409. Verificar las páginas de resultados y sus distribuciones.

- [ ] Enumerar y descargar pensiones, afiliaciones que actúen como denominador, incapacidad, prestaciones contributivas y no contributivas, IMV, rentas mínimas y prestaciones por desempleo. Fuentes: Seguridad Social, SEPE, INE y organismos de inclusión. Mantener beneficiarios, prestaciones, cuantías, solicitudes y resoluciones por separado. Referenciar el empleo de F04.
- [ ] Integrar IMSERSO, Derechos Sociales y sistemas autonómicos y locales: dependencia, discapacidad, residencias, servicios sociales, centros de día, atención en domicilio, infancia, juventud y envejecimiento. Localizar equipamientos públicos y mostrar plazas, listas de espera y cobertura como medidas diferentes. Incluir ediciones y cambios de definición.
- [ ] Integrar igualdad, brechas y violencia de género de los organismos de igualdad, mujeres, justicia y administraciones territoriales, en el nivel de agregación publicado. Verificar denominadores y estados. Enlazar las fichas de población, salud y justicia, y comprobar que ninguna persona se cuenta dos veces por sumar programas compatibles.

## F06 · Vivienda, suelo y organización urbana · `datos/vivienda/`

- [x] Añadir vista municipal general «Todas las provincias», con escala de color común y acceso a la ficha y CSV de cada municipio. Las pruebas combinan los 52 fragmentos de alquiler y contrastan municipios peninsulares, Canarias, Ceuta y Melilla. Ordenar los selectores territoriales por nombre y cancelar las consultas que ya no corresponden al indicador o a la capa activa.
- [x] Incorporar 155 tablas pertinentes del inventario API del INE de 11 operaciones y las dos distribuciones de intensidad de uso del Censo 2021 publicadas aparte. Preservar bases, frecuencia, unidades, códigos históricos, provisionales y ámbitos sin geometría. 3.779.166 observaciones. Ver [captura del INE](datos/vivienda/ine/inventory.json).
- [x] Incorporar las siete distribuciones VDP001–VDP007 del MIVAU. La edición municipal de alquiler contiene 531.585 filas de 2011 a 2024. Quedan conservadas todas las cifras distintas de las siete distribuciones, incluidos los valores alternativos de claves repetidas. Verificación en Chrome del alquiler colectivo de Madrid en 2024, 868,80 €/mes y 14 años de serie, con CSV. Ver [manifiesto MIVAU](datos/vivienda/mivau/index.json).
- [x] Integrar 17 capas del SIU y comprobar GetMap, GetFeatureInfo y CORS con el origen público. Incluye áreas urbanas, clases de suelo, recintos, sectores, CORINE, sus cambios y SIOSE. Ver [inventario SIU](datos/vivienda/siu/layers.json).
- [ ] Contrastar con el MIVAU la unidad de IMPORTE_TRANSACCIONES_EUR en VDP003. Su encabezado indica EUR y la guía indica valor medio en millones. Confirmar la definición y el significado de las filas complementarias con cero. En VDP007 solicitar una clave o desglose que permita distinguir valores repetidos por ámbito, mes y trámite.
- [ ] Completar los cinco ámbitos de SERPAVI, las rentas en €/m², sus ediciones y los indicadores de esfuerzo. El CSV VDP001 captura cuantía mensual, superficie y recuento en municipios. El resto se localiza en el portal estadístico y la [metodología SERPAVI](https://cdn.mivau.gob.es/portal-web-mivau/vivienda/serpavi/2026-03-18_Metodologia_SERPAVI.pdf).
- [ ] Completar los demás resultados del Censo de Viviendas, la [estadística de viviendas declaradas en el IRPF](https://datos.gob.es/es/catalogo/ea0028512-estadistica-de-viviendas-declaradas-en-el-irpf), el [Atlas de Áreas Urbanas](https://atlasau.mivau.gob.es/) y el [Atlas de Vulnerabilidad Urbana](https://atlasvulnerabilidadurbana.mivau.gob.es/). Inventariar el WFS oficial del SIU, las descargas de sectores, el detalle municipal de tasación y los planeamientos autonómicos y locales. Enlazar las parcelas y la cartografía catastral ya representadas en F01.


- [ ] Recorrer Vivienda y Agenda Urbana, INE, Banco de España, Catastro, registradores cuando se trate de estadísticas públicas y autoridades territoriales. Integrar parque, ocupación, vivienda vacía, alquiler, precio por superficie, compraventa, tasaciones, transmisiones, hipotecas, protección pública y esfuerzo residencial. Mantener alquiler declarado, oferta, valores fiscales, tasados y de compraventa como conceptos distintos.
- [ ] Incorporar suelo, construcción, rehabilitación, vulnerabilidad, planeamiento y usos urbanos, catálogos urbanísticos y equipamientos de proximidad. Revisar ediciones, escala y vigencia de cada administración. Relacionar con parcelas y límites de F01. Identificar si un plano es informativo, publicado oficialmente, aprobado o en trámite.
- [ ] Probar escala de precios y superficies, periodos de referencia, geometrías y consulta municipal/sección. Conservar las series por comunidad que utilicen definiciones propias y las notas sobre ámbitos con muestras insuficientes.

## F07 · Economía, empresas, industria y producción · `datos/economia/`

- [x] Incorporar 379 tablas de la API del INE, las 60 tablas PC-Axis de demografía empresarial de 2008–2013 y las 13 hojas de Contabilidad Nacional Anual de 1995–2025. Mostrar las observaciones del INE con los filtros y unidades de cada tabla.
- [x] Incorporar los CSV provinciales de producción y empleo mineros del MITECO de 2005–2023. Guardar los datos, la procedencia y los formatos de consulta bajo `datos/economia/`.
- [ ] Completar las operaciones del INE cuyo catálogo API carece de tablas. Revisar rama por rama el menú de ediciones y las descargas de cada operación, incluyendo las bases antiguas de contabilidad, producción y servicios. Contrastar los identificadores encontrados con `registry/economy-tables.json`. Revisar el estado de la tabla vacía 82225.
- [ ] Incorporar los cuadros de minería que solo figuran en los anuarios del Ministerio de 1994–2024 y el archivo del IGME. Verificar las unidades por producto y la edición 2024 frente a MINERVA. Enlazar minería energética con F21.
- [ ] Incorporar los registros de cooperativas y sociedades laborales del MITES, las estadísticas propias de Industria y de las autoridades autonómicas y locales, los registros fiscales pertinentes de AEAT y las series de Eurostat y OCDE. Ampliar `registry/economy-sources.json` hasta distribución y edición. Enlazar actividad de F04, comercio exterior de F08 y registros fiscales de F09 con los indicadores comunes.

## F08 · Precios, comercio, finanzas y seguros · `datos/comercio/`

- [x] Capturar 417 tablas del inventario de la API del INE, incluidas series mensuales, medias y ponderaciones. La tabla 76128 se recuperó con la variante `?tip=am`. Separar por unidad publicada cuando las observaciones tienen la misma clave y unidades distintas.
- [ ] Volver a comprobar las dos distribuciones del INE sin observaciones accesibles, 82281 y 79189. Las variantes de la API probadas devuelven HTTP 404 y los CSV JAXI y TPX se descargan con cero bytes.
- [x] Incorporar las nueve descargas de análisis mensual y anual de DataComex, organizadas en 14 productos. Conservar origen territorial, socio, sectores y capítulos. En el XLSX territorial acumulado el periodo corresponde a enero–agosto de 2026 y el encabezado de saldo conserva «Acum. 24» y «Acum. 23». El saldo del periodo se contrastó con exportaciones menos importaciones. Verificar con Comercio a qué edición corresponde el rótulo del periodo de comparación.
- [x] Incorporar las series reutilizables de los nueve capítulos revisados del Banco de España, con mapas de crédito y depósitos de los cuadros 4.28–4.31, y los cuatro CSV de juego en línea de la DGOJ. Conservar códigos, fuentes, notas, unidades y la diferencia entre cero y ausencia.
- [x] Enlazar en Fuentes 136 fichas de vivienda, hipotecas y comercio ya disponibles en F06 o F07, con un único producto por tabla.
- [ ] Completar las bases archivadas y las descargas del INE fuera de las operaciones capturadas. Revisar Estadística de Productos en el Sector Comercio, comercio electrónico, comercio minorista diario, precios específicos en F14 y F21 y las tablas cuya respuesta oficial requiere revisión.
- [ ] Incorporar DataInvex y las distribuciones de Aduanas a máxima desagregación, más Eurostat Comext y estadísticas territoriales propias. Separar territorio de origen, socio comercial e imputación de la sede. La AEAT introdujo un formato de cierre continuo en 2026 y su primera distribución supera los 600 MB. Definir particionado por fecha y clasificación arancelaria antes de publicarla.
- [ ] Incorporar las series primarias de CNMV, DGSFP, BCE, CNMC y Tesoro. Completar las series históricas territoriales del Banco de España y revisar las 67 series de terceros diferenciadas en `datos/comercio/bde/index.json`. Cuantificar qué ámbitos corresponden a España y cuáles a la zona del euro.
- [ ] Revisar y completar el libro de nueve hojas de juego de la DGOJ y las ventas provinciales del Comisionado para el Mercado de Tabacos. Comprobar las condiciones de reutilización por fuente original dentro del libro de juego.

## F09 · Hacienda, presupuestos, fiscalidad y deuda pública · `datos/hacienda/`

- [x] Incorporar deuda viva de ayuntamientos de 2008 a 2025 y los cuadros 11 a 14 del Banco de España. Mantener separado el saldo PDE por subsector y conservar el archivo que publica cada ejercicio municipal.
- [x] Incorporar las series trimestrales SEC de la IGAE, la serie anual regional y el detalle de las 17 comunidades de 2000 a 2025. Las portadas de Tabla1b del detalle de 2024 y 2025 rotulan «Millones de euros». Se verificó en las 17 comunidades que B.9 en Tabla1b es el importe de Tabla1a dividido por el PIB publicado y multiplicado por cien.
- [x] Incorporar la hoja `datos_delegaciones` del libro de la AEAT, de enero de 2007 a septiembre de 2026. Distinguir oficina de gestión, Delegación Especial, servicios centrales y total publicado. Enlazar el IRPF municipal de F03 y las cuentas institucionales de F08.
- [x] Incorporar los dos libros Excel de avance CONPREL, liquidación 2025 y presupuesto 2026. Conservar fases, unidades, fichas de grandes ciudades y estado por entidad.
- [ ] Confirmar con Hacienda el año de referencia de la columna «Pobla 2021» en hojas de entidades del avance de presupuesto 2026. El visor conserva el encabezado y no la usa para indicadores per cápita.
- [ ] Completar los ejercicios definitivos y ficheros Access de CONPREL, resúmenes locales y deuda de diputaciones, consejos, cabildos y otras entidades. Incorporar presupuestos generales del Estado, ejecución estatal y autonómica y financiación territorial, incluidas haciendas forales.
- [ ] Completar series mensuales y COFOG de la IGAE, cuadros nacionales y bases, tipos y devengos de la AEAT, datos por modelo del Anuario, AIReF y Tesoro. Mantener caja y devengo, previsión y ejecución, y consolidación separados. Enlazar contratación y financiación de F10 cuando esté disponible.

## F10 · Contratación, subvenciones y proyectos financiados · `datos/ayudas/`

- [x] Incorporar las 120 tablas TXT del Registro de Contratos del Sector Público de 2013–2024. Conservar cinco ámbitos, procedimientos, notas, importes, porcentajes oficiales y vacíos de origen. Las tablas autonómicas localizan la administración contratante.
- [x] Incorporar los dos canales PLACSP sin contratos menores para octubre de 2026. Conservar las versiones de cada expediente dentro de su canal, referencias, lotes, enlaces, anuncios y fechas de adjudicación y formalización cuando figuren. Emplear la ejecución declarada por NUTS.
- [x] Incorporar los 5.966 anuncios de TED de octubre de 2026 con comprador o ejecución en España. Conservar tipo de formulario y claves de anuncio, publicación y procedimiento. Mostrar la geografía de ejecución explícita.
- [x] Incorporar las 616.221 convocatorias BDNS por fecha de recepción de 2016 a octubre de 2026 y las 327.980 concesiones con fecha de octubre de 2026. Cotejar cada corte con el total oficial, guardar huellas de las consultas y asociar las comunidades al órgano concedente o convocante.
- [x] Incorporar las 19 listas regionales FEDER 2014–2020 de marzo de 2024 y la financiación de los programas españoles de Cohesion Open Data de junio de 2023 a agosto de 2026. Conservar coste elegible, gasto declarado y cofinanciación según la definición de cada fuente. Interpretar los formatos de fecha y cuantía de Ceuta y Galicia junto con las celdas numéricas del resto de libros.
- [x] Mantener el margen de tamaño del despliegue con las copias inmutables de recintos y líneas provinciales CNIG 2024 de Península y Baleares. Cotejar bytes y acceso desde el dominio de Pages. Los originales se conservan en el repositorio.
- [ ] Completar los archivos históricos sin menores, contratos menores, encargos propios y consultas preliminares de PLACSP. Incorporar modificaciones, retiradas, adjudicación y formalización como historial de eventos. Revisar la comunicación de Hacienda sobre cobertura incompleta y actualizar hasta una edición contrastada.
- [ ] Ampliar TED a toda la cobertura y a resultados por lote, cotejar eForms y formularios históricos. Conciliar por clave de anuncio, expediente, autoridad y lote con PLACSP y los portales territoriales. Abrir las fichas individuales desde el mapa y comprobar expedientes repetidos, resultados múltiples y cambios de alcance.
- [ ] Ampliar el histórico de BDNS, añadir fichas por código de convocatoria y concesión, bases reguladoras, instrumentos, ayudas de Estado, minimis, planes, proyectos y pagos cuando exista importe desembolsado explícito. Documentar las exclusiones de reutilización y preservar la diferencia entre administración, ámbito elegible y ubicación del proyecto.
- [ ] Completar operaciones FEDER plurirregionales y anteriores a 2014, fondos 2021–2027 a nivel de proyecto, Kohesio, MRR y Cooperación Española. Cotejar CCI y claves de operación al enlazar las fichas para evitar doble contabilización. Registrar en las fichas las fechas, geografía, beneficiario institucional, fuente y clases de financiación cuando estén publicadas.
- [ ] Obtener la distribución de AOD/TOSSD por agente, destino y tipo de flujo. La pantalla de publicaciones de Info@OD exigió validación humana para continuar el 17/11/2026. Buscar una descarga institucional que cubra esos campos o incorporar la exportación oficial tras la validación.
- [x] Enlazar los tres productos de financiación CORDIS y el de ayudas CDTI de F12 desde el catálogo de F10. El registro CORDIS conserva el identificador del acuerdo.
- [ ] Conciliar AEI, CDTI y los acuerdos CORDIS con los registros de financiación de F10 cuando exista una clave exacta. Enlazar FEGA y las demás ayudas agrarias con F14. Verificar importes y moneda, fuentes, reglas de publicación y alcance territorial.

## F11 · Educación, formación y universidad · `datos/educacion/`

- [x] Integrar 909 tablas de centros y unidades, matrícula, escolarización, repetición, profesorado, educación de adultos, resultados, formación profesional, becas, TIC, bibliotecas y gasto público de EDUCAbase. Preservar los cursos, cohortes, dimensiones y estados de cada edición.
- [x] Integrar 648 tablas de UNIVbase sobre matrícula, egreso, nuevo ingreso, centros y titulaciones, preinscripción, rendimiento, becas, personal, financiación e internacionalización. Preservar residencia del alumnado, sede del centro y desglose institucional como dimensiones de origen.
- [x] Integrar 83 tablas de la Encuesta de Gasto de los Hogares en Educación del INE para 2019/20 y 2023/24 y tres tablas de Eurostat sobre abandono, nivel educativo y participación en formación para España y las comunidades NUTS 2.
- [ ] Reintentar las distribuciones bloqueadas por sus URL exactas del [registro de captura](registry/education-capture.json). Comprobar las respuestas 5xx del servicio de UNIVbase y la exportación alternativa disponible. Contrastar el periodo incoherente `2026-26 (*)` de EDUCAbase en `mujer_02.px` antes de situarlo en el cronograma.
- [ ] Completar los cursos detallados y las ediciones históricas fuera de las series de EDUCAbase, UNIVbase y los libros de centros, becas, oferta universitaria y titulaciones. Verificar la distribución de gasto educativo del INE de 2011/12 y las series restantes UOE, AES, CVTS y de fuerza de trabajo de Eurostat.
- [ ] Integrar el directorio estatal por código de centro y el Registro General de Centros de FP, RUCT, y los directorios autonómicos y locales por sede y enseñanzas, con cobertura para las 17 comunidades y las dos ciudades autónomas. Verificar borrados, cambios de código y relación centro–sede antes de habilitar búsqueda y puntos.
- [ ] Enlazar indicadores con F02 y F04, universidades y campus con F12, y accesibilidad con F22. Verificar el tipo de geografía, unidades, cambios de clasificación y error muestral en cada cruce. [Cobertura y mantenimiento](docs/F11.md) · [Fuentes ampliables](registry/education-sources.json)

## F12 · Ciencia, investigación, innovación y patentes · `datos/ciencia/`

- [x] Incorporar las 713 tablas revisadas de I+D e innovación del INE, de indicadores y resultados anuales, y dos series Eurostat de gasto interno regional y créditos públicos de I+D. Mantener unidad legal, empresa estadística, sede, lugar de ejecución y variantes de edición tal como figuran.
- [x] Incorporar seis series de patentes de la EPO. Conservar solicitudes y concesiones europeas por año y campo tecnológico, solicitudes por residencia del primer solicitante con desglose autonómico y la referencia de solicitudes ante la oficina española.
- [x] Comprobar la discrepancia del libro de solicitudes EPO por campo tecnológico. Su nombre de descarga contiene `2016-2026`, mientras la ficha y las hojas cubren 2016–2025. Usar los años de las hojas.
- [x] Incorporar los proyectos con participación española de 7PM, Horizonte 2020 y Horizonte Europa con sus convocatorias, estado, organizaciones y cifras publicadas. Enlazar los metadatos de publicaciones de ambos programas Horizonte mediante el identificador de proyecto. Las fichas CORDIS de financiación aparecen también en el catálogo de F10.
- [x] Incorporar los 13 cortes anuales de ayudas CDTI de 2014 a 2026. Conservar los créditos y subvenciones, los importes y las clasificaciones territoriales que publica el organismo.
- [x] Cotejar las variantes provinciales de Baleares y Santa Cruz de Tenerife en CDTI. Conservar en consulta tabular el registro que declara Madrid como comunidad y Valencia como provincia. Mantener su cuantía en el total.
- [ ] Reintentar las ocho exportaciones presupuestarias de SICTI que devolvieron 599 en PC-Axis, CSV y Excel, y los tres libros OEPM 2024–2026 que devolvieron 503. Conservar los enlaces exactos y el error por fichero en [science-capture.json](registry/science-capture.json). Completar la propiedad industrial nacional por fases y territorios, incluidos marcas, diseños, modelos de utilidad y nombres comerciales.
- [ ] Completar los archivos antiguos de detalle del INE, el directorio RECIDI y los resultados y convocatorias complementarios de SICTI. Incorporar AEI por resolución y código. El selector CDTI anuncia 2000–2013, pero su descarga devuelve HTTP 400 y declara que el año solicitado no es válido. Localizar esos 14 cortes y las distribuciones complementarias.
- [ ] Integrar DIGITAL.CSIC, repositorios y directorios universitarios, informes, entregables y propiedades intelectuales restantes de CORDIS. Verificar la licencia y los identificadores de cada resultado. Completar la consulta individual y la conciliación con F10 mediante claves publicadas. [Fuentes y cobertura](docs/F12.md).

## F13 · Salud, sanidad, epidemiología y alimentación saludable · `datos/salud/`

- [x] Habilitar la consulta cartográfica y CSV de los indicadores F13, la ficha temática en Fuentes y la capa de puntos publicada por la Generalitat de Catalunya. Incorporar el registro de centros de Madrid por clase, comunidad y municipio.
- [x] Integrar las distribuciones publicadas del INE recogidas en la captura y conservar las incidencias por URL. Cargar los catálogos de hospitales, atención primaria y urgencias, las series seleccionadas de gasto público, el corte rectificado de listas de espera y la facturación de recetas de 2025 a septiembre de 2026. Conservar series diarias de MoMo y Kairós y cortes del anexo hospitalario de trasplantes de 2025, camas de Eurostat y esperanza de vida de la OMS. [Cobertura y reproducción](docs/F13.md).
- [x] Validar 6.373 productos en 0.8.12, incluidas 6.327 de las 6.329 tablas numeradas del INE localizadas. Cotejar pacientes del corte rectificado, una observación nacional de MoMo y los 5.609 puntos de Cataluña.
- [ ] Recuperar las tablas numeradas INE 55274 (defunciones por lugar de ocurrencia, 2017–2021, respuesta sin datos y reintento agotado) y 58244 (limitaciones infantiles y cuidados, error HTTP 500 tanto en la ficha como en PC-Axis y CSV).
- [ ] Completar INEbase con los índices históricos JAXI, encuestas discontinuadas, distribuciones incompatibles o que no respondieron y anexos metodológicos no estructurados. Al contrastar las causas de muerte, preservar la causa básica, las múltiples causas, los periodos provisionales y los definitivos. [Registro por distribución](registry/health-capture.json).
- [ ] Completar el Ministerio con CNH y SIAP históricos, actividad y dotación de SIAP y SIAE, RAE-CMBD, BDCAP, Barómetro Sanitario e INCLASNS. Incorporar desgloses del libro EGSP hasta cubrir todas sus hojas, listas de espera históricas y medición equivalente de cada servicio autonómico, consumo hospitalario y series de recetas anteriores.
- [ ] Incorporar REGCESS nacional con códigos y puntos oficiales. Confirmar el CRS del registro de Madrid y localizar distribuciones por cada servicio autonómico e INGESA. Resolver los registros sin posición publicada por fuente. Conservar códigos de centro y vigencia, ámbitos sanitarios propios y equivalencias auditadas con F01.
- [ ] Completar ISCIII/CNE y ECDC con series agregadas de RENAVE, SiVIRA, vacunación y vigilancia por patología. Completar OMS y Eurostat con sus distribuciones pertinentes para España. Conservar las definiciones de caso y diferenciar incidencia, prevalencia, mortalidad, recuento y estimación.
- [x] Incorporar el dato comparativo oficial de exceso de peso infantil de AESAN en ALADINO 2019 y 2023, enlazado entre F13 y F14.
- [x] Incorporar las cuatro tablas longitudinales de prevalencia EDADES y los dos cortes autonómicos de alcohol de 2024 publicados por OEDA.
- [ ] Completar AEMPS, OEDA y AESAN. Incluir CIMA, alertas y farmacovigilancia, las demás tablas EDADES, ESTUDES y los indicadores de adicciones, el control alimentario PNCOCA/SCIRI y el resto de ALADINO/ENALIA. Ampliar ONT con residencia del receptor, históricos, centros autorizados, tejidos y médula. [Inventario y orígenes](registry/health-sources.json).
- [ ] Relacionar población de F02, cuidados de F05 y alimentación de F14 mediante fichas cruzadas y definiciones comunes. Probar cada distribución adicional por territorio, edición, escala, estado de confidencialidad y valor publicado.

## F14 · Agricultura, ganadería, pesca, alimentación y medio rural · `datos/medio-rural/`

- [ ] Inventariar MAPA, FEGA/SIGPAC, SIAR, SIGA, AICA, ENESA, INE, autonomías, IEO y FAO. Integrar cultivos, superficies, rendimientos, campañas, regadío, explotaciones, cabaña, producción y precios, industria y cadena alimentaria, ayudas, seguros, capturas, flota y acuicultura.
- [ ] Incorporar desarrollo rural, pastos y usos, recintos publicados y caminos naturales por sus ediciones. Distinguir campaña y año, captura y desembarque, especie, producto, unidades, precio en origen y fase de la cadena. Identificar cambios de metodología y ámbitos pesqueros.
- [ ] Vincular ayudas F10, estaciones SIAR F17, áreas marítimas F19 y rutas F22/F26. Verificar superficies, unidades, campañas y los permisos de reutilización del parcelario.

## F15 · Naturaleza, biodiversidad, bosques y usos del territorio · `datos/naturaleza/`

- [ ] Recorrer MITECO, Parques Nacionales, GBIF.ES, IGN/CNIG, autoridades autonómicas, AEMA, JRC y Copernicus Land. Integrar hábitats, especies, observaciones, espacios protegidos, Red Natura, parques, inventarios forestales, usos/coberturas, restauración, fragmentación y ecosistemas.
- [ ] Conservar autoridad y vigencia de cada protección, escala y resolución, exactitud de observaciones y políticas de generalización publicadas. Distinguir cartografía de cobertura, inventario, distribución estimada y observación. Relacionar mallas y ediciones compatibles.
- [ ] Probar cronogramas de ediciones, fichas de recintos y resolución de mapas. Enlazar incendios y riesgos con F18, recursos agrícolas con F14 y hábitats marinos con F19.

## F16 · Agua continental, cuencas y acuíferos · `datos/agua/`

- [ ] Inventariar todas las confederaciones, administraciones hidráulicas autonómicas e insulares, MITECO, ACA, URA, Augas de Galicia, IGME y sistemas locales. Incorporar cuencas y demarcaciones, ríos, humedales, lagos, masas superficiales y subterráneas y acuíferos.
- [ ] Incorporar aforos, embalses, reservas, demandas y usos, abastecimiento, saneamiento, calidad, sequía, planificación e inundabilidad. Preservar códigos de estación y masa, unidad, estado hidrológico, día de medida, frecuencia y escala. Registrar los cambios de emplazamiento.
- [ ] Comprobar mapas y series para cada demarcación, incluidas las insulares. Enlazar avisos y observaciones de F17 y peligrosidad F18, sin atribuir a un municipio los totales de una cuenca.

## F17 · Tiempo, clima y cambio climático · `datos/clima/`

- [ ] Revisar AEMET, Meteocat, Euskalmet, MeteoGalicia, SIAR, otras redes oficiales, Oficina Española de Cambio Climático, C3S y JRC. Integrar estaciones, observaciones, predicciones, avisos, climatologías, extremos, índices, escenarios y proyecciones.
- [ ] Enumerar variables, estaciones, mallas, fechas y resoluciones, régimen de acceso y posibles claves de API. Conservar temperatura, viento, precipitación, nieve y demás unidades originales. Diferenciar referencia, emisión, validez, plazo, escenario y periodo climático.
- [ ] Verificar hora local/UTC, huecos, despliegue de raster, leyenda, actualidad y fechas correctas. Probar estaciones y superficies y enlazar datos de sequía F16, riesgos F18 y ambiente F20.

## F18 · Geología, suelos y riesgos naturales · `datos/geologia/`

- [ ] Enumerar IGME-CSIC, IGN, geoportales autonómicos, JRC y Copernicus Emergency. Incorporar litología, cartografía geológica y edafológica, geodiversidad, recursos del subsuelo, sismicidad, volcanismo y movimientos del terreno.
- [ ] Integrar mapas públicos de peligrosidad, exposición y riesgo. Separar un evento observado, la probabilidad a una escala y el escenario de planificación. Conservar geometría, fecha, resolución y edición; mantener metadatos de daños y eventos cuando se publiquen.
- [ ] Comprobar filtros temporales, fuentes de capas, escalas y consulta de eventos. Enlazar inundación F16, meteorología F17, incendios F15 y emergencias F29.

## F19 · Mar, litoral y oceanografía · `datos/mar/`

- [ ] Enumerar Instituto Hidrográfico de la Marina, Puertos del Estado, IEO-CSIC, UTM-CSIC, MITECO, Copernicus Marine y EMODnet. Integrar batimetría, cartas y cartografía hidrográfica, costa, dominio público, ámbitos marítimos oficiales, boyas y estaciones.
- [ ] Incorporar oleaje, mareas, corrientes, temperatura, salinidad, hábitats, calidad y seguimiento del medio marino por edición y cobertura. Conservar resolución, datum horizontal y vertical y fecha de validez. Distinguir observación, modelo y predicción.
- [ ] Habilitar consulta de las áreas marítimas oficiales relacionadas con España y comprobar que la máscara terrestre del atlas no tapa capas marinas al activarlas. Enlazar puertos, faros y navegación de F22, pesca de F14 y protección de F15.

## F20 · Aire, contaminación, residuos y presión ambiental · `datos/ambiente/`

- [ ] Enumerar MITECO, PRTR, CSN, INE, AEMA, CAMS y redes territoriales. Integrar estaciones, calidad del aire, emisiones, GEI, instalaciones y focos, ruido, residuos, reciclaje, plantas, suelos contaminados y vigilancia radiológica pública.
- [ ] Preservar unidad, sustancia, duración, estadístico, periodo, escala, validación y método. Distinguir valor medido, modelo y estimación de emisiones. Separar ubicación de una instalación y territorio afectado.
- [ ] Probar series de estaciones, leyendas por umbral y mapas continuos. Enlazar industria F07, clima F17 y energía F21, con una única fuente canónica.

## F21 · Energía y recursos energéticos · `datos/energia/`

- [ ] Revisar MITECO, IDAE, CORES, CNMC, autoridades territoriales y los operadores complementarios REData/eSIOS y Enagás. Incorporar generación, potencia instalada, demanda, consumo, renovables, hidrocarburos, gas, reservas, eficiencia, instalaciones y redes públicas.
- [ ] Integrar precios, puntos de suministro, gasolineras y recarga publicados. Conservar sistema, tiempo de referencia, resolución y estado estimado/real. Separar potencia de energía, consumo de producción y tarifa publicada de valor facturado.
- [ ] Probar escalas de ámbito eléctrico, consulta de instalaciones, series y signos. Enlazar comercio F08 y emisiones F20. Mantener identificada la naturaleza del organismo o del operador de cada producto.

## F22 · Transporte, movilidad, redes y logística · `datos/transporte/`

- [ ] Inventariar IGN, Transportes/OTLE, Punto de Acceso Nacional, DGT, Adif, Renfe, Aena, ENAIRE, Puertos del Estado y operadores públicos territoriales. Completar redes viarias, ferroviarias de todas las clases publicadas, caminos, estaciones, paradas, recorridos y servicios, incluido material histórico oficial.
- [ ] Incorporar horarios, movilidad, tránsito, vehículos, siniestralidad, aeropuertos, información aeronáutica pública, puertos, mercancías, faros y ayudas a la navegación. Distinguir ruta, tramo, servicio, frecuencia, viaje y aforo. Preservar estados de infraestructuras y ediciones de horarios.
- [ ] Probar continuidad y atributos de redes, consulta de enlaces y desgloses territoriales. Referenciar rutas, senderos y caminos canónicos con F14, F24 y F26 y activos portuarios con F19.

## F23 · Conectividad, telecomunicaciones y sociedad digital · `datos/conectividad/`

- [ ] Inventariar Secretaría de Estado de Telecomunicaciones/Conectemos, Red.es/ONTSI, CNMC, INE y autoridades autonómicas y locales. Integrar banda ancha, móvil, despliegue, servicios, infraestructuras publicables, acceso y uso, equipamiento TIC, competencias, brecha digital y digitalización.
- [ ] Distinguir cobertura declarada, servicio disponible, contratación y uso medido. Conservar tecnología, velocidad, resolución, fuente, fecha, método y unidad. No ampliar el ámbito de las encuestas a áreas demasiado pequeñas.
- [ ] Validar mallas, búsqueda territorial, series de cobertura y cambios de tecnología o estrato. Enlazar digitalización empresarial con F07.

## F24 · Turismo, destinos y alojamientos · `datos/turismo/`

- [ ] Revisar INE, Turespaña, SEGITTUR y administraciones y observatorios territoriales. Incorporar viajes, visitantes, gasto, ocupación, alojamientos, registros, plazas, estacionalidad, empleo turístico, destinos, recursos y rutas oficiales.
- [ ] Diferenciar turista, excursionista, viajero y residente, origen y destino, plaza y pernoctación, vivienda turística y establecimientos. Conservar estados de registro, ámbito de la encuesta, frecuencia y metodología.
- [ ] Probar establecimientos, datos nacionales y locales y series comparables. Vincular recursos de F15, rutas de F22/F26, empleo de F04 y sitios de F25 mediante sus fichas canónicas.

## F25 · Cultura, patrimonio, archivos, memoria y diversidad religiosa · `datos/cultura/`

- [ ] Recorrer CULTURABase, BNE, PARES, IPCE, Memoria Democrática, Observatorio del Pluralismo Religioso y administraciones territoriales. Integrar bienes, museos, bibliotecas, archivos, patrimonio documental, actividades, industrias, empleo y hábitos culturales.
- [ ] Incorporar lugares de memoria, fosas y centros de culto publicados con procedencia, vigencia y condiciones de uso. Revisar los accesos fallidos en la investigación. Asociar documentos solo a geografías justificadas por el original.
- [ ] Probar puntos, recintos, referencias documentales y series. Mantener licencias y créditos por recurso, y relacionar con turismo F24 y empleo F04.

## F26 · Deporte, ocio y actividades al aire libre · `datos/deporte/`

- [ ] Enumerar CSD/DEPORTEData, organismos territoriales, IGN, MAPA y gestores públicos. Incorporar instalaciones, licencias, clubes, práctica, gasto, empleo, competiciones y actividades publicadas.
- [ ] Completar grandes recorridos, senderos, itinerarios, equipamientos, señalización y accesibilidad oficiales. Preservar nombre, entidad responsable, tramo, fecha de edición y estado publicado.
- [ ] Probar itinerarios y fichas consultables, y distinguir disponibilidad y condiciones de un recorrido. Enlazar caminos y rutas de F14, F22 y F24 mediante el mismo objeto de origen.

## F27 · Elecciones y representación política · `datos/elecciones/`

- [ ] Enumerar Interior/Infoelectoral, autoridades electorales, Congreso, Senado, cámaras territoriales y portales autonómicos. Revisar el acceso alternativo oficial cuando una página falle. Integrar elecciones europeas, generales, autonómicas y locales disponibles, incluyendo todas las convocatorias y niveles publicados.
- [ ] Preservar censo, participación, votos, blancos, nulos, candidaturas, escaños y reglas por proceso, y composición y actividad representativa publicadas. Distinguir provisional, definitivo, repetición, convocatoria, circunscripción y agregado. Mantener evolución de candidaturas con identificadores y equivalencias verificadas.
- [ ] Probar mapas, leyendas, cronograma por convocatoria, fichas y contrastes de participación y escrutinio. Respetar el nivel público mínimo, límites por edición y supresiones.

## F28 · Administración, organización territorial y normativa · `datos/administracion/`

- [ ] Revisar Registro de Entidades Locales, DIR3, Función Pública, INVENTE, Portal de Transparencia, BOE y boletines y registros territoriales. Incorporar entidades, unidades, sedes, servicios, empleo público, estructura del sector público, normativa y disposiciones.
- [ ] Mantener jerarquías, vigencia, competencia, ámbito, organismo antecesor/sucesor y fuente. Distinguir sede, zona servida y demarcación oficial. Mantener relaciones de normativa por fecha y alcance, con geometría solo cuando exista una correspondencia verificable.
- [ ] Comprobar enlaces, búsqueda e historial institucional. Vincular presupuestos F09, contratación F10, personal F04 y límites geométricos F01.

## F29 · Justicia, seguridad, emergencias y defensa pública · `datos/justicia/`

- [ ] Revisar CGPJ, Fiscalía, Interior, Instituciones Penitenciarias, Defensa y autoridades territoriales. Incorporar organismos, demarcaciones, actividad judicial y fiscal, criminalidad agregada, estadísticas penitenciarias, protección civil, emergencias y estadísticas públicas de defensa dentro de su cobertura y licencia.
- [ ] Mantener diferencias entre denuncia, hecho, procedimiento, resolución y sentencia. Preservar demarcaciones y ediciones, medidas absolutas y tasas, revisiones y metodologías. Mantener los niveles de agregación publicados.
- [ ] Probar consulta de demarcaciones, recursos y series, y reconciliar cifras publicadas por ámbito. Enlazar igualdad y violencia de género F05, protección internacional F02 y riesgos naturales F18.

## Capacidad de publicación

- [ ] Preparar una forma de servir las siguientes capturas sin superar el límite de 1 GB de GitHub Pages. Esta revisión deja aproximadamente 984 MB en los datos publicados. Se conservan los índices INE de auditoría en el repositorio y se sirven sus versiones comprimidas en el visor. Comprueba el tamaño con cada ampliación y valida alternativas oficiales o un almacenamiento complementario antes de incorporar nuevos cubos grandes. [Límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## Verificación transversal antes de cerrar

- [ ] Revisar cada producto y edición contra su original. Confirmar fuentes completas, IDs estables, periodos, filtros, unidades, comprobaciones de integridad, cobertura, disponibilidad y casos de ausencia.
- [ ] Comprobar la consulta desde el menú temático y desde Fuentes. Verificar el mapa base, la leyenda, la superposición, reguladores, cronograma, ficha y descarga según el tipo de producto.
- [ ] Probar escritorio y móvil, ortofoto y contraste con otros fondos, territorios peninsulares e insulares, y al menos un caso de ausencia o histórico cuando exista.
- [ ] Ejecutar `npm run catalog:build`, `npm test` y `npm run build`. Añadir pruebas cuando falte cobertura de una regresión concreta. Confirmar que las observaciones se sirven bajo `datos/` y que el sitio abre en la raíz de Pages.
- [ ] Actualizar la matriz, la ficha de la fase y esta lista con la fecha y la evidencia de cierre. Registrar los impedimentos que sigan abiertos y su siguiente acción concreta.
