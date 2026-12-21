// The hand-written index.d.ts and the implementation's types must describe
// the same functions: each is assignable to the other. index.d.ts leaves out
// `_extensionConflicts`, as @types/mime-types does.
import mimeTypes = require('..')
import implementation = require('../src/index')

const b: typeof mimeTypes = implementation
const lookup1: typeof implementation.lookup = mimeTypes.lookup
const contentType1: typeof implementation.contentType = mimeTypes.contentType
const extension1: typeof implementation.extension = mimeTypes.extension
const charset1: typeof implementation.charset = mimeTypes.charset
const charsets1: typeof implementation.charsets = mimeTypes.charsets
const types1: typeof implementation.types = mimeTypes.types
const extensions1: typeof implementation.extensions = mimeTypes.extensions
void [b, lookup1, contentType1, extension1, charset1, charsets1, types1, extensions1]

// what code typed against @types/mime-types writes (Express among it)
const type: string | false = mimeTypes.lookup('index.html')
const header: string | false = mimeTypes.contentType('json')
const ext: string | false = mimeTypes.extension('text/html')
const cs: string | false = mimeTypes.charsets.lookup('text/html')
const html: string | undefined = mimeTypes.types.html
const exts: string[] | undefined = mimeTypes.extensions['text/html']
void [type, header, ext, cs, html, exts]

// @ts-expect-error lookup takes a string
mimeTypes.lookup(1)
