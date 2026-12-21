// Types for mime-types 3.0.2, in the shape of @types/mime-types 3.0.1
// (DefinitelyTyped, MIT). test/types.ts checks them against src/index.ts.

export function lookup(filenameOrExt: string): string | false

export function contentType(filenameOrExt: string): string | false

export function extension(typeString: string): string | false

export function charset(typeString: string): string | false

export namespace charsets {
  export const lookup: typeof charset
}

export const types: { [key: string]: string }

export const extensions: { [key: string]: string[] }
