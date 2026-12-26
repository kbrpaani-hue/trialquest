import { useMemo, useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyText } from '../lib/native';

const SQL_KEYWORDS = new Set(
  `select from where group by having order limit offset join left right inner outer full cross on as and or not in
  is null like between case when then else end distinct union all insert into values update set delete create table
  view index with over partition row_number rank dense_rank count sum avg min max cast round coalesce substr substring
  trim upper lower length exists any some asc desc primary key foreign references default check unique constraint
  integer int varchar char date datetime text numeric decimal float boolean true false current_date current_timestamp
  extract filter rows range preceding following unbounded current row window using natural lateral recursive`
    .split(/\s+/)
    .filter(Boolean),
);

const SAS_KEYWORDS = new Set(
  `data set run proc sql quit merge sort by import export infile file out keep drop rename retain length format
  informat label where if then else do end select when otherwise create table as from left right full join on group
  order having distinct insert into values update delete alter index quit; libname filename proc print contents means
  freq compare transpose sort summary tabulate report format chart univariate sgplot export xlsx csv dbms replace
  getnames out obs firstobs dsd truncover lrecl guessingrows scanline missing n mean std min max median sum range
  nmiss stderr t probt pctn pctsum colpctn rowpctn list nocol norow nopercent noobs noprint class var tables types
  id base compare nomatch listall outbase outcompare outdiff outnoequal outstat noprint; input datalines cards
  attrib stop output delete_ drop_ _null_ _n_ _error_ end;`
    .split(/\s+/)
    .filter(Boolean),
);

const EXCEL_KEYWORDS = new Set(
  `if ifs iferror ifna and or not xlookup vlookup hlookup lookup index match count countif countifs sum sumif sumifs
  average averageif averageifs min max minifs maxifs trim left right mid len text value concatenate unique sort
  filter pivot table refresh true false error na`
    .split(/\s+/)
    .filter(Boolean),
);

const KW_SETS: Record<string, Set<string>> = {
  sql: SQL_KEYWORDS,
  sqlite: SQL_KEYWORDS,
  mysql: SQL_KEYWORDS,
  postgres: SQL_KEYWORDS,
  sas: SAS_KEYWORDS,
  excel: EXCEL_KEYWORDS,
  formula: EXCEL_KEYWORDS,
  text: new Set<string>(),
  plain: new Set<string>(),
};

/** Words that are highlighted even though they exist as plain identifiers (SAS named options). */
const ALWAYS_KW = /^(run|quit|libname|filename|datalines|cards)$/i;

const TOKEN_SOURCE = [
  String.raw`/\*[\s\S]*?\*/`, // block comment
  String.raw`<!--[\s\S]*?-->`, // xml comment
  String.raw`--[^\n]*`, // sql comment
  String.raw`(?<=^|\n)[ \t]*\*[^\n]*`, // sas comment line
  String.raw`#[^\n]*`, // hash comment
  String.raw`"(?:[^"\\]|\\.)*"`, // double quoted string
  String.raw`'(?:[^'\\]|\\.)*'`, // single quoted string
  String.raw`&[A-Za-z_]\w*\.?`, // sas macro variable
  String.raw`<\/?[A-Za-z_][\w:.-]*|\/?>`, // xml tag delimiters / names
  String.raw`\b\d+(?:\.\d+)?\b`, // number
  String.raw`[A-Za-z_@][\w.-]*`, // identifier
].join('|');

function highlight(code: string, lang: string): ReactNode[] {
  const out: ReactNode[] = [];
  const keywords = KW_SETS[lang.toLowerCase()] ?? new Set<string>();
  const isXml = lang.toLowerCase() === 'xml' || lang.toLowerCase() === 'html';
  const re = new RegExp(TOKEN_SOURCE, 'g');
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code)) !== null) {
    if (m[0].length === 0) {
      re.lastIndex += 1;
      continue;
    }
    if (m.index > last) out.push(code.slice(last, m.index));
    const tok = m[0];
    let cls = '';
    if (
      tok.startsWith('/*') ||
      tok.startsWith('--') ||
      tok.startsWith('<!--') ||
      tok.startsWith('#') ||
      /^[ \t]*\*/.test(tok)
    )
      cls = 'tok-com';
    else if (tok.startsWith('"') || tok.startsWith("'")) cls = 'tok-str';
    else if (tok.startsWith('&')) cls = 'tok-pre';
    else if (/^\d/.test(tok)) cls = 'tok-num';
    else if (isXml && /^(<\/?[A-Za-z_]|\/?>)/.test(tok)) cls = 'tok-kw';
    else if (keywords.has(tok.toLowerCase()) || (lang.toLowerCase() === 'sas' && ALWAYS_KW.test(tok))) cls = 'tok-kw';
    if (cls) {
      out.push(
        <span key={key++} className={cls}>
          {tok}
        </span>,
      );
    } else {
      out.push(tok);
    }
    last = m.index + tok.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function CodeBlock({
  code,
  lang = 'text',
  title,
}: {
  code: string;
  lang?: string;
  title?: string;
}) {
  const [copied, setCopied] = useState(false);
  const nodes = useMemo(() => highlight(code, lang), [code, lang]);

  async function copy() {
    const ok = await copyText(code);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="code-block">
      <div className="code-head">
        <div className="code-head-left">
          <span className="code-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="code-title">{title ?? lang}</span>
        </div>
        <button type="button" className="code-copy" onClick={copy} aria-label="Copy code">
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      {/* tabIndex lets keyboard users scroll long lines inside the code block. */}
      <pre className="code-pre" tabIndex={0}>
        <code>{nodes}</code>
      </pre>
    </div>
  );
}
