import sectionArchives from '../registry/section-archives.json' with {type:'json'};
import localInventory from '../registry/local-territory.json' with {type:'json'};
import cnigHistory from '../registry/cnig-history.json' with {type:'json'};
import ignEditions from '../registry/ign-territory-editions.json' with {type:'json'};
import healthGeography from '../registry/health-geography.json' with {type:'json'};
import historicalImagery from '../datos/territorio/historical-imagery.json' with {type:'json'};
import ebroImagery from '../datos/territorio/ebro-1927/hojas.json' with {type:'json'};

export type WmsProvider={id:string;url:string;layers:string;styles?:string;tileEndpoint?:string;version?:'1.1.1'|'1.3.0';requestCrs?:string;sourceId:string;credit:string;bounds:[number,number,number,number];queryable?:boolean;infoFormat?:string};
type LocalProduct={id:string;title:string;sourceId:string;url:string;download:string;count:number;file:string;period:string;
  group?:string;center?:number[];credit?:string;geometry?:string;coverage?:string;layer?:string;minzoom?:number;missingCount?:number;missingFile?:string;directory?:string};
export type TerritoryLayer={id:string;name:string;group:string;minzoom:number;note:string;providers?:WmsProvider[];local?:LocalProduct};
export function localCredit(product:LocalProduct){
  if(product.credit)return product.credit;
  if(product.sourceId==='F005')return 'Seccionado cedido por el Instituto Nacional de Estadística';
  return 'Ayuntamiento de '+(product.sourceId==='F170'?'Madrid':'Barcelona')+' · CC BY 4.0';
}
const spain:[number,number,number,number]=[-18.5,27.5,4.7,44];
const dgc=(layers:string,queryable=true):WmsProvider=>({id:'dgc',url:'https://ovc.catastro.meh.es/cartografia/INSPIRE/spadgcwms.aspx',layers,sourceId:'F008',credit:'Dirección General del Catastro · condiciones INSPIRE',bounds:spain,queryable,infoFormat:'text/html'});
const nav:WmsProvider={id:'navarra',url:'https://inspire.navarra.es/services/CP/wms',layers:'CP:CadastralParcel',sourceId:'F165',credit:'Gobierno de Navarra · SITNA',bounds:[-2.55,41.9,-.7,43.4],queryable:true,infoFormat:'text/html'};
const araba:WmsProvider={id:'araba',url:'https://geo.araba.eus/WMS_INSPIRE_CP',layers:'CP.CadastralParcel',sourceId:'F177',credit:'Diputación Foral de Álava',bounds:[-3.3,42.4,-2.2,43.3],queryable:true,infoFormat:'text/html'};
const biz=(layers:string):WmsProvider=>({id:'bizkaia',url:'https://geo.bizkaia.eus/arcgisserverinspire/services/LurraldeAntolamendua_PlanificacionTerritorial/Katastro_Catastro/MapServer/WMSServer',layers,sourceId:'F178',credit:'Diputación Foral de Bizkaia',bounds:[-3.5,42.95,-2.4,43.5],queryable:true,infoFormat:'text/html'});
const gip=(layers:string):WmsProvider=>({id:'gipuzkoa',url:'https://b5m.gipuzkoa.eus/inspire/wms/gipuzkoa_wms',layers,sourceId:'F179',credit:'Diputación Foral de Gipuzkoa · b5m',bounds:[-2.65,42.9,-1.7,43.45],queryable:true,infoFormat:'text/html'});
const carto=(layers:string):WmsProvider=>({id:'cartociudad',url:'https://www.cartociudad.es/wms-inspire/direcciones-ccpp',layers,sourceId:'F007',credit:'CartoCiudad · IGN y colaboradores · CC BY 4.0',bounds:spain,queryable:true,infoFormat:'application/json'});
export const orthophotoEditions=ignEditions.orthophoto;
export type HistoricalPeriod={from:string;to:string};
const ignSerieB={
  name:'Americano · Serie B · IGN (1956–1957)',
  info:{
    note:'Mosaico del IGN que reúne las ortofotos publicadas del vuelo de 1956 y 1957. La cobertura del ICGC para Cataluña se puede elegir en la entrada contigua.',
    source:'https://centrodedescargas.cnig.es/CentroDescargas/ortofotos-ams-b',
  },
};
export function compareHistoricalBases(
  a:{name:string;period?:HistoricalPeriod},b:{name:string;period?:HistoricalPeriod},
){
  if(!a.period&&!b.period)return 0;
  return Number(b.period?.to??0)-Number(a.period?.to??0)
    ||Number(b.period?.from??0)-Number(a.period?.from??0)
    ||a.name.localeCompare(b.name,'es');
}
export const orthophotoSelectorEditions=orthophotoEditions.map(edition=>{
  const years=edition.name.match(/\b\d{4}\b/g);
  const period=years?{from:years[0],to:years[years.length-1]}:undefined;
  return {...edition,period,...(edition.id==='AMS_1956-1957'?ignSerieB:{})};
}).sort(compareHistoricalBases);
export const orthophotoBases=orthophotoSelectorEditions.filter(edition=>!['infoVuelos','infoExpeditasLIDAR'].includes(edition.id));
type HistoricalImage={
  id:string;name:string;group:string;sourceId:string;source:string;credit:string;license:string;period:HistoricalPeriod;
  coverage:string;note:string;bounds:[number,number,number,number];view:[number,number,number];maxzoom:number;minzoom?:number;dataFile?:string;
  raster:{type:'wms';url:string;layer:string}|{type:'tiles';url:string;scheme?:'tms'};sample:string;
};
const ebroImage:HistoricalImage={
  id:'flight-ebro-1927',name:'Cuenca del Ebro · Fotoplanos de 1927',group:'Ortofotos históricas y vuelos',
  sourceId:'F015',source:ebroImagery.source,credit:'Obra derivada de VueloCuencaEbro 1927 · © Confederación Hidrográfica del Ebro · CC BY 4.0 scne.es',
  license:'CC BY 4.0',period:{from:'1927',to:'1927'},
  coverage:'49 hojas MTN50 · 15,6 % de la demarcación hidrográfica del Ebro',
  note:'Mosaico de 49 hojas históricas desde La Rioja hasta el delta. Los originales tienen un píxel de 50 cm y conservan sus huecos y las imprecisiones del vuelo.',
  bounds:ebroImagery.bounds as HistoricalImage['bounds'],view:ebroImagery.view as HistoricalImage['view'],minzoom:7,maxzoom:18,
  raster:{type:'tiles',url:'pais-ebro://tiles/{z}/{x}/{y}'},sample:ebroImagery.sheets.find(sheet=>sheet.code==='0383')!.url,
  dataFile:'territorio/ebro-1927/hojas.json',
};
export const historicalImages=[...historicalImagery.images as HistoricalImage[],ebroImage];
export const historicalImageArchives=historicalImagery.archives;
export const historicalImageryRevision=ebroImagery.revision;
export function historicalImageTiles(image:HistoricalImage){
  const {raster}=image;
  if(raster.type==='tiles')return raster;
  return {url:wmsTile({id:image.id,url:raster.url,layers:raster.layer,sourceId:image.sourceId,
    credit:image.credit,bounds:image.bounds}),scheme:undefined};
}
export const canaryEditions=ignEditions.canary;
export function canaryCartography(edition:string):WmsProvider{
  return {id:'canary-cartography',url:'https://idecan2.grafcan.es/ServicioWMS/CARTO_EST',layers:edition,
    sourceId:'F155',credit:'GRAFCAN / ISTAC · IDECanarias',bounds:[-18.5,27.4,-13.15,29.6],
    queryable:canaryEditions.find(item=>item.id===edition)?.queryable,infoFormat:'text/html'};
}
const administrativeWms:TerritoryLayer[]=[
  {id:'ign-administrative-boundaries',name:'Líneas administrativas · IGN',group:'Divisiones territoriales',minzoom:7,note:'Servicio oficial de líneas administrativas.'},
  {id:'ign-administrative-units',name:'Unidades administrativas · IGN',group:'Divisiones territoriales',minzoom:7,note:'Servicio oficial de unidades administrativas.'},
  {id:'ign-historical-boundaries',name:'Inventario de límites históricos · IGN',group:'Cartografía por fecha',minzoom:7,note:'Conjunto de líneas históricas publicado por el IGN.'},
].map((layer,i)=>({...layer,providers:[{id:'ign-admin',url:'https://www.ign.es/wms-inspire/unidades-administrativas',
  layers:['AU.AdministrativeBoundary','AU.AdministrativeUnit','LimitesHistoricos'][i],
  sourceId:'F006',credit:'© IGN · CC BY 4.0',bounds:spain,queryable:true,infoFormat:'application/json'}]}));

