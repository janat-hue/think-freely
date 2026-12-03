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
