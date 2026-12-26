import type { Lesson } from '../../types';

export const LESSONS_PHASE_7: Lesson[] = [
  // ─────────────────────────────────────────────────────────────
  {
    id: 'cdm-resume-portfolio',
    phaseId: 'p7',
    order: 21,
    title: 'CDM Résumé & Portfolio',
    subtitle: 'Show evidence of data ownership: skills, keywords, project descriptions and interview-ready artefacts',
    minutes: 13,
    tags: ['Résumé', 'Portfolio'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'A clinical data management résumé is not a list of duties — it is **evidence that you can own data and protect its integrity**. The skills you have learned in this course (CRF design, SDTM mapping, edit checks, UAT, query management, coding, reconciliation, lock readiness) can be shown as concrete artefacts and STAR stories, even before your first CDM job.',
      },
      { type: 'h', text: 'What recruiters and hiring managers scan for' },
      {
        type: 'table',
        headers: ['Section', 'What good looks like', 'Common mistake'],
        rows: [
          ['Header', 'Name, location/time zone, email, phone, LinkedIn', 'Unprofessional email or no location'],
          ['Summary (2–3 lines)', 'Your focus + proof: “Clinical data management trainee with hands-on mock study experience in CRF design, SDTM mapping, UAT and query resolution; trained in ICH-GCP, 21 CFR Part 11 and CDISC.”', 'Generic objective (“seeking a challenging role”)'],
          ['Skills', 'Grouped: Standards (CDISC SDTM/ADaM/Define-XML, MedDRA, WHO Drug); Systems (EDC, Excel, SQL, SAS basics); Regulatory (ICH-GCP, Part 11, ALCOA+, validation lifecycle); Soft (attention to detail, communication)', 'Keyword stuffing with tools you cannot discuss'],
          ['Projects / experience', 'STAR-style bullets with deliverables and numbers: what you built, what it contained, what you verified', 'Listing responsibilities with no outcomes'],
          ['Education & training', 'Degree/diploma, this course and its projects, relevant certifications (e.g., SCDM’s CCDM preparation, ACRP CRC/CCRA if relevant — optional)', 'Claiming certified status before you have passed the exam'],
          ['Extras', 'Languages, publications, volunteering, open-source artefacts, work eligibility', 'Photo, age, marital status, unnecessary personal details'],
        ],
      },
      {
        type: 'p',
        text: 'Keywords matter because applicant tracking systems and recruiters search for them: **clinical data management, EDC, eCRF, CRF design, CDASH, SDTM, ADaM, Define-XML, MedDRA, WHO Drug, edit checks, data validation plan, UAT, query management, SDV, SAE reconciliation, database lock, ICH-GCP, 21 CFR Part 11, ALCOA+, CDISC**. Use the ones you can genuinely discuss.',
      },
      { type: 'h', text: 'Writing project bullets that sound like a data manager' },
      {
        type: 'compare',
        leftTitle: 'Weak bullet',
        rightTitle: 'Strong bullet',
        left: [
          '“Worked on a clinical trial project.”',
          '“Did data cleaning and queries.”',
          '“Learned SDTM.”',
          '“Familiar with MedDRA.”',
        ],
        right: [
          '“Built a mock Phase III EDC study (diabetes): annotated 8 eCRF forms to CDASH, wrote 15 edit-check specifications (range, consistency, cross-form) and mapped vitals and labs to SDTM `VS`/`LB`.”',
          '“Raised, tracked and closed 24 mock queries from 5 review listings; documented resolutions and produced a query-ageing summary by site in Excel/SQL.”',
          '“Produced SDTM mapping for 6 domains (`DM`, `VS`, `LB`, `AE`, `CM`, `EX`) with --DY derivations and a Define-XML variable summary; presented mapping decisions in a mock review session.”',
          '“Coded 30 verbatim AE and medication terms to MedDRA PT/SOC and WHO Drug ingredients; wrote 4 medical-coding queries for ambiguous terms and tracked coding status to 100%.”',
        ],
      },
      { type: 'h', text: 'The portfolio: five artefacts that prove you can do the job' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Annotated CRF + CRF specification** — one or two forms with CDASH names, data types, codelists, units and edit-check references. Show the SDTM mapping in the annotation.',
          '**Data Validation Plan extract** — 10–15 edit checks with IDs, logic, type, message and timing. Demonstrate positive and negative test cases.',
          '**UAT / validation script** — a short script pack for one form: expected result, actual result, evidence, defect and retest. Include a traceability row from requirement to test.',
          '**Query management and review listing pack** — the mock query log (raised/answered/resolved/closed with response text), the listings with annotations, and a summary metric.',
          '**SDTM / ADaM mapping or Define-XML summary** — a mapping sheet for several domains, study-day examples, a simple ADSL variable list with origins, and a KRI or lock-readiness checklist.',
        ],
      },
      {
        type: 'p',
        text: 'Host the portfolio in a clean, shareable format: a short PDF portfolio or a small GitHub repository of CSVs/Markdown with a README that explains each artefact. For every artefact add two lines: **what it is** and **what you would want a reviewer to check**. Keep mock data synthetic — never use real participant data, real sponsor protocol details or confidential company templates.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Honesty is a GCP skill',
        text: 'Never mark a skill as “advanced” if you have only read about it, and never say you have “X years of experience” with a system you have not used at work. “Coursework and mock-study experience in…” is honest and still strong for a junior role. Interviewers quickly notice inflated claims — and integrity is the core of this profession.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Certifications worth knowing (optional)',
        text: 'The Society for Clinical Data Management (SCDM) offers the **Certified Clinical Data Manager (CCDM)** credential and publishes the GCDMP (Good Clinical Data Management Practices) — reading the GCDMP is free and useful even if you do not sit the exam. ACRP offers CRC and CCRA credentials more relevant to site and monitoring roles. Certifications complement experience; they do not replace it.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Tailor every application',
        text: 'Mirror the job description’s key skills in your summary and project bullets (honestly), and keep a one-page master résumé plus a longer portfolio CV. Track applications with the date, role, source and follow-up date — the same tracker discipline you would bring to a trial.',
      },
    ],
    quiz: [
      {
        id: 'q-p7-0-1',
        q: 'Which project bullet is strongest for a junior CDM résumé?',
        options: [
          '“Learned clinical data management.”',
          '“Built a mock Phase III EDC study: annotated 8 eCRF forms to CDASH, wrote 15 edit-check specifications and mapped vitals/labs to SDTM VS/LB.”',
          '“Hard-working team player with good communication.”',
          '“Expert in all EDC systems.”',
        ],
        answer: 1,
        explain:
          'Strong bullets state specific, verifiable work and deliverables. They also give the interviewer something concrete to ask about.',
      },
      {
        id: 'q-p7-0-2',
        q: 'Which set of keywords should a junior CDM résumé use (if genuinely learned)?',
        options: [
          'Only “clinical research” and “data entry”',
          'eCRF design, CDASH, SDTM, edit checks, UAT/validation, query management, MedDRA, ICH-GCP, 21 CFR Part 11, database lock',
          'RTL, SystemVerilog, UVM, coverage closure',
          'Sales, marketing, CRM',
        ],
        answer: 1,
        explain:
          'Résumés are scanned for CDM-specific keywords. Use those you can actually discuss and back with project evidence.',
      },
      {
        id: 'q-p7-0-3',
        q: 'What is the best approach to portfolio artefacts before your first CDM job?',
        options: [
          'Copy a real sponsor’s CRF and protocol as your own',
          'Create synthetic mock-study artefacts (annotated CRF, DVP extract, UAT script, query log, SDTM mapping) and explain what each demonstrates',
          'Skip the portfolio; only the résumé matters',
          'Use real participant data from a clinic you know',
        ],
        answer: 1,
        explain:
          'Mock artefacts built on synthetic data show real skills without confidentiality or privacy violations. Real trial data must never be used.',
      },
      {
        id: 'q-p7-0-4',
        q: 'What does the SCDM CCDM credential represent?',
        options: [
          'A medical degree for clinical investigators',
          'The Certified Clinical Data Manager credential from the Society for Clinical Data Management (SCDM), which also publishes the GCDMP',
          'A software licence for EDC systems',
          'A regulatory approval for a drug',
        ],
        answer: 1,
        explain:
          'CCDM is the SCDM’s professional certification for clinical data managers. SCDM also publishes the GCDMP, a useful good-practice reference.',
      },
      {
        id: 'q-p7-0-5',
        q: 'You have only read about MedDRA coding in this course. How should you present this on your résumé?',
        options: [
          '“5 years of MedDRA coding experience”',
          '“Coursework and mock-study experience coding verbatim AE and medication terms to MedDRA and WHO Drug; 30 terms coded and 4 coding queries documented”',
          '“Certified MedDRA coder”',
          'Leave out all skills and wait until you have a job',
        ],
        answer: 1,
        explain:
          'Be accurate and specific. Mock-study experience framed honestly demonstrates competence without overstating real-world experience.',
      },
      {
        id: 'q-p7-0-6',
        q: 'Why should you tailor your résumé to each job description?',
        options: [
          'To invent experience for skills you do not have',
          'To highlight the relevant, genuine skills and project evidence that match the role’s priorities, improving relevance for both people and automated screening',
          'To hide your education',
          'It is unnecessary; one generic résumé always works',
        ],
        answer: 1,
        explain:
          'Tailoring means selecting and reordering truthful content to emphasise fit. Fabrication violates professional integrity and will unravel in interviews.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'cdm-interview-qa',
    phaseId: 'p7',
    order: 22,
    title: 'CDM Interview Q&A',
    subtitle: 'The technical, scenario and behavioural questions you will be asked — and a framework for answering them',
    minutes: 15,
    tags: ['Interview', 'Scenarios'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'CDM interviews test three things: **do you understand the standards and regulations**, **can you reason through a data problem**, and **can you work with sites and teams without cutting corners**. Answer with structure, precise vocabulary, one concrete example, and the integrity principle behind your decision.',
      },
      { type: 'h', text: 'A framework for scenario questions' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Clarify** — repeat the situation and ask any question that matters (is the database locked? is this blinded? is it a safety issue?).',
          '**Triage** — safety risk, data integrity, timeline impact. Anything involving safety (possible unreported SAE) or fraud is escalated first.',
          '**Investigate** — check source, protocol, audit trail, edit-check logs and vendor data to establish facts.',
          '**Act within your role** — query the site, correct via the validated process, raise with the medical monitor, follow change control. Never silently edit or delete data.',
          '**Document and follow up** — record the issue, resolution, owner and date; confirm closure and look for the root cause.',
        ],
      },
      { type: 'h', text: 'Technical questions and model answers' },
      {
        type: 'table',
        headers: ['Question', 'What a strong answer includes'],
        rows: [
          ['What is the difference between CDASH and SDTM?', 'CDASH = what is collected (site-facing CRF names, e.g., `AESTDAT`); SDTM = what is submitted (standard structure, e.g., `AESTDTC` ISO 8601, domains and `--ORRES`/`--STRESC`). Mention the CRF annotation as the bridge.'],
          ['What is an SDTM domain? Name the classes.', 'A dataset for one kind of observation. Special-purpose (`DM`, `CO`, `SE`, `SV`, `TV`, `TA`, `TE`, `TS`, `TI`), Interventions (`CM`, `EX`, `EC`, `PR`, `SU`), Events (`AE`, `MH`, `DS`, `CE`), Findings (`VS`, `LB`, `EG`, `QS`, `PE`, `SC`, `DA`, `FA`).'],
          ['How do you calculate `--DY`?', 'Date − `RFSTDTC` + 1 if on/after; date − `RFSTDTC` if before. No Day 0. Give an example.'],
          ['What is the difference between `--ORRES`, `--STRESC` and `--STRESN`?', 'As collected, standardised character, standardised numeric. Mention `--ORRESU`/`--STRESU` for units.'],
          ['What are ADSL, BDS, OCCDS and ADTTE?', 'Subject-level, basic data structure (subject × parameter × visit with `BASE`, `CHG`, `AVAL`), occurrence (events/interventions, e.g., `ADAE`), time-to-event (`AVAL`, `CNSR`). `ADSL` is the driver.'],
          ['What is Define-XML?', 'Machine-readable metadata describing datasets, variables, codelists, origins (Collected, Derived, Assigned, Protocol) and derivations for reviewers and tools.'],
          ['What is 21 CFR Part 11?', 'US FDA regulation on electronic records and signatures: validation, audit trails, access controls, accurate copies, retention, signature components and manifestation. Give examples of each in an EDC.'],
          ['What is ALCOA+?', 'Attributable, Legible, Contemporaneous, Original, Accurate; plus Complete, Consistent, Enduring, Available. One example of a breach and a control for each or for one in depth.'],
          ['What is the difference between severity and seriousness?', 'Severity = intensity (mild/moderate/severe). Seriousness = regulatory definition (death, life-threatening, hospitalisation, disability, congenital anomaly, important medical event).'],
          ['What are MedDRA levels? What is an LLT vs PT?', 'SOC → HLGT → HLT → PT → LLT. PT is the main summary level; LLT is closest to the verbatim. Record dictionary version in metadata.'],
          ['What is SDV and how has it changed?', 'Monitor compares source with eCRF. E6(R2)/E6(R3) favour risk-based, targeted SDV alongside central monitoring and SDR; not everything needs 100%.'],
          ['What is a query? How does the lifecycle work?', 'Open → answered/responded → reviewed → resolved → closed; audit trail retained. Give an example of a good query message.'],
          ['What is SAE reconciliation?', 'Comparing EDC SAEs with the PV safety database on term, dates, severity, relationship, seriousness, outcome; resolving every discrepancy before lock; safety reporting stays independent of lock.'],
          ['What are database lock criteria?', 'Entry complete, queries closed, coding complete/approved, external data reconciled, SAE reconciliation done, medical review done, protocol deviations reviewed, signed checklist/certificate.'],
          ['What is the DMP vs the DVP?', 'DMP = governance and handling plan for the study data; DVP = detailed validation/cleaning plan and edit checks.'],
          ['Difference between IQ, OQ and PQ?', 'IQ installation; OQ functional testing against specification (positive, negative, boundary, roles); PQ performance in the real operating environment with end users. Mention UAT.'],
          ['What is RBQM / a KRI?', 'Risk-based quality management: critical-to-quality factors, risk assessment, controls, central monitoring via KRIs/QTLs and documented actions. E6(R2)/E6(R3), not E9(R1).'],
          ['What does a typical day look like to you?', 'Listings and checks, queries and follow-up, coding review, reconciliation, documentation and meetings — show you know the rhythm and enjoy the detail.'],
        ],
      },
      { type: 'h', text: 'Scenario questions with model reasoning' },
      {
        type: 'table',
        headers: ['Scenario', 'Key points in a strong answer'],
        rows: [
          ['A site coordinator asks you to “just fix” a date because the monitor will never notice.', 'Decline politely: corrections must come from the site and follow the audit-trailed process; the original stays visible. Offer to raise a query so it is easy for them. Integrity over convenience.'],
          ['A participant’s HbA1c is 74 % at Week 12; it was 7.2 % at baseline.', 'Likely wrong unit (mmol/mol vs %) or decimal error. Raise a specific query citing both values; check edit-check thresholds; do not change it yourself.'],
          ['An AE entry says the event started before informed consent.', 'Possible GCP breach (study procedure before consent) or a date error. Query the site for accurate dates and clarification; notify the monitor/study team; document and assess as a protocol deviation if confirmed.'],
          ['Two days before lock, a site has 40 open queries.', 'Escalate early through CRA/study manager; prioritise safety and endpoint fields; hold a site call; assess whether lock must move or whether documented decisions allow specific non-critical queries to remain with an agreed plan. Document everything; never close queries without resolution.'],
          ['A monitor asks you to change data to match the source after the query was answered.', 'Only the site corrects data (or the agreed process does, with audit trail). A change after lock needs the post-lock change procedure. Do not edit outside your role.'],
          ['After lock, the statistician finds the primary endpoint analysis is wrong because of a mis-mapped visit.', 'Assess impact, raise a post-lock change/unlock request with impact assessment, obtain approval, make controlled corrections with audit trail, re-run affected analyses, document in the CSR and notify the team.'],
          ['Central lab results are delayed and the visit date is in EDC but no labs exist.', 'Check the transfer schedule and whether the sample was collected/entered; raise query if the visit occurred; reconcile once the lab file arrives; document missing/failed samples per protocol.'],
          ['A site uses one shared login for three coordinators.', 'Data integrity issue (attributability). Explain why unique accounts are required (Part 11, ALCOA+), escalate to the monitor/study manager for remediation and training; check whether affected records can be attributed.'],
          ['You notice a pattern: one site’s AE rates are far lower than all others.', 'Could be a real difference, under-reporting or coding/entry issue. Raise as a central monitoring signal; review listings and source; discuss with medical monitor/CRA; document investigation. RBQM signal, not accusation.'],
        ],
      },
      { type: 'h', text: 'Behavioural questions and STAR' },
      {
        type: 'p',
        text: 'Use **S**ituation, **T**ask, **A**ction, **R**esult — about 60–90 seconds. Pull from study projects, previous jobs, or the TrialQuest capstone. Prepare stories for: a time you caught a detail others missed; a time you had to deliver under a deadline; a conflict or disagreement; a mistake you made and how you fixed it; and a time you explained something technical to a non-technical person.',
      },
      {
        type: 'code',
        lang: 'text',
        title: 'STAR example (practice, not script)',
        code: `Question: "Tell me about a time you found a data issue others missed."
S: In my mock Phase III capstone, during the pre-lock review I was checking the lab listings.
T: I was responsible for the data review listing on laboratory results.
A: I noticed a participant's HbA1c jump from 7.2% to 74% at Week 12. I checked prior
   values and the unit column, wrote a query citing the value and likely unit error,
   and logged it. The site confirmed the entry was made in mmol/mol and corrected the
   result to 7.4% through the audit-trailed workflow.
R: The query log documented the correction and reason; I added a range check with a
   unit hint to the DVP and flagged the check for review as a training point.
Lesson: Specific queries and simple plausibility checks catch errors early.`,
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Questions to ask them',
        text: '“What does a typical week look like for a data manager on your team?” “Which EDC and coding tools would I use?” “How is the team organised with biostatistics and monitoring?” “What does success look like in the first six months?” Asking good questions signals that you are serious and helps you evaluate the role.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'If you do not know',
        text: 'Say so, then reason aloud with what you do know: “I have not used that specific report, but based on the query lifecycle I would first check open queries by site and age to see whether the issue is response time or query volume. Is that what this report is designed to show?” Honesty plus reasoning beats a confident wrong answer.',
      },
    ],
    quiz: [
      {
        id: 'q-p7-1-1',
        q: 'An interviewer asks: “What is the difference between CDASH and SDTM?” Which answer is strongest?',
        options: [
          '“CDASH is for paper CRFs and SDTM is for electronic data.”',
          '“CDASH defines how data are collected on the CRF (e.g., AESTDAT); SDTM defines how data are submitted (e.g., AESTDTC in ISO 8601 with standard domains and result variables).”',
          '“They are the same standard with different names.”',
          '“SDTM is for analysis and CDASH is for submission.”',
        ],
        answer: 1,
        explain:
          'The answer names the collection vs submission purpose and gives a concrete example (AESTDAT → AESTDTC). Analysis is ADaM.',
      },
      {
        id: 'q-p7-1-2',
        q: 'A site calls you: “The monitor won’t notice — just change the visit date for me, I’m swamped.” What do you do?',
        options: [
          'Change the date — the site is busy and one date doesn’t matter',
          'Politely decline and explain corrections must come from the site through the audit-trailed process; offer to raise a query to make it easy',
          'Ask a colleague to change it instead',
          'Ignore the site’s emails',
        ],
        answer: 1,
        explain:
          'Only the site owns source data, and changes must be attributable and audited. Helping the site through the proper process is both kind and compliant.',
      },
      {
        id: 'q-p7-1-3',
        q: 'Two days before lock, a site still has 40 open queries. What is the best first response?',
        options: [
          'Close the queries yourself so the database can lock on time',
          'Escalate early through the CRA and study manager, prioritise safety and endpoint queries, and hold a focused site call; document and reassess whether lock timing or non-critical items need a decision',
          'Lock without telling anyone',
          'Delete the site’s data from the database',
        ],
        answer: 1,
        explain:
          'Lock blockers must be escalated and actively worked. Queries are never closed without resolution; timelines may need to adapt with documentation.',
      },
      {
        id: 'q-p7-1-4',
        q: 'After database lock, the statistician discovers a mis-mapped visit affected the primary analysis. Which is the correct approach?',
        options: [
          'Quietly change the data and do not mention it',
          'Refuse to do anything because the database is locked',
          'Initiate the documented post-lock change/unlock procedure: impact assessment, approval, controlled correction with audit trail, re-run affected analyses, document in the CSR',
          'Delete the participant’s data',
        ],
        answer: 2,
        explain:
          'Post-lock changes are possible within a controlled procedure; they must be documented and the affected analyses re-run. Safety reporting and transparency are essential.',
      },
      {
        id: 'q-p7-1-5',
        q: 'Which answer best describes the difference between severity and seriousness?',
        options: [
          'They are synonymous in clinical trials',
          'Severity is the intensity of an event (mild/moderate/severe); seriousness is a regulatory outcome-based definition (e.g., death, hospitalisation, disability)',
          'Seriousness is mild/moderate/severe; severity is hospitalisation',
          'Severity is assigned by the data manager; seriousness is not recorded',
        ],
        answer: 1,
        explain:
          'A severe headache is not necessarily serious; a mild but life-threatening reaction is. Interviewers ask this almost every time.',
      },
      {
        id: 'q-p7-1-6',
        q: 'You do not know the answer to a technical question about a report you have never used. What is the best response?',
        options: [
          'Make up a confident answer',
          'Say you have not used that report, then reason from what you do know and ask a clarifying question to show your thought process',
          'Say nothing and change the subject',
          'End the interview',
        ],
        answer: 1,
        explain:
          'Honesty plus structured reasoning shows both integrity and problem-solving ability. Interviewers expect candidates not to know every system.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'cdm-capstone',
    phaseId: 'p7',
    order: 23,
    title: 'Capstone: Run a Mock Study End-to-End',
    subtitle: 'Apply everything: one synthetic trial from protocol synopsis to CRF, edit checks, UAT, queries, coding, reconciliation, lock and archive',
    minutes: 16,
    tags: ['Capstone', 'Portfolio'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'This capstone turns knowledge into evidence. You will work through a **synthetic study** from start to lock, producing the same artefacts a junior data manager produces. Use mock data only — never real participant data or confidential sponsor material.',
      },
      { type: 'h', text: 'The mock study: “DIA-301”' },
      {
        type: 'p',
        text: '**Title:** A Phase III, randomised, double-blind, placebo-controlled study of an oral investigational product in adults with type 2 diabetes inadequately controlled on metformin. **Participants:** about 300 adults, 1:1 randomisation, 12-week treatment, visits at Screening, Baseline, Week 4, Week 12 and Week 16 (follow-up). **Primary endpoint:** change from baseline in HbA1c (%) at Week 12. **Key secondary endpoints:** fasting plasma glucose, weight, proportion achieving HbA1c < 7 %, safety (AEs, hypoglycaemia, SAEs). **Data sources:** EDC, central laboratory, IRT (randomisation and drug supply). You may simplify the sample size and protocol details for the exercise.',
      },
      { type: 'h', text: 'The nine deliverables' },
      {
        type: 'table',
        headers: ['#', 'Deliverable', 'What to produce', 'Lessons it proves'],
        rows: [
          ['1', 'Protocol data extract', 'One-page summary: primary endpoint, visit schedule, key eligibility criteria, safety reporting requirements, analyses populations (as defined in the protocol)', 'Phase 0'],
          ['2', 'Annotated CRF & CRF spec (2–3 forms)', 'Demographics, vitals, one lab form with aCRF annotations (CDASH → SDTM) and a field-level specification with types, codelists and units', 'Phase 0, 3'],
          ['3', 'Edit-check specification & DVP extract', '10–15 checks across range, consistency, cross-form, date, presence; each with ID, logic, type, message, timing, and a manual review listing list', 'Phase 3'],
          ['4', 'UAT script pack (one form + one role)', 'Requirements traceability (3–5 requirements), 6–10 test scripts with positive/negative/boundary data, expected vs actual, one defect with retest, sign-off block', 'Phase 1, 3'],
          ['5', 'SDTM mapping sheet', 'Mapping for `DM`, `VS`, `LB`, `AE`, `CM`, `EX`; show aCDASH name → SDTM variable; include `--DY` examples and `SUPP--` for one non-standard variable', 'Phase 2'],
          ['6', 'ADaM sketch', '`ADSL` variable list with origin (Collected/Derived/Assigned/Protocol) and key derivations; `ADLB` `PARAM`, `AVISIT`, `AVAL`, `BASE`, `CHG`, `ABLFL`; `ADAE` `TRTEMFL` logic', 'Phase 2'],
          ['7', 'Query & coding pack', 'A 20-row mock review listing; 8–10 queries across types with site responses and resolutions; 15–20 verbatim AE/CM terms coded to MedDRA PT/SOC and WHO Drug, including two ambiguous terms and their queries', 'Phase 4'],
          ['8', 'Reconciliation & metrics', 'Lab-vs-EDC comparison and a randomisation-vs-EDC check (Excel or SQL); a five-row summary of findings; a small KRI table (query rate, missing visits, out-of-window visits by site)', 'Phase 4, 6'],
          ['9', 'Lock packet & close-out', 'Lock checklist with status, mock lock certificate, one mock post-lock change request with approval, and an archive/TMF index of your artefacts', 'Phase 5'],
        ],
      },
      { type: 'h', text: 'Suggested pace (spread over 3–4 weeks part-time)' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Week 1 — Design:** deliverables 1–4. Write the data extract, CRF and aCRF, CRF spec, DVP/edit checks and UAT scripts. Ask someone (or yourself in a different chair) to review them for ambiguity.',
          '**Week 2 — Standards:** deliverables 5–6. Map the CRF to SDTM using the Lab explorer for variable definitions, then draft the ADaM `ADSL` and `ADLB`/`ADAE` sketches with origins and derivations.',
          '**Week 3 — Operations:** deliverable 7–8. Create or obtain a small synthetic dataset (30–60 rows), work it like a data manager: raise queries, code terms, resolve them, build the reconciliation and KRI summaries.',
          '**Week 4 — Close & present:** deliverable 9 plus a short 5–10 minute walkthrough. Polish the artefacts and README for your portfolio.',
        ],
      },
      { type: 'h', text: 'How you will be assessed (and how to self-review)' },
      {
        type: 'compare',
        leftTitle: 'Strong capstone',
        rightTitle: 'Weak capstone',
        left: [
          'Every artefact links to the protocol and the analysis needs',
          'Edit checks have specific logic and clear messages; some are hard stops, some warnings, with a reason',
          'Queries cite the value and concern; each has a response, resolution and audit-style trail',
          'SDTM mapping uses correct variable names, codelists, ISO 8601 dates, no Day 0',
          'Lock checklist and post-lock change show a documented, signed process',
          'A short README explains each file and what to review',
        ],
        right: [
          'CRF fields no endpoint needs, or endpoint fields missing',
          'Edit checks copied generically with no logic or message',
          'Queries like “please check”, no responses or resolutions',
          'SDTM names guessed, free-text dates, Day 0 present',
          'No signatures, dates or approval records',
          'Files with unclear names and no explanation',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Make it reusable in interviews',
        text: 'Turn each deliverable into a 30-second story: what you built, what decision it required and what you would do differently next time. Bring the one-page README and one or two artefacts (with synthetic data) to interviews. When asked a scenario question, you can say: “In my mock study I handled exactly that — here is what I did.”',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Scope honestly',
        text: 'A complete, modest capstone is better than an over-ambitious unfinished one. Ten good edit checks, a clear SDTM mapping and a working query loop demonstrate more than a 100-page plan nobody can follow. Keep it synthetic and cite this course’s lessons if you share it.',
      },
      {
        type: 'callout',
        variant: 'success',
        title: 'You made it',
        text: 'Finishing this capstone means you have practised the full data lifecycle: design, standards, validation, cleaning, reconciliation, lock and archive. That is the job. Keep the artefacts, keep reading the GCDMP and ICH/regulatory guidance, and keep asking “where did this value come from, and how do we know?” — that question is the heart of clinical data management.',
      },
    ],
    quiz: [
      {
        id: 'q-p7-2-1',
        q: 'What is the recommended data for the TrialQuest capstone?',
        options: [
          'Real participant data from a hospital',
          'Synthetic (mock) data with a made-up study and no real participant or sponsor information',
          'A confidential sponsor protocol',
          'Data copied from a published trial appendix with identifiers intact',
        ],
        answer: 1,
        explain:
          'Use synthetic data. Real participant data, confidential protocols and other identifiable/confidential material must never be used in a personal portfolio.',
      },
      {
        id: 'q-p7-2-2',
        q: 'Which combination best demonstrates the full CDM lifecycle in the capstone?',
        options: [
          'Only a résumé and an interview answer',
          'Annotated CRF, edit-check/DVP, UAT scripts, SDTM mapping, ADaM sketch, query and coding pack, reconciliation/KRI, lock packet and archive index',
          'A statistical analysis report only',
          'A list of EDC vendor names',
        ],
        answer: 1,
        explain:
          'These deliverables cover design, standards, validation, cleaning, reconciliation, lock and close-out — the lifecycle end to end.',
      },
      {
        id: 'q-p7-2-3',
        q: 'In the capstone UAT script pack, what should a test script include?',
        options: [
          'Only the tester’s name',
          'Test ID, requirement reference, steps, test data (valid and invalid), expected result, actual result, status and evidence',
          'The final statistical tables',
          'The site’s real patient list',
        ],
        answer: 1,
        explain:
          'Good test scripts are traceable to requirements and record steps, data, expected and actual outcomes, status and evidence. Negative and boundary tests are essential.',
      },
      {
        id: 'q-p7-2-4',
        q: 'Which requirement is essential for the capstone lock packet?',
        options: [
          'Only a statement that the database is locked',
          'A lock checklist showing criteria met, a certificate/mock sign-offs with dates, and a documented process for any post-lock change',
          'A list of every query ever raised, with no status',
          'The primary endpoint result showing statistical significance',
        ],
        answer: 1,
        explain:
          'Lock is a controlled, verified event. The packet should show criteria, evidence and approvals, and how post-lock changes would be governed.',
      },
      {
        id: 'q-p7-2-5',
        q: 'What makes a capstone artefact easiest for a reviewer or interviewer to assess?',
        options: [
          'A single untitled spreadsheet with raw data only',
          'A short README explaining what each file is, how the artefacts link and what to look for, with consistent naming and dates',
          'No explanation — reviewers should guess',
          'Password-protected files with no list',
        ],
        answer: 1,
        explain:
          'Clear framing helps others see your work. A concise README and consistent file naming are quick wins that demonstrate communication skills.',
      },
      {
        id: 'q-p7-2-6',
        q: 'After completing the capstone, what is a good way to use it in an interview?',
        options: [
          'Read out every file in order for 20 minutes',
          'Prepare a 30-second story per deliverable (what you built, a decision you made, what you would improve) and connect it to the interviewer’s scenario questions',
          'Claim it was real work experience at a pharmaceutical company',
          'Do not mention it — interviewers are not interested in projects',
        ],
        answer: 1,
        explain:
          'Concrete, honest project stories answer competency and scenario questions well. Never pass off mock work as employment.',
      },
    ],
  },
];