export function historicOrthophoto(edition:string):WmsProvider{
  return {id:'ign-pnoa-history',url:'https://www.ign.es/wms/pnoa-historico',layers:edition,sourceId:'F006',
    credit:'Ortofotos históricas © IGN y colaboradores · CC BY 4.0',bounds:spain,
    queryable:orthophotoEditions.find(item=>item.id===edition)?.queryable,infoFormat:'text/html'};
}
const elevationLayers:TerritoryLayer[]=ignEditions.elevation.map(edition=>({
  id:'ign-'+edition.id.toLowerCase().replace('el.',''),name:edition.name+' · IGN',
  group:'Relieve y edificios',minzoom:9,note:'Servicio de elevaciones del IGN. Detalle y cobertura según el producto.',
  providers:[{id:'ign-elevation',url:'https://servicios.idee.es/wms-inspire/mdt',layers:edition.id,
    sourceId:'F006',credit:'Modelo de elevaciones © IGN · CC BY 4.0',bounds:spain,
    queryable:edition.queryable,infoFormat:'application/json'}],
}));
const localProducts:LocalProduct[]=[...localInventory.products,...sectionArchives.products,...cnigHistory.products];
export const healthLayers:TerritoryLayer[]=healthGeography.map(product=>({
  id:product.id,name:product.title,group:product.group,minzoom:product.minzoom,
  note:`${product.note} ${product.count.toLocaleString('es-ES')} de ${product.registered.toLocaleString('es-ES')} establecimientos en el mapa.`,
  local:product,
}));
export const territoryLayers:TerritoryLayer[]=[
  ...healthLayers,
  ...localProducts.map(product=>({
    id:product.id,name:product.title,group:product.group||(product.sourceId==='F005'?'Cartografía por fecha':product.sourceId==='F170'?'Madrid':'Barcelona'),
    note:product.count.toLocaleString('es-ES')+(product.geometry==='point'?' portales oficiales · ':product.geometry==='line'?' trazados oficiales · ':' recintos oficiales · ')+product.period,
    minzoom:product.minzoom??(product.layer
      ?product.layer.includes('autonomicas')?4:product.layer.includes('provinciales')?5:product.layer.includes('_histo_')?8:7
      :product.sourceId==='F005'||product.id.endsWith('-secciones')?10:8),local:product,
  })),
  {id:'country',name:'Costa y contorno de España',group:'Divisiones territoriales',minzoom:0,note:'Contorno de las unidades IGN. No delimita espacios marítimos.'},
  {id:'municipal',name:'Municipios',group:'Divisiones territoriales',minzoom:7,note:'Teselas vectoriales IGN; códigos contrastados con la relación INE de 2026.'},
  {id:'comarcas',name:'Comarcas y divisiones supramunicipales',group:'Divisiones territoriales',minzoom:6,note:'Aragón, Cataluña, Navarra, Comunitat Valenciana, Galicia, Euskadi y El Bierzo. Tipología y procedencia conservadas por entidad; cobertura ampliable.'},
  {id:'canary-comarcas-a1',name:'Comarcas estadísticas A1 · Canarias',group:'Divisiones territoriales',minzoom:7,note:'GRAFCAN / ISTAC · zonas estadísticas intermedias A1; no son comarcas administrativas.',providers:[{id:'canarias',url:'https://idecan2.grafcan.es/ServicioWMS/CARTO_EST',layers:'CME1',sourceId:'F155',credit:'GRAFCAN / ISTAC · IDECanarias',bounds:[-18.5,27.5,-13.2,29.5],queryable:true,infoFormat:'text/html'}]},
  {id:'canary-comarcas-a2',name:'Comarcas estadísticas A2 · Canarias',group:'Divisiones territoriales',minzoom:8,note:'GRAFCAN / ISTAC · zonas estadísticas intermedias A2; conservan su propia división.',providers:[{id:'canarias',url:'https://idecan2.grafcan.es/ServicioWMS/CARTO_EST',layers:'CME2',sourceId:'F155',credit:'GRAFCAN / ISTAC · IDECanarias',bounds:[-18.5,27.5,-13.2,29.5],queryable:true,infoFormat:'text/html'}]},
  {id:'nuclei',name:'Núcleos de población',group:'Poblaciones y direcciones',minzoom:9,note:'IGN · recintos y nombres publicados, con su código de origen.'},
  {id:'other-places',name:'Otras poblaciones',group:'Poblaciones y direcciones',minzoom:10,note:'IGN · asentamientos y otras poblaciones; no equivalen a municipios.'},
  {id:'unnamed-places',name:'Lugares sin topónimo conocido',group:'Poblaciones y direcciones',minzoom:12,note:'IGN · lugares sin nombre publicado; sin completar nombres por inferencia.'},
  {id:'postal-addresses',name:'Direcciones y portales · CartoCiudad',group:'Poblaciones y direcciones',minzoom:15,note:'Cobertura del servicio nacional. La búsqueda también admite direcciones.',providers:[carto('AD.Address')]},
  {id:'postcodes',name:'Ámbitos de códigos postales',group:'Poblaciones y direcciones',minzoom:10,note:'CartoCiudad · los ámbitos postales no son divisiones administrativas.',providers:[carto('codigo-postal')]},
  {id:'historical-orthophoto',name:'Ortofotografía histórica · PNOA',group:'Cartografía por fecha',minzoom:6,note:'Vuelos históricos y ediciones anuales del IGN. Cobertura propia de cada vuelo.',providers:[historicOrthophoto(orthophotoEditions[0].id)]},
  {id:'canary-cartography',name:'Cartografía estadística · Canarias',group:'Cartografía por fecha',minzoom:7,
    note:'Islas, entidades, distritos y secciones censales publicados por IDECanarias.',providers:[canaryCartography(canaryEditions[0].id)]},
  {id:'gipuzkoa-toponyms',name:'Toponimia · Gipuzkoa',group:'Poblaciones y direcciones',minzoom:9,
    note:'Nombres geográficos publicados por b5m.',providers:[gip('gn.NamedPlace')]},
  ...administrativeWms,
  ...elevationLayers,
  {id:'sections',name:'Secciones censales',group:'Cartografía por fecha',minzoom:10,note:'INE · seccionado según la edición elegida, independiente del año estadístico.'},
  {id:'historical-limits',name:'Límites administrativos históricos',group:'Cartografía por fecha',minzoom:7,note:'IGN · fechas entre 05/07/2009 y 28/07/2026. No modifica las geometrías actuales.'},
  {id:'hillshade',name:'Sombreado del terreno · IGN',group:'Relieve y edificios',minzoom:5,note:'Sombreado calculado sobre el modelo de elevaciones oficial.'},
  {id:'contours',name:'Curvas de nivel y cotas · BTN',group:'Relieve y edificios',minzoom:11,note:'Base Topográfica Nacional · detalle y equidistancia según escala.'},
  {id:'topographic-buildings',name:'Edificios · Base Topográfica Nacional',group:'Relieve y edificios',minzoom:13,note:'IGN · edificios y construcciones de la BTN; no son parcelas catastrales.'},
  {id:'parcels',name:'Parcelas catastrales',group:'Catastro',minzoom:15,note:'DGC y servicios forales de Navarra, Álava, Bizkaia y Gipuzkoa. Condiciones y actualización propias de cada fuente.',providers:[dgc('CP.CadastralParcel'),nav,araba,biz('9'),gip('cp.CadastralParcel')]},
  {id:'cadastral-buildings',name:'Edificios catastrales',group:'Catastro',minzoom:15,note:'DGC, Bizkaia y Gipuzkoa. No se presupone cobertura de las demás haciendas forales.',providers:[dgc('BU.Building'),biz('6'),gip('bu.building')]},
  {id:'building-parts',name:'Partes de edificios',group:'Catastro',minzoom:16,note:'DGC · unidades constructivas publicadas. Esta capa no ofrece consulta de atributos WMS.',providers:[dgc('BU.BuildingPart',false)]},
  {id:'cadastral-addresses',name:'Direcciones catastrales',group:'Catastro',minzoom:16,note:'DGC, Bizkaia y Gipuzkoa · numeración publicada; no muestra titulares.',providers:[dgc('AD.Address'),biz('0'),gip('ad.Address')]},
  {id:'cadastral-zoning',name:'Zonificación catastral',group:'Catastro',minzoom:13,note:'DGC, Bizkaia y Gipuzkoa · polígonos y zonificación, con tipologías propias.',providers:[dgc('CP.CadastralZoning'),biz('10'),gip('cp.CadastralZoning')]},
  {id:'cadastral-units',name:'Unidades administrativas catastrales',group:'Catastro',minzoom:10,note:'DGC y servicios de Bizkaia y Gipuzkoa · delimitaciones propias de cada sistema.',providers:[dgc('AU.AdministrativeUnit',false),biz('11'),gip('au.AdministrativeUnit')]},
  {id:'cadastral-boundaries',name:'Líneas administrativas catastrales',group:'Catastro',minzoom:10,note:'DGC y Gipuzkoa · no sustituye a las líneas del Registro Central de Cartografía.',providers:[dgc('AU.AdministrativeBoundary',false),gip('au.AdministrativeBoundary')]},
  {id:'cadastral-subparcels',name:'Subparcelas, solares y otros recintos',group:'Catastro',minzoom:16,note:'Bizkaia · subparcelas urbanas, subedificadas, no catastradas, rústicas, solares y BICE. Gipuzkoa · otras construcciones.',providers:[biz('2,3,4,5,7,8'),gip('bu.otherconstruction')]}
];
export const sectionEditions=[{id:'2026',name:'2026',layer:'WMS_INE_SECCIONES_G01:SU.VectorStatisticalUnit'},...Array.from({length:19},(_,i)=>{const year=2025-i;return {id:String(year),name:String(year),layer:`WMS_INE_SECCIONES_G01:Secciones_${year}`};}),{id:'C2011',name:'2011 · Censo de población y viviendas',layer:'WMS_INE_SECCIONES_G01:Secciones_Censo_Poblacion_Viviendas_2011'},{id:'C2001',name:'2001 · Censo de población y viviendas',layer:'WMS_INE_SECCIONES_G01:Secciones_Censo_Poblacion_Viviendas_2001'}];

