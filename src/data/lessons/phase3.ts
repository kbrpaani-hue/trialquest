import type { Lesson } from '../../types';

export const LESSONS_PHASE_3: Lesson[] = [
  // ─────────────────────────────────────────────────────────────
  {
    id: 'crf-design-edc',
    phaseId: 'p3',
    order: 9,
    title: 'CRF & eCRF Design',
    subtitle: 'From protocol schedule to annotated CRF: fields, labels, codelists, units, layout and the questions you must ask first',
    minutes: 14,
    tags: ['CRF design', 'CDASH'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'A **case report form (CRF)** is the tool that captures trial data for each participant. Designing it well means every question is **needed, unambiguous, answerable from the source** and easy to enter correctly the first time. Every badly designed field becomes a query, a missing value or a wrong analysis months later.',
      },
      { type: 'h', text: 'What a CRF design pack contains' },
      {
        type: 'list',
        items: [
          '**Annotated CRF (aCRF)** — the CRF pages with the SDTM variable names written next to each field (e.g., `VS.VSORRES`, `VS.VSDTC`). This is what programmers map from.',
          '**CRF specification** — a spreadsheet listing every form, field, label, data type, length, codelist, required flag, default and edit check.',
          '**Codelists** — the allowed values for each categorical field, usually aligned with CDISC Controlled Terminology.',
          '**CRF completion guidelines** — short site-facing instructions: who completes which form, when, how to record missed visits, how to answer queries.',
          '**eCRF screens / PDF** — what the site actually sees, reviewed by the study team before the database is built.',
        ],
      },
      { type: 'h', text: 'Rules for good field design' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Ask the smallest question that answers the need.** “Date of birth” is better than “Age”; if the protocol needs an age at consent, derive it from the date rather than asking for both.',
          '**Use one field per answer.** “Smoking status (current/former/never) and pack-years” is two fields: a codelist and a numeric.',
          '**Match the answer type to the field.** Dates use date pickers; quantities use numeric fields with a unit; yes/no uses a two-option codelist (CDASH: `Y` / `N`); “not done” and “unknown” must be possible answers where they apply.',
          '**Always collect units** (or state them on the form) unless the unit is fixed by protocol and locked in the database. Even then, display the unit next to the field.',
          '**Avoid free text unless you will code or review it.** Free text is where identifiers and irrelevant information sneak in.',
          '**Keep labels short and in the site’s language.** Long, double-negative questions cause contradictory answers.',
          '**Group fields the way the visit happens.** A vitals form should follow the order of measurement. Do not mix today’s measurements with historical history on one page.',
          '**Do not copy the protocol’s words blindly.** Rewrite “percentage of participants with ≥1 TEAE” as questions a coordinator can answer: “Did the participant experience any adverse event?”',
        ],
      },
      { type: 'h', text: 'Common design mistakes and their consequences' },
      {
        type: 'table',
        headers: ['Mistake', 'What goes wrong', 'Better design'],
        rows: [
          ['Age collected as a number without a date of birth', 'Cannot cross-check eligibility or compute age at consent reliably; transcription errors go unnoticed', 'Collect `BRTHDAT`; derive `AGE` at consent and check plausibility'],
          ['One free-text field for “All concomitant medications and reasons”', 'Cannot clean, code or report; a query magnet', 'A repeating grid: medication name, indication, dose, unit, frequency, start date, ongoing flag, stop date'],
          ['Lab result without a unit or with a free-text unit', 'Unit conversion errors; results in different units are mixed', 'Fixed unit per test, displayed; central-lab units hard-coded in the transfer spec'],
          ['“If yes, specify” fields never conditionally hidden', 'Sites fill the specify box even when they answered No', 'Dynamic form logic: show the detail field only when the main answer requires it'],
          ['Start/stop date fields without validation', 'Stop before start, dates in the future, dates before consent', 'Edit checks: date ordering, future-date check, consent-date comparison'],
          ['Question that does not match the protocol schedule', 'Data missing for the primary endpoint, or unnecessary data burden', 'Build the CRF from the schedule of assessments and the SAP'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'CDASH naming in practice',
        text: 'On a vitals form, annotate fields with CDASH-style names such as `SYSBP`, `DIABP`, `PULSE`, `TEMP`, `RESP`, and the assessment date `VISDAT`. When the SDTM programmer maps to `VS`, each field becomes a row with `VSTESTCD` = `SYSBP`, `VSORRES` = the entered value, `VSDTC` = the assessment date (ISO 8601) and `VISIT` / `VISITNUM` from the visit context. Design once, map predictably.',
      },
      { type: 'h', text: 'Repeating forms, visits and conditional logic' },
      {
        type: 'p',
        text: 'Most EDC systems build forms as **repeating panels** (one row per AE, per concomitant medication, per lab test). Designers choose which fields are required, when a row becomes visible (conditional display), and what happens when a participant answers “No” (for example, a “No concomitant medications” checkbox instead of leaving the page blank). Every conditional rule is a design decision that must be documented, because it affects what data exist and how missing data are interpreted.',
      },
      {
        type: 'p',
        text: 'Visit-based forms repeat the same page at each visit, with the visit identifier carried in the page header rather than typed by the site. **Unscheduled visits** need their own form with a reason and visit date, so the data can be attributed correctly during analysis (SDTM `SV` / `VISIT`).',
      },
      { type: 'h', text: 'The design walkthrough: who checks what' },
      {
        type: 'list',
        items: [
          '**Data manager** drafts the CRF specification and checks completeness against protocol, SAP and DMP.',
          '**Statistician / programmer** checks that every endpoint variable can be derived from collected data and that SDTM mapping is clean.',
          '**Medical monitor** checks safety fields cover SAE reporting and medical review needs.',
          '**Coding specialist** checks that verbatim terms for AEs, medications and history will be codable.',
          '**Site coordinator / investigator** reviews usability: is every question answerable from the source, in the right order, without guesswork?',
          '**QA / regulatory** checks consistency with SOPs, Part 11 and the Data Validation Plan.',
        ],
      },
      {
        type: 'compare',
        leftTitle: 'Paper CRF habits that hurt eCRFs',
        rightTitle: 'eCRF-native design',
        left: [
          '“Circle one” with handwritten correction and initials',
          'Units written by hand beside numbers',
          'Long free-text boxes because nothing can be validated',
          'Dates as MM/DD/YY and no checks',
        ],
        right: [
          'Pick from a codelist; corrections are made in the system with an audit trail and reason',
          'Unit fixed and displayed, or selected from a short list; numeric field validated',
          'Specific coded fields plus a short, labelled comment box only when needed',
          'Date picker with ISO 8601 storage and automated range checks',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Practice on paper',
        text: 'Take one page of a protocol schedule of assessments and mock a vitals eCRF. Write the field labels, the variable names, the codelists and the units. Then list three edit checks that page should have. That is a real portfolio artefact for Phase 7.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Privacy by design',
        text: 'Do not collect direct identifiers (full name, address, phone, email, medical record number) in the eCRF. If the protocol needs the participant’s name on a separate log (e.g., for dispensing), that log stays at the site and out of the study database.',
      },
    ],
    quiz: [
      {
        id: 'q-p3-0-1',
        q: 'What is an annotated CRF (aCRF)?',
        options: [
          'A blank CRF printed for site training',
          'A CRF showing SDTM variable names next to the fields, used to map collected data to submission datasets',
          'The audit trail export from the EDC',
          'The list of queries raised by the data manager',
        ],
        answer: 1,
        explain:
          'The aCRF documents which SDTM variable each collected field maps to. It is the foundation of the SDTM mapping and submission package.',
      },
      {
        id: 'q-p3-0-2',
        q: 'Why is it usually better to collect date of birth rather than age alone?',
        options: [
          'Date of birth is always mandatory in every study',
          'It allows age at any reference date (consent, dosing) to be derived and supports eligibility checks and plausibility edits',
          'It avoids queries entirely',
          'Ages change too quickly to store',
        ],
        answer: 1,
        explain:
          'Exact dates support eligibility and analysis at any time point, and validation can compare dates across forms. Age alone cannot be recalculated or cross-checked.',
      },
      {
        id: 'q-p3-0-3',
        q: 'Which is the best design for concomitant medications?',
        options: [
          'One large free-text box per visit',
          'A repeating grid with medication name, indication, dose, unit, frequency, start date, ongoing flag and stop date',
          'A single yes/no question with no drug details',
          'A spreadsheet emailed to the data manager',
        ],
        answer: 1,
        explain:
          'Concomitant medications must be cleaned, coded (WHO Drug) and analysed. A structured repeating grid captures what is needed for coding, review and reporting.',
      },
      {
        id: 'q-p3-0-4',
        q: 'A vitals CRF collects temperature with units “°C, °F, K” in a free-text field. What is the main problem?',
        options: [
          'Nothing — units are a detail for the statistician',
          'Free-text units invite inconsistent values (C, Celsius, degrees) and errors; the unit should be fixed per test or selected from a controlled list',
          'The CRF page will load too slowly',
          'Temperature is not study data',
        ],
        answer: 1,
        explain:
          'Units must be controlled so values can be standardised correctly. Many systems display the fixed unit and store it with the result.',
      },
      {
        id: 'q-p3-0-5',
        q: 'What should a CRF designer do with a protocol statement like “The effect of treatment on quality of life will be assessed”?',
        options: [
          'Add a free-text comment box',
          'Identify the validated questionnaire, the time points and the exact items or scores to collect, and design fields that match the analysis plan',
          'Ignore it until after the study starts',
          'Ask the site to decide what to collect',
        ],
        answer: 1,
        explain:
          'Protocol objectives must be translated into concrete, analysable fields. For questionnaires that means the actual instrument, time points and scoring, not an open comment box.',
      },
      {
        id: 'q-p3-0-6',
        q: 'Which item does NOT belong in the study eCRF?',
        options: [
          'Participant date of birth',
          'Adverse event start date',
          'Participant’s home address and mobile number',
          'Systolic blood pressure with units',
        ],
        answer: 2,
        explain:
          'Direct identifiers such as address and phone number must not be entered in the trial database. Sites keep any identification log separately.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'edc-irt-startup',
    phaseId: 'p3',
    order: 10,
    title: 'EDC, IRT & Study Start-Up',
    subtitle: 'How the database, randomisation system, labs and other vendors are built, tested and switched on together',
    minutes: 14,
    tags: ['EDC', 'IRT/RTSM', 'UAT'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'Study start-up is an integration exercise. The **EDC** collects and stores clinical data; **IRT/RTSM** handles randomisation, kit assignment and drug supply; **central labs and ePRO** send data electronically. None of them is useful on its own, and the data must reconcile before anyone can analyse them.',
      },
      { type: 'h', text: 'The systems in a trial’s data landscape' },
      {
        type: 'table',
        headers: ['System', 'Main job', 'CDM’s involvement'],
        rows: [
          ['EDC (electronic data capture)', 'Hosts the eCRFs, edit checks, queries, audit trail, roles and reporting; the study database', 'Owns the specification, runs UAT, manages data, queries, lock'],
          ['IRT / RTSM / IWRS', 'Interactive response (web / voice) for randomisation, treatment assignment and drug kit assignment, resupply and returns', 'Reconciles randomisation and kit data with EDC; checks treatment assignment dates; verifies blinded data handling'],
          ['ePRO / eDiary', 'Participants report outcomes and diary data directly on a device; often integrated into the EDC', 'Reviews data arrival, completeness and device issues; checks that scoring is correct'],
          ['Central laboratory', 'Tests samples and sends electronic results (often via a data transfer or lab portal)', 'Reconciles lab ranges and units, manages reference range updates and lab queries'],
          ['eSource / EHR', 'Direct capture or transfer of source data from the site’s electronic health record or point-of-care systems', 'Confirms data provenance, validation and the mapping into the eCRF'],
          ['Safety database', 'Pharmacovigilance manages SAEs and regulatory expedited reporting', 'Runs SAE reconciliation against the EDC'],
          ['Trial Master File (eTMF)', 'The sponsor’s and site’s repository of essential documents', 'Ensures documents supporting data handling are filed and current'],
        ],
      },
      { type: 'h', text: 'Randomisation and drug supply in one minute' },
      {
        type: 'p',
        text: 'A participant is randomised through IRT: the system checks eligibility data entered in the EDC, applies the randomisation list (often stratified by site and other factors), returns a treatment assignment (kept blinded where required) and assigns a **kit number** from the site’s drug supply. On later visits the system allocates kits for dispensing and resupply. IRT data are transferred to the EDC so the database knows each participant’s randomisation number, kit numbers and dispensing dates — sometimes the treatment assignment itself is kept out of the blinded EDC entirely.',
      },
      {
        type: 'list',
        items: [
          '**Randomisation number** — must be unique and consistent between IRT and EDC.',
          '**Kit numbers** — reconciled to dispensing and destruction records; discrepancies are investigated.',
          '**Treatment assignment** — in a blinded trial the EDC typically stores a treatment code rather than the actual arm; unblinding happens through a defined procedure.',
          '**Emergency unblinding** — IRT provides a controlled unblinding route for urgent medical situations; the data manager tracks unblinding events and ensures the blind is maintained in analyses where required.',
        ],
      },
      { type: 'h', text: 'Study start-up timeline' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Kick-off and protocol review** — data manager, statistician, medical monitor and operations agree timelines, standards and vendor roles.',
          '**CRF design and specification** — annotate the aCRF, write the CRF spec, agree codelists and edit checks.',
          '**EDC build** — vendor programmers configure forms, visits, roles, edit checks and dynamic logic.',
          '**UAT (user acceptance testing)** — data managers and the study team execute test scripts on the built system, log defects and retest after fixes. UAT must be on the configured trial build, not a generic demo.',
          '**IRT specification, build and UAT** — randomisation ratios, stratification, kit lists, resupply settings; tested with dummy data.',
          '**Vendor data transfer specifications** — central lab, ECG, PK, ePRO: what file, which variables, format, frequency, encryption and receiving process.',
          '**Site and user set-up** — user accounts, roles, signatures, training records; site activation prerequisites.',
          '**First participant in (FPI) readiness** — final sign-offs, go-live checklist, DVP and DMP finalised, support plan for sites.',
        ],
      },
      { type: 'h', text: 'Entry points that cause most start-up pain' },
      {
        type: 'table',
        headers: ['Pain point', 'Typical cause', 'How to prevent it'],
        rows: [
          ['UAT defects pile up at the last minute', 'Testing started late or scripts lack invalid/boundary data', 'Review scripts early; test negative cases and role permissions; track defects daily'],
          ['Lab units do not match the CRF', 'No agreement on units with the central lab before build', 'Agree the data transfer spec and units with the lab before the first shipment'],
          ['IRT and EDC disagree on a randomisation number', 'Manual re-entry or timing mismatch between systems', 'Automated transfer; reconciliation report; check at UAT with dummy participants'],
          ['Sites cannot answer queries', 'Query text is vague or users not trained on the EDC', 'Clear query wording; training before activation; a named help contact'],
          ['Protocol amendment after go-live', 'Amendment is not impact-assessed', 'Change control: assess CRF, edit checks, IRT, lab and analysis impact and re-test'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Mid-study changes are normal',
        text: 'Protocol amendments, new sites and vendor changes happen in almost every trial. Every change goes through impact assessment and controlled implementation: updated specs, updated tests, approval and documentation. A quiet, untracked change in an EDC is one of the easiest findings for an auditor to make.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'The word “validated” is not a finish line',
        text: 'The vendor may say its platform is “Part 11 compliant and validated”. That covers the product, not your trial build. You still need documented evidence that the configured database for your protocol passed UAT and that users are trained — that is what an inspector will ask for.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Portfolio artefact idea',
        text: 'Build a one-page “go-live readiness checklist” for a mock study: UAT complete, scripts signed, training done, vendor transfers tested, access list verified. It shows you understand start-up from the data manager’s side.',
      },
    ],
    quiz: [
      {
        id: 'q-p3-1-1',
        q: 'What is the role of an IRT / RTSM system?',
        options: [
          'It stores the study’s medical imaging scans',
          'It handles randomisation, drug kit assignment, resupply and returns for the trial',
          'It replaces the EDC as the primary database',
          'It edits the protocol',
        ],
        answer: 1,
        explain:
          'The interactive response system assigns randomisation numbers and treatment kits and manages site drug supply. It feeds data to the EDC and its records reconcile with it.',
      },
      {
        id: 'q-p3-1-2',
        q: 'Which of the following is the main purpose of UAT (user acceptance testing) in EDC at start-up?',
        options: [
          'To test generic vendor software features from the user guide',
          'To test the configured trial database (forms, edit checks, roles, visits) with test scripts and confirm it meets the requirement specification before go-live',
          'To enter real participant data before site activation',
          'To train the site coordinator on the protocol',
        ],
        answer: 1,
        explain:
          'UAT verifies that the trial-specific build works as designed and meets requirements. It is recorded, scripted and signed off before the database goes live.',
      },
      {
        id: 'q-p3-1-3',
        q: 'A central lab sends results with units in mmol/L, but the CRF is designed for mg/dL with no conversion planned. What is the most likely outcome?',
        options: [
          'The lab changes its units automatically',
          'Data mismatch: values are mixed up in units, edits fire incorrectly and analysis requires rework',
          'The FDA will convert the values',
          'Nothing — units are optional in SDTM',
        ],
        answer: 1,
        explain:
          'Transfer specifications must agree units, formats and codelists before go-live. Mismatched units are a classic start-up defect that causes later queries and rework.',
      },
      {
        id: 'q-p3-1-4',
        q: 'During a blinded trial, why might the EDC store only a treatment code instead of the actual randomised arm?',
        options: [
          'Because the EDC cannot store text',
          'To keep treatment assignment blinded for the data and study team while IRT holds the unblinding code',
          'Because the statistician does not need the arm',
          'To save database space',
        ],
        answer: 1,
        explain:
          'Maintaining the blind is critical for trial integrity. The treatment code can be linked at analysis while the actual assignment stays with the IRT/unblinding process.',
      },
      {
        id: 'q-p3-1-5',
        q: 'Which item is NOT a prerequisite for “go-live readiness” of an EDC database?',
        options: [
          'UAT executed and signed off with defects resolved',
          'Users created with appropriate roles and access',
          'Final vendor data transfer specifications agreed and tested',
          'The primary endpoint analysis results being available',
        ],
        answer: 3,
        explain:
          'Go-live readiness is about the validated, configured system and the operational setup. Analysis results do not exist until after data collection and lock.',
      },
      {
        id: 'q-p3-1-6',
        q: 'A protocol amendment adds a new lab test at Week 12. What should the data manager do FIRST?',
        options: [
          'Enter the new data in the database after it arrives',
          'Assess the impact on CRFs, edit checks, vendor transfers, UAT, training and analysis, then implement through change control',
          'Ask the site to record the results in a comment field',
          'Wait until database lock to raise it',
        ],
        answer: 1,
        explain:
          'Amendments require a documented impact assessment and controlled changes. Rushed workarounds produce inconsistent data and audit findings.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'dvp-dmp-edit-checks',
    phaseId: 'p3',
    order: 11,
    title: 'DMP, DVP & Edit Checks',
    subtitle: 'The documents that govern data handling and the automated rules that catch errors before anyone sees them',
    minutes: 14,
    tags: ['DMP', 'DVP', 'Edit checks'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'A **Data Management Plan (DMP)** says *how the study’s data will be governed and handled*. A **Data Validation Plan (DVP)** says *how the data will be checked and cleaned*. **Edit checks** are the programmed rules that make the DVP work automatically. Written before go-live, they turn “we will look at the data” into something repeatable and auditable.',
      },
      { type: 'h', text: 'What goes in the DMP' },
      {
        type: 'table',
        headers: ['Section', 'Typical content'],
        rows: [
          ['Study overview & data flow', 'Design, phase, systems, who owns what, data flow diagram'],
          ['Roles & responsibilities', 'Data manager, site users, monitors, coding, vendors; RACI table'],
          ['Standards', 'CDASH / SDTM / ADaM versions, controlled terminology, MedDRA and WHO Drug versions'],
          ['CRF and database', 'Design principles, form/field specification, visit structure, database build and UAT approach'],
          ['Data entry & validation', 'Entry timelines, SDV approach, edit checks, central monitoring, manual review listings (links to the DVP)'],
          ['Medical coding', 'Dictionaries, coding workflow, review and approval, version upgrades'],
          ['External data', 'Labs, IRT, PK, ECG, ePRO: transfer specs, frequency, reconciliation, loading'],
          ['Safety reconciliation', 'SAE reconciliation with pharmacovigilance, frequency and resolution'],
          ['Database lock & unlock', 'Readiness criteria, participants and sign-offs, post-lock change procedure'],
          ['Data transfer, retention & archive', 'Deliverables to biostatistics, format, archiving location, retention period, ownership'],
          ['Training', 'User training and documentation'],
          ['Risk management', 'Key risks, controls, KPIs, review frequency (often in a separate Risk Management Plan)'],
        ],
      },
      { type: 'h', text: 'What goes in the DVP' },
      {
        type: 'p',
        text: 'The DVP lists the **edit checks** (logic, message, action) and the **manual data review** activities. For each edit check the DVP should say: its ID, the data it runs on, the condition, the query text, the severity or action (hard stop vs warning), when it runs (real-time, on save, nightly batch) and whether it auto-closes or opens a query. Manual reviews list the listings a data manager will inspect on a schedule — for example, listings of AE start/stop dates, lab values outside ranges, participant visit dates, inconsistent dates and coding status.',
      },
      { type: 'h', text: 'The edit-check families you will build' },
      {
        type: 'table',
        headers: ['Family', 'What it checks', 'Example'],
        rows: [
          ['Range / plausibility', 'Value within clinically or technically plausible limits', 'Systolic BP must be 50–250 mmHg (soft)'],
          ['Consistency (within form)', 'Fields agree with each other', 'If “ongoing” = Yes then stop date must be blank'],
          ['Cross-form consistency', 'Fields agree across forms or visits', 'AE start date cannot be before informed consent; stop date after start date; outcome = resolved requires an end date'],
          ['Date logic', 'Ordering and limits', 'Visit date after consent, no future dates, stop ≥ start'],
          ['Presence / completeness', 'Required fields completed', 'If a lab test was done, result or “not done” reason required'],
          ['Duplicate check', 'Same event entered twice', 'Same AE term and start date on two rows'],
          ['Coding and dictionary check', 'Coded term present and consistent', 'AE with verbatim term but no coded term — query or listing'],
          ['External / reconciliation check', 'Two data sources agree', 'Central lab result compared with EDC value; IRT randomisation exists in EDC'],
        ],
      },
      {
        type: 'code',
        lang: 'text',
        title: 'Edit check specification rows (what a DVP looks like)',
        code: `Check ID | Form      | Logic (pseudo)                                             | Type      | Message to site
---------|-----------|------------------------------------------------------------|-----------|-----------------------------------------------
EC-AE-01 | AE        | If AEONGO = Y then AEENDAT must be blank                   | Consistency| Stop date should be empty while event is ongoing
EC-AE-02 | AE        | AEENDAT (if present) >= AESTDAT                            | Consistency| End date cannot be before start date
EC-AE-03 | AE        | AESTDAT >= informed consent date                           | Cross-form | AE start date is before informed consent date
EC-AE-04 | AE        | AE term + AESTDAT not duplicated within subject            | Duplicate  | This event appears twice - confirm
EC-VS-01 | Vitals    | SYSBP between 50 and 250 (warning only)                     | Range      | Systolic BP outside expected range - confirm
EC-DM-01 | Demog     | BRTHDAT <= consent date and derived age >= 18              | Date logic | Participant does not meet age eligibility
EC-LB-01 | Labs      | If LBORRES is blank then LBSTAT = NOT DONE and reason present | Presence | Result or reason for not done is required`,
      },
      { type: 'h', text: 'Writing a good edit check (and a good query)' },
      {
        type: 'list',
        items: [
          '**Check what matters.** Every check that fires too often trains sites to dismiss messages. Start from serious data errors and endpoint fields, not from every conceivable rule.',
          '**Avoid hard stops that are wrong.** “Block save” is for things that are truly impossible (e.g., end before start). Soft warnings for the improbable (a low blood pressure) let sites explain.',
          '**Query text must be specific.** “Please check this lab value” is vague. “HbA1c 74 % is higher than expected (result appears to be entered in mmol/mol?). Please confirm the value and unit” gives the site a chance to fix it in one interaction.',
          '**Queries must be answerable.** Reference the field, visit and value. Do not ask the site to “check everything”.',
          '**Track every query** to closure, and code the question type in your eCRF topic tracker so recurring errors lead to training or design fixes.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Checks run all the time, not only on entry',
        text: 'Real-time checks catch errors at the desk. Batch checks run nightly or on demand and catch cross-form and delayed data issues (a lab value coming in after the visit, a new AE affecting an old lab value). Your DVP should say when each check runs and when its listings are reviewed.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'The DVP is not the database',
        text: 'A DVP is a plan and it must match what is actually built. If you write checks that are never configured, or run checks that are not in the plan, you have a finding under GCP and Part 11. Update the DVP with every change, and verify during UAT that each planned check exists and behaves correctly.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Risk-based focus is now expected',
        text: 'Under ICH E6(R2)/E6(R3) and ICH E9(R1)-aware processes, sponsors use a **Risk-Based Quality Management (RBQM)** approach: identify the risks to critical data, define controls (edit checks, SDV, central monitoring) and review whether they work. The DVP is where many of those controls are documented. Phase 6 connects this to KRIs and dashboards.',
      },
    ],
    quiz: [
      {
        id: 'q-p3-2-1',
        q: 'Which document focuses on the specific edit checks, listings and cleaning activities for a trial?',
        options: ['The protocol', 'The Data Management Plan (DMP)', 'The Data Validation Plan (DVP)', 'The investigator’s brochure'],
        answer: 2,
        explain:
          'The DMP is the overall data-governance document; the DVP is its detailed companion for validation and cleaning activities.',
      },
      {
        id: 'q-p3-2-2',
        q: 'An edit check says: “If AE ongoing = Y, the stop date must be blank.” What kind of check is this?',
        options: ['A range/plausibility check', 'A within-form consistency check', 'An external data reconciliation check', 'A duplicate check'],
        answer: 1,
        explain:
          'It checks that one field on the form agrees with another field on the same form.',
      },
      {
        id: 'q-p3-2-3',
        q: 'Which check is best implemented as a hard stop (blocking save) rather than a soft warning?',
        options: [
          'Systolic blood pressure of 86 mmHg',
          'An adverse event end date that is earlier than the start date',
          'A low haemoglobin value',
          'A participant weighing 45 kg',
        ],
        answer: 1,
        explain:
          'An end date before the start date is logically impossible. Clinically unusual values such as low BP or low Hb should prompt a warning or query, because they may be real.',
      },
      {
        id: 'q-p3-2-4',
        q: 'Why is query text like “Please check this lab value” a poor edit-check message?',
        options: [
          'It is too long for the system',
          'It is vague: it does not tell the site which value, what is expected, or why the query was raised, making resolution slow and unclear',
          'Sites prefer to receive no messages',
          'Lab values should never be queried',
        ],
        answer: 1,
        explain:
          'Good queries quote the field and value, explain the concern and ask a specific question. Clear queries reduce back-and-forth and improve data quality.',
      },
      {
        id: 'q-p3-2-5',
        q: 'A DVP lists an edit check, but during UAT the team discovers it was never configured in the EDC. What is the right action?',
        options: [
          'Ignore it because UAT is only a formality',
          'Configure the check, test it, update the specification if needed and record the defect and resolution',
          'Remove the check from the DVP to match the database',
          'Wait until a monitor notices',
        ],
        answer: 1,
        explain:
          'The DVP and the validated database must agree. The defect should be fixed, retested and formally documented.',
      },
      {
        id: 'q-p3-2-6',
        q: 'Why should a DVP avoid adding dozens of low-value checks that fire constantly?',
        options: [
          'The EDC cannot store more than ten checks',
          'Alert fatigue: sites start dismissing warnings, real errors get missed and query quality drops',
          'Regulators forbid more than ten checks',
          'Edit checks slow down the statisticians',
        ],
        answer: 1,
        explain:
          'Effective validation focuses on checks that protect critical data. Excessive trivial checks bury important issues and waste site time.',
      },
    ],
  },
];
