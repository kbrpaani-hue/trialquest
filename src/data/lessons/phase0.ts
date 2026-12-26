import type { Lesson } from '../../types';

export const LESSONS_PHASE_0: Lesson[] = [
  // ─────────────────────────────────────────────────────────────
  {
    id: 'cdm-role-trial-lifecycle',
    phaseId: 'p0',
    order: 0,
    title: 'The CDM Role & Trial Lifecycle',
    subtitle: 'What clinical data managers do, who they work with, and how data travels from a participant to a submission',
    minutes: 13,
    tags: ['Orientation', 'Trial lifecycle'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: "Clinical data managers turn the messy reality of a clinical trial — thousands of visits, lab reports, queries and forms — into a **clean, traceable, submission-ready database**. You are the quality gate between what happens at a clinical site and what regulators, statisticians and physicians rely on.",
      },
      { type: 'h', text: 'What a clinical trial produces' },
      {
        type: 'p',
        text: "A clinical trial tests an investigational product — a drug, biologic, vaccine, device or behavioural intervention — in people, following a written **protocol**. Every participant interaction generates data: eligibility checks, demographics, vital signs, blood and urine results, ECG readings, adverse events, study-drug dispensing, questionnaires and phone follow-ups.",
      },
      {
        type: 'p',
        text: "A **sponsor** (a pharmaceutical or biotech company, device maker, contract research organisation (CRO) or academic group) must be able to prove to regulators — the FDA in the United States, the EMA in Europe, CDSCO in India, PMDA in Japan, NMPA in China and many others — that the data are **complete, accurate, attributable and traceable** back to the source. Making that true is the data manager's job.",
      },
      { type: 'h', text: 'Trial phases at a glance' },
      {
        type: 'table',
        headers: ['Phase', 'Main question', 'Typical size', 'What it means for CDM'],
        rows: [
          ['Phase I', 'Is it safe? How does the body handle it?', '~20–80 participants', 'Small, fast studies with intensive sampling (PK). Tight timelines, frequent lab data and dose-escalation designs.'],
          ['Phase II', 'Does it work, and at what dose?', '~100–300 participants', 'Proof-of-concept; EDC and IRT/RTSM; many exploratory endpoints and patient questionnaires.'],
          ['Phase III', 'Is it better than the comparator in a large population?', '~300–3,000+ participants', 'Multi-country pivotal trials. Heavy query volumes, strict data cut and lock deadlines, SDTM/ADaM submissions.'],
          ['Phase IV', 'How does it perform in the real world?', 'Thousands', 'Post-approval and registry studies; often simpler data per participant, but very long follow-up.'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        text: "Participant numbers are rough guides only — every programme differs. You will also hear **Phase 0** (micro-dosing), **seamless Phase II/III** designs and **observational** studies without an investigational product.",
      },
      { type: 'h', text: 'Where CDM sits in the study team' },
      {
        type: 'list',
        items: [
          '**Clinical operations and monitors (CRAs)** — work with sites, verify source data, and chase data entry and query responses.',
          '**Investigators and study coordinators at sites** — see participants, record source data, enter the eCRF and answer queries.',
          '**Data managers (you)** — own the data from CRF design and UAT through cleaning, coding oversight, reconciliation, database lock and archive.',
          '**Medical monitor and pharmacovigilance (drug safety)** — review adverse events, assess causality and seriousness, and report SAEs to regulators.',
          '**Biostatisticians and statistical programmers** — define endpoints, write the analysis plan, convert locked data into SDTM and ADaM datasets and produce tables, figures and listings (TLFs).',
          '**Regulatory affairs and medical writing** — assemble the submission dossier and the clinical study report from your locked data.',
          '**Quality assurance and auditors** — check that you followed the protocol, GCP and your own procedures. Your documentation is their evidence.',
        ],
      },
      { type: 'h', text: 'The data journey: from participant to submission' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Protocol and case report form (CRF) design** — decide what data are collected, using standard names (CDASH) and clear questions.',
          '**EDC and IRT build, then UAT** — the electronic data capture system and randomisation/supply system are configured and tested against the specification.',
          '**Site data entry or eSource** — data are entered at the site, or flow directly from electronic source systems such as the EDC, eDiary or central lab.',
          '**Edit checks and queries** — automated checks and human review raise queries; sites answer; data managers resolve and close them.',
          '**Medical coding** — adverse events and medications are coded to MedDRA and WHO Drug dictionaries.',
          '**External data and safety reconciliation** — central lab, ECG, PK and IRT data are loaded and reconciled; SAEs are matched to the safety database.',
          '**Blinded data review and lock readiness** — the study team reviews data without breaking the blind before database lock.',
          '**Database lock** — data entry is frozen, all queries are closed, and authorised signatures lock the database.',
          '**SDTM and ADaM** — locked data become standard tabulation (SDTM) and analysis (ADaM) datasets, with Define-XML metadata.',
          '**Analysis, report and submission** — TLFs, clinical study report and the regulatory submission; then everything is archived.',
        ],
      },
      { type: 'h', text: 'A day in the life of a clinical data manager' },
      {
        type: 'list',
        items: [
          'Review daily reports: new data entered, open and ageing queries, missing visits, edit-check failures.',
          'Triage new data listings — new lab values, adverse events, concomitant medications, protocol deviations.',
          'Send clear, specific queries to sites and follow up on the ones that are getting old.',
          'Review medical coding output and raise coding queries where the verbatim term is ambiguous.',
          'Update the Data Management Plan, Data Validation Plan, trackers and meeting minutes.',
          'Run edit checks and data transfers after new data arrive; re-run reconciliation with external vendors.',
          'Meet with the medical monitor, statisticians and monitors; prepare for audits and inspections.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'What actually makes a great CDM',
        text: "Attention to detail, plain and polite writing, and the habit of asking *“does this number make clinical sense?”* You do not need to be a clinician or a programmer on day one — but you do need spreadsheet confidence, basic SQL or SAS, and the discipline to document what you did and why.",
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Regulations vary by region',
        text: 'This course teaches the globally used frameworks (ICH-GCP, FDA 21 CFR Part 11, EU Annex 11, CDISC, MedDRA). Local laws and sponsor procedures always take precedence — confirm requirements with your sponsor’s regulatory and quality teams.',
      },
    ],
    quiz: [
      {
        id: 'q-p0-0-1',
        q: 'What is the core purpose of clinical data management?',
        options: [
          'To market the investigational product after approval',
          'To produce accurate, complete and traceable clinical trial data ready for analysis and submission',
          'To recruit and consent study participants',
          'To write the statistical analysis plan',
        ],
        answer: 1,
        explain:
          'CDM owns the quality and traceability of trial data from collection to database lock and archive. Recruitment and consent belong to the site, the analysis plan to biostatistics.',
      },
      {
        id: 'q-p0-0-2',
        q: 'Which trial phase is typically the largest, confirmatory, multi-country study?',
        options: ['Phase I', 'Phase II', 'Phase III', 'Phase IV'],
        answer: 2,
        explain:
          'Phase III trials confirm efficacy and safety in a large population and usually form the basis of a marketing application. Phase IV happens after approval.',
      },
      {
        id: 'q-p0-0-3',
        q: 'Who usually converts locked clinical data into SDTM/ADaM datasets and produces the analysis tables?',
        options: [
          'The site study coordinator',
          'The clinical research associate (monitor)',
          'Biostatisticians and statistical programmers',
          'The regulatory affairs team alone',
        ],
        answer: 2,
        explain:
          'Data managers lock and hand over the database; biostatistics and statistical programming create the standard datasets, define the analysis and generate TLFs.',
      },
      {
        id: 'q-p0-0-4',
        q: 'Which sequence best describes the clinical data journey?',
        options: [
          'Submission → protocol → data entry → queries → lock',
          'Protocol → CRF design → data entry → queries and cleaning → lock → SDTM/ADaM → submission',
          'CRF design → lock → data entry → queries → submission',
          'Data entry → submission → queries → lock → CRF design',
        ],
        answer: 1,
        explain:
          'Data are designed, collected, cleaned and reconciled before lock. Only locked data become SDTM/ADaM datasets and feed the submission.',
      },
      {
        id: 'q-p0-0-5',
        q: 'Which task is NOT normally part of a clinical data manager’s role?',
        options: [
          'Designing eCRF fields and edit checks',
          'Reviewing data listings and following up on queries',
          'Diagnosing adverse events and deciding participant treatment',
          'Reconciling SAEs and external lab data before lock',
        ],
        answer: 2,
        explain:
          'Medical decisions belong to investigators and medical monitors. Data managers make sure the data about those events are complete, coded and consistent.',
      },
      {
        id: 'q-p0-0-6',
        q: 'Why does a data manager care about traceability?',
        options: [
          'So the sponsor can delete inconvenient records quickly',
          'So anyone can reconstruct what happened, who changed what, when and why — for analysis and inspections',
          'Because it makes the database look bigger',
          'It is only needed for paper CRFs',
        ],
        answer: 1,
        explain:
          'Traceability is what makes data credible to regulators and auditors: every value links to its source, and every change is explainable and documented.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'protocol-to-data-plan',
    phaseId: 'p0',
    order: 1,
    title: 'Reading a Protocol for Data',
    subtitle: 'Translate objectives, endpoints and the schedule of assessments into CRF fields, edit checks and a data plan',
    minutes: 13,
    tags: ['Protocol', 'DMP & DVP'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: "Before you design one CRF field, read the protocol like a data manager: **what will be collected, when, how, by whom, and how will it be analysed?** Every field in the database should exist for a reason that can be traced back to the protocol or a regulatory requirement.",
      },
      { type: 'h', text: 'The protocol is the source of truth' },
      {
        type: 'p',
        text: "A protocol is the written plan for a clinical trial: why it is being done, how it will be designed, who may take part, what will be measured, how safety will be protected and how the data will be analysed. It is approved by ethics committees (institutional review boards, IRBs, or independent ethics committees, IECs) and regulators before any participant is enrolled.",
      },
      {
        type: 'p',
        text: "Protocols are amended over time. A data manager always works from the **current approved version** and tracks what each amendment changes — a new visit, a new lab test, a changed window or a new endpoint. Building a CRF from an old protocol version is a classic (and expensive) mistake.",
      },
      { type: 'h', text: 'The five things CDM looks for first' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Objectives and endpoints** — the primary endpoint drives what must be complete, clean and locked on time. Secondary and exploratory endpoints drive everything else.',
          '**Study design and visits** — screening, run-in, randomisation, treatment periods, follow-up and early-withdrawal visits. Draw the visit timeline.',
          '**Schedule of assessments** — the table of procedures done at each visit. For CDM this is a checklist: each procedure becomes one or more data fields at a specific visit.',
          '**Eligibility criteria** — every inclusion and exclusion criterion needs data that lets the study team confirm it was met (and later analyse the enrolled population).',
          '**Safety reporting and stopping rules** — how adverse events and serious adverse events (SAEs) are defined, collected, followed up and reported.',
        ],
      },
      { type: 'h', text: 'Reading between the lines: protocol vs data reality' },
      {
        type: 'compare',
        leftTitle: 'The protocol says…',
        rightTitle: 'The data manager hears…',
        left: [
          '“HbA1c will be measured at Screening and every 12 weeks until Week 48.”',
          '“Participants will complete a daily eDiary for the 7 days before each visit.”',
          '“Adverse events will be collected from consent until 30 days after the last dose.”',
        ],
        right: [
          'Central or local lab? Same method each time? Units (%, mmol/mol)? Reference ranges? Visit windows? How is a missed test recorded?',
          'Which device? Compliance definition? When does the data arrive and who may see it (blinding)? How are incomplete diaries handled?',
          'Start/stop dates, severity, seriousness, relationship, action taken and outcome. What if a participant is lost to follow-up? How are SAEs reconciled with the safety database?',
        ],
      },
      { type: 'h', text: 'From protocol concept to data point' },
      {
        type: 'table',
        headers: ['Protocol concept', 'Where it lives in the data', 'Example'],
        rows: [
          ['Visit name and number', 'Trial design (TV / SV domain), VISITNUM and VISIT variables', '“Week 12” = VISITNUM 5'],
          ['Assessment / procedure', 'A domain and test code', 'HbA1c → LB domain, LBTESTCD = “HBA1C”'],
          ['Timing and window', 'Date of collection (--DTC) and study day (--DY)', 'Week 12 ± 7 days'],
          ['Result and unit', 'Result variables and units', '--ORRES = “7.1”, --ORRESU = “%”'],
          ['Eligibility criterion', 'Trial Inclusion/Exclusion (TI) domain and screening fields', 'Inclusion 3: HbA1c 7.0–10.0 % at screening'],
          ['Endpoint', 'Analysis dataset variable (ADaM)', 'Primary: change from baseline in HbA1c at Week 24'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Endpoints in one minute',
        text: "The **primary endpoint** is the main measurement that answers the primary objective; it drives sample size and the cleanest data. **Secondary endpoints** support it, and **exploratory endpoints** generate hypotheses. A modern protocol also defines an **estimand** — the precise question being asked — covering the treatment, population, endpoint, how intercurrent events (like stopping treatment or taking rescue medication) are handled, and the summary measure. You do not need to design estimands, but knowing them helps you understand why some data must be collected even after a participant stops treatment.",
      },
      { type: 'h', text: 'Turning a protocol into a data plan' },
      {
        type: 'p',
        text: "The **Data Management Plan (DMP)** is the master document for how data will be handled: systems, roles, standards, CRF design, data entry and cleaning, coding dictionaries, external data, safety reconciliation, data review, lock, transfer and archiving. The **Data Validation Plan (DVP)** is the detailed companion that lists the edit checks, manual listings and acceptance criteria used to clean the data. Both are living documents, version-controlled and updated when the protocol or systems change.",
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Make a visit-by-visit inventory: which forms are completed at which visit (including unscheduled visits).',
          'For each form, list the fields, their type, unit, codelist and whether they are required.',
          'Mark which data come from sites, which from central labs or devices, and which are derived.',
          'List what must be reviewed by a human (medical review listings, lab review) versus checked by machine (edit checks).',
          'Map the timeline: when is the database expected to lock? What are the data cuts?',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Try it',
        text: 'Open any trial protocol synopsis from a public registry (for example ClinicalTrials.gov or the EU CTIS). Write down the primary endpoint, the visit schedule and three data fields you would need, including the unit of each.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Never invent rules',
        text: 'If the protocol does not answer a data question — what to do about a missed visit, a refused assessment, an unknown result — raise it with the study team as a clarification. Once answered, document the answer (protocol clarification letter, DMP addendum or eCRF specification) and only then build.',
      },
    ],
    quiz: [
      {
        id: 'q-p0-1-1',
        q: 'Which document is the primary source of truth for what data a trial collects, when and how it is analysed?',
        options: ['The investigator’s brochure', 'The approved protocol (including amendments)', 'The company’s marketing plan', 'The CRF completion guidelines'],
        answer: 1,
        explain:
          'The protocol — with its current amendments — defines objectives, endpoints, visits and assessments. The CRF, DMP and DVP are derived from it.',
      },
      {
        id: 'q-p0-1-2',
        q: 'In a protocol, “Week 12 ± 7 days” most directly tells a data manager about the:',
        options: ['Visit window for the Week 12 assessments', 'Coding dictionary to use', 'Primary endpoint definition', 'Randomisation ratio'],
        answer: 0,
        explain:
          'A visit window defines the acceptable range of dates for that visit. Out-of-window visits may be protocol deviations and are flagged during data review.',
      },
      {
        id: 'q-p0-1-3',
        q: 'A protocol says “HbA1c at each visit” but never says whether the central or local laboratory is used. What should the data manager do?',
        options: [
          'Choose whichever lab is cheaper and start building',
          'Leave the field out of the CRF',
          'Raise a protocol clarification with the study team and document the answer before building the CRF and edit checks',
          'Ask the first participant’s site to decide',
        ],
        answer: 2,
        explain:
          'Ambiguity is resolved with the study team and documented. Guessing leads to inconsistent data and rework later.',
      },
      {
        id: 'q-p0-1-4',
        q: 'Which document focuses on edit checks, manual review listings and acceptance criteria for cleaning data?',
        options: ['The Data Validation Plan (DVP)', 'The investigator’s brochure', 'The informed consent form', 'The statistical analysis plan'],
        answer: 0,
        explain:
          'The DMP is the master data-handling plan; the DVP is the detailed plan for validating and cleaning the data.',
      },
      {
        id: 'q-p0-1-5',
        q: 'Why does CDM care about inclusion and exclusion criteria?',
        options: [
          'They decide the treatment dose',
          'Each criterion needs data fields that let the team confirm eligibility and support later analysis of the enrolled population',
          'They are only read by ethics committees',
          'They replace the schedule of assessments',
        ],
        answer: 1,
        explain:
          'Eligibility data — labs, medical history, prior medications, demographics — must be collected and checked so eligibility can be confirmed and the analysis population defined.',
      },
      {
        id: 'q-p0-1-6',
        q: 'Which of these is typically NOT found in a clinical trial protocol?',
        options: [
          'Primary and secondary endpoints',
          'A schedule of assessments',
          'The sponsor’s sales forecast for the product',
          'Inclusion and exclusion criteria',
        ],
        answer: 2,
        explain:
          'A protocol describes the scientific and ethical design of the trial. Sales forecasts are commercial documents and have no place in it.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'clinical-data-fundamentals',
    phaseId: 'p0',
    order: 2,
    title: 'Clinical Data Fundamentals',
    subtitle: 'Variables, data types, measurement scales, source data and the metadata behind every field',
    minutes: 14,
    tags: ['Data types', 'Metadata'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'Clinical data are not all the same kind of number. Before you clean, query or analyse a variable you need to know **what it means, which values are legal, and where it came from**. That knowledge is called metadata — and in a well-run study it lives in the CRF specification and data dictionary, not only in someone’s head.',
      },
      { type: 'h', text: 'Variables, records and metadata' },
      {
        type: 'p',
        text: "A dataset is a table: **rows** are records (one per participant, per visit, per test) and **columns** are variables. Because people are measured repeatedly, a table like vital signs holds several rows per participant — one for each measurement at each visit. A single participant is identified by a unique **subject identifier** (USUBJID in CDISC standards), usually built from study, site and participant number.",
      },
      {
        type: 'p',
        text: "Every variable carries metadata: its name, descriptive label, data type, length, allowed values (a **codelist**), units, and a clear definition. For example, `SYSBP` means “systolic blood pressure”, numeric, measured in mmHg, roughly 60–250 with a chest strap or cuff. Good metadata is what lets a programmer, a reviewer or a regulator use your data without asking you.",
      },
      { type: 'h', text: 'Data types you will meet every day' },
      {
        type: 'table',
        headers: ['Type', 'Examples', 'Watch out for'],
        rows: [
          ['Numeric / continuous', 'HbA1c 7.4 %; weight 72.5 kg; age 54', 'Units, decimals, impossible values, values copied with the wrong unit'],
          ['Categorical / nominal', 'Sex, race, country, yes/no', 'Fixed codelists, spelling variants (“male”, “MALE”, “m “), free text sneaking in'],
          ['Ordinal', 'AE severity: mild / moderate / severe; ECOG performance status 0–4', 'Order matters; never average the labels'],
          ['Date / datetime', '2026-03-14; 2026-03-14T09:30', 'ISO 8601 format, partial dates, time zones, impossible calendar dates'],
          ['Free text', 'Adverse event verbatim term, comments', 'Needs coding, cannot be tabulated directly, may contain identifiers'],
          ['Binary / flag', 'Yes / No, Y / N, 1 / 0', 'Pick one convention and keep it; “Y” vs “Yes” are different values'],
        ],
      },
      { type: 'h', text: 'Scales of measurement (and why they matter)' },
      {
        type: 'list',
        items: [
          '**Nominal** — named categories with no order: sex, country, race. Only counts and percentages make sense.',
          '**Ordinal** — categories with a meaningful order but uneven spacing: AE severity, ECOG status, Likert scales. Report counts, medians or proportions — not means.',
          '**Interval** — ordered values with equal spacing but no true zero: temperature in °C, calendar dates. Differences make sense; ratios do not.',
          '**Ratio** — equal spacing and a true zero: weight, blood pressure, lab concentrations, age, time on treatment. Means, ratios and percentage changes make sense.',
        ],
      },
      {
        type: 'p',
        text: "This is not trivia. It decides which summaries are valid and which edit checks are sensible. A mean of 2.3 on a mild/moderate/severe scale is meaningless; a change from baseline of −0.8 % in HbA1c is exactly what a statistician wants. When a CRF asks for a value, think about how it will eventually be summarised.",
      },
      { type: 'h', text: 'Source data, source documents and traceability' },
      {
        type: 'p',
        text: "**Source data** are all information in original records and certified copies of original records — medical records, lab reports, ECG tracings, eDiary entries, pharmacy logs, eConsent. **Source documents** are where those data are first recorded. The eCRF is usually a transcription of source data, not the source itself; **source data verification (SDV)** is the monitor comparing the two. When data are captured directly into a validated system from the point of care (eSource), the line between source and CRF disappears — and your documentation must say so.",
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'CDASH vs SDTM — a first look',
        text: "**CDASH** is the Clinical Data Acquisition Standards Harmonisation model: how to *collect* data at the site, with CRF-friendly names and question text. **SDTM** is the Study Data Tabulation Model: how data are *submitted* to regulators. A date of birth is `BRTHDAT` in CDASH but `BRTHDTC` (ISO 8601) in SDTM; an AE start date is `AESTDAT` in CDASH, `AESTDTC` in SDTM. Same fact, different stage of the journey. You will meet both in Phase 2.",
      },
      { type: 'h', text: 'Missing data is not all the same' },
      {
        type: 'list',
        items: [
          '**Not done** — the assessment was not performed. Record it explicitly as not done, with a reason (for example, participant declined or equipment unavailable).',
          '**Unknown** — the assessment was done but the result is unknown. That is different from “not done”.',
          '**Not applicable** — the item does not apply to this participant (for example, a pregnancy test for a male participant). Often the field is simply not collected for that group.',
          '**Missing by error** — the field should have been completed and is blank. That is a data problem and usually needs a query.',
          '**Zero is data** — a lab value of 0 or “0 hours” is a real value, not a missing value. Never treat blank and zero as interchangeable.',
        ],
      },
      { type: 'h', text: 'Units, ranges and clinical sense' },
      {
        type: 'p',
        text: "A haemoglobin of 145 g/L is normal; 14.5 g/dL is the same value in other units; 14.5 g/L would be incompatible with life. Always judge **value + unit + reference range** together. “Normal” ranges differ by laboratory, age, sex and sometimes pregnancy status, so range checks are usually based on the site’s or central lab’s ranges, not one global number. When something looks odd, ask: could this be a unit error, a decimal shift, or a transcription error?",
      },
      {
        type: 'compare',
        leftTitle: 'Data that need a query',
        rightTitle: 'Data that are unusual but valid',
        left: [
          'Systolic BP 1210 mmHg (typo / decimal shift)',
          'Visit date 2026-02-30 (not a real date)',
          'HbA1c 7.4 g/dL (unit does not exist for this test)',
          'AE start date before informed consent date',
        ],
        right: [
          'Systolic BP 86 mmHg in a participant who feels faint',
          'Total bilirubin 3× upper limit of normal with a matching AE',
          'Weight 41 kg for a small-framed participant',
          'Potassium 6.1 mmol/L that the investigator has already reviewed',
        ],
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Privacy from day one',
        text: 'Direct identifiers — full name, address, phone, email, medical record number and sometimes full date of birth — never go into the study database. Participants are known by a subject ID; the site keeps a separate identification log. Privacy laws such as HIPAA in the US or GDPR in the EU/UK and local rules elsewhere apply to any identifiable health data.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Vocabulary you will hear on day one',
        text: 'CRF / eCRF, EDC, query, SDV, source document, edit check, codelist, medical coding, UAT, DVP, DMP, SDTM, CDASH, ADaM, SAE, IRT/RTSM, ePRO, eTMF. Do not memorise them today — each one gets its own lesson.',
      },
    ],
    quiz: [
      {
        id: 'q-p0-2-1',
        q: 'On which scale of measurement is a mean usually meaningful?',
        options: ['Nominal', 'Ordinal', 'Ratio', 'None of them'],
        answer: 2,
        explain:
          'Ratio (and interval) data have equal spacing, so averages are meaningful. Nominal and ordinal data are summarised with counts, medians or proportions.',
      },
      {
        id: 'q-p0-2-2',
        q: 'Which variable name belongs to SDTM rather than CDASH?',
        options: ['AESTDAT', 'AESTDTC', 'BRTHDAT', 'AETERM (verbatim)'],
        answer: 1,
        explain:
          'CDASH collection names typically end in DAT (e.g., AESTDAT); SDTM stores dates in ISO 8601 variables ending in DTC (AESTDTC).',
      },
      {
        id: 'q-p0-2-3',
        q: 'A pregnancy test was not performed for a participant. How should that be recorded?',
        options: [
          'Leave the field blank so it looks clean',
          'Record “negative” so the analysis is complete',
          'Record that the test was not done, with a reason',
          'Delete the participant from the study',
        ],
        answer: 2,
        explain:
          '“Not done” is real information. Recording it with a reason (SDTM: --STAT = NOT DONE plus --REASND) keeps the database honest; blank or invented results mislead reviewers.',
      },
      {
        id: 'q-p0-2-4',
        q: 'Which of these is source data?',
        options: [
          'The cleaned SDTM laboratory dataset',
          'The participant’s original report from the central laboratory',
          'The edit-check listing showing a lab query',
          'The live database copy of the lab result, after transcription',
        ],
        answer: 1,
        explain:
          'Source data are the original records or certified copies. Transcripts and derived datasets come later in the data journey.',
      },
      {
        id: 'q-p0-2-5',
        q: 'Adverse event severity (mild, moderate, severe) is measured on which scale?',
        options: ['Nominal', 'Ordinal', 'Interval', 'Ratio'],
        answer: 1,
        explain:
          'The categories have a clear order but not equal spacing, which makes severity ordinal. Summarise with counts or medians, not means.',
      },
      {
        id: 'q-p0-2-6',
        q: 'Why must direct identifiers stay out of the study database?',
        options: [
          'They slow down the database',
          'Privacy laws and participant protection: a subject ID plus the site-held identification log gives traceability without exposing identity',
          'Regulators never want to know which site a participant attended',
          'Because dates cannot be stored in a database',
        ],
        answer: 1,
        explain:
          'Data Protection (HIPAA, GDPR and local laws) and GCP require that identifiable data are minimised. The site keeps the link between subject ID and identity.',
      },
    ],
  },
];
