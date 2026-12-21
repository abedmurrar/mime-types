'use strict'

// The fork against mime-types 3.0.2 on the same calls: operations per second
// for each, and the ratio. Run with `npm run bench`. CI writes the table to
// the job summary. The calls are the ones Express makes: res.type() and
// express.static (lookup, contentType), req.is() and res.format()
// (lookup), and res.send's default charset (charset).

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('mime-types-3.0.2')

const cases = {
  'lookup, file path': (m) => m.lookup('/static/css/site.css'),
  'lookup, extension': (m) => m.lookup('json'),
  'lookup, unknown': (m) => m.lookup('file.bogus'),
  'contentType, extension': (m) => m.contentType('html'),
  'contentType, type': (m) => m.contentType('application/json'),
  'charset, type with parameters': (m) => m.charset('text/html; charset=utf-8'),
  'extension, type': (m) => m.extension('image/png')
}

async function main() {
  for (const fn of Object.values(cases)) {
    if (fn(fork) !== fn(reference)) {
      throw new Error('different results')
    }
  }

  const rows = []
  for (const [name, fn] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('3.0.2', () => fn(reference))
    bench.add('fork', () => fn(fork))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 3.0.2 (ops/s) | fork (ops/s) | fork / 3.0.2 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
