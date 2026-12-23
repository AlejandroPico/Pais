"""Verify the 49 CNIG Ebro photoplan sheets and build the atlas manifest."""

import argparse
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

import numpy as np
import rasterio
from rasterio.enums import ColorInterp, Resampling
from rasterio.warp import transform, transform_bounds

ROOT = Path(__file__).resolve().parents[1]
SOURCE = "https://centrodedescargas.cnig.es/CentroDescargas/fotoplano-vuelo-historico-cuenca-ebro"
FILE_PATTERN = re.compile(r"CHE_1927_h50_(\d{4})_COG80\.tif", re.I)


def verify_sheet(row, originals):
    url = urlsplit(row["url"])
    name = url.path.rsplit("/", 1)[-1]
    match = FILE_PATTERN.fullmatch(name)
    if not match or match[1] != row["code"] or url.netloc != "ftpcdd.cnig.es" or url.scheme != "https" or url.query:
        raise ValueError(f"Distribución inesperada en la hoja {row['code']}")
    path = originals / name
    size = path.stat().st_size
    if abs(size / 2**20 - row["mib"]) >= .006:
        raise ValueError(f"Tamaño inesperado en {name}")
    with path.open("rb") as stream:
        sha256 = hashlib.file_digest(stream, "sha256").hexdigest()

    with rasterio.open(path) as sheet:
        if (sheet.crs.to_epsg() != 25830 or tuple(sheet.res) != (.5, .5)
                or sheet.colorinterp != (ColorInterp.gray, ColorInterp.alpha)
                or sheet.dtypes != ("uint8", "uint8") or not sheet.overviews(1)):
            raise ValueError(f"CRS, resolución o bandas inesperadas en {name}")
        shape = (min(512, sheet.height), min(512, sheet.width))
        alpha = sheet.read(2, out_shape=shape, resampling=Resampling.nearest)
        ys, xs = np.nonzero(alpha >= 240)
        if not len(xs):
            raise ValueError(f"La hoja {name} carece de píxeles visibles")
        # Choose a covered pixel near the middle of the visible footprint.
        index = ((xs - np.median(xs)) ** 2 + (ys - np.median(ys)) ** 2).argmin()
        sample = sheet.transform * (
            (xs[index] + .5) * sheet.width / shape[1], (ys[index] + .5) * sheet.height / shape[0],
        )
        return {
            "code": row["code"], "catalogId": row["sec"], "url": row["url"],
            "bytes": size, "sha256": sha256, "width": sheet.width, "height": sheet.height,
            "bounds": list(sheet.bounds),
            "mercatorBounds": list(transform_bounds(sheet.crs, "EPSG:3857", *sheet.bounds)),
            "sample": list(sample),
        }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("catalog", type=Path, help="Inventario del lote oficial con code, sec, url y mib")
    parser.add_argument("originals", type=Path, help="Carpeta temporal con los GeoTIFF del CNIG")
    parser.add_argument("--date", required=True, help="Fecha ISO de comprobación")
    args = parser.parse_args()
    catalog = json.loads(args.catalog.read_text(encoding="utf-8"))
    if len(catalog) != 49 or len({row["code"] for row in catalog}) != 49 or len({row["sec"] for row in catalog}) != 49:
        raise ValueError("Se requieren los 49 códigos y fichas distintos del lote oficial.")
    sheets = []
    for row in sorted(catalog, key=lambda a: a["code"]):
        sheet = verify_sheet(row, args.originals)
        sheets.append(sheet)
        print(f"{len(sheets)}/49  MTN50 {sheet['code']}", flush=True)

    # Zaragoza is inside sheet 0383. Use its verified coverage if encuadre changes in the original.
    west, south, east, north = zip(*(transform_bounds("EPSG:25830", "EPSG:4326", *s["bounds"]) for s in sheets))
    sample_sheet = next(sheet for sheet in sheets if sheet["code"] == "0383")
    [lon], [lat] = transform("EPSG:25830", "EPSG:4326", [sample_sheet["sample"][0]], [sample_sheet["sample"][1]])
    manifest = {
        "revision": args.date, "source": SOURCE, "sheetCount": len(sheets), "crs": "EPSG:25830",
        "resolutionMeters": .5, "bounds": [min(west), min(south), max(east), max(north)],
        "view": [round(lon, 6), round(lat, 6), 11], "sheets": sheets,
    }
    out = ROOT / "datos/territorio/ebro-1927/hojas.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
