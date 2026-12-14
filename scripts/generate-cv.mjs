import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const outputPath = resolve(here, '..', 'public', 'Nayla-Zahiranisa-CV.pdf')

const PAGE_WIDTH = 595.28
const PAGE_HEIGHT = 841.89
const MARGIN = 48
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2

const PLUM = '0.188 0.157 0.227'
const DEEP = '0.463 0.357 0.600'
const BODY = '0.250 0.220 0.290'
const SOFT = '0.430 0.390 0.480'
const LAVENDER = '0.847 0.780 0.941'
const RULE = '0.870 0.850 0.905'
const WHITE = '1 1 1'

const ops = []

function escapePdfText(value) {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-')
}

function fill(color) {
  ops.push(`${color} rg`)
}

function text(value, x, y, size, font = 'F1', color = BODY, spacing = 0) {
  fill(color)
  const spacingOp = spacing ? `${spacing} Tc` : '0 Tc'
  ops.push(
    `BT ${spacingOp} /${font} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${escapePdfText(value)}) Tj ET`,
  )
}

function rule(y, color = RULE, width = CONTENT_WIDTH) {
  fill(color)
  ops.push(`${MARGIN} ${y.toFixed(2)} ${width.toFixed(2)} 0.7 re f`)
}

function wrap(value, maxChars) {
  const words = value.split(/\s+/).filter(Boolean)
  const lines = []
  let line = ''

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (candidate.length > maxChars && line) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  }

  if (line) lines.push(line)
  return lines
}

function paragraph(value, y, options = {}) {
  const {
    size = 9.3,
    lineHeight = 12.2,
    maxChars = 104,
    font = 'F1',
    color = BODY,
    gap = 6,
    x = MARGIN,
  } = options

  const lines = wrap(value, maxChars)
  lines.forEach((line, index) => {
    text(line, x, y - index * lineHeight, size, font, color)
  })

  return y - lines.length * lineHeight - gap
}

function heading(value, y) {
  text(value.toUpperCase(), MARGIN, y, 8.7, 'F2', DEEP, 1.35)
  rule(y - 5)
  return y - 17
}

function experience({ role, organization, period, summary }, y) {
  text(role, MARGIN, y, 10.1, 'F2', PLUM)
  text(`${organization}  |  ${period}`, MARGIN, y - 11.5, 8, 'F1', DEEP)
  return paragraph(summary, y - 24, {
    size: 9.2,
    lineHeight: 12,
    maxChars: 106,
    gap: 3,
  })
}

function project({ title, meta, summary }, y) {
  text(title, MARGIN, y, 9.8, 'F2', PLUM)
  text(meta, MARGIN, y - 10.5, 7.9, 'F3', DEEP)
  return paragraph(summary, y - 22.5, {
    size: 9.1,
    lineHeight: 11.8,
    maxChars: 107,
    gap: 4,
  })
}

// Header band
fill(PLUM)
ops.push(`0 746.89 ${PAGE_WIDTH} 95 re f`)
text('NAYLA ZAHIRANISA', MARGIN, 800, 24, 'F2', WHITE, 0.4)
text(
  'PRODUCT THINKING  |  UI/UX DESIGN  |  SOFTWARE ENGINEERING',
  MARGIN,
  781,
  8.1,
  'F1',
  LAVENDER,
  1.15,
)
text(
  'naylazahiranisaa@gmail.com  |  Bogor, Indonesia  |  linkedin.com/in/nayla-zahiranisa',
  MARGIN,
  763,
  7.8,
  'F1',
  '0.90 0.87 0.94',
)
text('CURRICULUM VITAE', PAGE_WIDTH - MARGIN - 96, 800, 6.8, 'F2', '0.78 0.72 0.84', 1.3)

let y = 714

y = heading('Profile', y)
y = paragraph(
  'Information Technology Systems student at Cakrawala University working across project management, UI/UX design, and software engineering. Interested in turning operational problems into clear product concepts, thoughtful interfaces, and workable systems.',
  y,
)

y = heading('Education', y)
text('Cakrawala University', MARGIN, y, 10.1, 'F2', PLUM)
text('Bachelor of Information Technology System', MARGIN, y - 11.5, 8.9, 'F1', BODY)
text('June 2024 - Present  |  Bogor, Indonesia', MARGIN, y - 23, 7.9, 'F1', DEEP)
y -= 37

