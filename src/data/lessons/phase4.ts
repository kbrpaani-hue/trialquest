import type { Lesson } from '../../types';

export const LESSONS_PHASE_4: Lesson[] = [
  // ─────────────────────────────────────────────────────────────
  {
    id: 'data-entry-query-lifecycle',
    phaseId: 'p4',
    order: 12,
    title: 'Data Entry, SDV & the Query Lifecycle',
    subtitle: 'How data get into the database, how monitors verify them, and how a query is raised, answered, resolved and closed',
    minutes: 14,
    tags: ['Data entry', 'Queries', 'SDV'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'Data cleaning is a loop: **data arrive → checks run → queries go out → sites respond or correct → the data manager resolves and closes → the cycle repeats with new data.** Your job is to keep that loop fast, accurate, traceable and respectful of the site’s time.',
      },
      { type: 'h', text: 'How data get into the database' },
      {
        type: 'list',
        items: [
          '**Manual entry at the site** — a coordinator reads from source documents and enters the eCRF. The eCRF is a transcription unless the source is electronic and validated.',
          '**Direct data capture / eSource** — data are entered at the point of care or imported directly from devices and EHRs, so the EDC is the source.',
          '**Electronic transfers from vendors** — central labs, IRT, ECG, PK, ePRO and others send files (CSV, XML, SAS, API) that are loaded into the database or a data warehouse.',
          '**Derived data** — calculations (BMI, study days, scores, analysis flags) are computed from entered data rather than typed.',
        ],
      },
      {
        type: 'table',
        headers: ['Term', 'Meaning', 'Why it matters'],
        rows: [
          ['SDV — Source Data Verification', 'The monitor compares source documents with the eCRF and confirms (or corrects) the entries', 'Detects transcription and source errors; historically high coverage, now risk-based and targeted'],
          ['SDR — Source Data Review', 'The monitor reviews source documents for quality and protocol compliance without necessarily comparing every value', 'Focuses on processes, training needs and safety issues'],
          ['DQR — Data Quality Review', 'Central review of data listings, edit-check output, trends and statistics by the data manager, medical monitor or statistician', 'Finds issues SDV cannot see (e.g. patterns, outliers, inconsistencies across sites)'],
          ['MR — Medical Review', 'The medical monitor reviews safety data, lab trends, AEs and coding for clinical sense', 'A final clinical quality gate before lock'],
        ],
      },
      { type: 'h', text: 'What is a query?' },
      {
        type: 'p',
        text: 'A **query** is a documented question raised when data fail a validation check or a reviewer finds something that needs explanation or correction. It is attached to a field, a form or a visit (or sometimes a participant), records who raised it, when and why, and stays open until the site answers and the data manager (or the system, for automatic checks) resolves it. Every query keeps its history: original question, answer, any value change, reason and closure — that is the audit trail in action.',
      },
      { type: 'h', text: 'The query lifecycle' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Open** — an edit check fires or a person raises a manual query. The query enters the site’s queue with the IDs and text.',
          '**Answered / responded** — the site enters a response (clarification) or corrects the value with a reason. An answer alone does not always close the query.',
          '**Under review** — the data manager or monitor checks the response against source and protocol. If the explanation is incomplete or inconsistent, the query is re-opened or followed up.',
          '**Resolved** — the reviewer accepts the resolution. The record shows who resolved it and when.',
          '**Closed** — the query is finalised. Some systems have a separate closed state; the key is that closure is documented and irreversible without a new query.',
        ],
      },
      {
        type: 'code',
        lang: 'text',
        title: 'A query thread in a data review meeting',
        code: `Query: Q-0421   Subject: 001-0007   Visit: Week 12   Field: HBA1C (LB)
Raised by: edit check EC-LB-03 (value above upper plausibility limit)   2026-04-02 08:14
Text: "HbA1c 74 % is above the plausible range for this test. Please confirm the value and unit."
Site response (001-0007, 2026-04-03): "Typed by new coordinator. Result should be 7.4 %."
Data change: LBORRES 74 -> 7.4   Reason: "transcription error"   By: coord01   Audit trail entry created
Resolved by: DM   2026-04-03 11:20   "Value corrected; edit check now passes."
Closed: 2026-04-03 11:20   Status: Closed`,
      },
      { type: 'h', text: 'Writing queries that get answered quickly' },
      {
        type: 'compare',
        leftTitle: 'Weak query',
        rightTitle: 'Strong query',
        left: [
          '“Check this value.”',
          '“Dates don’t look right.”',
          '“Which medication was this?”',
          '“Please explain.”',
        ],
        right: [
          '“HbA1c 74 % at Week 12 is above the plausible range and is ~10× the participant’s previous value. Was the result 7.4 %?”',
          '“AE start date 2026-02-30 is not a valid calendar date. What was the actual start date? (Source reviews to correct dates.)”',
          '“Concomitant medication ‘ECOSPRIN 75’ was entered with dose 75 and unit ‘tablets’. Was the dose 75 mg (one tablet)? Please confirm dose and unit.”',
          '“Visit date entered is 2026-03-08 but the Week 4 window is 2026-03-10 to 2026-03-17. Was the visit performed on 2026-03-08? (This may be a protocol deviation.)”',
        ],
      },
      { type: 'h', text: 'Query metrics data managers watch' },
      {
        type: 'list',
        items: [
          '**Open query count** — total and per site; a sudden rise means a build, training or site issue.',
          '**Query ageing** — days from open to close. Ageing buckets (0–7, 8–14, 15–30, >30 days) show where follow-up is needed.',
          '**Response time** — how long sites take to answer; used in site performance calls.',
          '**Query rate** — queries per page/field entered; high rates can indicate poor CRF design or training.',
          '**Queries by check / topic** — shows which checks over-fire (a design problem) or which data are systematically wrong (a training problem).',
          '**Unanswered queries at risk** — queries still open as database lock approaches; these become lock-blocking issues.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Follow-up etiquette',
        text: 'Batch queries to a site weekly rather than sending one email per query; state the query IDs, the participant (by ID only), the field and exactly what you need; thank them. Do not put patient identifiers in emails. If a site is unresponsive, escalate through the CRA and study manager — do not adjudicate their answer yourself.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Never edit your way to clean data',
        text: 'If a value looks wrong, raise a query. Do not change a value to what you “know” it should be, do not close a query without a response or documented reason, and never use a note field to explain away a data change. Cleaning decisions are documented, attributable and traceable.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Self-evident corrections',
        text: 'Some sponsors pre-define a small list of minor, unambiguous corrections the data manager may make without a query (for example, a clearly impossible date format or a unit spelled differently), with an audit-trail reason and a review. The list must be written, approved and narrow. When in doubt, query.',
      },
    ],
    quiz: [
      {
        id: 'q-p4-0-1',
        q: 'What is a query?',
        options: [
          'A question the data manager prints from the protocol',
          'A documented request for clarification or correction raised when data fail a check or a reviewer identifies an issue',
          'A type of randomisation list',
          'An SQL statement only',
        ],
        answer: 1,
        explain:
          'A query is the formal, traceable question about data. It records the question, the response, any change and the resolution.',
      },
      {
        id: 'q-p4-0-2',
        q: 'A site coordinator answers a query with an explanation but does not change the data. What happens next?',
        options: [
          'The query closes automatically',
          'The data manager or monitor reviews the explanation; if it is acceptable the query is resolved, otherwise the site is asked to fix the data or the query is followed up',
          'The data manager changes the value to whatever seems likely',
          'The record is deleted',
        ],
        answer: 1,
        explain:
          'Resolution requires a reviewer to accept the response or the correction. Answers alone do not close queries in a properly controlled system.',
      },
      {
        id: 'q-p4-0-3',
        q: 'What is Source Data Verification (SDV)?',
        options: [
          'Checking that the database is backed up',
          'A monitor comparing source documents with the eCRF to confirm entries are accurate and complete',
          'A program that validates edit checks',
          'The site coordinator entering source data into the eCRF',
        ],
        answer: 1,
        explain:
          'SDV is the monitor’s direct comparison of source records against the trial database (or eCRF). Modern trials use risk-based, targeted SDV rather than 100% in all cases.',
      },
      {
        id: 'q-p4-0-4',
        q: 'Which query is best written?',
        options: [
          '“Please check the lab value.”',
          '“HbA1c 74 % at Week 12 is about 10× the previous value. Was the result 7.4 % or is the unit correct?”',
          '“Error.”',
          '“Explain your data.”',
        ],
        answer: 1,
        explain:
          'Strong queries state the field, the value, the reason it is suspicious and a clear question. That makes a correct response fast and unambiguous.',
      },
      {
        id: 'q-p4-0-5',
        q: 'A query has been open for 45 days. Which metric flags this and what is the usual action?',
        options: [
          'Query rate; raise more queries',
          'Query ageing; follow up with the site, and if still unanswered escalate through the CRA or study manager',
          'Flashcard mastery; study more',
          'SDV percentage; increase SDV',
        ],
        answer: 1,
        explain:
          'Query ageing tracks how long queries stay open. Long-open queries are followed up and eventually escalated so they do not delay lock.',
      },
      {
        id: 'q-p4-0-6',
        q: 'A data manager strongly suspects a lab value was entered in the wrong unit. What is the most appropriate action?',
        options: [
          'Change the value and close the issue',
          'Raise a query citing the value, the concern and the likely unit error, so the site can confirm or correct',
          'Delete the lab record',
          'Ignore it because the statistician will see it later',
        ],
        answer: 1,
        explain:
          'The site owns the source data. The data manager raises a clear, specific query; the site confirms or corrects and the change is audit-trailed.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'medical-coding-meddra',
    phaseId: 'p4',
    order: 13,
    title: 'Medical Coding: MedDRA & WHO Drug',
    subtitle: 'Turning verbatim terms into standard dictionary codes so events and medications can be summarised and compared',
    minutes: 15,
    tags: ['MedDRA', 'WHO Drug', 'Coding'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'Sites write adverse events and medications in their own words. **Medical coding** maps those verbatim terms to standard dictionaries — **MedDRA** for adverse events and medical history, **WHO Drug** for concomitant medications and indications — so the data can be counted, compared across sites and analysed. The data manager often does the first-pass coding and owns the workflow; a qualified medical coder or physician reviews and approves.',
      },
      { type: 'h', text: 'MedDRA: the five-level hierarchy' },
      {
        type: 'table',
        headers: ['Level', 'Abbreviation', 'What it is', 'Example'],
        rows: [
          ['System Organ Class', 'SOC', 'Highest level: body system or aetiology (~27 in current versions)', 'Cardiac disorders; Gastrointestinal disorders'],
          ['High Level Group Term', 'HLGT', 'Group of related HLTs', 'Cardiac arrhythmias'],
          ['High Level Term', 'HLT', 'Group of related PTs', 'Supraventricular arrhythmias'],
          ['Preferred Term', 'PT', 'The main term for a clinical concept; used in most summaries', 'Atrial fibrillation'],
          ['Lowest Level Term', 'LLT', 'Most granular, closest to the verbatim wording; a PT can have many LLTs', 'Atrial fibrillation; Auricular fibrillation; AF'],
        ],
      },
      {
        type: 'p',
        text: 'Every LLT links to one primary PT and one primary SOC. Many terms also link to **secondary SOCs** through other paths in the hierarchy. MedDRA is maintained by the **MSSO** (Maintenance and Support Services Organization) and released twice a year (a March and a September version, with updates). A study must use one locked version for coding during the trial, and that version is recorded in the study metadata (usually `TS` in SDTM and Define-XML).',
      },
      { type: 'h', text: 'Coding adverse events: a worked example' },
      {
        type: 'code',
        lang: 'text',
        title: 'From verbatim term to SDTM variables',
        code: `AETERM (verbatim, as entered)   -> AEDECOD (MedDRA PT)        -> AEBODSYS (primary SOC)
"bad headache since dose 2"     -> Headache                     -> Nervous system disorders
"threw up 3 times"               -> Vomiting                     -> Gastrointestinal disorders
"tummy ache"                     -> Abdominal pain               -> Gastrointestinal disorders
"feeling sick to stomach"        -> Nausea                       -> Gastrointestinal disorders
"low platelets"                  -> Thrombocytopenia             -> Blood and lymphatic system disorders
"AF on ECG"                      -> Atrial fibrillation          -> Cardiac disorders`,
      },
      {
        type: 'list',
        items: [
          '**Never change `AETERM`.** The verbatim term stays exactly as reported; coding adds `AEDECOD`, `AEBODSYS`, `AELLT`, `AEHLT`, `AEHLGT` and the dictionary version beside it.',
          '**Code the medical concept, not the spelling.** Typos and local slang map to the correct PT; if the verbatim term is ambiguous (“cold sweats”, “pain”), query the site for clarification before coding.',
          '**Severity is not the same as seriousness.** Severity (`AESEV`: mild, moderate, severe) describes intensity; seriousness (`AESER`) is a regulatory definition (death, life-threatening, hospitalisation, disability, congenital anomaly, important medical event). Code the event; do not conflate the two.',
          '**Outcome, relationship and action taken** are reported fields, not coding outputs. Coding does not decide causality.',
          '**Combination medications and products** follow special rules; review the study’s coding conventions and the sponsor’s coding guidelines.',
        ],
      },
      { type: 'h', text: 'WHO Drug for concomitant medications and indications' },
      {
        type: 'p',
        text: 'The **WHO Drug Dictionary** (now delivered by Uppsala Monitoring Centre as WHO Drug Global, with an Enhanced version) codes medications to **ingredients (substances)** and **ATC codes** (Anatomical Therapeutic Chemical classification). A typical coding record links a verbatim medication name to a drug record with active ingredients, strength, dose form and ATC code(s). Indications for the medication are coded separately with MedDRA. The dictionary version used must be recorded in the study metadata (`TS` / Define-XML).',
      },
      {
        type: 'table',
        headers: ['Verbatim term', 'Coded concept', 'Why it matters'],
        rows: [
          ['“Ecosprin 75”', 'Acetylsalicylic acid 75 mg tablet (ATC B01AC06)', 'Identifies the ingredient and dose; useful for prior/concomitant med reviews and allowed-medication checks'],
          ['“Metformin 500 mg twice daily for sugar”', 'Metformin; indication: Diabetes mellitus (MedDRA)', 'Coding the indication lets the team review the medical history and prior medication profile'],
          ['“Crocin”', 'Paracetamol (acetaminophen)', 'Brand names vary by country; coding to the ingredient standardises them'],
        ],
      },
      { type: 'h', text: 'The coding workflow and its controls' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Terms arrive** — from AE, medical history, concomitant medication and (sometimes) procedure forms.',
          '**First-pass coding** — auto-encode suggestions plus manual coding by the data manager or coder. Ambiguous terms are queried.',
          '**Query resolution** — the site clarifies; the term is coded or corrected; the verbatim and query history stay linked.',
          '**Review and approval** — a qualified coder or designated physician reviews the coded terms, including all serious AEs and any auto-coded terms flagged for review.',
          '**Lock** — a coding status report confirms no uncoded or unapproved terms remain before database lock.',
          '**Version management** — dictionary upgrades during a trial follow a documented process; the version is recorded and consistency across the study is assessed.',
        ],
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Coding does not fix a bad verbatim term',
        text: 'If the verbatim term is vague (“feeling unwell”), coding cannot invent the event. Query the site for a clearer description before you code. And never code a term to a diagnosis the site did not report, even if it “seems obvious”.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Other dictionaries you may hear about',
        text: 'MedDRA is the standard for adverse events and medical history in most ICH regions. Some sponsors also use MedDRA for indications/medications in certain contexts. WHO Drug covers medications. Other dictionaries exist for devices, procedures or laboratory tests (for example LOINC for lab tests, SNOMED CT in some settings). Your sponsor’s coding plan specifies which dictionaries and versions apply.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Interview-ready statement',
        text: '“I have coded adverse events and concomitant medications from verbatim terms to MedDRA and WHO Drug, queried ambiguous terms, and verified that no uncoded or unapproved terms remained at database lock.” Back it up with a small portfolio example in Phase 7.',
      },
    ],
    quiz: [
      {
        id: 'q-p4-1-1',
        q: 'Which MedDRA level is most commonly used for tabulating adverse events?',
        options: ['Lowest Level Term (LLT)', 'Preferred Term (PT)', 'High Level Term (HLT)', 'High Level Group Term (HLGT)'],
        answer: 1,
        explain:
          'Preferred Terms (PTs) are the standard level for summarising adverse events in tables and listings. LLTs capture the verbatim wording and map up to a PT.',
      },
      {
        id: 'q-p4-1-2',
        q: 'A site enters the verbatim AE “bad headache since dose 2”. How should it be coded?',
        options: [
          'Change the verbatim term to “Headache” to look clean',
          'Code it to the MedDRA PT “Headache” and primary SOC “Nervous system disorders”, keeping the verbatim term as entered',
          'Code it to “Migraine” because headaches are often migraines',
          'Leave it uncoded because it is mild',
        ],
        answer: 1,
        explain:
          'The verbatim term (`AETERM`) is never altered. It is coded to the closest correct PT while the site’s original words remain in the database.',
      },
      {
        id: 'q-p4-1-3',
        q: 'Which dictionary is normally used for coding concomitant medications?',
        options: ['MedDRA', 'WHO Drug', 'LOINC', 'SNOMED CT'],
        answer: 1,
        explain:
          'WHO Drug (WHO Drug Global) codes medication names and ingredients and includes ATC classification. MedDRA is used for adverse events and medical history.',
      },
      {
        id: 'q-p4-1-4',
        q: 'A verbatim AE reads “feeling unwell”. What is the best action before coding?',
        options: [
          'Code it to “Fatigue” because that’s probably what it means',
          'Raise a query asking the site to describe the event more specifically, and code after clarification',
          'Delete the event as non-serious',
          'Leave it uncoded until database lock',
        ],
        answer: 1,
        explain:
          'Vague terms cannot be coded reliably. The site must clarify the event; guessing misrepresents the data and could affect safety assessment.',
      },
      {
        id: 'q-p4-1-5',
        q: 'Why must the MedDRA version be recorded in the study metadata?',
        options: [
          'Because the FDA requires a separate version number for every study page',
          'So reviewers and programmers know which dictionary version was used for coding and can reproduce the summaries',
          'It is only needed if MedDRA was not used',
          'MedDRA versions do not change, so it does not matter',
        ],
        answer: 1,
        explain:
          'Dictionaries update twice a year. The version is part of the metadata (`TS` / Define-XML) so the coding can be reproduced and compared with the submission.',
      },
      {
        id: 'q-p4-1-6',
        q: 'Which statement about severity and seriousness is true?',
        options: [
          'Severe and serious mean the same thing',
          'Severity describes intensity (mild/moderate/severe); seriousness is a regulatory definition based on outcomes such as death, hospitalisation or life-threatening',
          'Seriousness is decided by the data manager during coding',
          'Severity is coded with MedDRA, seriousness is not recorded',
        ],
        answer: 1,
        explain:
          'A severe headache may be non-serious, while a mild but life-threatening reaction is serious. The site and medical team assess seriousness; coding does not determine it.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'external-data-reconciliation',
    phaseId: 'p4',
    order: 14,
    title: 'External Data & Reconciliation',
    subtitle: 'Central labs, IRT, PK, ECG and safety data: receiving electronic files, reconciling them and resolving discrepancies',
    minutes: 14,
    tags: ['Reconciliation', 'External data', 'SAE'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'A study database does not hold everything. Labs, randomisation, ECGs, PK samples and safety reports often live in separate vendor systems. **External data reconciliation** proves that these sources agree (or documents why they do not) before the database is locked. If two databases disagree about a serious adverse event, you cannot submit either one confidently.',
      },
      { type: 'h', text: 'The external data you will reconcile' },
      {
        type: 'table',
        headers: ['Data source', 'Typical content', 'How it arrives', 'Key reconciliation point'],
        rows: [
          ['Central laboratory', 'Haematology, chemistry, urinalysis, biomarkers, sample collection dates', 'Electronic data transfer (CSV/XML/SAS), portal or API, often daily or weekly', 'Unit conversion, reference ranges, visit/date alignment with EDC, unmatched or duplicate results'],
          ['IRT / RTSM', 'Randomisation number, treatment assignment, kit numbers, dispensation and returns', 'Data transfer file', 'Every randomised participant exists in EDC; kit/dose data match; screening failures handled'],
          ['Central ECG', 'ECG interval measurements and investigator interpretation', 'Data transfer file', 'Dates and visit match; clinically significant findings reviewed by medical monitor'],
          ['PK / bioanalysis', 'Sample collection times, concentrations, derived parameters', 'Data transfer or lab portal file', 'Collection dates/times match EDC or eSource; missing samples documented'],
          ['ePRO / eDiary', 'Questionnaire scores, diary entries, device metadata', 'API or file, often directly to EDC', 'Completeness, timestamps, scoring and mapping to SDTM QS/DA domains'],
          ['Safety / pharmacovigilance database', 'Serious adverse events (SAEs) and SUSARs', 'Safety system extract or report', 'SAE reconciliation: term, dates, severity, causality, outcome, seriousness criteria'],
          ['Medical imaging', 'Central imaging reads (RECIST responses, etc.)', 'Data transfer or portal', 'Reads link to correct participant/visit; dates align'],
        ],
      },
      { type: 'h', text: 'Reconciliation in four steps' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Receive and load** — validate the incoming file against the transfer specification (format, columns, dates, codes, counts), load it into the staging or database layer, and confirm the load.',
          '**Compare** — run programmed checks comparing the external data with the EDC or with another vendor’s file. Typical comparisons: existence (does this participant/visit exist?), agreement on shared fields (date, value, unit, code), completeness (any missing expected records?), and orphan records (data for a participant not in the study).',
          '**Resolve discrepancies** — determine which source is correct or needs updating. Differences are logged, queried with the site, vendor or monitor as needed, and tracked to closure.',
          '**Document and sign off** — record the reconciliation run date, the data cut-off, summary counts, open items and who reviewed. The final reconciliation before lock is part of the lock checklist.',
        ],
      },
      { type: 'h', text: 'SAE reconciliation: the highest-stakes reconciliation' },
      {
        type: 'p',
        text: 'Serious adverse events are reported through the site to the sponsor’s pharmacovigilance (PV) group, which assesses and reports them to regulators. Separately, SAEs are entered in the EDC. **SAE reconciliation** compares the two databases line by line and resolves every difference: verbatim term, MedDRA code, start and stop dates, severity, relationship to study drug, seriousness criteria, outcome and reporting status. Differences are queried with the site (which owns the source) and the medical monitor; the final reconciled list is signed off before lock.',
      },
      {
        type: 'table',
        headers: ['Common SAE discrepancy', 'Likely cause', 'Resolution path'],
        rows: [
          ['SAE in PV database but missing from EDC', 'Site reported to PV but did not enter an AE in EDC', 'Query the site to enter the AE; code and assess in EDC; confirm final data'],
          ['AE marked serious in EDC but not in PV', 'Seriousness question answered incorrectly or SAE not reported', 'Urgent query to site; if serious, SAE must be reported to PV with expedited timelines'],
          ['Start date differs by a few days', 'Source document, PV report and EDC completed by different people at different times', 'Query site to confirm from source; update both systems through their own workflows'],
          ['MedDRA PT differs', 'Coding performed independently in PV and EDC, or version difference', 'Coding review by medical / coding lead; align the EDC code with the safety coding where appropriate'],
          ['Outcome differs (resolved vs ongoing)', 'Follow-up information arrived in one system only', 'Query site for current status; update both; keep records of the change'],
        ],
      },
      {
        type: 'code',
        lang: 'sql',
        title: 'Typical reconciliation queries (conceptual SQL)',
        code: `-- Randomised participants in IRT who have no EDC demographic record
SELECT i.USUBJID, i.RANDNO, i.RANDDAT
FROM   irt_randomisation i
LEFT   JOIN dm d ON d.USUBJID = i.USUBJID
WHERE  d.USUBJID IS NULL;

-- Central lab results that do not match an EDC lab collection date
SELECT l.USUBJID, l.LBTESTCD, l.LBDTC AS lab_dtc, e.LBDTC AS edc_dtc
FROM   lab_central l
JOIN   lb_edc e ON e.USUBJID = l.USUBJID AND e.LBTESTCD = l.LBTESTCD AND e.VISITNUM = l.VISITNUM
WHERE  l.LBDTC <> e.LBDTC;

-- SAEs in the PV extract with no matching serious AE in EDC (matched on subject + PT + start date window)
SELECT s.USUBJID, s.SAE_TERM, s.SAE_STARTDT
FROM   pv_sae s
LEFT   JOIN ae a
       ON a.USUBJID = s.USUBJID
      AND a.AESER = 'Y'
      AND a.AEDECOD = s.SAE_PT
      AND abs(a.AESTDT - s.SAE_STARTDT) <= 3
WHERE  a.AESEQ IS NULL;`,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Dates and units are where reconciliation lives',
        text: 'Most discrepancies are dates (source vs EDC vs vendor, time zones, partial dates) or units (g/dL vs g/L, mmol/L vs mg/dL, local vs central lab ranges). Agree units and date conventions in the transfer specification before data arrive — and recheck every unit conversion during reconciliation.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'The data cut-off is a promise',
        text: 'Reconciliation is always against a defined snapshot (data cut-off). Record the cut-off date, the file names and versions, and what was queried. After the final reconciliation sign-off, any new SAE information still goes through the relevant system and protocol procedures — lock does not stop safety reporting.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'What interviewers ask about reconciliation',
        text: 'Be ready to describe one reconciliation you ran (even on a mock dataset): what the sources were, how you compared them, an example discrepancy and how you closed it, and how you documented the final run. Use the Lab or a spreadsheet to build a tiny lab-vs-EDC comparison as practice.',
      },
    ],
    quiz: [
      {
        id: 'q-p4-2-1',
        q: 'What is the main purpose of SAE reconciliation?',
        options: [
          'To replace the safety database',
          'To compare serious adverse event data in the clinical (EDC) and pharmacovigilance safety databases and resolve every discrepancy before lock',
          'To calculate the sample size for the trial',
          'To code concomitant medications',
        ],
        answer: 1,
        explain:
          'Both databases must tell the same story about every SAE. Reconciliation identifies and resolves differences in terms, dates, seriousness, relationship and outcome.',
      },
      {
        id: 'q-p4-2-2',
        q: 'A central lab file contains results for a participant who is not in the EDC `DM` domain. What kind of issue is this and what should happen?',
        options: [
          'A normal event; ignore the rows',
          'An orphan/mismatched record: investigate whether the participant ID is wrong, the participant was never entered in EDC, or the lab used the wrong identifier; query and resolve through the reconciliation log',
          'Delete the central lab file',
          'Enter the participant into the IRT system',
        ],
        answer: 1,
        explain:
          'Orphan records are a classic reconciliation finding. The data manager investigates the identifier and source, documents the discrepancy and follows the agreed resolution path.',
      },
      {
        id: 'q-p4-2-3',
        q: 'Which item is NOT typically part of an external data transfer specification?',
        options: [
          'File format and variable definitions',
          'Transfer frequency and secure transmission method',
          'The statistical analysis plan’s primary endpoint p-value',
          'Date formats, units and codelists',
        ],
        answer: 2,
        explain:
          'A transfer specification defines the data content, format, timing and security. Statistical analysis results are not part of the transfer specification.',
      },
      {
        id: 'q-p4-2-4',
        q: 'An AE is marked serious in the EDC but does not appear in the PV safety database. What is the priority?',
        options: [
          'Change the EDC to non-serious so the databases match',
          'Investigate and escalate immediately: if it is truly serious, it may be an unreported SAE requiring expedited safety reporting; resolve the data in both systems through the proper process',
          'Wait until lock and reconcile then',
          'Ignore it because PV is the safety team’s problem',
        ],
        answer: 1,
        explain:
          'An unreported SAE is a participant-safety and regulatory issue, not just a data cleanup item. Escalate to the medical monitor and PV promptly; never alter data to make reports match.',
      },
      {
        id: 'q-p4-2-5',
        q: 'Why is the data cut-off date recorded for a reconciliation?',
        options: [
          'So the reconciliation only needs to be done once at the end of the study',
          'So it is clear exactly which snapshot of each source was compared, making results reproducible and follow-up discrepancies traceable',
          'Because regulators require a cut-off for every email',
          'It replaces the need for formal transfer specifications',
        ],
        answer: 1,
        explain:
          'Reconciliation compares snapshots. Recording the cut-off, file versions and results lets anyone reproduce what was checked and what was still open at that time.',
      },
      {
        id: 'q-p4-2-6',
        q: 'Central lab reports glucose in mmol/L, while the EDC was designed for mg/dL. What is the correct reconciliation action?',
        options: [
          'Load the values unchanged and ignore the units',
          'Apply the documented validated conversion to the analysis units, and verify a sample of converted values against the lab and EDC',
          'Ask the statistician to convert results after lock',
          'Delete the glucose results from the EDC',
        ],
        answer: 1,
        explain:
          'Units must be handled in a defined, validated way. Conversions should follow the transfer specification, be verified, and be documented so values are traceable to the source.',
      },
    ],
  },
];
