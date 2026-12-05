# Optional PDF reader

PDF import dynamically loads Mozilla PDF.js, pinned to `pdfjs-dist@6.5.438`,
from `https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/`.

PDF.js is copyright Mozilla Foundation and individual contributors, licensed
under Apache-2.0. Project: https://github.com/mozilla/pdf.js
License: https://github.com/mozilla/pdf.js/blob/master/LICENSE

PDF contents are read on the user's device. Only the reader and its support
files are downloaded. The ordinary drawing workspace does not load this library.

# Local QR code generation

`vendor/qrcode-generator.js` is the unmodified ECMAScript module distribution of
`qrcode-generator@2.0.4`, by Kazuhiko Arase. It is loaded on demand from the
same site as the application. Links are encoded in the browser without an API
or a link-shortening service.

Project: https://github.com/kazuhikoarase/qrcode-generator
License: [MIT](vendor/qrcode-generator.MIT.txt)

# School maps

All six backgrounds are bundled image files. No third-party map service loads
during drawing or when the map chooser opens. The credited source links are
optional.

- Present-day outlines, country borders and rivers: [Natural Earth 5.1.2](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson),
  [public domain](https://www.naturalearthdata.com/about/terms-of-use/).
  Files used: `ne_110m_land.geojson` (land.json),
  `ne_110m_admin_0_countries.geojson` (world.json),
  `ne_50m_admin_0_countries.geojson` (euro.json),
  `ne_10m_admin_0_countries.geojson` (cz.json), and
  `ne_10m_rivers_lake_centerlines.geojson` (rivers.json). Natural Earth
  generally represents de facto boundaries. These simplified backgrounds
  are not authoritative statements about sovereignty or legal borders.
- The two `map-*-1914.webp` images are adaptations of
  [CShapes 2.0](https://icr.ethz.ch/data/cshapes/) by Guy Schvitz, Seraina
  Rüegger, Luc Girardin, Lars-Erik Cederman, Nils Weidmann and Kristian
  Skrede Gleditsch (2022), *Mapping the International System, 1886–2017*,
  Journal of Conflict Resolution 66(1):144–161. Download
  [CShapes-2.0.geojson](https://icr.ethz.ch/data/cshapes/CShapes-2.0.geojson)
  as old.json. Filtered to 1 January 1914; projected, simplified, cropped
  where applicable and styled for classroom annotation. Natural Earth land
  shapes provide coastal context in gaps in the historical data. These two
  map images are separately licensed
  [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/),
  including when reused or adapted, and carry attribution on the image.
  Historical borders may be approximate. The maps do not imply that colonial
  areas were independent states.

Rebuild with `python scripts/render-school-maps.py DATA_DIR` using these
input filenames. Each historical and present-day pair uses the same extent
and projection (Europe: ETRS89-LAEA; world: Robinson).
