#!/usr/bin/env node
// Checks that a heading never ships without its Latin half, and that a heading
// keeps its `#` marker.
//
// The terminology standard asks for headings in the shape `English (عربي)`, so a
// reader always sees the source's own words next to the Arabic. A heading that
// carries Arabic only is the defect that reaches a reader: it is invisible to
// check-kinney, because a heading with no Latin in it is still "Arabic enough"
// for that checker, and it is invisible to a build, because the page still
// renders.
//
// The second failure mode is the marker itself. A heading rewrite that drops
// the leading `#` turns a section title into a paragraph line: the page still
// renders, the anchor disappears, and the table of contents loses an entry.
// Nothing else in the toolchain notices.
//
// Two more places a page carries its structure were invisible to this checker
// until they were added: the frontmatter `title:` and HTML `<h1>`-`<h6>` tags.
// frontend-architecture writes every heading as `<h2 id="resources">` and has no
// `#` heading at all, so it used to report "0 headings" and pass while all 86 of
// its headings were Arabic-only. Titles matter for the same reason: a page whose
// headings were converted but whose `title:` was not still shows Arabic alone in
// the nav and the browser tab.
//
// This is a shape check, not a translation check. It says a heading has no
// Latin run in it, or that a line matches a source heading but is not marked as
// one. Whether the English is the right English is still the reviewer's call.
//

// Courses the owner has taken out of this pass, with the instruction that did it.
// A course listed here is reported as EXCLUDED and its violations do not count
// toward the exit code, because the alternative is a count that reads like
// unfinished work when it is a decision. Nothing is hidden: the row still prints
// its numbers, and naming the course prints every line.
const DECLARED_EXCEPTIONS = {
  'algorithms-unplugged':
    'the owner took this course out of the pass on 12 December (سيبك منه تجاهله خالص), so its headings stay as they are until he says otherwise',
};
// Usage:
//   node scripts/check-headings.mjs                  # every course, per-course counts
//   node scripts/check-headings.mjs kinney mooc      # named courses, every line listed
//   node scripts/check-headings.mjs --all --verbose  # every course, every line listed
//   node scripts/check-headings.mjs --bilingual-only # only courses whose pages carry both languages
//   node scripts/check-headings.mjs --json
//   node scripts/check-headings.mjs discrete-math --against origin/main
//                                                   # also report Arabic the pass
//                                                   # made shorter than it was at
//                                                   # that ref, i.e. the branch's
//                                                   # own diff against main
//
// A course is "bilingual" when its Arabic pages are staged in
// content-src/<course>-translations/ against English in content-src/<course>/,
// which is the layout that requires the `English (عربي)` shape. kinney keeps its
// translations in content-src/kinney-translations/ and counts as bilingual.
//
// Exit code is 1 when a scanned page has a heading with no Latin run, or a line
// that lost its heading marker, so this can gate a push. --bilingual-only is the
// mode for gating today's work: the Arabic-first courses are full of headings
// that are correct as they stand and would drown the signal.

import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args0 = process.argv.slice(2);
// --root lets the prepush comparison read a base commit checked out elsewhere.
const rootArg = args0.indexOf('--root');
const root = rootArg !== -1 ? path.resolve(args0[rootArg + 1]) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content');
const sourceRoot = path.join(root, 'content-src');

