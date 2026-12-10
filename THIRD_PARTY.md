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

# MP3 audio export

The export uses LAME via [lamejs 1.2.1](https://github.com/zhuker/lamejs/tree/32f6198fc9d7dc69894977152a08442607738c40)
by Alex Zhukov and upstream contributors. The unmodified, separately loaded
browser library is `vendor/lamejs-1.2.1.min.js`. It is only downloaded from the
same site when needed to export audio; recordings are processed on the device.
Original LAME project: https://lame.sourceforge.io/.

- [Matching upstream source and build scripts (excluding test audio)](vendor/lamejs-1.2.1-source.tar.gz)
- [Upstream notice](vendor/lamejs-licenses/UPSTREAM.txt)
- The package declares [LGPL-3.0](vendor/lamejs-licenses/LGPL-3);
  [GPL-3](vendor/lamejs-licenses/GPL-3) and the [original LAME notice](vendor/lamejs-licenses/ORIGINAL-LAME-COPYING.txt)
  are included separately.
- The library is replaceable independently of Think Freely by providing a compatible
  script at the same path. The app code itself is not offered under the library's license.

## English pronunciation

The MP3 word clips under `assets/pronunciation/` are synthetic
speech generated with [Piper](https://github.com/OHF-Voice/piper1-gpl), using the
[en_GB-alba-medium voice](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/alba/medium).
Speech was generated for the app and converted to MP3; the files are not
excerpts from either training corpus. The application serves only the MP3 files,
not Piper or the model.

- [Alba speech corpus](https://doi.org/10.7488/ds/2506), Cassia Valentini-Botinhao
  and Junichi Yamagishi (2019), University of Edinburgh.
- [Hi-Fi TTS](https://www.openslr.org/109/), OpenSLR 109, reader 92 (Cori Samuel);
  training data for the model that Alba was built upon.

Both datasets are credited under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
separately from Think Freely's licence for original teaching materials.

For the fruit and vegetable set, selected pronunciations were checked against
Cambridge Dictionary ([chayote](https://dictionary.cambridge.org/pronunciation/english/chayote),
[celeriac](https://dictionary.cambridge.org/pronunciation/english/celeriac),
[lychee](https://dictionary.cambridge.org/pronunciation/english/lychee),
[kumquat](https://dictionary.cambridge.org/pronunciation/english/kumquat),
[cassava](https://dictionary.cambridge.org/pronunciation/english/cassava))
and Collins ([mangosteen](https://www.collinsdictionary.com/dictionary/english/mangosteen)).
No dictionary recordings are used or loaded.

The musical-instrument set also uses checked British-English phonemes for
[ukulele](https://dictionary.cambridge.org/pronunciation/english/ukulele),
[tambourine](https://dictionary.cambridge.org/pronunciation/english/tambourine),
[clarinet](https://dictionary.cambridge.org/pronunciation/english/clarinet) and
[maracas](https://dictionary.cambridge.org/pronunciation/english/maraca)
(the plural of maraca). No dictionary audio is shipped.

The astronomy clips for [Mercury](https://dictionary.cambridge.org/pronunciation/english/mercury),
[Saturn](https://dictionary.cambridge.org/pronunciation/english/saturn),
[Uranus](https://dictionary.cambridge.org/pronunciation/english/uranus) and
[asteroid](https://dictionary.cambridge.org/pronunciation/english/asteroid) use
British-English phonemes checked against Cambridge Dictionary, not its audio.

The fixed English words and examples in Words & sentences use the same voice
for local MP3 clips. Example starters have short pauses at blanks. Learner
input is not used to generate or request any of these clips.

The school gallery clip for [calculator](https://dictionary.cambridge.org/pronunciation/english/calculator) uses British-English phonemes checked against Cambridge Dictionary, not its audio.

## German and French gallery pronunciation

The fixed German and French catalogue names use synthetic MP3 speech rendered
with [Piper](https://github.com/OHF-Voice/piper1-gpl). Audio is delivered in
small packs from the same site, not generated from learner input. No models
or voice service are loaded by the application.

- German: [Thorsten medium](https://huggingface.co/rhasspy/piper-voices/tree/main/de/de_DE/thorsten/medium),
  trained on [Thorsten Voice](https://github.com/thorstenMueller/Thorsten-Voice)
  and adapted from the Flemish rdh base; both corpora are reported as CC0 in
  the model card.
- French: [SIWIS medium](https://huggingface.co/rhasspy/piper-voices/tree/main/fr/fr_FR/siwis/medium),
  trained on the [SIWIS French speech synthesis database](https://datashare.is.ed.ac.uk/handle/10283/2353)
  and adapted from [Hi-Fi TTS reader 92](https://www.openslr.org/109/), Cori Samuel.
  Both corpora are credited under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The clips are synthetic renditions of Think Freely catalogue labels, not
excerpts from either speaker corpus.

## Spanish, Slovak, Italian, Czech and Ukrainian gallery pronunciation

These same-origin packs use the same local Piper workflow. Voice models are
not shipped in the app. Individual pronunciations are synthetic and are not
clips from the datasets.

- Spanish: [davefx medium](https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_ES/davefx/medium),
  [OHF voice datasets](https://github.com/OHF-Voice/voice-datasets) and Flemish
  rdh base corpus (CC0).
- Slovak: [Lili medium](https://huggingface.co/rhasspy/piper-voices/tree/main/sk/sk_SK/lili/medium).
- Italian: [Paola medium](https://huggingface.co/rhasspy/piper-voices/tree/main/it/it_IT/paola/medium).
- Czech: [Jirka medium](https://huggingface.co/rhasspy/piper-voices/tree/main/cs/cs_CZ/jirka/medium).
  The Slovak, Italian and Czech corpora are credited to the
  [OHF voice datasets](https://github.com/OHF-Voice/voice-datasets) (CC0).
- Ukrainian: [Lada medium](https://huggingface.co/rhasspy/piper-voices/tree/main/uk/uk_UA/lada/medium),
  trained on [OpenTTS Lada](https://huggingface.co/datasets/speech-uk/opentts-lada)
  (Apache 2.0).

The Slovak, Italian, Czech and Ukrainian models were fine-tuned from the
[Hi-Fi TTS reader 92](https://www.openslr.org/109/) base, Cori Samuel (CC BY 4.0).

The five fixed names in the Layers of the atmosphere activity reuse the
Alba English voice and attribution above. The diagram is an original
schematic; see [NASA’s Earth’s Atmosphere Layers](https://science.nasa.gov/earth/earth-atmosphere/earths-atmosphere-a-multi-layered-cake/)
for the scientific background.
