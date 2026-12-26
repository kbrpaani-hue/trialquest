import type { Lesson } from '../../types';

export const LESSONS_PHASE_6: Lesson[] = [
  // ─────────────────────────────────────────────────────────────
  {
    id: 'excel-data-review',
    phaseId: 'p6',
    order: 18,
    title: 'Excel for Data Review',
    subtitle: 'Lookups, conditional summaries, pivots, duplicate checks and clean review listings — without corrupting data or leading zeros',
    minutes: 14,
    tags: ['Excel', 'Listings'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'Excel is everywhere in clinical data management: listings, trackers, reconciliation snapshots, metric summaries. Used with discipline — **one sheet per purpose, raw data untouched, formulas instead of manual edits, traceable sources** — it is a fast review tool. Used carelessly, it quietly destroys data integrity.',
      },
      { type: 'h', text: 'The functions that do most of the work' },
      {
        type: 'table',
        headers: ['Function', 'What it does', 'Typical CDM use'],
        rows: [
          ['`XLOOKUP` (or `INDEX`/`MATCH` / `VLOOKUP`)', 'Finds a value in one table and returns a related value from another', 'Bring the EDC lab value next to the central lab value by `USUBJID` + visit'],
          ['`COUNTIF` / `COUNTIFS`', 'Counts rows matching one or more criteria', 'Open queries per site; participants meeting a condition; duplicate AE terms'],
          ['`SUMIF` / `SUMIFS`', 'Sums rows matching criteria', 'Total daily dose per participant; number of days on treatment'],
          ['`IF` / `IFS` / `IFERROR`', 'Returns a value based on conditions; handles errors', 'Flag “MISMATCH” when lab vs EDC differ; avoid ugly `#N/A` in review sheets'],
          ['`ISNUMBER` / `ISTEXT` / `TRIM` / `LEFT` / `RIGHT` / `MID`', 'Data typing and text cleaning', 'Spot text in a date/numeric field, trim stray spaces, extract site from `USUBJID`'],
          ['`MINIFS` / `MAXIFS` / `AVERAGEIFS`', 'Conditional min/max/average', 'Earliest/latest lab date per participant; mean value per site for an outlier check'],
          ['`UNIQUE` / `SORT` / `FILTER`', 'Dynamic array functions (Excel 365 / 2021+)', 'Build a unique list of participants or split a listing to only mismatches'],
          ['PivotTable', 'Summarises and cross-tabulates data interactively', 'Counts of queries by site and status; lab values by visit; completeness by form'],
          ['Conditional formatting', 'Highlights cells by rule', 'Highlight mismatches, blank required fields, out-of-range values'],
          ['Data validation', 'Limits what can be typed in a cell', 'Controlled lists for status, site, visit in a tracker sheet'],
        ],
      },
      {
        type: 'code',
        lang: 'text',
        title: 'Lab vs EDC reconciliation sheet (formulas)',
        code: `Sheet "EDC_LB"    A: USUBJID  B: VISIT  C: LBTESTCD  D: LBORRES  E: LBDTC
Sheet "CENTRAL"    A: USUBJID  B: VISIT  C: LBTESTCD  D: LBORRES  E: LBDTC
Sheet "COMPARE"    A: EDc row (static copy/export)  ... then formula columns:

F  Central result   = XLOOKUP(1, (CENTRAL!$A$2:$A$5000=$A2)*(CENTRAL!$B$2:$B$5000=$B2)*(CENTRAL!$C$2:$C$5000=$C2), CENTRAL!$D$2:$D$5000, "NOT FOUND")
G  Value check      = IF(F2="NOT FOUND","NO CENTRAL RECORD", IF(TRIM(D2)=TRIM(F2),"OK","MISMATCH"))
H  Date check       = IF(XLOOKUP(1,(...dates...),"",) = E2, "OK", "DATE MISMATCH")
I  Site code        = LEFT(A2, 3)
J  Count of issues  = COUNTIFS(Compare!$G:$G,"MISMATCH", Compare!$B:$B, B2)

PivotTable: rows = Site (LEFT USUBJID,3), columns = Value check, values = count of rows
Review summary: total compared, OK, MISMATCH, NOT FOUND, by test and by visit

Note: the XLOOKUP with (range=val)*(range=val) is an array/concatenation-style multi-criteria lookup.
An alternative is a helper key column (USUBJID&"|"&VISIT&"|"&LBTESTCD) in both sheets.`,
      },
      { type: 'h', text: 'Pivot tables for data review' },
      {
        type: 'p',
        text: 'A pivot table turns a long listing into a summary in seconds: drop **site** into Rows, **query status** into Columns and count of query ID into Values to see where open queries cluster. Drop **visit** into Rows and **test** into Columns to spot missing labs. A pivot table always needs a refresh after the source data change — a common mistake is to present stale pivot results in a meeting.',
      },
      {
        type: 'list',
        items: [
          '**Refresh before presenting.** Right-click → Refresh, or Data → Refresh All. Check the totals.',
          '**Pivot the raw data, not a pivot.** Filtering the source sheet can make “missing” rows disappear from the summary and hide gaps.',
          '**Add the data cut-off to the sheet name and header.** “Lab reconciliation — data cut-off 2026-06-15” makes the snapshot unambiguous.',
          '**Do not over-format.** Reviewer time is better spent on clear columns and colour-coded flags than on artistic dashboards.',
        ],
      },
      { type: 'h', text: 'Safe Excel habits in a regulated environment' },
      {
        type: 'compare',
        leftTitle: 'Risky practice',
        rightTitle: 'Controlled practice',
        left: [
          'Editing exported EDC data in place to “fix” a value',
          'Typing results manually over formula errors',
          'Copying a sheet into an email and calling it the reconciliation',
          'Letting Excel auto-convert IDs like `00123` to `123`',
          'Undocumented manual changes with no version history',
        ],
        right: [
          'Treat exports as read-only; do all calculations in a separate sheet; send findings back through the EDC query process',
          'Fix the formula or the source data, not the output',
          'Save the file with version, date, owner and data cut-off in a controlled location',
          'Import IDs/dates as text (or format columns as Text before import); prefix IDs only if the spec defines it; never store dates as text inconsistently',
          'Keep a change log and, where the sheet supports decisions, document who changed what and why',
        ],
      },
      {
        type: 'p',
        text: 'When spreadsheets are used for **regulated calculations or decisions** (for example, a randomisation list, a dosing calculator, a formal data-review log), they are computerised systems in scope for validation and Part 11/Annex 11 expectations: documented purpose, tested formulas, access control, version control and audit trail. For a one-off review listing, the priority is that it is accurate, traceable to the source and not used as the source of truth.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Excel’s three classic data corruptions',
        text: '**Leading zeros lost** (IDs `0007` → `7`), **dates converted to US format or numbers** (e.g., `03/04/2026` ambiguity), and **gene/lab names auto-converted** to dates or scientific notation. Always import with column types set deliberately, and compare row counts and a few known values after import.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Practice task',
        text: 'Create two small sheets: EDC vitals and a central lab vitals file for 10 participants. Build a key column (`USUBJID|VISIT|TEST`), use `XLOOKUP` to compare values and dates, and a pivot table counting OK / MISMATCH / NOT FOUND by visit. Make three mismatches on purpose and write the query you would send.',
      },
    ],
    quiz: [
      {
        id: 'q-p6-0-1',
        q: 'Which Excel function is best for bringing a central-lab value next to the matching EDC value using a compound key?',
        options: ['`SUMIF`', '`XLOOKUP` (or `INDEX`/`MATCH`)', '`COUNTIF`', '`AVERAGE`'],
        answer: 1,
        explain:
          '`XLOOKUP` (or `INDEX`/`MATCH` for older versions) retrieves a value from another table based on a key. Using a combined key column makes matching multiple fields straightforward.',
      },
      {
        id: 'q-p6-0-2',
        q: 'You need to count open queries per site from a query listing. Which is most appropriate?',
        options: [
          'A `COUNTIFS` formula or a PivotTable (rows = site, columns = status, values = count)',
          'Sorting the sheet by hand and writing the totals in a separate file',
          'A `VLOOKUP` on the query ID',
          'Deleting closed queries so only open ones remain',
        ],
        answer: 0,
        explain:
          '`COUNTIFS` counts rows meeting multiple criteria; a PivotTable does the same interactively. Never delete source rows for presentation.',
      },
      {
        id: 'q-p6-0-3',
        q: 'An exported listing shows participant ID `00123` as `123`. What is the most likely cause and a good prevention?',
        options: [
          'The EDC deleted the zeros; nothing can be done',
          'Excel auto-converted the text ID to a number on import/open; import or format the column as Text and verify IDs after import',
          'The participant’s ID really is 123',
          'The file is corrupt and the study must restart',
        ],
        answer: 1,
        explain:
          'Spreadsheet software often coerces numeric-looking text. Set column types explicitly when importing and always verify identifiers, dates and leading zeros against the source.',
      },
      {
        id: 'q-p6-0-4',
        q: 'A pivot table in a meeting shows 12 open queries, but the EDC was updated an hour ago. What should you do before presenting?',
        options: [
          'Nothing — pivot tables update automatically in real time',
          'Refresh the pivot table from the current source data and note the data cut-off; stale pivots mislead decisions',
          'Delete the pivot and hand-count',
          'Add 12 to the number because EDC updates usually add queries',
        ],
        answer: 1,
        explain:
          'Pivot caches are snapshots. Refresh from current data and state the cut-off so everyone knows what period the numbers cover.',
      },
      {
        id: 'q-p6-0-5',
        q: 'Which practice is acceptable for a regulated data review spreadsheet used in a decision?',
        options: [
          'Overwriting an exported EDC value directly in the export sheet',
          'Keeping the export read-only, performing analysis in a separate sheet, and making actual data corrections through the EDC query process',
          'Emailing the file as the official reconciliation record without version or cut-off details',
          'Sharing the file with a generic team login',
        ],
        answer: 1,
        explain:
          'Exports are evidence snapshots. Corrections belong in the validated source system, and review files must be controlled (version, date, owner, cut-off).',
      },
      {
        id: 'q-p6-0-6',
        q: 'A formula returns `#N/A` for participants present in the EDC but not in the central lab file. What does that most likely mean in a reconciliation?',
        options: [
          'The formula is always wrong',
          'The lab result is missing from the central lab file — a “NOT FOUND” discrepancy to investigate (not performed, not yet transferred, or ID mismatch)',
          'The participant was never enrolled',
          'The central lab value is zero',
        ],
        answer: 1,
        explain:
          'A missing match in reconciliation is a finding, not an error to hide. Wrap it with `IFERROR`/`IFNA` to label “NOT FOUND” and investigate the reason.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'sas-sql-for-cdm',
    phaseId: 'p6',
    order: 19,
    title: 'SAS & SQL for Clinical Data',
    subtitle: 'Reading and writing the queries that find missing visits, open queries, out-of-range labs and reconciliation mismatches',
    minutes: 15,
    tags: ['SAS', 'SQL', 'Data review'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'You do not need to be a programmer to be a great data manager, but you need to **read, adapt and write simple queries** — in SQL or SAS — to answer data questions independently. Most data review and reconciliation checks are a join, a filter and a summary away.',
      },
      { type: 'h', text: 'The data model you are querying' },
      {
        type: 'p',
        text: 'Whether in an EDC reporting area or a CDISC export, think of tables in one of two shapes. **Subject-level tables** (`DM` / demographics) have one row per participant. **Event-level tables** (`AE`, `LB`, `VS`, `CM`, `EX`) have many rows per participant, keyed by `USUBJID` plus a sequence variable (`AESEQ`, `LBSEQ`). To connect them you join on `USUBJID`; to check expectations, compare row counts, dates and values.',
      },
      {
        type: 'table',
        headers: ['SQL concept', 'What it does', 'CDM example'],
        rows: [
          ['`SELECT … FROM … WHERE`', 'Choose columns and filter rows', 'List all AEs with `AESER = \'Y\'`'],
          ['`JOIN … ON`', 'Match rows across tables', 'Find participants with no Week 24 HbA1c result'],
          ['`LEFT JOIN … WHERE right.key IS NULL`', 'Find rows missing from the other table (anti-join)', 'Randomised participants with no EDC demographics; EDC labs with no central lab result'],
          ['`GROUP BY … HAVING`', 'Summarise and filter groups', 'Sites with more than 20 open queries'],
          ['`CASE WHEN`', 'Conditional logic in a column', 'Flag a lab value as `HIGH`/`LOW`/`NORMAL` against reference range'],
          ['`COUNT`, `SUM`, `MIN`, `MAX`, `AVG`', 'Aggregate functions', 'Participants per site, doses per participant, earliest/latest visit date'],
          ['Subquery / CTE (`WITH`)', 'Build intermediate results step by step', 'Compute a per-subject baseline, then compare post-baseline visits'],
          ['Window functions (`ROW_NUMBER`, `SUM() OVER`)', 'Rank or accumulate within groups', 'Latest lab value per subject and test; running cumulative dose'],
        ],
      },
      { type: 'h', text: 'Data-review SQL you can adapt' },
      {
        type: 'code',
        lang: 'sql',
        title: 'Five queries every data manager should recognise',
        code: `-- 1. Participants with no Week 24 HbA1c result (expected visit missing from LB)
SELECT d.USUBJID, d.SITEID, d.ARM
FROM   dm d
LEFT   JOIN lb l
       ON l.USUBJID = d.USUBJID
      AND l.LBTESTCD = 'HBA1C'
      AND l.VISITNUM = 6          -- Week 24 in this study's TV domain
WHERE  d.SAFFL = 'Y'
  AND  l.USUBJID IS NULL;

-- 2. Query ageing summary by site (days open per query status)
SELECT q.SITEID,
       COUNT(*)                                                   AS QUERIES,
       SUM(CASE WHEN q.STATUS = 'OPEN' THEN 1 ELSE 0 END)         AS OPEN_QUERIES,
       MAX(CASE WHEN q.STATUS = 'OPEN'
                THEN CAST(julianday('now') - julianday(q.OPENED_AT) AS INTEGER)
                ELSE 0 END)                                       AS MAX_DAYS_OPEN,
       AVG(CASE WHEN q.STATUS = 'OPEN'
                THEN julianday('now') - julianday(q.OPENED_AT) END) AS AVG_DAYS_OPEN
FROM   queries q
WHERE  q.STATUS IN ('OPEN', 'ANSWERED')
GROUP  BY q.SITEID
HAVING MAX(CASE WHEN q.STATUS = 'OPEN'
                THEN julianday('now') - julianday(q.OPENED_AT) ELSE 0 END) > 14
ORDER  BY MAX_DAYS_OPEN DESC;

-- 3. Lab values outside the reference range (using the range reported with the result)
SELECT USUBJID, VISIT, LBTESTCD, LBORRES, LBORRESU, LBSTNRLO, LBSTNRHI
FROM   lb
WHERE  LBSTRESN IS NOT NULL
  AND  LBSTNRLO IS NOT NULL
  AND  LBSTNRHI IS NOT NULL
  AND  (LBSTRESN < LBSTNRLO OR LBSTRESN > LBSTNRHI)
ORDER  BY USUBJID, VISIT, LBTESTCD;

-- 4. Latest post-baseline HbA1c per participant (window function)
WITH hba1c AS (
  SELECT USUBJID, VISITNUM, VISIT, LBDTC, LBSTRESN,
         ROW_NUMBER() OVER (PARTITION BY USUBJID ORDER BY VISITNUM DESC) AS rn
  FROM   lb
  WHERE  LBTESTCD = 'HBA1C'
    AND  VISITNUM > 1
    AND  LBSTRESN IS NOT NULL
)
SELECT USUBJID, VISIT, LBDTC, LBSTRESN
FROM   hba1c
WHERE  rn = 1;

-- 5. Concomitant medications with missing indication or start date (manual review)
SELECT USUBJID, CMTRT, CMINDC, CMSTDAT, CMONGO
FROM   cm
WHERE  CMINDC IS NULL OR CMINDC = '' OR CMSTDAT IS NULL;`,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'SQL dialects differ — the logic does not',
        text: 'Date arithmetic (`julianday`, `DATEDIFF`, `CURRENT_DATE - open_date`), string concatenation (`||` vs `CONCAT`) and null handling vary by database. Focus on the structure — join, filter, group, rank — and look up dialect-specific syntax when you switch systems. The app’s Lab shows SQLite-based examples.',
      },
      { type: 'h', text: 'SAS for data managers' },
      {
        type: 'p',
        text: 'Many sponsors and CROs use SAS for programming, data review and SDTM/ADaM generation. As a data manager, you will mostly read SAS programs and run or adapt simple queries. Three building blocks cover a lot: `PROC IMPORT`/`DATA` to read and prepare data, `PROC FREQ`/`PROC MEANS` to summarise, and `PROC SQL` to join. `PROC COMPARE` compares two datasets and is the classic reconciliation tool.',
      },
      {
        type: 'code',
        lang: 'sas',
        title: 'SAS essentials: summarise, filter, join and compare',
        code: `/* Read two CSV extracts (EDC lab and central lab) */
PROC IMPORT DATA= "/data/edc_lb.csv" OUT=edc_lb DBMS=CSV REPLACE;
  GETNAMES=YES;
RUN;

/* Simple data step: trim text, flag mismatches, keep only abnormal rows */
DATA lb_review;
  SET edc_lb;
  WHERE LBTESTCD = 'HBA1C' AND LBSTRESN IS NOT MISSING;
  LENGTH flag $12;
  IF LBSTRESN > 10 THEN flag = 'HIGH';
  ELSE IF LBSTRESN < 4 THEN flag = 'LOW';
  ELSE flag = 'IN RANGE';
  DROP LBSTNRLO LBSTNRHI;
RUN;

/* Frequency of flags by visit and site */
PROC FREQ DATA=lb_review;
  TABLES site * visit * flag / LIST MISSING;
RUN;

/* Means by visit and treatment arm */
PROC MEANS DATA=lb_review N MEAN STD MIN MAX MAXDEC=2;
  CLASS visit arm;
  VAR lbstresn;
RUN;

/* Join the two extracts in SQL: participants randomised but missing a Week 24 value */
PROC SQL;
  CREATE TABLE missing_w24 AS
  SELECT d.USUBJID, d.SITEID, d.ARM
  FROM   dm AS d LEFT JOIN lb AS l
         ON d.USUBJID = l.USUBJID
        AND l.LBTESTCD = 'HBA1C'
        AND l.VISITNUM = 6
  WHERE  d.SAFFL = 'Y' AND l.USUBJID IS NULL;
QUIT;

/* Compare EDC and central-lab snapshots by key */
PROC SORT DATA=edc_lb OUT=edc_s; BY USUBJID VISITNUM LBTESTCD; RUN;
PROC SORT DATA=central OUT=cen_s; BY USUBJID VISITNUM LBTESTCD; RUN;
PROC COMPARE BASE=edc_s COMPARE=cen_s NOMATCH LISTALL;
  ID USUBJID VISITNUM LBTESTCD;
  VAR LBORRES LBDTC;
RUN;`,
      },
      {
        type: 'list',
        items: [
          '**`LENGTH` before assigning** — in a DATA step, declare character length before you assign the variable or SAS may truncate it.',
          '**Numeric missing is `.`** — not zero. Do not test `IF value = 0` to find missing data.',
          '**`PROC FREQ` with `MISSING`** — shows missing values as a category; without it they are silently excluded.',
          '**Sort before merge/compare** — `PROC COMPARE` and `MERGE` expect matching sort order on the key variables.',
          '**Never overwrite source datasets** — work on copies and keep programs that can reproduce your output.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'How to get started',
        text: 'Install SAS OnDemand for Academics or use any available SAS environment, or load a sample dataset into a SQL playground (the app’s Lab works offline). Write query 1 above against mock data, then modify it to find missing Week 12 vitals instead. Reading and adapting queries is the skill interviewers probe.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Do not “fix” data in a query',
        text: 'SQL and SAS are for finding and summarising issues. A `UPDATE` or data step that silently corrects values outside the validated system breaks traceability. Findings go back through the query process (or a formally approved data-cleaning program that is versioned and validated).',
      },
    ],
    quiz: [
      {
        id: 'q-p6-1-1',
        q: 'Which SQL pattern finds randomised participants who have no EDC demographics record?',
        options: [
          'An inner join between randomisation and demographics',
          'A LEFT JOIN from randomisation to demographics with `WHERE demographics.USUBJID IS NULL`',
          'A `GROUP BY` on demographics only',
          'A `CROSS JOIN` of both tables',
        ],
        answer: 1,
        explain:
          'A LEFT JOIN keeps all randomisation rows and fills NULLs where no demographic record matches. Filtering on NULL finds the missing ones — an anti-join.',
      },
      {
        id: 'q-p6-1-2',
        q: 'What does `HAVING` do in a SQL query that `WHERE` cannot?',
        options: [
          '`HAVING` filters rows before grouping',
          '`HAVING` filters groups after aggregation (e.g., sites with more than 20 open queries)',
          '`HAVING` sorts the output',
          '`HAVING` joins two tables',
        ],
        answer: 1,
        explain:
          '`WHERE` filters individual rows before grouping; `HAVING` filters aggregated groups by conditions on `COUNT`, `SUM`, `MAX` and similar.',
      },
      {
        id: 'q-p6-1-3',
        q: 'In SAS, what does `PROC COMPARE` with `ID USUBJID VISITNUM LBTESTCD` typically produce?',
        options: [
          'A randomised treatment assignment',
          'A report of matching and differing observations/values between two datasets keyed by those ID variables — useful for reconciliation',
          'A statistical test of the primary endpoint',
          'A list of SAS libraries on the server',
        ],
        answer: 1,
        explain:
          '`PROC COMPARE` compares two datasets. Using ID variables aligns records by key and identifies value mismatches, which is exactly what reconciliation needs.',
      },
      {
        id: 'q-p6-1-4',
        q: 'You want the latest post-baseline HbA1c per participant from a visit-level lab table. Which SQL feature is most direct?',
        options: [
          '`SELECT DISTINCT` only',
          'A window function such as `ROW_NUMBER() OVER (PARTITION BY USUBJID ORDER BY VISITNUM DESC)` and filtering for row number 1',
          '`ORDER BY USUBJID` alone',
          '`UNION ALL`',
        ],
        answer: 1,
        explain:
          'Window functions rank rows within each subject so you can pick the latest visit per participant without losing other columns.',
      },
      {
        id: 'q-p6-1-5',
        q: 'In a SAS DATA step, a numeric variable that was not collected is stored as:',
        options: ['0', 'A missing value (`.`)', 'An empty string `""`', 'The text “NA”'],
        answer: 1,
        explain:
          'SAS numeric missing values are represented by a dot (`.`). Testing `= 0` would wrongly treat missing values as zero, which matters for labs, doses and lab ranges.',
      },
      {
        id: 'q-p6-1-6',
        q: 'Which is the best use of SQL/SAS for a data manager during data review?',
        options: [
          'Directly updating the EDC values to match the query result',
          'Querying and summarising data to identify missing records, outliers and mismatches, then sending findings back through the query process',
          'Ignoring the database and relying on memory',
          'Writing the statistical analysis plan',
        ],
        answer: 1,
        explain:
          'Query tools help you find and document issues quickly, but the corrections still follow the controlled, auditable data change process.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'rbqm-metrics-automation',
    phaseId: 'p6',
    order: 20,
    title: 'RBQM, Metrics & Automation',
    subtitle: 'Risk-based quality management, key risk indicators, central monitoring, data transfers and where automation and AI fit',
    minutes: 14,
    tags: ['RBQM', 'KRI', 'Metrics'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'Modern trials generate too much data to check everything by hand, so quality is managed **by risk**: identify what matters most to participant safety and reliable results (critical data and processes), assess the risks, put controls in place where risk is highest, and watch **key risk indicators (KRIs)** to see whether those controls work.',
      },
      { type: 'h', text: 'Where RBQM comes from' },
      {
        type: 'p',
        text: 'The ICH E6(R2) addendum (2016) introduced a quality management approach with risk-based monitoring and quality by design; ICH E6(R3) (adopted 2025) develops this further. ICH E9(R1) is a different addendum — it clarifies **estimands** and sensitivity analysis in clinical trials, not RBQM. The industry guide **ICH E6(R2) §5.0** and the later **EMA reflection paper** and TransCelerate papers made RBQM practical: critical-to-quality factors, risk assessment, central monitoring, KRIs and a feedback loop that updates the risk assessment during the trial.',
      },
      {
        type: 'table',
        headers: ['RBQM step', 'Question', 'Example output'],
        rows: [
          ['Critical to quality (CtQ) factors', 'Which data and processes matter most to safety and the reliability of the primary endpoint?', 'Informed consent, eligibility, IP accountability, primary endpoint assessments, SAE reporting, randomisation'],
          ['Risk identification & assessment', 'What could go wrong with each CtQ factor, how likely, how serious?', 'Risk register scored by likelihood × impact × detectability'],
          ['Risk control', 'What will prevent, detect or reduce each risk?', 'Edit checks, targeted SDV, central data review listings, site training, monitoring visits'],
          ['Central monitoring / KRI', 'What do the data say about whether the risk is under control?', 'KRI dashboard per site: query rates, missing visits, out-of-window visits, AE under-reporting, SDV findings'],
          ['Review & action', 'What do we do with a signal?', 'Site follow-up visit, extra training, additional monitoring, amended edit checks; document decisions'],
          ['Ongoing reassessment', 'Have risks changed?', 'Updated risk assessment at milestones; new KRIs as new risks appear'],
        ],
      },
      { type: 'h', text: 'Key Risk Indicators (KRIs) and Quality Tolerance Limits (QTLs)' },
      {
        type: 'p',
        text: 'A **KRI** is a measure that signals whether a risk is emerging. A **quality tolerance limit (QTL)** is a threshold for an important quality metric — if the metric goes outside the limit, the study team must investigate and act. KRIs are often presented per site and per study over time, with a colour band (green/amber/red) based on pre-agreed thresholds.',
      },
      {
        type: 'table',
        headers: ['KRI / quality metric', 'What it can signal', 'Example threshold (illustrative)'],
        rows: [
          ['Query rate per participant / per field', 'Poor CRF design, training needs, or data quality problems', 'Site > 2× study average'],
          ['Open query ageing (>30 days)', 'Site responsiveness; risk to lock timeline', 'Any site with ≥ 10 queries > 30 days'],
          ['Missing visits / assessments', 'Participant burden, retention problems, protocol compliance', 'Site above study median by > 2 SD'],
          ['Out-of-window visits', 'Scheduling problems, visit window understanding', 'Site rate > 20%'],
          ['Protocol deviations per site', 'Training or oversight issues', 'Site > 3× study average'],
          ['SAE under-reporting signal (AEs + serious criteria)', 'Safety reporting gaps', 'Any SAE reconciliation mismatch unresolved > 7 days'],
          ['Screen failure rate / eligibility violations', 'Enrolment pressure, eligibility criteria misunderstanding', 'Site outlier vs study'],
          ['SDV findings / data entry errors', 'Systemic training issue or source quality', 'Site error rate > threshold'],
          ['Treatment discontinuation / withdrawals', 'Intervention tolerability, retention risk (blinded)', 'Study-level trend vs expected'],
        ],
      },
      {
        type: 'code',
        lang: 'sql',
        title: 'Computing two site-level KRIs (illustrative)',
        code: `-- KRI: query rate per participant per site (last complete month)
WITH site_counts AS (
  SELECT SUBSTR(USUBJID, 1, 3) AS SITE, COUNT(DISTINCT USUBJID) AS SUBJECTS
  FROM dm
  GROUP BY 1
),
q AS (
  SELECT SITEID AS SITE, COUNT(*) AS QUERIES
  FROM queries
  WHERE OPENED_AT >= '2026-05-01' AND OPENED_AT < '2026-06-01'
  GROUP BY 1
)
SELECT s.SITE, s.SUBJECTS, COALESCE(q.QUERIES, 0) AS QUERIES,
       ROUND(COALESCE(q.QUERIES, 0) * 1.0 / s.SUBJECTS, 2) AS QUERIES_PER_SUBJECT,
       CASE WHEN COALESCE(q.QUERIES, 0) * 1.0 / s.SUBJECTS > 2.0 THEN 'RED'
            WHEN COALESCE(q.QUERIES, 0) * 1.0 / s.SUBJECTS > 1.0 THEN 'AMBER'
            ELSE 'GREEN' END AS FLAG
FROM site_counts s
LEFT JOIN q ON q.SITE = s.SITE
ORDER BY QUERIES_PER_SUBJECT DESC;

-- KRI: out-of-window visits per site (VISITDY planned vs study day of visit)
SELECT SITEID AS SITE,
       COUNT(*) AS VISITS,
       SUM(CASE WHEN ABS(SVSTDY - VISITDY) > 3 THEN 1 ELSE 0 END) AS OUT_OF_WINDOW,
       ROUND(100.0 * SUM(CASE WHEN ABS(SVSTDY - VISITDY) > 3 THEN 1 ELSE 0 END) / COUNT(*), 1) AS PCT_OUT
FROM   sv
WHERE  VISITDY IS NOT NULL
GROUP  BY SITEID
ORDER  BY PCT_OUT DESC;`,
      },
      {
        type: 'p',
        text: 'A single flagged KRI is a **signal to investigate**, not proof of a problem. A site with a high query rate might be enrolling complex participants, have a new coordinator, or be entering data carelessly. The response is a conversation with the site, evidence review, and a documented decision — not an automatic punishment.',
      },
      { type: 'h', text: 'Data transfers, automation and AI' },
      {
        type: 'list',
        items: [
          '**Data transfer specifications** — every vendor transfer (labs, IRT, ePRO, PK) is agreed in a written spec: file layout, variable names, formats, units, codelists, frequency, transmission method and security. Transfers are validated against the spec on receipt and monitored for late or missing files.',
          '**Automation** — scheduled reports, automated listings, anomaly detection and central monitoring dashboards reduce manual effort. Automation must be validated (at least via documented testing and change control) and its outputs reviewed by a person.',
          '**AI and machine learning** — increasingly used for risk detection, query prediction, document review and data quality monitoring. Regulators expect a **risk-based, human-in-the-loop** approach: understand the model’s limitations, keep records of decisions and never let an unvalidated model make GCP-relevant decisions unsupervised. Never put patient-identifiable data into a public AI tool.',
          '**eSource and direct data capture** — data flowing from EHRs and devices into the EDC reduce transcription but shift effort into mapping, validation and query handling. Data managers need to understand the source-to-EDC flow and its failure modes.',
          '**EDC analytics and AI assistants** — many EDC platforms offer built-in reports, risk dashboards and summarisation features. Learn the concepts so you can evaluate any vendor’s tools.',
        ],
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Automation does not remove accountability',
        text: 'A dashboard that turns red overnight still needs a human to investigate, decide and document the action. An AI suggestion that flags a “likely error” is a prompt for review, not a data change. Regulators hold the sponsor accountable for the decisions, whatever tool helped make them.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Portfolio artefact',
        text: 'Build a small KRI workbook from mock data: query rate, missing visits and out-of-window visits by site, with thresholds and a one-paragraph action plan for the two worst sites. You will use this story in interviews for roles with central monitoring and RBQM responsibilities.',
      },
    ],
    quiz: [
      {
        id: 'q-p6-2-1',
        q: 'What does ICH E9(R1) address?',
        options: [
          'Risk-based quality management and KRIs',
          'Estimands and sensitivity analysis in clinical trials',
          'Electronic records and signatures',
          'Medical coding with MedDRA',
        ],
        answer: 1,
        explain:
          'ICH E9(R1) is the addendum on estimands and sensitivity analysis. RBQM comes from the quality management approach in ICH E6(R2) and subsequent guidance.',
      },
      {
        id: 'q-p6-2-2',
        q: 'Which is the best description of a Key Risk Indicator (KRI)?',
        options: [
          'A financial metric that shows trial cost per site',
          'A pre-defined measure tracked over time (often by site) that signals whether a risk to critical data or processes is emerging',
          'The primary endpoint of the trial',
          'A password strength score for the EDC',
        ],
        answer: 1,
        explain:
          'KRIs monitor risks to critical quality factors, for example query rate, missing visits or out-of-window assessments, with thresholds that trigger investigation.',
      },
      {
        id: 'q-p6-2-3',
        q: 'A site’s query rate KRI shows red (far above the study average). What is the appropriate first response?',
        options: [
          'Immediately close the site',
          'Investigate why: review the data and edit-check triggers, talk to the site/CRA, and decide whether the cause is CRF design, training, participant mix or data quality; document the action',
          'Ignore it because KRIs are just for show',
          'Change the threshold so the site shows green',
        ],
        answer: 1,
        explain:
          'A KRI is a signal to investigate. There may be a legitimate explanation (complex participants, new staff) or a real risk; either way the assessment and action are documented.',
      },
      {
        id: 'q-p6-2-4',
        q: 'What is a Quality Tolerance Limit (QTL)?',
        options: [
          'The maximum file size of a data transfer',
          'A pre-agreed threshold for an important quality metric beyond which the risk should be investigated and acted on',
          'The number of queries a data manager may raise per day',
          'The storage limit of the EDC server',
        ],
        answer: 1,
        explain:
          'QTLs define acceptable limits for quality metrics tied to critical factors. Breaching one triggers a defined investigation and response.',
      },
      {
        id: 'q-p6-2-5',
        q: 'What should a data transfer specification include?',
        options: [
          'Only the name of the vendor',
          'File format, variable definitions, formats (dates, units, codelists), frequency, transmission method, security and reconciliation/validation expectations',
          'Only the primary endpoint definition',
          'The passwords of all vendor accounts',
        ],
        answer: 1,
        explain:
          'A transfer specification is the contract for the data. It lets both sides validate files on receipt and reconcile them reliably.',
      },
      {
        id: 'q-p6-2-6',
        q: 'An AI tool flags 40 records as “likely errors” for a data manager to review. What is the appropriate way to use this output?',
        options: [
          'Automatically correct all 40 records and close the issue',
          'Treat the flags as candidates: review each using source/protocol, raise queries where needed, document decisions, and keep a human accountable; the tool’s use should be validated/controlled',
          'Delete the records',
          'Publish the flagged participant data to an AI chatbot for a second opinion',
        ],
        answer: 1,
        explain:
          'AI can help prioritise review, but decisions about trial data must be made by accountable people with proper controls. Never send participant data to uncontrolled public tools.',
      },
    ],
  },
];