const LATIN = /[A-Za-z]/;
const ARABIC = /[\u0600-\u06FF]/;
const HEADING = /^(#{1,6})[ \t]+(.+?)[ \t]*$/;
// HTML headings, possibly more than one on a line.
const HTML_HEADING = /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
const HTML_OPEN = /<h([1-6])\b([^>]*)>/i;

// Inline code spans on one line, as [start, end) pairs. A tag written inside
// backticks is being quoted, not used: `the <h1>` in a sentence about markup is
// prose, and treating it as a heading makes the scan run on to a closing tag it
// may never find, swallowing the rest of the page including the fences in it.
function codeSpans(line) {
  const spans = [];
  let i = 0;
  while (i < line.length) {
    if (line[i] !== '`') {
      i += 1;
      continue;
    }
    let run = 0;
    while (line[i + run] === '`') run += 1;
    const fence = '`'.repeat(run);
    const close = line.indexOf(fence, i + run);
    if (close === -1) break;
    spans.push([i, close + run]);
    i = close + run;
  }
  return spans;
}

function insideCodeSpan(line, index) {
  return codeSpans(line).some(([start, end]) => index >= start && index < end);
}
// A fence can sit at any indent: inside a list item it is four spaces in, and a
// scan that only accepts up to three reads the code inside it as page structure.
// mit-6100l alone carries hundreds of Python comments that way.
const FENCE = /^[ \t]*(`{3,}|~{3,})/;

// A recorded correction is not a defect. The clipped-arabic rule compares a
// heading's Arabic against the base commit and cannot tell a deliberate
// correction from a clipped one: both change the letters. Courses record those
// in scripts/heading-allowlist.json, one entry per heading with the reason, and
// the entry is matched on the heading's exact current text so it cannot excuse a
// later, different heading on the same line.
const headingAllowlistPath = path.join(root, 'scripts/heading-allowlist.json');

function loadHeadingAllowlist(course) {
  if (!fs.existsSync(headingAllowlistPath)) return new Map();
  let entries = [];
  try {
    entries = JSON.parse(fs.readFileSync(headingAllowlistPath, 'utf8'));
  } catch (error) {
    console.error(`Ignoring unreadable scripts/heading-allowlist.json: ${error.message}`);
    return new Map();
  }
  const scoped = new Map();
  for (const entry of entries) {
    const entryCourse = entry.course ?? (entry.page ?? '').split('/')[1];
    if (entryCourse !== course) continue;
    scoped.set(`${entry.page}::${entry.kind ?? 'clipped-arabic'}::${entry.text}`, entry.reason ?? '');
  }
  return scoped;
}

const args = process.argv.slice(2).filter((a, i, all) => a !== '--root' && all[i - 1] !== '--root' && a !== '--against' && all[i - 1] !== '--against');
const json = args.includes('--json');
const verbose = args.includes('--verbose');
const bilingualOnly = args.includes('--bilingual-only');
const rawArgs = process.argv.slice(2);
const againstIndex = rawArgs.indexOf('--against');
const against = againstIndex !== -1 ? rawArgs[againstIndex + 1] : null;
const named = args.filter((a) => !a.startsWith('--'));

function listCourses() {
  if (!fs.existsSync(contentRoot)) return [];
  return fs
    .readdirSync(contentRoot, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .filter((name) => fs.readdirSync(path.join(contentRoot, name)).some((f) => f.endsWith('.md')))
    .sort();
}

function hasTranslations(course) {
  return (
    fs.existsSync(path.join(sourceRoot, `${course}-translations`)) ||
    (course === 'kinney' && fs.existsSync(path.join(sourceRoot, 'kinney-translations')))
  );
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

// Heading lines of a markdown file, skipping frontmatter and fenced code: a
// shell comment inside a fence is not a heading, and a sample `# Title` inside
// one is the source's example text, not this page's structure.
function scan(file) {
  return scanText(fs.readFileSync(file, 'utf8'));
}

function scanText(text) {
  const lines = text.split('\n');
  let i = 0;
  let title = null;
  if (lines[0] === '---') {
    i = 1;
    for (; i < lines.length && lines[i] !== '---'; i += 1) {
      const match = /^title:[ \t]*(.*)$/.exec(lines[i]);
      if (!match || title) continue;
      let value = match[1].trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      title = { line: i + 1, text: value };
    }
    i += 1;
  }
  let fence = null;
  const headings = [];
  const body = [];
  for (; i < lines.length; i += 1) {
    const line = lines[i];
    const marker = FENCE.exec(line);
    if (fence) {
      // Only a bare fence of the same character and at least the same length closes it.
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !line.slice(marker[0].length).trim()) fence = null;
      continue;
    }
    if (marker) {
      fence = marker[1];
      continue;
    }
    const match = HEADING.exec(line);
    if (match) {
      headings.push({ line: i + 1, level: match[1].length, text: match[2] });
      continue;
    }
    // HTML headings count as headings: a page can carry all of its structure
    // this way and no `#` line at all. The text may wrap onto following lines,
    // so the scan runs to the closing tag rather than stopping at the newline,
    // and the `id` is kept: it is what pairs a heading with its base copy.
    const open = HTML_OPEN.exec(line);
    if (open && !insideCodeSpan(line, open.index)) {
      const level = Number(open[1]);
      const idMatch = /\bid\s*=\s*["']([^"']+)["']/.exec(open[2] || '');
      const close = new RegExp(`</h${level}\\s*>`, 'i');
      let rest = line.slice(open.index + open[0].length);
      const parts = [];
      let last = i;
      let closed = false;
      for (;;) {
        const end = close.exec(rest);
        if (end) {
          parts.push(rest.slice(0, end.index));
          rest = rest.slice(end.index + end[0].length);
          closed = true;
          break;
        }
        parts.push(rest);
        last += 1;
        if (last >= lines.length) break;
        rest = lines[last];
      }
      const inner = parts.join(' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      if (inner) {
        headings.push({
          line: i + 1,
          level,
          text: inner,
          html: true,
          ...(idMatch ? { id: idMatch[1] } : {}),
        });
      }
      if (closed) {
        i = last;
        if (rest.trim()) body.push({ line: last + 1, text: rest });
      }
      continue;
    }
    body.push({ line: i + 1, text: line });
  }
  return { headings, body, title };
}

function sourceHeadings(course, relPath) {
  const candidates = [];
  if (course === 'kinney') {
    candidates.push(path.join(sourceRoot, 'kinney', relPath));
  }
  candidates.push(path.join(sourceRoot, `${course}-translations`, relPath));
  const english = path.join(sourceRoot, course, relPath);
  for (const candidate of candidates) {
    if (!fs.existsSync(candidate)) continue;
    const { headings } = scan(candidate);
    if (!headings.length) continue;
    return { file: candidate, headings };
  }
  // No staged translation: compare the published page against its English source.
  if (fs.existsSync(english)) {
    const { headings } = scan(english);
    if (headings.length) return { file: english, headings };
  }
  return null;
}

function firstScript(text) {
  // A leading code span keeps its own text: `use()` starts with a Latin letter,
  // so it is English-first even though the backtick comes before it.
  const plain = text.replace(/`([^`]*)`/g, '$1').replace(/[*_>\[\]()#]/g, ' ');
  for (const char of plain) {
    if (/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(char)) return 'ar';
    if (/[A-Za-z\u00C0-\u024F]/.test(char)) return 'la';
  }
  return 'none';
}

/** Arabic letters only, so a comparison ignores spacing, punctuation and the
 * English half that was added in front. */
function arabicLetters(text) {
  return text.replace(/[^\u0600-\u06FF]/g, '');
}

/** How much Arabic a heading carries, in letters. */
function arabicCount(text) {
  return (text.match(/[\u0600-\u06FF]/g) || []).length;
}

/** How much Latin a heading carries, in letters. */
function latinCount(text) {
  return (text.match(/[A-Za-z]/g) || []).length;
}

/**
 * A heading may have its Arabic re-worded: an agent who finds the wrong term has
 * to be able to fix it. What it may not do is lose Arabic, or lose the English it
 * already had. Counting letters rather than matching the old string is what lets
 * a correction through while still failing a heading that was gutted.
 */
function keepsBothLanguages(before, now) {
  return arabicCount(now) >= arabicCount(before) && latinCount(now) >= latinCount(before);
}

/** A page as it stood at a git revision, or null when the file did not exist. */
function scanAtRef(ref, file) {
  const shown = spawnSync('git', ['show', `${ref}:${file}`], { cwd: root, encoding: 'utf8' });
  if (shown.status !== 0) return null;
  return scanText(shown.stdout);
}

/** Headings of a file at a git revision, or null when the file did not exist. */
function headingsAtRef(ref, file) {
  const scanned = scanAtRef(ref, file);
  return scanned ? scanned.headings : null;
}

function levelSplit(violations) {
  const split = { h1: 0, deeper: 0 };
  for (const violation of violations) {
    if (violation.kind !== 'no-latin') continue;
    if (violation.level === 1) split.h1 += 1;
    else split.deeper += 1;
  }
  return split;
}

// The library's own furniture. Every course has these sections, they carry the
// same English in every book, and the mapping was never written down, so a course
// translated ninety-nine headings and left المراجع bare and nothing said so. They
// are a class rather than a list of exceptions: the Arabic is fixed, the English
// is fixed, and a page needs no vocabulary of its own to get one.
const STRUCTURAL_HEADINGS = new Map([
  ['مقدمة', 'Introduction'],
  ['مناقشة', 'Discussion'],
  ['الخلاصة', 'Conclusion'],
  ['المراجع', 'References'],
  ['قراءات إضافية', 'Further Reading'],
  ['شكر وتقدير', 'Acknowledgments'],
  ['ملاحظات', 'Notes'],
  ['الأسئلة الشائعة', 'FAQ'],
  ['تمارين', 'Exercises'],
]);

function structuralName(text) {
  // A structural heading may carry a numbering prefix or trailing punctuation and
  // is still the same heading: "## المراجع", "## 3. المراجع", "### المراجع."
  const bare = text
    .replace(/^[#\s]+/, '')
    .replace(/^[\u0660-\u0669\d]+(?:\.[\u0660-\u0669\d]+)*[.)]?\s*/, '')
    .replace(/[.:\u060C\u061B]+$/, '')
    .trim();
  return STRUCTURAL_HEADINGS.get(bare) || null;
}

function checkCourse(course) {
  const dir = path.join(contentRoot, course);
  const files = walk(dir).sort();
  const violations = [];
  const warnings = [];
  let headings = 0;
  let titles = 0;
  let sourced = 0;
  for (const file of files) {
    const rel = path.relative(dir, file);
    const { headings: found, body, title } = scan(file);
    headings += found.length;
    if (title) {
      titles += 1;
      if (firstScript(title.text) === 'ar') {
        violations.push({
          kind: 'no-latin-title',
          level: 0,
          file: `content/${course}/${rel}`,
          line: title.line,
          text: title.text,
        });
      }
    }
    for (const heading of found) {
      const first = firstScript(heading.text);
      if (first !== 'ar') continue;
      // A structural heading is the library's furniture, not a concept: it has a
      // fixed English in every course, so a bare one is a seam rather than a
      // missing translation, and it is counted as its own class.
      const structural = structuralName(heading.text);
      violations.push({
        kind: structural ? 'structural' : 'no-latin',
        level: heading.level,
        file: `content/${course}/${rel}`,
        line: heading.line,
        text: heading.text,
        ...(structural ? { note: `the library's ${structural}` } : {}),
        ...(heading.html ? { note: 'html heading' } : {}),
      });
    }

    // Arabic that got shorter or was replaced while the English went in front.
    // A conversion may add English and may move the Arabic behind it; it may not
    // drop or re-word the Arabic the heading already had. Positional pairing only,
    // and only where the heading count matches, so a shifted page is skipped
    // rather than misread.
    if (against) {
      const base = scanAtRef(against, `content/${course}/${rel}`);
      if (base) {
        // The title takes the same rule as a heading: a pass may add English in
        // front and may move the Arabic, but it may not shorten or drop it.
        if (title) {
          const beforeTitle = base.title ? base.title.text : '';
          if (beforeTitle && arabicCount(beforeTitle) && !keepsBothLanguages(beforeTitle, title.text)) {
            violations.push({
              kind: 'clipped-arabic',
              level: 0,
              file: `content/${course}/${rel}`,
              line: title.line,
              text: title.text,
              note: `title at ${against}: ${base.title.text}`,
            });
          }
        }
        // Markdown headings pair by position, and only when the count matches:
        // a shifted page is skipped rather than misread.
        const marked = found.filter((h) => !h.html);
        const baseMarked = base.headings.filter((h) => !h.html);
        if (baseMarked.length === marked.length) {
          for (let i = 0; i < marked.length; i += 1) {
            const before = baseMarked[i].text;
            const now = marked[i].text;
            if (!arabicCount(before)) continue;
            if (keepsBothLanguages(before, now)) continue;
            violations.push({
              kind: 'clipped-arabic',
              level: marked[i].level,
              file: `content/${course}/${rel}`,
              line: marked[i].line,
              text: marked[i].text,
              note: `at ${against}: ${baseMarked[i].text}`,
            });
          }
        }
        // HTML headings pair by `id`. Position cannot be used: a page that gains
        // or loses a heading shifts every line after it, and a wrapped heading
        // moves every position without changing what the page says.
        const baseHtml = new Map(
          base.headings.filter((h) => h.html && h.id).map((h) => [h.id, h]),
        );
        for (const heading of found.filter((h) => h.html && h.id)) {
          const previous = baseHtml.get(heading.id);
          if (!previous) continue;
          const before = previous.text;
          const now = heading.text;
          if (!arabicCount(before)) continue;
          if (keepsBothLanguages(before, now)) continue;
          violations.push({
            kind: 'clipped-arabic',
            level: heading.level,
            file: `content/${course}/${rel}`,
            line: heading.line,
            text: heading.text,
            note: `html heading #${heading.id} at ${against}: ${previous.text}`,
          });
        }
      }
    }

    // A heading that lost its marker: a body line that begins with a heading
    // from the page's own source and continues into a parenthetical.
    const source = sourceHeadings(course, rel);
    if (!source) continue;
    sourced += 1;
    const sourceTexts = source.headings
      .map((h) => h.text.trim())
      .filter((t) => t.length >= 4)
      .sort((a, b) => b.length - a.length);
    for (const entry of body) {
      const text = entry.text.trim();
      if (!text || text.startsWith('|') || text.startsWith('>')) continue;
      for (const sourceText of sourceTexts) {
        if (!text.startsWith(sourceText)) continue;
        const rest = text.slice(sourceText.length);
        if (!/^\s*\(.+\)\s*$/.test(rest)) continue;
        violations.push({
          kind: 'lost-marker',
          level: 0,
          file: `content/${course}/${rel}`,
          line: entry.line,
          text,
          note: `source heading: ${sourceText}`,
        });
        break;
      }
    }

    const published = found.filter((h) => !h.html).length;
    if (source.headings.length && published < source.headings.length) {
      warnings.push({
        kind: 'heading-count',
        file: `content/${course}/${rel}`,
        note: `${published} heading(s) against ${source.headings.length} in ${path.relative(root, source.file)}`,
      });
    }
  }
  const allowlist = loadHeadingAllowlist(course);
  const excused = [];
  const kept = [];
  for (const violation of violations) {
    const key = `${violation.file}::${violation.kind}::${violation.text}`;
    if (allowlist.has(key)) excused.push({ ...violation, reason: allowlist.get(key) });
    else kept.push(violation);
  }
  return {
    course,
    files: files.length,
    headings,
    titles,
    sourced,
    violations: kept,
    excused,
    warnings,
    levels: levelSplit(kept),
  };
}

