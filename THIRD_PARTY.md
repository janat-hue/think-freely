# Optional PDF reader

PDF import dynamically loads Mozilla PDF.js, pinned to `pdfjs-dist@6.5.438`,
from `https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/`.

PDF.js is copyright Mozilla Foundation and individual contributors, licensed
under Apache-2.0. Project: https://github.com/mozilla/pdf.js
License: https://github.com/mozilla/pdf.js/blob/master/LICENSE

PDF contents are read on the user's device. Only the reader and its support
files are downloaded. The ordinary drawing workspace does not load this library.
