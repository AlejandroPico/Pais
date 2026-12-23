"""F00: build a reproducible, offline registry from the preserved research.

Cataloguing is not ingestion. Keep the three discovery inventories separate;
only explicitly registered, working map products are labelled integrated.
"""
import csv
import gzip
import hashlib
import io
import json
import os
from pathlib import Path
from catalog_relationships import enrich_national, link_ine
from build_fiscal_registry import TOPICS

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'datos/catalogo'
RESEARCH = ROOT / 'datos/catalogo/investigacion'


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')).encode()


def atomic(path, body):
    tmp = path.with_suffix(path.suffix + '.tmp')
    tmp.write_bytes(body)
    os.replace(tmp, path)


def build():
    plan = read(ROOT / 'docs/planning/fasciculos.json')
    research = read(RESEARCH / 'fuentes-tematicas.json')
    publishers = read(RESEARCH / 'publicadores-catalogo-nacional.json')
    ioe = read(RESEARCH / 'operaciones-ioe-detalladas.json')
    ine = read(ROOT / 'datos/catalogo/investigacion/ine-catalog.json')
    registered = read(ROOT / 'registry/products.json')
    categories = [{'id': f['id'], 'name': f['title']} for f in plan['fascicles'] if f['id'] != 'F00']
    routes = {r['sourceId']: r for r in plan['sourceRoutes']}
    sector_routes = {r['sector']: r['candidateFascicles'] for r in plan['ioeSectorRoutes']}
    sources = []
    for s in research['sources']:
        route = routes[s['id']]
        sources.append(dict(id=s['id'], name=s['name'], url=s['url'], kind='research',
                            group=s['group'], families=s['families'], coverage=s['geography'],
                            access=s['access'], notes=s['note'], reviewedAt=s['reviewedAt'],
                            candidateCategories=route['candidateFascicles'],
                            routingMode=route['mode'], license=None,
                            complementary=route['complementaryOperator'],
                            links=s.get('links', [])))
    for s in publishers['publishers']:
        sources.append(dict(id='publisher:' + s['id'], name=s['name'], url=s['catalogUrl'],
                            kind='publisher', officialId=s['id'], datasetCount=s['datasets'],
                            coverage='Según cada producto', license=None,
                            notes='Entrada del catálogo federado; puede corresponder a una fuente ya descrita en el directorio. No sumar ambos directorios como organismos únicos.',
                            families=[], candidateCategories=[], access='Revisar las distribuciones de cada conjunto',
                            apiUrl=s['apiUrl']))
    sources.append(dict(id='aux:terrain', name='Mapzen / USGS y fuentes del DEM Terrarium',
                        kind='auxiliary', url='https://github.com/tilezen/joerd/blob/master/docs/attribution.md',
                        coverage='Modelo global utilizado en España', families=['Elevación del terreno'],
                        notes='Modelo auxiliar; no es el MDT de alta resolución del IGN.',
                        license='Según las fuentes originales del modelo', candidateCategories=['F01']))
    products = dict(available=registered['products'], ioe=[], ine=[], national=[])
    territory_path = ROOT / 'registry/territory-products.json'
    if territory_path.exists():
        territory = read(territory_path)
        products['available'] = products['available'] + territory['available']
        products['territory'] = territory['inventory']
    demography_path = ROOT / 'registry/demography-products.json'
    if demography_path.exists():
        demography = read(demography_path)
        products['available'] += demography['available']
        products['demography'] = demography['inventory']
    welfare_path=ROOT/'registry/welfare-products.json'
    if welfare_path.exists():
        welfare=read(welfare_path);products['available']+=welfare['available'];products['welfare']=welfare['inventory']
    care_path=ROOT/'registry/care-products.json'
    if care_path.exists():
        care=read(care_path)
        products['available']+=care['available']
        products['care']=care['inventory']
    economy_path=ROOT/'registry/economy-products.json'
    if economy_path.exists():
        economy=read(economy_path)
        products['available']+=economy['available']
        products['economy']=economy['inventory']
    housing_path=ROOT/'registry/housing-products.json'
    if housing_path.exists():
        housing=read(housing_path)
        products['available']+=housing['available']
        products['housing']=housing['inventory']
    commerce_path=ROOT/'registry/commerce-products.json'
    if commerce_path.exists():
        commerce=read(commerce_path)
        products['available']+=commerce['available']
        products['commerce']=commerce['inventory']
    fiscal_path=ROOT/'registry/fiscal-products.json'
    if fiscal_path.exists():
        fiscal=read(fiscal_path)
        products['available']+=fiscal['available']
        products['fiscal']=fiscal['inventory']
        governmental_accounts={t['Id'] for o in ine['operations'] if o['Id']==246 for t in o['tables']}
        for product in products['available']:
            kind,_,tid=product['id'].partition(':')
            if product['id']=='welfare:920001' or (kind=='commerce' and tid.isdigit() and int(tid) in governmental_accounts):
                product['categoryIds'].append('F09')
    funding_path=ROOT/'registry/funding-products.json'
    if funding_path.exists():
        funding=read(funding_path)
        products['available']+=funding['available']
        products['funding']=funding['inventory']
    education_path=ROOT/'registry/education-products.json'
    if education_path.exists():
        education=read(education_path)
        products['available']+=education['available']
        products['education']=education['inventory']
    science_path=ROOT/'registry/science-products.json'
    if science_path.exists():
        science=read(science_path)
        for product in science['available']:
            if product['id'] in {'science:120101','science:120102','science:120103','science:120501'}:
                product['categoryIds'].append('F10')
        products['available']+=science['available']
        products['science']=science['inventory']
    health_path=ROOT/'registry/health-products.json'
    if health_path.exists():
        health=read(health_path)
        for product in health['available']:
            if product['id']=='health:130370':
                product['categoryIds'].append('F14')
        products['available']+=health['available']
        products['health']=health['inventory']
    labor_path=ROOT/'registry/labor-products.json'
    if labor_path.exists():
        labor=read(labor_path)
        products['available']+=labor['available']
        products['labor']=labor['inventory']
    if commerce_path.exists():
        shared = {7, 15, 40, 432, 256, 465}
        table_ids = {t['Id'] for op in ine['operations'] if op['Id'] in shared for t in op['tables']}
        for product in products['available']:
            if not product['id'].startswith(('housing:', 'economy:')):
                continue
            tid = product['id'].split(':',1)[1]
            if tid.isdigit() and int(tid) in table_ids:
                product['categoryIds'].append('F08')
    for o in ioe['operations']:
        fields = o['fields']
        products['ioe'].append(dict(id='ioe:' + o['code'], title=o['title'], sourceId='F002',
                                    responsible=fields.get('Servicio responsable'),
                                    categoryIds=[], suggestedCategoryIds=[x for x in sector_routes[fields['Sector o tema']] if x != 'F00'],
                                    status='por_revisar', url=o['url'],
                                    coverage=fields.get('Nivel de desagregación', 'Por verificar'),
                                    period=fields.get('Periodicidad de la difusión', 'Por verificar'),
                                    license=None, fields=fields, links=o['links'],
                                    notes='Ficha estadística recuperada. Reutilización, series y adaptación al mapa pendientes. Los destinos temáticos son orientativos.'))
    tables = {}
    for op in ine['operations']:
        for t in op['tables']:
            key = t['Id']
            if key not in tables:
                tables[key] = dict(id='ine:' + str(key), title=t['Nombre'], sourceId='F005',
                                   categoryIds=[], suggestedCategoryIds=[], status='por_revisar',
                                   url='https://www.ine.es/jaxiT3/Tabla.htm?t=' + str(key),
                                   coverage='Desglose por verificar', license=None,
                                   period={'from': t.get('Anyo_Periodo_ini'), 'to': t.get('Anyo_Periodo_fin')},
                                   operationIds=[], notes='Metadatos de tabla; no implica observaciones descargadas.')
            tables[key]['operationIds'].append(op['Id'])
    products['ine'] = list(tables.values())
    with gzip.open(RESEARCH / 'datasets-catalogo-nacional.csv.gz', 'rt', encoding='utf-8-sig') as f:
        for r in csv.DictReader(f, delimiter=';'):
            products['national'].append(dict(id=r['url_catalogo'], title=r['titulo'],
                                             sourceId='publisher:' + r['publicador_id'],
                                             url=r['url_catalogo'], categoryIds=[], suggestedCategoryIds=[],
                                             status='por_revisar', license=None))
    metadata_path = RESEARCH / 'datosgob-metadata.json.gz'
    with gzip.open(metadata_path, 'rt', encoding='utf-8') as source:
        federated_metadata = json.load(source)
    enrich_national(products['national'], federated_metadata['records'])
    # Editorial decisions live outside generated outputs and survive regeneration.
    reviews = read(ROOT / 'registry/reviews.json')['reviews']
    implemented = {p['id']: p for p in products['available']}
    applied = set()
    for review in reviews:
        inventory, product_id = review['inventory'], review['productId']
        assert inventory in {'ioe', 'ine', 'national'}, 'Invalid review inventory'
        assert (inventory, product_id) not in applied, 'Duplicate review'
        applied.add((inventory, product_id))
        product = next((p for p in products[inventory] if p['id'] == product_id), None)
        assert product is not None, 'Review refers to missing product'
        assert review.get('reason') and review.get('updatedAt'), 'Review needs reason and date'
        status = review.get('status', product['status'])
        assert status in registered['statusLabels'], 'Unknown integration state'
        history = review.get('history', [])
        previous = product['status']
        for event in history:
            assert event['from'] == previous and event.get('at') and event.get('reason'), 'Broken state history'
            assert event['to'] in registered['statusLabels']
            previous = event['to']
        assert previous == status, 'State change requires complete history'
        if status == 'bloqueado':
            assert review.get('nextAction'), 'Blocked product needs a next action'
        if status == 'integrado':
            target = implemented.get(review.get('implementedProductId'))
            assert target is not None, 'Integrated discovery entry needs a working map product'
            product['mapAction'] = target['mapAction']
        for key in ['status', 'categoryIds', 'coverage', 'period', 'license', 'unit', 'notes']:
            if key in review:
                product[key] = review[key]
        product['review'] = review
    link_ine(products, ine['operations'])
    source_ids = {s['id'] for s in sources}
    valid_categories = {c['id'] for c in categories}
    assert len(source_ids) == len(sources), 'Duplicate source IDs'
    assert len(products['national']) == publishers['datasetCount']
    assert not ioe['detailErrors'], 'Incomplete IOE snapshot'
    for kind, records in products.items():
        assert len({r['id'] for r in records}) == len(records), kind
        for r in records:
            assert r['sourceId'] in source_ids, r['id']
            assert set(r['categoryIds'] + r.get('suggestedCategoryIds', [])) <= valid_categories
            assert r['status'] != 'integrado' or kind == 'available' or r.get('review', {}).get('implementedProductId') in implemented
    # Validate before replacing any published registry. Existing files survive input errors.
    OUT.mkdir(parents=True, exist_ok=True)
    files = {}
    for kind, records in products.items():
        content = encode(records)
        body = gzip.compress(content, mtime=0)
        filename = kind + '.json.gz'
        atomic(OUT / filename, body)
        files[kind] = dict(file=filename, count=len(records), bytes=len(body), sha256=hashlib.sha256(body).hexdigest(), contentSha256=hashlib.sha256(content).hexdigest())
    input_paths = ['docs/planning/fasciculos.json', 'datos/catalogo/investigacion/fuentes-tematicas.json',
                   'datos/catalogo/investigacion/publicadores-catalogo-nacional.json', 'datos/catalogo/investigacion/operaciones-ioe-detalladas.json',
                   'datos/catalogo/investigacion/datasets-catalogo-nacional.csv.gz', 'datos/catalogo/investigacion/datosgob-metadata.json.gz',
                   'datos/catalogo/investigacion/ine-catalog.json', 'registry/products.json', 'registry/reviews.json']
    if territory_path.exists():
        input_paths.extend(['datos/territorio/historical-imagery.json','datos/territorio/ebro-1927/hojas.json'])
        input_paths.extend(['registry/territory-products.json', 'registry/local-territory.json', 'registry/section-archives.json', 'registry/cnig-history.json', 'datos/territorio/manifest.json', 'datos/territorio/official-wms.json', 'datos/territorio/official-layers.json', 'datos/territorio/section-vectors.json', 'datos/territorio/index.json', 'datos/territorio/comarcas.geojson', 'datos/territorio/bierzo-boundaries.json', 'datos/territorio/municipal-changes.json', 'registry/ign-territory-editions.json', 'datos/territorio/country.geojson', 'datos/territorio/country-atlas.geojson', 'datos/territorio/sea-atlas.geojson', 'datos/territorio/islets-atlas.geojson'])
    if demography_path.exists():
        input_paths.extend(['registry/demography-tables.json','registry/demography-products.json','datos/poblacion/ine/index.json','datos/poblacion/ine/inventory.json','datos/territorio/nomenclator/index.json','datos/poblacion/intercensal/index.json'])
    if welfare_path.exists():
        input_paths.extend(['registry/welfare-tables.json','registry/welfare-external.json','registry/welfare-products.json','datos/renta/ine/index.json','datos/renta/ine/inventory.json','datos/renta/aeat/index.json'])
    if labor_path.exists():
        input_paths.extend(['registry/labor-tables.json','registry/labor-products.json','datos/trabajo/ine/index.json','datos/trabajo/ine/inventory.json','datos/trabajo/sepe/sepe.json','datos/trabajo/seguridad-social/index.json'])
    if care_path.exists():
        input_paths.extend(['registry/care-tables.json','registry/care-products.json','datos/cuidados/ine/index.json','datos/cuidados/ine/inventory.json','datos/cuidados/imserso/index.json','datos/cuidados/seguridad-social/index.json'])
    if housing_path.exists():
        input_paths.extend(['registry/housing-tables.json','registry/housing-products.json','datos/vivienda/ine/index.json','datos/vivienda/ine/inventory.json','datos/vivienda/mivau/index.json','datos/vivienda/siu/layers.json'])
    if economy_path.exists():
        input_paths.extend(['registry/economy-tables.json','registry/economy-sources.json','registry/economy-products.json',
                            'registry/pages-archives.json','datos/economia/ine/index.json','datos/economia/ine/inventory.json',
                            'datos/economia/dae-historica/index.json','datos/economia/cna/index.json','datos/economia/miteco/index.json'])
    if commerce_path.exists():
        input_paths.extend(['registry/commerce-tables.json','registry/commerce-sources.json','registry/commerce-products.json',
                            'datos/comercio/ine/index.json','datos/comercio/ine/inventory.json','datos/comercio/bde/index.json',
                            'datos/comercio/datacomex/index.json','datos/comercio/dgoj/index.json'])
    if fiscal_path.exists():
        input_paths.extend(['registry/fiscal-sources.json','registry/fiscal-products.json',
                            *[f'datos/hacienda/{folder}/index.json' for folder in ('deuda-local','bde','igae','aeat','conprel')]])
    if funding_path.exists():
        _,section,folders=TOPICS['funding']
        input_paths.extend(['registry/funding-sources.json','registry/funding-products.json',
                            *[f'datos/{section}/{folder}/index.json' for folder in folders]])
    if education_path.exists():
        _,section,folders=TOPICS['education']
        input_paths.extend(['registry/education-sources.json','registry/education-products.json',
                            'registry/education-capture.json','registry/education-inputs.json','registry/education-archive.json',
                            *[f'datos/{section}/{folder}/index.json' for folder in folders]])
    if science_path.exists():
        _,section,folders=TOPICS['science']
        input_paths.extend(['registry/science-sources.json','registry/science-products.json',
                            'registry/science-capture.json','registry/science-inputs.json','registry/science-archive.json',
                            *[f'datos/{section}/{folder}/index.json' for folder in folders]])
    if health_path.exists():
        _,section,folders=TOPICS['health']
        input_paths.extend(['registry/health-sources.json','registry/health-products.json',
                            'registry/health-capture.json','registry/health-inputs.json','registry/health-archive.json',
                            'registry/health-geography.json',
                            *[f'datos/{section}/{folder}/index.json' for folder in folders]])
    provenance = [dict(path=p, sha256=hashlib.sha256((ROOT / p).read_bytes()).hexdigest()) for p in input_paths]
    revisions=[registered['revision'], federated_metadata['revision']]
    for path in [territory_path,demography_path,welfare_path,labor_path,care_path,housing_path,economy_path,commerce_path,fiscal_path,funding_path,education_path,science_path,health_path]:
        if path.exists():revisions.append(read(path)['revision'])
    index = dict(schemaVersion=1, researchSnapshot='2026-11-05', revision=max(revisions),
                 scope='Registro de metadatos. Los inventarios se solapan y sus recuentos no se suman como productos únicos. Solo Disponibles contiene productos utilizables en el mapa.',
                 categories=categories, sources=sources, files=files, provenance=provenance,
                 statusLabels=registered['statusLabels'],
                 categoryCoverage=[dict(categoryId=c['id'], available=sum(c['id'] in p['categoryIds'] for p in products['available']),
                                        ioeCandidates=sum(c['id'] in p['suggestedCategoryIds'] for p in products['ioe']),
                                        status='parcial' if any(c['id'] in p['categoryIds'] for p in products['available']) else 'pendiente') for c in categories])
    atomic(OUT / 'index.json', encode(index))
    print(json.dumps({k: v['count'] for k, v in files.items()}))


if __name__ == '__main__':
    build()