const courses = (named.length ? named : listCourses()).filter((course) =>
  fs.existsSync(path.join(contentRoot, course)),
);
const scoped = bilingualOnly ? courses.filter(hasTranslations) : courses;
const unknown = named.filter((course) => !fs.existsSync(path.join(contentRoot, course)));
if (unknown.length) {
  console.error(`unknown course(s): ${unknown.join(', ')}`);
  process.exit(1);
}

const results = scoped.map(checkCourse);
// A course with pages but no source to align them against is not checked for
// a lost marker or a shortened Arabic: only the no-Latin scan ran. Say so,
// because "clean" there means less than it does for the rest.
const unaudited = results.filter((r) => r.files && !r.sourced);
if (unaudited.length) {
  console.error(
    `unaudited (${unaudited.length} course(s), no source in content-src to align against): ${unaudited
      .map((r) => r.course)
      .join(', ')}`,
  );
}

const excluded = results.filter((r) => DECLARED_EXCEPTIONS[r.course]);
const counted = results.filter((r) => !DECLARED_EXCEPTIONS[r.course]);
const failing = counted.filter((r) => r.violations.length);
const total = counted.reduce((sum, r) => sum + r.violations.length, 0);
if (excluded.length) {
  console.error(
    `excluded (${excluded.length} course(s), declared by the owner): ${excluded
      .map((r) => `${r.course}, ${DECLARED_EXCEPTIONS[r.course]}`)
      .join('; ')}`,
  );
}

