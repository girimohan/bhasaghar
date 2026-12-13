// Splits a SQL script into statements for drivers that run one statement at a time.
/** Splits a SQL script into statements, respecting quotes, comments and dollar quoting. */
export function splitStatements(text) {
  const out = []
  let start = 0, i = 0
  while (i < text.length) {
    const c = text[i], next = text[i + 1]
    if (c === '-' && next === '-') { i = text.indexOf('\n', i); if (i < 0) i = text.length; continue }
    if (c === '/' && next === '*') { i = text.indexOf('*/', i + 2) + 2; continue }
    if (c === "'" || c === '"') {
      i++
      while (i < text.length) { if (text[i] === c) { if (text[i + 1] === c) i += 2; else break } else i++ }
      i++; continue
    }
    if (c === '$') {
      const tag = /^\$[A-Za-z_]*\$/.exec(text.slice(i))?.[0]
      if (tag) { const end = text.indexOf(tag, i + tag.length); i = end + tag.length; continue }
    }
    if (c === ';') { out.push(text.slice(start, i)); start = i + 1 }
    i++
  }
  out.push(text.slice(start))
  return out
    .map(s => s.trim())
    .filter(s => s.replace(/--[^\n]*/g, '').trim())
    .filter(s => !/^(begin|commit)$/i.test(s.replace(/--[^\n]*/g, '').trim()))
}