export function sectionVectorUrl(layer:string,code?:string,field='CUSEC'){
  if(!sectionEditions.some(edition=>edition.layer===layer))throw new Error('Edición censal desconocida');
  const params=new URLSearchParams({SERVICE:'WFS',VERSION:'2.0.0',REQUEST:'GetFeature',
    TYPENAMES:layer,OUTPUTFORMAT:'application/json',SRSNAME:'EPSG:4326'});
  if(code!==undefined){
    if(!/^\d{10}$/.test(code)||!/^cusec$/i.test(field))throw new Error('Código de sección inválido');
    params.set('COUNT','1');
    params.set('CQL_FILTER',field+"='"+code+"'");
  }
  return 'https://www.ine.es/geoserver/ows?'+params;
}

export function wmsTile(provider:WmsProvider,extra:Record<string,string>={}){
  if(provider.tileEndpoint){
    const params=new URLSearchParams({f:'image',format:'png32',transparent:'true',bboxSR:'3857',imageSR:'3857',
      size:'256,256',layers:'show:'+provider.layers});
    return provider.tileEndpoint+'?'+params+'&bbox={bbox-epsg-3857}';
  }
  return wmsRequest(provider,{REQUEST:'GetMap',FORMAT:'image/png',TRANSPARENT:'TRUE',WIDTH:'256',HEIGHT:'256',...extra})+'&BBOX={bbox-epsg-3857}';
}

export function wmsRequest(provider:WmsProvider,options:Record<string,string>){
  const version=provider.version||'1.3.0';
  const url=new URL(provider.url);
  const params={SERVICE:'WMS',VERSION:version,LAYERS:provider.layers,STYLES:provider.styles||'',
    [version==='1.3.0'?'CRS':'SRS']:provider.requestCrs||'EPSG:3857',...options};
  for(const [key,value] of Object.entries(params))url.searchParams.set(key,value);
  return url.href;
}