y = heading('Experience', y)
y = experience(
  {
    role: 'Field Education Consultant',
    organization: 'Cakrawala University',
    period: 'March 2025 - August 2025',
    summary:
      'Guided prospective students through program and admission decisions. Maintained relationships with students and parents, followed up through the enrollment process, and collaborated on educational events and promotional activities.',
  },
  y,
)
y = experience(
  {
    role: 'Head of Treasury',
    organization: 'Student Government Association - Cakrawala University',
    period: 'December 2024 - December 2025',
    summary:
      'Managed organizational operational budgets, prepared financial reports, and monitored budget allocation. Collaborated with student leaders and improved financial documentation through structured digital spreadsheets.',
  },
  y,
)

y = heading('Selected Projects', y)
y = project(
  {
    title: 'AssetOptima - IT Asset & License Optimizer',
    meta: 'Product concept, 2025  |  Product management, enterprise technology',
    summary:
      'Enterprise platform concept for mobile asset inventory, QR-based validation, predictive license forecasting, anomaly detection, and offboarding recommendations. The stated metrics are proposed targets, not verified outcomes.',
  },
  y,
)
y = project(
  {
    title: 'FindGrid - AI-Powered Campus Lost & Found',
    meta: 'Product concept  |  UI/UX design, software engineering',
    summary:
      'Campus lost-and-found platform concept with image-assisted matching, advanced search and filtering, ownership verification, secure authentication, and private communication.',
  },
  y,
)
y = project(
  {
    title: 'Tiket Kita',
    meta: 'UX case study  |  UI/UX design',
    summary:
      'Ticket booking UX research, user-flow mapping, and wireframe development focused on a clear, sequential booking experience with visible progress and a confident review step.',
  },
  y,
)
y = project(
  {
    title: 'CharmFashion & Glow.AI',
    meta: 'Product concept  |  Product design, UI/UX design',
    summary:
      'AI-assisted fashion and beauty consultation concept with a conversational preference flow, personalized direction, explainable recommendations, and room to refine results.',
  },
  y,
)

y = heading('Expertise', y)
y = paragraph(
  'Project Planning  |  Requirement Analysis  |  Team Coordination  |  Agile Methodologies  |  UX Research  |  User Flows  |  Wireframing  |  Interface Design  |  Frontend Fundamentals  |  Database Fundamentals',
  y,
  { size: 9.2, lineHeight: 12.6, maxChars: 112, gap: 8 },
)

y = heading('Tools', y)
y = paragraph(
  'Jira  |  Trello  |  Notion  |  Figma  |  FigJam  |  HTML  |  CSS  |  JavaScript  |  PHP  |  MySQL  |  GitHub  |  VS Code  |  Tableau',
  y,
  { size: 9.2, lineHeight: 12.6, maxChars: 112, gap: 0 },
)

rule(58, RULE, CONTENT_WIDTH)
text(
  'Portfolio case studies and references are available on request.',
  MARGIN,
  45,
  7.6,
  'F1',
  SOFT,
)
text('Nayla Zahiranisa', PAGE_WIDTH - MARGIN - 64, 45, 7.6, 'F2', DEEP)

if (y < 70) {
  throw new Error(`CV content overflowed the page (ended at y=${y.toFixed(1)}).`)
}

const stream = ops.join('\n')
const streamLength = Buffer.byteLength(stream, 'latin1')

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>',
  `<< /Length ${streamLength} >>\nstream\n${stream}\nendstream`,
]

const chunks = []
let byteLength = 0
const offsets = []

function push(value) {
  const buffer = Buffer.from(value, 'latin1')
  chunks.push(buffer)
  byteLength += buffer.length
}

push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n')

objects.forEach((body, index) => {
  offsets[index] = byteLength
  push(`${index + 1} 0 obj\n${body}\nendobj\n`)
})

const xrefStart = byteLength
let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
for (const offset of offsets) {
  xref += `${String(offset).padStart(10, '0')} 00000 n \n`
}
push(xref)
push(
  `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`,
)

mkdirSync(dirname(outputPath), { recursive: true })
writeFileSync(outputPath, Buffer.concat(chunks))

console.log(`CV written to ${outputPath}`)
console.log(`Content ended at y=${y.toFixed(1)} of ${PAGE_HEIGHT} (1 page).`)
