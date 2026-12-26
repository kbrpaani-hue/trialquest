import type { Lesson } from '../../types';

export const LESSONS_PHASE_1: Lesson[] = [
  // ─────────────────────────────────────────────────────────────
  {
    id: 'ich-gcp-essentials',
    phaseId: 'p1',
    order: 3,
    title: 'ICH-GCP Essentials',
    subtitle: 'The ethical and quality standard behind every data point — and what it asks of sponsors, sites and monitors',
    minutes: 14,
    tags: ['ICH-GCP', 'Ethics'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: "**Good Clinical Practice (GCP)** is the international ethical and scientific quality standard for designing, conducting, recording and reporting clinical trials with human participants. It exists for one reason: so that the **rights, safety and well-being of participants** are protected, and the data are credible. Every data management task you do is, directly or indirectly, a GCP requirement.",
      },
      { type: 'h', text: 'Where GCP comes from' },
      {
        type: 'p',
        text: "The core guideline is **ICH E6**, written by the International Council for Harmonisation of Technical Requirements for Pharmaceuticals for Human Use (ICH) and adopted by regulators around the world. **E6(R2)** (2016) added quality management and risk-based approaches to the original 1996 guideline. **E6(R3)** was adopted by ICH in 2025: it is principles-based, modernises expectations for digital and data-driven trials, and puts quality by design and proportionate risk management at the centre. Implementation timelines differ by regulator, so many trials still refer to E6(R2) — always follow the version your sponsor and local regulator require.",
      },
      { type: 'h', text: 'The principles that show up in your inbox' },
      {
        type: 'list',
        items: [
          '**Ethics first** — trials must follow the Declaration of Helsinki and applicable regulation; ethics committee (IRB/IEC) approval comes before any study activity.',
          '**Risk–benefit** — a trial starts only when anticipated benefits justify foreseeable risks; participants’ rights, safety and well-being always outrank the interests of science and society.',
          '**Scientific validity** — a sound protocol, adequate non-clinical and clinical information, and qualified investigators are prerequisites for trustworthy data.',
          '**Informed consent** — a capable participant must freely agree before any study-specific procedure, after receiving understandable information. Consent is a process, not just a signature.',
          '**Accurate, complete, legible and timely records** — all trial information must be recorded, handled and stored so it can be accurately reported, interpreted and verified.',
          '**Systems that assure quality** — sponsors need procedures and systems that guarantee the quality of every aspect of the trial, including the data.',
          '**Medical care and accountability** — a qualified physician remains responsible for participants’ medical care; investigational products are handled to GMP standards.',
        ],
      },
      { type: 'h', text: 'Who is responsible for what' },
      {
        type: 'table',
        headers: ['Role', 'GCP responsibilities', 'What CDM sees'],
        rows: [
          ['Sponsor', 'Quality system and SOPs, protocol, investigator selection, monitoring, safety reporting, data handling, audits, CRO oversight', 'Your employer or the sponsor of your CRO — owns the DMP and the database'],
          ['Investigator (site)', 'Qualified by training and experience; protects participants; obtains consent; follows the protocol; reports SAEs; keeps source records and essential documents', 'Data entry, query answers, source documents available for monitoring and inspection'],
          ['IRB / IEC', 'Reviews and approves the trial, consent forms and amendments; ongoing oversight, especially for vulnerable participants', 'Approval dates and consent versions must be current before data are accepted'],
          ['Monitor / CRA', 'Verifies the investigator follows the protocol and GCP; checks source data against the eCRF; follows up issues', 'SDV findings, queries, protocol deviations and follow-up letters'],
          ['Regulatory authorities', 'Review applications, inspect sites and sponsors, take action on non-compliance', 'Inspections of your audit trails, SOPs, training records and data'],
        ],
      },
      { type: 'h', text: 'GCP rules a data manager uses every week' },
      {
        type: 'list',
        items: [
          '**Consent before data** — if a screening value or sample is dated before the recorded informed consent date, that is a red flag. Raise it: consent must be obtained before any study-specific procedure.',
          '**Source documents and retention** — source documents should be attributable, legible, contemporaneous, original and accurate. Investigators and sponsors keep essential documents and records for at least **two years** after the last approval of a marketing application (or two years after formal discontinuation of development), or longer if local law requires. Many sponsors keep them far longer.',
          '**Essential documents** — GCP section 8 lists documents that show the trial was conducted properly: approvals, CVs, consent forms, monitoring reports, query records and more. They belong in the trial master file (TMF).',
          '**Safety reporting** — investigators report serious adverse events to the sponsor immediately (many protocols specify within 24 hours); sponsors report fatal or life-threatening suspected unexpected serious adverse reactions (SUSARs) to regulators fast (commonly 7 days, with follow-up) and other serious unexpected suspected reactions within 15 days. Safety data must match between the clinical and safety databases — that is SAE reconciliation (Phase 4).',
          '**Protocol deviations** — departures from the protocol are documented and assessed; some affect whether a participant can be included in an analysis population, and significant ones are reported in the clinical study report.',
          '**Training and delegation** — site staff must be trained on the protocol and the eCRF, and the investigator keeps a delegation log. A query answered by someone not delegated to enter data is a finding.',
        ],
      },
      {
        type: 'compare',
        leftTitle: 'GCP in theory',
        rightTitle: 'GCP in a real CDM day',
        left: [
          '“The investigator should maintain adequate and accurate source documents.”',
          '“The sponsor should implement a system to manage quality throughout the trial.”',
        ],
        right: [
          'A vital-signs page is missing for a visit that the monitoring report says happened. You raise a query, the site adds it and back-documents the source accurately.',
          'Your Data Validation Plan says which listings the data manager reviews weekly and who signs the review. An auditor asks for the evidence — you have it.',
        ],
      },
      { type: 'h', text: 'Quality by design and risk-based approaches' },
      {
        type: 'p',
        text: "Modern GCP expects quality to be **built in**, not inspected in at the end. Under E6(R2) and more explicitly in E6(R3), sponsors identify the data and processes that matter most to participant safety and the reliability of the results — sometimes called **critical to quality** factors — assess the risks, and focus monitoring and cleaning effort where they matter. In practice: not every field needs 100% source verification, not every site needs the same oversight, and your data review plan should say why the checks you run are the important ones.",
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'GCP is not a checklist you tick once',
        text: '“GCP trained” on a résumé means you can explain why a field exists, why a query was raised, and what happens when something goes wrong. In an inspection, the question is never “do you have a procedure?” — it is “show me that you followed it.”',
      },
      {
        type: 'callout',
        variant: 'info',
        text: 'GCP is enforced through law and guidance in each region (for example, the FDA’s GCP regulations in 21 CFR Parts 50, 56, 312 and the EU Clinical Trials Regulation), alongside ICH E6. Local requirements can be stricter than ICH — check before assuming.',
      },
    ],
    quiz: [
      {
        id: 'q-p1-0-1',
        q: 'What is the primary purpose of ICH-GCP?',
        options: [
          'To standardise how drugs are manufactured and shipped',
          'To protect the rights, safety and well-being of trial participants and ensure the credibility of trial data',
          'To set the price of investigational products',
          'To replace local privacy laws with one global law',
        ],
        answer: 1,
        explain:
          'GCP is an ethical and scientific quality standard: participant protection comes first, and credible data follow from it.',
      },
      {
        id: 'q-p1-0-2',
        q: 'A screening blood sample is dated two days before the recorded date of informed consent. What is the most appropriate CDM response?',
        options: [
          'Ignore it — screening tests are usually free',
          'Change the sample date to match the consent date',
          'Raise a query so the site can clarify or correct the dates, because consent must precede study-specific procedures',
          'Delete the screening record',
        ],
        answer: 2,
        explain:
          'Consent must be obtained before any study-specific procedure. Changing or deleting dates would falsify records; the query lets the site correct or explain the discrepancy.',
      },
      {
        id: 'q-p1-0-3',
        q: 'Under ICH-GCP, who is responsible for reporting serious adverse events to the sponsor?',
        options: ['The data manager', 'The investigator', 'The IRB/IEC', 'The CRO’s finance team'],
        answer: 1,
        explain:
          'The investigator reports SAEs to the sponsor immediately (many protocols say within 24 hours). The sponsor then handles expedited reporting to regulators.',
      },
      {
        id: 'q-p1-0-4',
        q: 'Which statement best describes how ICH E6(R2) and E6(R3) treat quality?',
        options: [
          'Quality is inspected only at the end of the trial',
          'A risk-based, proportionate approach to quality management, focused on what matters most for participant safety and reliable results',
          'Sponsors must verify every data point 100% at every site',
          'Quality is only the monitor’s responsibility',
        ],
        answer: 1,
        explain:
          'E6(R2) introduced risk-based quality management, and E6(R3) develops it further: quality built in by design and focused where risks are highest.',
      },
      {
        id: 'q-p1-0-5',
        q: 'For how long must an investigator at least retain essential documents under ICH-GCP?',
        options: [
          '30 days after the last participant’s last visit',
          'Until the database is locked',
          'At least two years after the last approval of a marketing application (or two years after formal discontinuation), or longer if local law requires',
          'One year after publication of the results',
        ],
        answer: 2,
        explain:
          'ICH-GCP sets a minimum retention period, and many sponsors and local laws require much longer. Retention is a core part of record integrity.',
      },
      {
        id: 'q-p1-0-6',
        q: 'Which task is the monitor (CRA) primarily responsible for?',
        options: [
          'Programming the SDTM datasets',
          'Verifying that the investigator follows the protocol and GCP, including comparing source data with the eCRF',
          'Writing the statistical analysis plan',
          'Approving the study drug label',
        ],
        answer: 1,
        explain:
          'Monitoring protects participants and data quality by checking the site’s conduct and source data against the eCRF. Programming and analysis belong to biostatistics.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'part11-annex11-alcoa',
    phaseId: 'p1',
    order: 4,
    title: '21 CFR Part 11, Annex 11 & ALCOA+',
    subtitle: 'What makes an electronic record trustworthy: audit trails, access control, electronic signatures and data integrity',
    minutes: 15,
    tags: ['21 CFR Part 11', 'Data integrity'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: "Regulators do not trust data just because a computer printed them. **21 CFR Part 11** (US) and **EU GMP Annex 11** set the expectations for electronic records and computerised systems, and **ALCOA+** is the simple checklist for what trustworthy data look like: attributable, legible, contemporaneous, original, accurate — plus complete, consistent, enduring and available.",
      },
      { type: 'h', text: '21 CFR Part 11 in one paragraph' },
      {
        type: 'p',
        text: "Part 11 is a US FDA regulation (issued in 1997) about **electronic records and electronic signatures**. It applies when records that a regulation requires you to keep must be maintained electronically, or when you choose to use electronic records instead of paper. The underlying requirement (that trial data be accurate and reliable) comes from the **predicate rules**: for trials that means 21 CFR Part 312 (investigational new drugs), as well as Parts 50, 56 and 211 in other settings. A 2003 FDA guidance explained that enforcement is risk-based and concentrated on records submitted electronically, audit trails and copies, record retention, and the trustworthiness of electronic signatures.",
      },
      { type: 'h', text: 'Part 11 controls you will meet in an EDC' },
      {
        type: 'table',
        headers: ['Requirement (§11.10 unless noted)', 'What it means', 'What it looks like in practice'],
        rows: [
          ['(a) Validation', 'Systems are validated to ensure accuracy, reliability, consistent intended performance', 'URS, risk assessment, test scripts, validation summary (next lesson)'],
          ['(b) Accurate and complete copies', 'Human-readable and electronic copies of records can be generated for inspection', '“Print view”, PDF exports, full data extracts that include audit trail data'],
          ['(c) Protection and retention', 'Records are protected and retrievable throughout the retention period', 'Backups, disaster recovery, defined retention and archival'],
          ['(d) Access limited to authorised individuals', 'Only the right people can enter or view records', 'Unique named accounts, role-based permissions, periodic access review'],
          ['(e) Audit trails', 'Secure, computer-generated, time-stamped audit trails independent of operators; old values retained; available for review', 'Every change shows who, when, field, old value → new value and, where used, a reason'],
          ['(f)–(h) Operational, authority and device checks', 'Workflow, authority and device checks are enforced', 'Only the monitor can sign off SDV; the system blocks edits after lock; no shared devices without controls'],
          ['(i)–(k) Training, policies, documentation', 'People are trained; written policies hold them accountable; change control is documented', 'Training records, SOPs, change requests and release notes'],
          ['§11.50 / §11.70 signatures', 'Signed electronic signature shows name, date/time and meaning; it is linked to its record', '“Lock database — A. Rao — 2026-05-12 14:03 (IST)” visibly linked to the database record'],
          ['§11.100 / §11.200 / §11.300 identity and components', 'Signatures are unique to one individual and use at least two distinct components; passwords are controlled', 'Personal login plus password re-entry at signing; no shared accounts, no reuse of IDs'],
        ],
      },
      { type: 'h', text: 'EU Annex 11 and the wider GxP picture' },
      {
        type: 'p',
        text: "**Annex 11 (“Computerised Systems”)** is an annex to the EU Good Manufacturing Practice guide, revised in 2011, and widely treated as the reference for computerised systems across GxP. It adds expectations such as **risk management**, responsibilities of **suppliers and service providers**, **validation**, **data quality review**, **change management**, **periodic evaluation**, **security**, **audit trail**, **backup**, **archiving**, **business continuity**, **training** and **incident management**. For clinical trials it is not directly the governing text the way Part 11 is, but sponsors and inspectors expect the same controls — and digital systems are global, so good data management practice looks consistent across regions.",
      },
      {
        type: 'p',
        text: "The practical industry guide to validating these systems is **GAMP 5 (second edition, 2022)**, published by ISPE. It is risk-based, scaleable and built on “critical thinking”: a configured EDC used for a small trial does not need the same documentation as bespoke software controlling a manufacturing line.",
      },
      { type: 'h', text: 'ALCOA+ — the data integrity checklist' },
      {
        type: 'table',
        headers: ['Letter', 'Quality', 'What it means on the job'],
        rows: [
          ['A', 'Attributable', 'We know who recorded or changed each value and when. Shared logins destroy this.'],
          ['L', 'Legible', 'Data can be read and understood throughout their life — including the audit trail and exports.'],
          ['C', 'Contemporaneous', 'Recorded at the time the activity happened. Never back-date or pre-date entries.'],
          ['O', 'Original', 'The first-capture record, or a certified copy. Do not overwrite the original.'],
          ['A', 'Accurate', 'Correct, truthful, free from errors that could change a decision or result.'],
          ['+', 'Complete', 'All data, including missing visits, repeat tests, failed tests, deviations and reasons.'],
          ['+', 'Consistent', 'No contradictions in dates, sequence or values; corrections follow one defined process.'],
          ['+', 'Enduring', 'Records survive for the required retention period on durable media.'],
          ['+', 'Available', 'Records can be accessed and reviewed when needed — for analyses, audits and inspections.'],
        ],
      },
      {
        type: 'p',
        text: "ALCOA+ is not itself a regulation. It is the framework used by regulators and industry guidance on **data integrity** — for example MHRA’s GxP data integrity guidance, PIC/S guidance PI 041, WHO guidance and FDA’s data integrity documents. Inspectors use it to organise their questions: *show me the original, show me the audit trail, show me the correction reason.*",
      },
      { type: 'h', text: 'Data integrity in everyday actions' },
      {
        type: 'compare',
        leftTitle: 'Integrity risk — never do this',
        rightTitle: 'The right way',
        left: [
          'Share a site login with three coordinators “because the EDC is slow”.',
          'Overwrite a wrong value directly in the database, or ask IT to “fix it quietly”.',
          'Disable or ignore an audit trail to speed up data entry.',
          'Back-date a visit form to fit the window.',
          'Keep cleaning up data until the analysis looks right and not document the changes.',
        ],
        right: [
          'One named account per person; role-based permissions; lock your screen.',
          'Correct through the validated workflow: enter the new value, give the reason, keep the original value in the audit trail.',
          'Leave the audit trail on; review it for critical data (see the audit trail review lesson in Phase 5).',
          'Enter the actual date of the visit; out-of-window visits are documented and assessed as protocol deviations.',
          'Document every decision in the DVP, data review log or query trail.',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Electronic signatures in one minute',
        text: 'Under Part 11 a signature must be **unique to one person** and use at least **two distinct components** (for example, your login and a password re-entered at the moment of signing). The signed record must show the signer’s name, date and time, and the **meaning** of the signature — approved, reviewed, locked, released. The signature is permanently linked to the record it signs so it cannot be cut and pasted onto something else.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: '“The vendor is validated, so we are fine”',
        text: 'Vendor validation is necessary but not sufficient. You still need your own documented decision that the system is fit for this trial, the configuration is tested, users are trained, access is right and changes are controlled. Part 11 is about your records, not the vendor’s brochure.',
      },
    ],
    quiz: [
      {
        id: 'q-p1-1-1',
        q: 'Which item is NOT one of the ALCOA+ qualities?',
        options: ['Attributable', 'Contemporaneous', 'Encrypted', 'Enduring'],
        answer: 2,
        explain:
          'ALCOA+ stands for Attributable, Legible, Contemporaneous, Original, Accurate — plus Complete, Consistent, Enduring, Available. Encryption is a useful security control, not an ALCOA+ quality.',
      },
      {
        id: 'q-p1-1-2',
        q: 'Three coordinators at one site share a single EDC login. Which data integrity quality is most directly broken?',
        options: ['Attributable', 'Legible', 'Enduring', 'Available'],
        answer: 0,
        explain:
          'If a record is created or changed under a shared login, nobody can prove who did it. Unique named accounts are the first line of defence.',
      },
      {
        id: 'q-p1-1-3',
        q: 'Under 21 CFR Part 11 §11.10(e), an audit trail must be:',
        options: [
          'Written on paper and signed by the data manager',
          'Secure, computer-generated and time-stamped, independent of the people operating the system, and retained for review',
          'Optional if the sponsor trusts the site',
          'Deleted after each visit to save storage',
        ],
        answer: 1,
        explain:
          'The audit trail must independently capture who changed what and when, retain old values, and remain available for review for as long as the record is kept.',
      },
      {
        id: 'q-p1-1-4',
        q: 'Which three items must a signed electronic signature display under §11.50?',
        options: [
          'The user’s job title, the sponsor’s name and the site number',
          'The signer’s printed name, the date/time and the meaning of the signature',
          'A scanned handwritten signature, the witness’s name and the protocol number',
          'The database version, the server name and the IP address',
        ],
        answer: 1,
        explain:
          'A Part 11 electronic signature must show the printed name of the signer, the date and time, and the meaning (e.g., “Reviewed and approved”).',
      },
      {
        id: 'q-p1-1-5',
        q: 'EU GMP Annex 11 is best described as:',
        options: [
          'A US regulation about electronic trial submissions',
          'The EU GMP annex on computerised systems, covering risk management, validation, security, audit trails, backup, archiving and related controls',
          'A CDISC standard for SDTM datasets',
          'A guideline on medical coding dictionaries',
        ],
        answer: 1,
        explain:
          'Annex 11 applies to computerised systems in GMP-regulated activities and is widely used as a reference for GxP computerised systems generally.',
      },
      {
        id: 'q-p1-1-6',
        q: 'A coordinator notices a blood pressure entered two days ago was 10 mmHg too low. What is the correct action?',
        options: [
          'Ask the database administrator to overwrite the value directly without a trace',
          'Leave it — small differences do not matter',
          'Correct it through the validated workflow, keeping the original value and recording the reason in the audit trail',
          'Delete the whole vital-signs record and re-enter all values',
        ],
        answer: 2,
        explain:
          'Corrections must be attributable and preserve the original value with a reason. Overwriting or deleting destroys the audit trail and breaches data integrity.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'csv-system-validation',
    phaseId: 'p1',
    order: 5,
    title: 'Computer System Validation',
    subtitle: 'URS, risk assessment, IQ/OQ/PQ, UAT, traceability and change control — how teams prove a system is fit for purpose',
    minutes: 14,
    tags: ['CSV', 'UAT'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: "**Validation** is documented evidence that a computerised system consistently does what it is supposed to do — throughout its life. It is not a stamp you get from a vendor; it is a chain of evidence from **requirements** to **tests** to **release**, kept current by **change control**.",
      },
      { type: 'h', text: 'Why validation matters to a data manager' },
      {
        type: 'list',
        items: [
          'GCP expects sponsors to have systems and procedures that assure trial quality and data integrity.',
          'Part 11 §11.10(a) requires validation of systems holding electronic records; Annex 11 requires validated computerised systems and periodic evaluation.',
          'Edit checks, access controls, audit trails and randomisation all depend on software. If the software is wrong, your data are wrong — and you will be the one reviewing listings that should have been prevented.',
          'Data managers are often the **business owners** of EDC: you write or review requirements, design edit checks, execute UAT and raise defects.',
        ],
      },
      { type: 'h', text: 'The validation lifecycle at a glance' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Concept and planning** — what is the system for, who uses it, what regulations apply? Write a validation plan if the system is complex.',
          '**Requirements (URS)** — what the business needs it to do, in testable statements.',
          '**Risk assessment** — what could go wrong, how severe would it be for participants and data, and how do we control and test it?',
          '**Configuration / design specification** — exactly how the system is set up to meet each requirement.',
          '**Verification** — IQ, OQ and PQ (below), including negative tests and boundary values.',
          '**Release and training** — validation summary, approval, user training, go-live.',
          '**Operation** — access reviews, change control, incident management, periodic review.',
          '**Retirement** — archiving and migration of records with documented checks.',
        ],
      },
      { type: 'h', text: 'The documents and tests you will actually touch' },
      {
        type: 'table',
        headers: ['Deliverable', 'Question it answers', 'Example: an EDC for a Phase II trial'],
        rows: [
          ['User Requirements Specification (URS)', 'What does the business need?', '“AEs can be recorded per visit; an impossible date is rejected; every change is audit-trailed.”'],
          ['Risk assessment', 'What could fail and how bad would it be?', 'Serious AE entered on the wrong participant → high severity → controlled by edit check, listing and tested permission rules'],
          ['Configuration Specification', 'How is the system configured to meet it?', 'Form fields, codelists, dynamic visit logic, edit-check logic and wording'],
          ['IQ — Installation Qualification', 'Is it installed correctly in our environment?', 'Version, servers, database, patches, single sign-on, time synchronisation'],
          ['OQ — Operational Qualification', 'Does each function work as specified — including invalid input?', 'Test each edit check with valid, boundary and invalid data; test each role; confirm audit trail entries'],
          ['PQ — Performance / Process Qualification', 'Does it work in the real operational process, with real users and data volumes?', 'End-to-end simulated trial by trained users; data flows, transfers and reports'],
          ['Traceability Matrix (RTM)', 'Is every requirement linked to its design and its test?', 'URS-014 ↔ edit check AE-007 ↔ OQ script OQ-AE-07 pass'],
          ['Validation Summary Report', 'Is the system fit to release?', 'Evidence summary, deviations, residual risks, sign-offs, go-live approval'],
        ],
      },
      { type: 'h', text: 'Risk-based validation (GAMP 5, second edition)' },
      {
        type: 'p',
        text: "**GAMP 5** is the ISPE’s practical guide to compliant computerised systems. It is risk-based and scaleable: effort should match the system’s risk to patient safety, product quality and data integrity. The second edition (2022) frames this as **critical thinking** — the team reasons about what could go wrong and what evidence is enough — and uses these software categories: **1** infrastructure software, **3** non-configured products, **4** configured products (an EDC configured for a trial is the classic example), **5** custom or bespoke code. Category 2 was retired in the second edition.",
      },
      {
        type: 'list',
        items: [
          '**Leverage supplier evidence** — vendor audits, ISO 27001 certificates, SOC 2 reports, the vendor’s validation package and release notes. Review it and reference it; do not blindly accept it.',
          '**Focus on configuration and intended use** — for a category 4 EDC, the highest-value testing is your trial-specific forms, edit checks, roles, visits and randomisation.',
          '**Do not over- or under-document** — a one-page risk assessment may be enough for a low-risk change; a critical safety workflow deserves more.',
          '**Think about data integrity threats** — shared logins, missing audit trail, silent data imports, manual edits to the database, time zone errors.',
        ],
      },
      { type: 'h', text: 'UAT / OQ test scripts in practice' },
      {
        type: 'code',
        lang: 'text',
        title: 'Test script structure (example rows)',
        code: `Test ID | Req ref | Step | Test data | Expected result | Actual | Status | Evidence
--------|---------|------|-----------|-----------------|--------|--------|---------
OQ-AE-07 | URS-014 | Site coordinator enters an AE end date before its start date | AESTDAT = 2026-04-10, AEENDAT = 2026-04-02 | System blocks save and shows edit check AE-007 "End date cannot be before start date" | ... | Pass / Fail / Blocked | Screenshot + timestamp
OQ-AE-08 | URS-014 | Coordinator corrects a saved AE start date | Old 2026-04-11 → new 2026-04-10, reason "transcription error" | Save allowed; audit trail shows user, date/time, old value, new value, reason | ... | Pass | Audit trail export
OQ-ROLE-03 | URS-021 | Monitor attempts to edit an investigator-entered AE | Monitor role | Edit is not permitted; no data change recorded | ... | Pass | Screenshot`,
      },
      {
        type: 'list',
        items: [
          '**Positive tests** confirm valid data are accepted; **negative tests** confirm invalid data or forbidden actions are rejected with a helpful message.',
          '**Boundary tests** probe edges: exactly at the lower/upper limit, one above, one below.',
          '**Role tests** log in as each user type (coordinator, investigator, monitor, data manager, medical monitor, admin) and try what they should and should not do.',
          'Every failure becomes a **defect** with an ID, severity, description, owner and status. After a fix, **retest** and record the outcome; then confirm nothing else broke where appropriate.',
          'Evidence is screenshots, exports, logs or annotated results stored with the script.',
        ],
      },
      { type: 'h', text: 'Go-live, change control and periodic review' },
      {
        type: 'p',
        text: "Once the system is released, **change control** keeps it validated. Any change — a new edit check, a modified codelist, a protocol amendment, a vendor upgrade — goes through a request, an impact and risk assessment, configuration and test updates, and approval before release into the production environment. Urgent fixes follow a documented emergency-change path and are retroactively reviewed. Annex 11 also expects a **periodic review** to confirm the system is still in a validated state — access rights are still appropriate, incidents and changes have been managed, and backups and audit trails work.",
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'What to say in an interview',
        text: '“I have written test scripts and executed UAT for EDC edit checks and role permissions — positive and negative cases, evidence, defect retesting and traceability to requirements.” If you have not done it yet, build a small mock UAT script for a demo EDC or the capstone in Phase 7 and bring it with you.',
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Vendor tool names are examples',
        text: 'EDC, eSource, coding and validation platforms are sold by many vendors (for example Medidata, Veeva, Oracle Health Sciences, IQVIA and others, alongside open-source tools). The validation principles are vendor-neutral; learn the concepts and you can move between systems.',
      },
    ],
    quiz: [
      {
        id: 'q-p1-2-1',
        q: 'What does the User Requirements Specification (URS) capture?',
        options: [
          'The vendor’s pricing and licence terms',
          'What the business needs the system to do, written as testable statements',
          'The results of the executed test scripts',
          'The final database lock checklist',
        ],
        answer: 1,
        explain:
          'The URS is written from the user and business perspective before configuration, and every requirement should later trace to a design item and a test.',
      },
      {
        id: 'q-p1-2-2',
        q: 'Which activity confirms the system works in the real operational process with actual users and realistic volumes?',
        options: ['Installation Qualification (IQ)', 'Operational Qualification (OQ)', 'Performance / Process Qualification (PQ)', 'A vendor webinar'],
        answer: 2,
        explain:
          'IQ confirms correct installation, OQ tests functions against specification, and PQ confirms fitness in the real working environment.',
      },
      {
        id: 'q-p1-2-3',
        q: 'Under a risk-based validation approach, the depth of testing and documentation should be:',
        options: [
          'Identical for every system and change',
          'Proportional to the risk to patient safety, data integrity and regulatory compliance',
          'As short as possible so go-live is never delayed',
          'Determined only by the vendor',
        ],
        answer: 1,
        explain:
          'GAMP 5 and Annex 11 both call for risk-based, scaleable validation: more evidence where the risk to participants or data is higher.',
      },
      {
        id: 'q-p1-2-4',
        q: 'Which is an example of negative testing for an edit check?',
        options: [
          'Entering a valid haemoglobin value and confirming it saves',
          'Entering an AE end date before its start date and confirming the system blocks the save with the right message',
          'Checking that the login page loads',
          'Confirming the test script has a signature',
        ],
        answer: 1,
        explain:
          'Negative testing deliberately supplies invalid input or performs a forbidden action and verifies the system rejects it correctly.',
      },
      {
        id: 'q-p1-2-5',
        q: 'In GAMP 5 (second edition), an EDC system configured for a specific trial is typically classified as:',
        options: ['Category 1 — infrastructure', 'Category 3 — non-configured product', 'Category 4 — configured product', 'Category 5 — bespoke custom software'],
        answer: 2,
        explain:
          'EDC platforms are configured (forms, edit checks, roles, visits) rather than coded from scratch, so they are category 4.',
      },
      {
        id: 'q-p1-2-6',
        q: 'Two months after go-live, the study team wants a new edit check. What must happen first?',
        options: [
          'The data manager edits the check and tells the sites afterwards',
          'A change request with impact and risk assessment, updated configuration and tests, and approval before release (change control)',
          'Nothing — edit checks are not part of validation',
          'The whole system must be re-procured',
        ],
        answer: 1,
        explain:
          'Post-release changes follow change control so the system stays in a validated state. Untested changes in production are a classic audit finding.',
      },
    ],
  },
];
