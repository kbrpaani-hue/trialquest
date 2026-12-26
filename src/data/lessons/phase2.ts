import type { Lesson } from '../../types';

export const LESSONS_PHASE_2: Lesson[] = [
  // ─────────────────────────────────────────────────────────────
  {
    id: 'cdisc-overview-cdash',
    phaseId: 'p2',
    order: 6,
    title: 'CDISC Overview & CDASH',
    subtitle: 'Why the industry agreed on one data language — and how CDASH shapes what sites see on the CRF',
    minutes: 14,
    tags: ['CDISC', 'CDASH'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: '**CDISC** (Clinical Data Interchange Standards Consortium) publishes the open standards that let a trial’s data travel from the site to the regulator without being re-invented at every step. Three you will use daily: **CDASH** (what you collect), **SDTM** (what you submit) and **ADaM** (what you analyse).',
      },
      { type: 'h', text: 'The problem CDISC solves' },
      {
        type: 'p',
        text: 'Before common standards, one sponsor called systolic blood pressure `SYSBP`, another `BPSYS`, another `SBP_1`. Every new trial needed its own mapping, its own programs and its own reviewer. Regulators received a different shape of data from every company and every CRO. CDISC standards give everyone the same variable names, the same codelists, the same rules for dates and the same metadata format.',
      },
      {
        type: 'p',
        text: 'Regulators now expect CDISC standards for most electronic submissions. The FDA publishes a **Data Standards Catalog** listing the standards and versions it supports, and the **FDA Business Rules** (often checked with tools such as Pinnacle 21) describe how datasets must be structured. Version requirements change over time — confirm them on the FDA site or with your sponsor’s regulatory team rather than relying on notes from an old project.',
      },
      { type: 'h', text: 'Four standards, one pipeline' },
      {
        type: 'table',
        headers: ['Standard', 'Question it answers', 'Who uses it', 'Everyday example'],
        rows: [
          ['CDASH', 'What should the site see and enter on the CRF?', 'CRF designers, data managers, sites', 'Collect “Date of birth” as `BRTHDAT`; blood pressure as `SYSBP` / `DIABP`'],
          ['SDTM', 'How is data tabulated for submission?', 'Statistical programmers, data managers mapping CRFs, reviewers', 'Store date of birth as `BRTHDTC` (ISO 8601); blood pressure in the `VS` domain'],
          ['ADaM', 'How is data structured for analysis?', 'Biostatisticians, statistical programmers', 'One row per subject in `ADSL`; change from baseline in `ADLB`'],
          ['Define-XML', 'What does every dataset and variable mean?', 'Submitters, reviewers, tools', 'A machine-readable data definition file that travels with the datasets'],
        ],
      },
      { type: 'h', text: 'CDASH: designing from the site’s point of view' },
      {
        type: 'list',
        items: [
          '**One question per field** — “Was the participant fasting?” is one question; do not bury it inside a free-text comment.',
          '**Standard variable names** — CDASH gives the recommended name for each collected item so the SDTM mapping is predictable.',
          '**Human-friendly prompts** — the CRF label is “Date of birth”, not `BRTHDAT`. The data manager maps the label to the variable.',
          '**Standard codelists** — Yes/No is collected as `Y` / `N` (CDASH uses `Y` for “Yes”), not as a random set of text values per study.',
          '**Logical grouping** — demographics on one form, vitals together, one form per visit type; sites work faster and make fewer mistakes.',
        ],
      },
      {
        type: 'p',
        text: 'CDASH is organised into **domains** too — general (like `DM`, `AE`, `CM`), findings (like `VS`, `LB`, `QS`) and special-purpose. A CDASH domain is a set of recommended variables for collecting that kind of data. It is not the same thing as an SDTM domain: CDASH defines the collection name (often ending in `DAT`), SDTM defines the submitted name (often ending in `DTC` for dates).',
      },
      {
        type: 'table',
        headers: ['Concept', 'CDASH (collected / CRF)', 'SDTM (submitted)', 'Why the difference exists'],
        rows: [
          ['Date of birth', '`BRTHDAT`', '`BRTHDTC`', 'SDTM dates are all ISO 8601 text with a `DTC` suffix'],
          ['AE start date', '`AESTDAT`', '`AESTDTC`', 'The site enters a date picker; SDTM stores a standard character date'],
          ['AE end date', '`AEENDAT`', '`AEENDTC`', 'Same idea'],
          ['Visit date', '`VISDAT`', '`SVSTDTC` / `VSDTC`', 'SDTM tracks subject visits in `SV` and the visit definition in `TV`'],
          ['Systolic BP', '`SYSBP`', '`VSORRES` where `VSTESTCD = SYSBP`', 'SDTM stores findings in a vertical, test-based structure'],
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'How to remember the names',
        text: 'CDASH names are what the site types; SDTM names are what the reviewer queries. If you can explain why `AESTDAT` becomes `AESTDTC`, you already understand the CDASH → SDTM handoff.',
      },
      { type: 'h', text: 'Other CDISC standards you will hear about' },
      {
        type: 'list',
        items: [
          '**CDISC Controlled Terminology (CT)** — the shared codelists (sex, race, units, AE outcomes and more), released on a regular schedule. Always use the version cited in your study’s specification.',
          '**SDTMIG** — the SDTM Implementation Guide, with domain models and assumptions. **SDTMIG-MD** covers medical devices; **SEND** covers non-clinical animal studies.',
          '**ADaMIG** — the ADaM Implementation Guide. **Define-XML** and the **Controlled Terminology** ship with every submission package.',
          '**ODM** — Operational Data Model, the XML foundation used by Define-XML and by many EDC export formats.',
          '**Protocol / CTR** — CDISC also models the protocol itself, so a protocol can feed the CRF, SDTM and Define-XML with less manual retyping.',
        ],
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Standards are versions, not vibes',
        text: '“We use SDTM” is not enough: SDTMIG version, CT date and Define-XML version matter, and the FDA’s supported versions change. A study built on a retired version can be rejected at submission. Check the current FDA Data Standards Catalog and your sponsor’s standards plan.',
      },
    ],
    quiz: [
      {
        id: 'q-p2-0-1',
        q: 'Which CDISC standard defines what data are collected on the CRF?',
        options: ['SDTM', 'ADaM', 'CDASH', 'Define-XML'],
        answer: 2,
        explain:
          'CDASH is the Clinical Data Acquisition Standards Harmonisation model — the collection layer. SDTM is for submission tabulation and ADaM for analysis.',
      },
      {
        id: 'q-p2-0-2',
        q: 'Which variable name is an SDTM name rather than a CDASH name?',
        options: ['AESTDAT', 'AESTDTC', 'BRTHDAT', 'AEENDAT'],
        answer: 1,
        explain:
          'CDASH collection names typically end in DAT for dates; SDTM stores dates as ISO 8601 character variables ending in DTC.',
      },
      {
        id: 'q-p2-0-3',
        q: 'Under CDASH, how is a Yes/No question usually coded?',
        options: ['Y / N', 'Yes / No', '1 / 0', 'True / False'],
        answer: 0,
        explain:
          'CDASH recommends Y and N for yes/no responses, which keeps codelists consistent across trials and across domains.',
      },
      {
        id: 'q-p2-0-4',
        q: 'What is the main purpose of Define-XML?',
        options: [
          'To replace the statistical analysis plan',
          'To provide machine-readable metadata describing every dataset and variable in a submission',
          'To calculate p-values from SDTM data',
          'To store audit trails from the EDC',
        ],
        answer: 1,
        explain:
          'Define-XML describes the datasets, variables, codelists and derivations so reviewers and software can understand the submission data.',
      },
      {
        id: 'q-p2-0-5',
        q: 'A sponsor plans a submission and asks which SDTM version to use. What is the safest approach?',
        options: [
          'Use whatever version was used on a trial five years ago',
          'Pick the version from an online forum',
          'Check the FDA Data Standards Catalog (and sponsor standards plan) for currently supported versions and CT dates',
          'Use no standards — the FDA accepts any layout',
        ],
        answer: 2,
        explain:
          'Supported standards versions and controlled terminology dates change. The FDA publishes what it supports in its Data Standards Catalog, and sponsors usually maintain a standards plan.',
      },
      {
        id: 'q-p2-0-6',
        q: 'Which statement about CDISC Controlled Terminology is true?',
        options: [
          'It is a single codelist for adverse events only',
          'It is a set of shared codelists (sex, race, units, outcomes and many more) released in versions',
          'It is the same as the MedDRA dictionary',
          'It only applies to ADaM datasets',
        ],
        answer: 1,
        explain:
          'Controlled Terminology covers many codelists used across CDASH, SDTM and ADaM. It is versioned, so a study must state which version it uses. MedDRA is a separate medical dictionary.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'sdtm-domains-variables',
    phaseId: 'p2',
    order: 7,
    title: 'SDTM Domains & Variables',
    subtitle: 'The three observation classes, the identifier variables every dataset carries, and the rules reviewers expect',
    minutes: 15,
    tags: ['SDTM', 'Domains'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'SDTM stores each kind of fact in a **domain** with a standard structure. A domain is a dataset, usually named with two or three letters (`DM`, `AE`, `LB`, `EX`). Once you know which class a domain belongs to, you can predict most of its variables.',
      },
      { type: 'h', text: 'One row per what?' },
      {
        type: 'table',
        headers: ['Observation class', 'What one row is', 'Core domains', 'Shape'],
        rows: [
          ['Special-purpose', 'Depends on the domain — one per subject, one per trial, one per visit definition', '`DM` (demographics), `CO` (comments), `SE` (subject elements), `SV` (subject visits), `TV` (trial visits), `TA`/`TE`/`TS`/`TI` (trial design), `RELREC` (relationships)', 'Mixed'],
          ['Interventions', 'One administration or event — a dose, a medication, a procedure', '`CM` (concomitant meds), `EX` (exposure), `EC` (exposure as collected), `PR` (procedures), `SU` (substance use)', 'One row per intervention'],
          ['Events', 'One occurrence — an adverse event, medical history, disposition event', '`AE`, `MH`, `DS` (disposition), `CE` (clinical events)', 'One row per event'],
          ['Findings', 'One measurement or assessment — a lab value, a vital sign, a questionnaire response', '`VS`, `LB`, `EG`, `QS`, `PE`, `SC`, `DA`, `FA`, `PC` (PK concentrations)', 'One row per test per time point'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: '`EC` is “Exposure as Collected”',
        text: 'In SDTM, `EC` is exposure as collected — the drug actually taken/recorded. `EX` is the protocol-scheduled exposure. Do not confuse either with the ECG domain, which is `EG`.',
      },
      {
        type: 'p',
        text: 'Findings domains are **vertical**: instead of one column per test (as you would see on a CRF or in a lab report), each test produces its own row. `VSTESTCD = SYSBP` and `VSTESTCD = DIABP` are two rows in `VS`, not two columns. The test code identifies the test, `--ORRES` holds the result exactly as collected, `--STRESC` holds the standardised character result and `--STRESN` its numeric version. The `--` prefix is replaced by the domain code: `VSORRES`, `VSSTRESC`, `VSSTRESN`.',
      },
      { type: 'h', text: 'Variables almost every SDTM domain carries' },
      {
        type: 'table',
        headers: ['Variable', 'Meaning', 'Example'],
        rows: [
          ['`STUDYID`', 'Unique identifier of the study', '`DIA-301`'],
          ['`DOMAIN`', 'Two-letter domain code, same as dataset name', '`AE`'],
          ['`USUBJID`', 'Unique subject identifier across the whole submission', '`DIA-301-001-0007`'],
          ['`--SEQ`', 'Sequence number, unique within subject and domain', '`AESEQ = 3`'],
          ['`--GRPID` / `--SPID`', 'Optional grouping / sponsor-defined identifiers', '`AESPID = 1`'],
          ['`VISITNUM` / `VISIT`', 'Numeric and text visit identifier', '`2` / `WEEK 2`'],
          ['`--DTC`', 'Date/time of the observation in ISO 8601', '`2026-03-14` or `2026-03-14T09:30`'],
          ['`--DY`', 'Study day relative to `RFSTDTC` — no Day 0', '`-1`, `1`, `2`'],
          ['`--STAT` / `--REASND`', 'Why a result is missing (NOT DONE, with reason)', '`NOT DONE` / `PARTICIPANT DECLINED`'],
        ],
      },
      { type: 'h', text: 'Dates and study days' },
      {
        type: 'p',
        text: 'SDTM uses **ISO 8601** dates and datetimes as character values. `2026-03-14`, `2026-03-14T09:30`, `2026-03` (month only) and `2026` (year only) are all legitimate partial dates. Never invent a missing day or time. For `--DY`: if the event date is on or after the subject’s reference start date (`RFSTDTC`), `--DY = event date − RFSTDTC + 1`. If it is before, `--DY = event date − RFSTDTC`. The reference date is Day 1, so **there is no Day 0**.',
      },
      {
        type: 'code',
        lang: 'text',
        title: 'Study day worked examples (RFSTDTC = 2026-03-10)',
        code: `Event date    Calculation                      --DY
2026-03-09    2026-03-09 - 2026-03-10             -1   (day before reference)
2026-03-10    2026-03-10 - 2026-03-10 + 1          1   (reference date)
2026-03-11    2026-03-11 - 2026-03-10 + 1          2
2026-04-08    2026-04-08 - 2026-03-10 + 1         30   (Day 30)
Note: there is no Day 0.`,
      },
      {
        type: 'p',
        text: '`DM` is the anchor domain: one row per subject. It contains `USUBJID`, `RFSTDTC` (usually first dose for interventional trials), `RFXSTDTC`, `RFENDTC`, `RFICDTC` (informed consent date/time), `BRTHDTC`, `SEX`, `RACE`, `ETHNIC`, `COUNTRY`, `ACTARM` and more. Every other domain’s `--DY` depends on `RFSTDTC`, so `DM` is the first dataset programmers and reviewers check.',
      },
      { type: 'h', text: 'Special cases that trip people up' },
      {
        type: 'list',
        items: [
          '**`SUPP--`** — supplemental qualifiers store non-standard variables (for example, a reason or an extra flag) as rows: `STUDYID`, `RDOMAIN`, `USUBJID`, `IDVAR`, `IDVARVAL`, `QNAM`, `QLABEL`, `QVAL`, `QORIG`, `QEVAL`. Link back to the parent record with `IDVAR` and `IDVARVAL`.',
          '**`RELREC`** — relates records across domains (for example, an AE to a concomitant medication taken to treat it, or a parent to a child). Same-domain relationships use `--SEQ` in `IDVAR`/`IDVARVAL`.',
          '**`SV` vs `TV`** — `TV` is the planned trial visit schedule (one row per visit); `SV` is what actually happened for each subject (actual visit start/end dates, `VISITDY`).',
          '**`MH` vs `AE`** — medical history conditions present before treatment go in `MH`; events that start or worsen after informed consent go in `AE`.',
          '**Coding variables** — `AEDECOD` (MedDRA dictionary-derived term) lives beside `AETERM` (verbatim term) in SDTM, not only in coding reports. `AEBODSYS` is the primary System Organ Class.',
        ],
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Do not design SDTM from memory',
        text: 'The SDTMIG is long and has assumptions per domain. Always follow the study’s SDTM specification and reviewer guide (SDRG), and when in doubt read the IG’s assumptions for that domain. This lesson gives you the mental model; the IG gives you the exact rules.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Try it in the Lab',
        text: 'Open the **Lab → CDISC** tab in this app. Search for `AESEV`, `VSORRES`, `RFSTDTC` or `LBTESTCD` and read the domain notes. Then use the Study Day calculator to convert three dates against a reference date.',
      },
    ],
    quiz: [
      {
        id: 'q-p2-1-1',
        q: 'In SDTM, which observation class do `VS`, `LB` and `QS` belong to?',
        options: ['Interventions', 'Events', 'Findings', 'Special-purpose'],
        answer: 2,
        explain:
          'They are findings domains: each row is a measurement or response for one test at one time point.',
      },
      {
        id: 'q-p2-1-2',
        q: 'A subject’s `RFSTDTC` is 2026-05-20. An adverse event starts on 2026-05-18. What is `AESTDY`?',
        options: ['-1', '-2', '-3', '0'],
        answer: 1,
        explain:
          'Before the reference date: event date − RFSTDTC = 18 − 20 = −2. (On or after it, you add 1; the reference date is Day 1.)',
      },
      {
        id: 'q-p2-1-3',
        q: 'An event occurs on the same day as `RFSTDTC`. What is its study day?',
        options: ['0', '1', '2', 'It is left blank'],
        answer: 1,
        explain:
          'The reference date is Day 1. SDTM has no Day 0, so the same-day study day is 1.',
      },
      {
        id: 'q-p2-1-4',
        q: 'Which SDTM finding variable holds a lab result exactly as collected (for example, “<0.5”)?',
        options: ['`LBSTRESN`', '`LBORRES`', '`LBSTNRLO`', '`LBSEQ`'],
        answer: 1,
        explain:
          '`--ORRES` stores the result as originally collected as character text. `--STRESC` standardises it and `--STRESN` holds the numeric value when one exists.',
      },
      {
        id: 'q-p2-1-5',
        q: 'A CRF has a non-standard variable “Was the dose interrupted?” that belongs with a study drug administration record. Where does SDTM usually put it?',
        options: [
          'A new custom column added to `EX` even though it is not in the IG',
          'A `SUPPEX` dataset linked to the parent record with `IDVAR` and `IDVARVAL`',
          'In `RELREC` as a text field',
          'In the `DM` domain',
        ],
        answer: 1,
        explain:
          'Non-standard qualifiers go in a `SUPP--` dataset with `QNAM`, `QLABEL`, `QVAL` and the link to the parent via `IDVAR`/`IDVARVAL`.',
      },
      {
        id: 'q-p2-1-6',
        q: 'What is the difference between `TV` and `SV`?',
        options: [
          '`TV` is trial visits planned in the protocol; `SV` is the actual visits that happened for each subject',
          '`TV` stores vital signs; `SV` stores survival data',
          '`TV` is for animals; `SV` is for humans',
          'They are two names for the same dataset',
        ],
        answer: 0,
        explain:
          '`TV` describes the planned visit schedule (one row per visit), and `SV` records each subject’s actual visit start/end and `VISITDY`. The app’s Lab explains this further.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'adam-define-xml',
    phaseId: 'p2',
    order: 8,
    title: 'ADaM & Define-XML',
    subtitle: 'Structures built for analysis: ADSL, BDS, OCCDS and ADTTE — and the metadata that explains every dataset',
    minutes: 15,
    tags: ['ADaM', 'Define-XML'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: '**ADaM** (Analysis Data Model) is the analysis-ready layer. It sits on top of SDTM and gives statisticians and programmers **one structure per analysis need**, with the variables needed for the analysis, traceability back to SDTM and clear derivation rules. **Define-XML** is the machine-readable dictionary that explains both SDTM and ADaM.',
      },
      { type: 'h', text: 'Why not analyse SDTM directly?' },
      {
        type: 'p',
        text: 'SDTM is built for tabulation and review, not for analysis. It is tidy and vertical, with one row per test — but a statistician needs one row per subject for baseline characteristics (`ADSL`), one row per parameter per visit for repeated measures (`BDS`), one row per event for adverse-event tables (`OCCDS`) and one row per subject for time-to-event analyses (`ADTTE`). ADaM provides those structures and, critically, **traceability**: any number in a table can be traced back to a specific SDTM variable.',
      },
      {
        type: 'p',
        text: 'The fundamental ADaM idea is **one dataset, one structure**: do not mix subject-level and event-level rows in one dataset, and do not redesign the structure for a particular table. ADaM datasets are reusable across all analyses in the submission.',
      },
      { type: 'h', text: 'The four structures you must know' },
      {
        type: 'table',
        headers: ['Structure', 'One row per…', 'Typical datasets', 'Key variables'],
        rows: [
          ['`ADSL` — Subject-Level Analysis Dataset', 'Subject', '`ADSL` (always required)', '`USUBJID`, `SUBJID`, `SITEID`, `AGE`, `AGEGR1`, `SEX`, `RACE`, `ARM`, `TRT01A`, `TRT01P`, `SAFFL`, `ITTFL`, `EFFFL`, treatment dates, discontinuation reason'],
          ['`BDS` — Basic Data Structure', 'Subject × parameter × visit (or time point)', '`ADLB`, `ADVS`, `ADQS`, `ADEG`', '`PARAMCD`, `PARAM`, `AVISIT`, `AVISITN`, `ATPT`, `ADTM`/`ADY`, `AVAL`, `AVALC`, `BASE`, `CHG`, `PCHG`, `ABLFL`, `ANL01FL`, `DTYPE`'],
          ['`OCCDS` — Occurrence Data Structure', 'Subject × occurrence (an event or intervention)', '`ADAE`, `ADCM`, `ADMH`', '`AEDECOD`, `AEBODSYS`, `ASTDT`, `ASTDY`, `AENDT`, `TRTEMFL`, `AOCCFL`, `AOCCSFL`, `AOCCPFL`'],
          ['`ADTTE` — Time-to-Event', 'Subject × parameter for a time-to-event analysis', '`ADTTE` (e.g., time to first AE, PFS)', '`PARAMCD`, `PARAM`, `STARTDT`, `ADT`, `AVAL` (time in days), `CNSR` (censoring flag), `EVNTDESC`, `CNSDTDSC`, `SRCDOM`, `SRCVAR`, `SRCSEQ`'],
        ],
      },
      {
        type: 'p',
        text: '`ADSL` is the **driver** for every other ADaM dataset: population flags (`SAFFL`, `ITTFL`, `EFFFL`, `PPROTFL` for the per-protocol population), treatment variables (`ARM`, `ACTARM`, planned vs actual `TRT01P`/`TRT01A`), demographics, baseline values and dates that other datasets merge onto. If `ADSL` is wrong, every descriptive table is wrong. Treatment-emergent flags in `ADAE` are derived by comparing `ASTDT` with the first dose date from `ADSL`.',
      },
      { type: 'h', text: 'BDS in more detail' },
      {
        type: 'list',
        items: [
          '**`PARAMCD` / `PARAM`** — the parameter code and label, e.g. `PARAMCD = HBA1C`, `PARAM = Hemoglobin A1c (%)`.',
          '**`AVISIT` / `AVISITN`** — analysis visit, e.g. `WEEK 24` / `24`. The analysis visit is derived from the actual date using visit windows defined in the SAP, not copied blindly from `VISIT`.',
          '**`AVAL` / `AVALC`** — the analysis value (numeric / character). For a lab result in a different unit from the SDTM result, `AVAL` is the converted, analysis-ready value.',
          '**`BASE` / `CHG` / `PCHG`** — baseline value, change from baseline (`AVAL − BASE`) and percent change (`CHG / BASE × 100`).',
          '**`ABLFL`** — baseline flag (`Y` on the row chosen as baseline). **`ANL01FL`** — analysis flag for the primary analysis (e.g., `Y` on the post-baseline records used in the primary mixed model).',
          '**`DTYPE`** — why a record exists when it is not an observed value: `LOCF` (last observation carried forward), `AVERAGE` (average of replicate values) and similar. If `DTYPE` is present, the row is derived.',
        ],
      },
      { type: 'h', text: 'Traceability and Define-XML' },
      {
        type: 'p',
        text: 'Every ADaM value must be traceable back to SDTM — usually in the ADaM **specification** (a spreadsheet or metadata file listing every variable, its source, derivation and controlled terms), and in **Define-XML**. ADaM datasets are usually submitted as **XPT v5** transport files (SAS V5 transport format, 8-character variable names, max 200 characters), along with the ADaM spec, the analysis data reviewer guide (**ADRG**) and the SDTM reviewer guide (**SDRG**).',
      },
      {
        type: 'p',
        text: '**Define-XML 2.x** (2.0 and 2.1 are in common use) is an XML file that describes each dataset, variable, data type, length, codelist, origin and derivation. Since Define-XML 2.0, **Origin** is explicit: “Collected”, “Derived”, “Assigned” or “Protocol”. “Assigned” means the sponsor set the value (e.g., `STUDYID`, `DOMAIN`); “Protocol” means it comes directly from the protocol (e.g., a planned treatment arm in `ADSL`). Reviewers use Define-XML to understand the submission without asking the sponsor, and software uses it to run conformance checks.',
      },
      {
        type: 'compare',
        leftTitle: 'SDTM (tabulation)',
        rightTitle: 'ADaM (analysis)',
        left: [
          'One row per test per time point in `LB`',
          'Values as collected (`LBORRES`, `LBSTRESN`)',
          'Little or no derived data (mostly `--DY` and standardised results)',
          'Dates in ISO 8601 text',
          'Standards: SDTMIG, SDTM CT',
        ],
        right: [
          '`ADLB` adds derived analysis visit, analysis flag, baseline, change and percent change',
          'Units may be converted to the analysis unit, with `PARAM` naming the unit',
          'Many derived variables and records (`DTYPE`), all traceable',
          'Dates are numeric (`ADT`, `ASTDT` as SAS date integers) with companion character dates and study days',
          'Standards: ADaMIG, ADaM CT, ADaM Structure for Occurrence Data (OCCDS)',
        ],
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'ADaM is built from the SAP, not from the data',
        text: 'What counts as baseline, which visit windows apply and which records enter an analysis all come from the Statistical Analysis Plan (and the ADaM spec derived from it). A programmer who invents these rules generates numbers nobody can reproduce.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'The reviewer’s first question',
        text: 'When a reviewer opens an ADaM dataset, they ask: “What does each variable mean, and where does it come from?” If you can answer using Define-XML and the ADaM spec without opening a program, the submission is well documented. Aim to leave documentation you would want to inherit.',
      },
    ],
    quiz: [
      {
        id: 'q-p2-2-1',
        q: 'Which ADaM dataset is required for every analysis and holds one row per subject?',
        options: ['`ADLB`', '`ADSL`', '`ADAE`', '`ADTTE`'],
        answer: 1,
        explain:
          '`ADSL` (Subject-Level Analysis Dataset) is the required driver dataset: one row per subject with demographics, treatment, population flags and dates.',
      },
      {
        id: 'q-p2-2-2',
        q: 'In a BDS dataset such as `ADLB`, what does the variable `DTYPE = LOCF` indicate?',
        options: [
          'The record is an observed lab value at a scheduled visit',
          'The record is derived using last observation carried forward, not an observed value',
          'The laboratory method was LOCF',
          'The value is a character result',
        ],
        answer: 1,
        explain:
          '`DTYPE` identifies derived records that are not direct observations. `LOCF` means the last post-baseline observation was carried forward to impute a missing visit.',
      },
      {
        id: 'q-p2-2-3',
        q: 'An adverse-event analysis dataset `ADAE` is structured with one row per subject per adverse event. Which ADaM structure is that?',
        options: ['BDS', 'OCCDS', 'ADTTE', 'ADSL'],
        answer: 1,
        explain:
          'OCCDS (Occurrence Data Structure) holds one row per occurrence per subject, such as adverse events, concomitant medications or medical history.',
      },
      {
        id: 'q-p2-2-4',
        q: 'What does `CNSR` represent in an ADTTE dataset?',
        options: [
          'The censoring flag: 1 if the observation was censored, 0 if the event occurred',
          'The censoring reason in text',
          'The study day of consent',
          'The change in laboratory value from baseline',
        ],
        answer: 0,
        explain:
          'In ADTTE, `AVAL` is the time to event or censoring, and `CNSR` is the censoring indicator (1 = censored, 0 = event). `CNSDTDSC` gives the censoring reason.',
      },
      {
        id: 'q-p2-2-5',
        q: 'A variable in Define-XML has `Origin = Assigned`. What does that mean?',
        options: [
          'The value was collected directly from the CRF',
          'The value was derived by a statistical program from other data',
          'The value was assigned by the sponsor or system (for example, `STUDYID`, `DOMAIN` or `PARAMCD`), not observed',
          'The value comes from the protocol schedule',
        ],
        answer: 2,
        explain:
          'Origin “Assigned” means the sponsor or system sets the value rather than deriving it from subject data. “Protocol” is used for values defined by the protocol, such as planned treatment.',
      },
      {
        id: 'q-p2-2-6',
        q: 'Which file explains the structure and derivations of the ADaM datasets to reviewers?',
        options: [
          'The Statistical Analysis Plan only',
          'Define-XML together with the ADaM specification and the ADRG',
          'The EDC audit trail',
          'The informed consent form',
        ],
        answer: 1,
        explain:
          'Define-XML provides machine-readable metadata, the ADaM specification documents the derivations in detail, and the ADRG walks reviewers through the analysis datasets.',
      },
    ],
  },
];