if (json) {
  console.log(
    JSON.stringify(
      {
        courses: results.map((r) => ({
          course: r.course,
          pages: r.files,
          headings: r.headings,
          titles: r.titles,
          sourced: r.sourced,
          unaudited: !r.sourced,
          excluded: Boolean(DECLARED_EXCEPTIONS[r.course]),
          violations: r.violations.length,
          noLatin: r.violations.filter((v) => v.kind === 'no-latin').length,
          noLatinTitles: r.violations.filter((v) => v.kind === 'no-latin-title').length,
          structural: r.violations.filter((v) => v.kind === 'structural').length,
          h1: r.levels.h1,
          deeper: r.levels.deeper,
          lostMarker: r.violations.filter((v) => v.kind === 'lost-marker').length,
          clippedArabic: r.violations.filter((v) => v.kind === 'clipped-arabic').length,
          warnings: r.warnings.length,
        })),
        total,
      },
      null,
      2,
    ),
  );
} else {
  const single = named.length > 0 || verbose;
  for (const result of results) {
    const noLatin = result.violations.filter((v) => v.kind === 'no-latin').length;
    const noLatinTitles = result.violations.filter((v) => v.kind === 'no-latin-title').length;
    const lost = result.violations.filter((v) => v.kind === 'lost-marker').length;
    const clipped = result.violations.filter((v) => v.kind === 'clipped-arabic').length;
    const structural = result.violations.filter((v) => v.kind === 'structural').length;
    const declared = Boolean(DECLARED_EXCEPTIONS[result.course]);
    const flag = declared ? 'EXCL' : result.violations.length ? 'FAIL' : 'ok  ';
    console.log(
      `${flag} ${result.course.padEnd(28)} ${String(result.files).padStart(4)} pages ${String(
        result.headings,
      ).padStart(5)} headings ${String(result.titles).padStart(4)} titles  no-latin ${String(
        noLatin,
      ).padStart(4)}  no-latin-title ${String(noLatinTitles).padStart(3)}  lost-marker ${String(
        lost,
      ).padStart(3)}  clipped-arabic ${String(clipped).padStart(4)}  structural ${String(structural).padStart(3)}  H1 ${String(result.levels.h1).padStart(4)}  H2+ ${String(
        result.levels.deeper,
      ).padStart(4)}  warnings ${String(result.warnings.length).padStart(3)}`,
    );
    if (!single) continue;
    for (const excused of result.excused ?? []) {
      console.log(`     EXCUSED ${excused.file}:${excused.line} ${excused.kind} — ${excused.reason}`);
    }
    for (const violation of result.violations) {
      console.log(`     ${violation.file}:${violation.line} ${violation.kind}`);
      console.log(`       ${violation.text}`);
      if (violation.note) console.log(`       ${violation.note}`);
    }
    for (const warning of result.warnings) {
      console.log(`     ${warning.file} ${warning.kind}: ${warning.note}`);
    }
  }
  console.log(
    `\n${results.length} course(s): ${counted.length - failing.length} clean, ${
      failing.length
    } with violations, ${excluded.length} excluded, ${total} violation(s)`,
  );
  if (failing.length && !single) {
    console.log('name a course, or pass --verbose, to list every line');
  }
}

process.exit(total ? 1 : 0);
