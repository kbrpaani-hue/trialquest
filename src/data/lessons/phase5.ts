import type { Lesson } from '../../types';

export const LESSONS_PHASE_5: Lesson[] = [
  // ─────────────────────────────────────────────────────────────
  {
    id: 'pre-lock-review',
    phaseId: 'p5',
    order: 15,
    title: 'Blinded Data Review & Pre-Lock Review',
    subtitle: 'The systematic look at data before lock: listings, outliers, protocol deviations, medical review and what “clean” really means',
    minutes: 14,
    tags: ['Data review', 'Blinded review'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'Before a database can be locked, the study team must be confident the data are **complete, consistent, clinically sensible and ready for analysis**. That confidence is built through a **blinded data review**: a structured set of listings, checks and meetings that look at the data as a whole — not just one query at a time.',
      },
      { type: 'h', text: 'Why blinded?' },
      {
        type: 'p',
        text: 'If the team reviewing data can see which treatment each participant received, their decisions could be influenced — consciously or not — by how the results look. In a blinded trial, the data review is done with treatment assignments masked: participants are shown by ID or by a blinded treatment code. Only after the database is locked (or according to a prespecified unblinding plan) are the codes linked to the actual arms. This protects the integrity of the trial and the credibility of the analysis.',
      },
      { type: 'h', text: 'The review listings you will work with' },
      {
        type: 'table',
        headers: ['Review', 'What you look for', 'Typical action'],
        rows: [
          ['Demographics and baseline', 'Missing or implausible values; inconsistent sex/race/pregnancy data; age outside the study population; duplicate participants', 'Queries to sites; check against source; update records'],
          ['Visit dates and windows', 'Visits outside protocol windows; missing visits; visits after consent date; overlapping or out-of-order dates', 'Queries; flag protocol deviations; confirm reasons for missed visits'],
          ['Exposure and dosing', 'Dose amount, units, start/stop dates, interruptions, accountability; dose outside protocol', 'Queries; protocol deviation review; IRT reconciliation'],
          ['Adverse events', 'Missing start/stop dates; stop before start; ongoing events without follow-up; events starting before consent; severity/seriousness inconsistencies', 'Queries; medical review; safety reconciliation'],
          ['Concomitant medications', 'Indications missing; start/stop dates; doses; ongoing flags; forbidden medications', 'Queries; coding; medical review'],
          ['Laboratory data', 'Values outside ranges; trends; unit inconsistencies; missing central lab results; repeated or mislabelled samples', 'Queries; lab reconciliation; medical review'],
          ['Questionnaires / endpoints', 'Missing items; inconsistent scores; out-of-window assessments; incomplete diaries', 'Queries; clarify scoring conventions'],
          ['Coding status', 'Uncoded or unapproved terms; terms coded to the wrong level', 'Follow up with coding/medical review'],
          ['Protocol deviations', 'Classification, seriousness and impact on analysis populations; reporting to IRB/regulators as required', 'Confirm with study team; document in deviation log'],
        ],
      },
      {
        type: 'code',
        lang: 'text',
        title: 'A pre-lock review meeting agenda (example)',
        code: `Pre-lock data review meeting - DIA-301 - 2026-06-02
1. Status: enrolled / completed / ongoing / withdrawn counts; open queries by site and age
2. Data review listings since last meeting: new issues, resolved issues, recurring issues
3. Medical review summary: SAEs, deaths, withdrawals due to AEs, lab outliers (blinded)
4. Coding status: MedDRA / WHO Drug versions; uncoded terms; queries awaiting clarification
5. External data: central lab, IRT, PK, ECG reconciliation status; open discrepancies
6. Protocol deviations: significant deviations; analysis population impact (blinded)
7. TMF / essential documents: missing or outdated documents blocking lock
8. Actions and owners; next meeting; early-lock risk list`,
      },
      { type: 'h', text: 'How to review a listing like a data manager' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Read the question first.** What question is this listing answering (missing labs? out-of-window visits?). Look for exceptions, not every row.',
          '**Check completeness.** Are there expected records missing (a visit with no labs, a participant with no AE data)?',
          '**Check consistency.** Do dates line up across forms? Is the weight change from screening plausible? Is an AE marked ongoing six months after the participant withdrew?',
          '**Check plausibility, then ask the site.** A low haemoglobin may be real; 1.4 g/dL is probably a typo. Phrase the query so the site can confirm source.',
          '**Track every finding.** Log the listing, the participant, the issue, the action, owner and status. At the next meeting, confirm closure.',
          '**Do not infer treatment or unblind yourself.** If you spot something that looks like an unblinding risk, report it to the unblinding / study team lead.',
        ],
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Do not look for the answer',
        text: 'A common mistake is to compare summary tables between treatment arms during blinded review, which can hint at the treatment assignment. Blinded review summaries are usually pooled across arms (or presented by blinded group code). The statistician and unblinded independent reviewers handle anything that requires treatment-level summaries.',
      },
      { type: 'h', text: '“Clean” is a defined state, not a feeling' },
      {
        type: 'p',
        text: 'A database is considered clean for lock when the study’s defined criteria are met. These usually include: all expected data entered (or documented as missing); all queries resolved and closed; all coding complete and approved; all external data loaded and reconciled; all protocol deviations reviewed; the medical monitor and statistician have reviewed the data; and the lock checklist is signed. Agreeing these criteria at study start and tracking them in a readiness tracker prevents last-minute surprises.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Practice a mock review',
        text: 'Take the 20-row listing idea in the Phase 4 milestone. For each row decide: clean, query, protocol deviation, medical review, or no action. Write the query text. That single exercise teaches more than ten chapters of theory.',
      },
    ],
    quiz: [
      {
        id: 'q-p5-0-1',
        q: 'Why is pre-lock data review generally conducted blinded?',
        options: [
          'Because the data manager does not have access to the database',
          'To prevent knowledge of treatment assignments from influencing data review decisions, preserving trial integrity',
          'Because Part 11 forbids data managers from seeing treatment codes',
          'Because the statistician has not yet created the treatment variable',
        ],
        answer: 1,
        explain:
          'Blinding in data review protects against bias: reviewers assess data without knowing who received what, keeping the review and subsequent decisions independent of results.',
      },
      {
        id: 'q-p5-0-2',
        q: 'A listing shows an AE marked “ongoing” for a participant who withdrew from the study 8 months ago, with no follow-up visits. What is the most appropriate first step?',
        options: [
          'Change the AE outcome to “resolved”',
          'Raise a query to the site to confirm the current status of the event and enter any follow-up information',
          'Delete the AE record',
          'Ignore it — ongoing events can last forever',
        ],
        answer: 1,
        explain:
          'The site owns the source data. Ongoing events after study withdrawal should have a documented follow-up status; the query asks the site to confirm and update, with changes audit-trailed.',
      },
      {
        id: 'q-p5-0-3',
        q: 'Which item is typically a criterion for a “clean” database ready for lock?',
        options: [
          'All queries closed, all coding approved, external data reconciled, deviations reviewed and the lock checklist signed',
          'The primary endpoint reaching statistical significance',
          'Every participant completing the study',
          'The database containing no adverse events',
        ],
        answer: 0,
        explain:
          'Lock readiness is about data completeness, quality and documented review — not about the trial’s results or whether every participant completed.',
      },
      {
        id: 'q-p5-0-4',
        q: 'During blinded review a data manager notices a lab value that is implausible but could reflect a real safety issue. What should they do?',
        options: [
          'Raise a query to clarify the value, and separately alert the medical monitor to the safety signal without breaking the blind',
          'Post the value in the study team chat to ask what everyone thinks',
          'Change the value to a normal range value',
          'Wait until unblinding and mention it then',
        ],
        answer: 0,
        explain:
          'Both data accuracy and participant safety are protected: query the value and notify the medical monitor through the appropriate blinded safety route.',
      },
      {
        id: 'q-p5-0-5',
        q: 'Which listing is a data manager most likely to review for unit inconsistencies?',
        options: [
          'The randomisation list',
          'The central laboratory / lab data listing (checking units, ranges and values against expectations)',
          'The informed consent version log',
          'The vendor contract listing',
        ],
        answer: 1,
        explain:
          'Lab listings show results with units and reference ranges, where unit errors (g/dL vs g/L, mmol/L vs mg/dL) are common and detectable.',
      },
      {
        id: 'q-p5-0-6',
        q: 'Why is a pre-lock readiness tracker useful?',
        options: [
          'It replaces the need for queries',
          'It tracks open items across domains (queries, coding, reconciliation, documents) so lock risks are visible early and can be resolved before the deadline',
          'It proves the trial met its primary endpoint',
          'It is only required after database lock',
        ],
        answer: 1,
        explain:
          'A tracker makes readiness objective and highlights blockers early. It is reviewed at data review meetings and referenced in the final lock checklist.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'database-lock-unlock',
    phaseId: 'p5',
    order: 16,
    title: 'Database Lock, Unlock & Post-Lock Changes',
    subtitle: 'The formal close of data entry and cleaning, the sign-offs that make it real, and how carefully controlled changes happen after lock',
    minutes: 14,
    tags: ['Database lock', 'Sign-off'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: '**Database lock** is the formal point at which the database is frozen for analysis: no more routine data entry or edits. It is a controlled event with defined criteria, documentation and signatures. After lock, any change is an **unlock** or a **post-lock change** — rare, justified, approved and fully documented.',
      },
      { type: 'h', text: 'What a lock actually involves' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Readiness assessment** — verify every lock criterion: data entry complete, queries resolved and closed, coding complete and approved, external data received and reconciled, protocol deviations classified, review listings signed, vendor files reconciled, TMF/essential documents in place.',
          '**Data review meeting sign-off** — the data review team confirms the data are ready; outstanding items are documented with justification if accepted as-is.',
          '**Final data cut** — a snapshot or cut-off date/time for the database and vendor data is agreed (for example, all data received up to 23:59 on the day before lock).',
          '**Technical lock** — in the EDC, the database is locked (often by the sponsor/data manager role), disabling editing. Automated checks and listings should be clean.',
          '**Sign-off** — the authorised people sign the lock (data manager, medical monitor, statistician, sponsor lead, quality as required). Under a Part 11 system, signatures capture name, date/time and meaning.',
          '**Transfer to biostatistics** — the locked data (raw extracts + metadata) are transferred to the statistical programming team for SDTM/ADaM and analysis, with an audit record of the transfer.',
        ],
      },
      {
        type: 'table',
        headers: ['Lock criterion', 'Evidence', 'Owner'],
        rows: [
          ['All expected visits/forms entered or documented as not done', 'Data entry completion report + listings', 'Data manager'],
          ['No open queries', 'Query status report (open, answered, escalated = 0)', 'Data manager'],
          ['Coding complete and approved', 'Coding status report; dictionary versions recorded', 'Coding lead / data manager'],
          ['External data loaded and reconciled', 'Reconciliation sign-off reports (lab, IRT, PK, ECG, ePRO)', 'Data manager, vendors'],
          ['SAE reconciliation complete', 'Final SAE reconciliation report and sign-off', 'Data manager / PV / medical monitor'],
          ['Medical review complete', 'Medical review sign-off, including AEs, labs, deaths, withdrawals', 'Medical monitor'],
          ['Protocol deviations reviewed', 'Deviation log with classification and analysis population impact', 'Study team'],
          ['Data review listings reviewed', 'Signed review log / minutes', 'Data manager, statistician, medical'],
          ['Analysis data transfer plan confirmed', 'Signed transfer agreement / lock certificate', 'Data manager, biostatistics, sponsor'],
        ],
      },
      { type: 'h', text: 'What lock certificate / checklist documentation looks like' },
      {
        type: 'code',
        lang: 'text',
        title: 'Mock database lock certificate (illustrative)',
        code: `DATABASE LOCK CERTIFICATE - DIA-301
Database: EDC DIA-301 (config v3.2) + central lab feed + IRT extract
Data cut-off: 2026-06-15 23:59 IST
Lock date:     2026-06-18 14:05 IST

Criterion                                                      Status   Verified by
-------------------------------------------------------------  -------  --------------------
Data entry complete (all expected forms entered or not done)   Met      A. Rao, DM
Open queries (open + answered awaiting review)                 0        A. Rao, DM
Coding complete (MedDRA 28.0, WHO Drug ...)                    Met      S. Khan, Coding Lead
External data reconciled (lab, IRT, PK, ECG, ePRO)             Met      A. Rao, DM
SAE reconciliation                                              Met      A. Rao, DM / PV
Medical review                                                  Met      Dr M. Iyer, Medical Monitor
Protocol deviations reviewed                                    Met      Study team
Database locked in EDC                                         Yes      2026-06-18 14:05
Data transferred to biostatistics                              Yes      export id LOCK-2026-06-18

Approvals:
____________________   ____________________   ____________________
Data Manager             Medical Monitor      Statistician / Sponsor Rep
Date/time                Date/time            Date/time`,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Signatures must mean something',
        text: 'The data manager signing a lock is attesting that the data-processing activities they are responsible for are complete and accurate, not that every value is perfect. Sign only within your role and only when you have actually verified your checklist. If you are unsure, do not sign — escalate.',
      },
      { type: 'h', text: 'After lock: unlocks and post-lock changes' },
      {
        type: 'p',
        text: 'In real studies, important changes can come after lock: a late safety finding, a major protocol deviation discovered during analysis, a query that affects the primary endpoint, or a regulatory request. These are handled through a **database unlock or post-lock change procedure**: a written request explaining why the change is needed, an assessment of impact on analyses and the blinded/unblinded state, approval by the sponsor (and often senior data management, biostatistics, regulatory and quality), execution in the EDC with the audit trail intact, re-running of affected analyses, and documentation of the change in the clinical study report (and sometimes the regulatory submission).',
      },
      {
        type: 'list',
        items: [
          '**Minimise unlocks.** Each unlock increases the risk of inconsistent data versions and analysis errors. Good pre-lock review avoids most of them.',
          '**Freeze versions.** Every transfer is versioned with a date and hash or identifier; after an unlock, transfer a new version and clearly mark which analyses use which.',
          '**Do not silently edit.** “We just fixed one date in the database” without documentation is an audit finding and a data integrity issue.',
          '**Communicate.** Tell biostatistics, the medical writer, regulatory and the study team which datasets changed, why, and which analysis outputs were rerun.',
          '**Interim locks and interim analyses.** Some trials lock an interim data cut (e.g., for a DSMB or interim analysis) while continuing the study. The same rigour applies, with extra care for who sees what.',
        ],
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'Lock is not the end of data responsibility',
        text: 'After lock you still own questions about the data: statistical programming issues, reviewer queries, regulatory questions, audit trail review and archiving. A good data manager keeps the reconciliation documents, the lock certificate, the transfer records and the decision log in a form that can be found two years later.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Portfolio artefact',
        text: 'Draft a one-page lock checklist for a mock study and a lock certificate template. In interviews, walk through how you would decide a database was ready to lock and what you would do if a data issue surfaced after lock.',
      },
    ],
    quiz: [
      {
        id: 'q-p5-1-1',
        q: 'What is the main purpose of database lock?',
        options: [
          'To stop the EDC from generating reports',
          'To formally freeze the database for analysis after documented verification that cleaning is complete, with authorised signatures',
          'To unblind the study for the sponsor',
          'To archive the trial master file',
        ],
        answer: 1,
        explain:
          'Lock is a controlled milestone: data are considered complete and clean, editing stops, the data are signed off and transferred for analysis.',
      },
      {
        id: 'q-p5-1-2',
        q: 'Which of these is NOT typically a condition for database lock?',
        options: [
          'All queries closed',
          'Coding complete and approved',
          'All external data reconciled',
          'The primary endpoint showing a statistically significant result',
        ],
        answer: 3,
        explain:
          'Lock readiness concerns data completeness and quality, not the trial result. The result is unknown or irrelevant to the decision to lock.',
      },
      {
        id: 'q-p5-1-3',
        q: 'A month after database lock, biostatistics discovers an important data issue affecting the primary endpoint. What is the appropriate response?',
        options: [
          'Edit the database quietly and do not tell anyone',
          'Ignore it because the database is locked',
          'Follow the documented unlock / post-lock change procedure: request, impact assessment, approval, controlled correction with audit trail, re-run affected analyses and document the change',
          'Permanently cancel the study',
        ],
        answer: 2,
        explain:
          'Post-lock changes are possible but must be justified, approved and documented, with the audit trail preserved and affected analyses rerun.',
      },
      {
        id: 'q-p5-1-4',
        q: 'Why is every transfer of locked data versioned and recorded?',
        options: [
          'To make files larger',
          'So anyone can identify exactly which snapshot of the database was used for each analysis and reproduce the results',
          'Because regulatory authorities require all data to be sent by email',
          'Versioning is optional if the data manager remembers',
        ],
        answer: 1,
        explain:
          'Version and transfer records link an analysis output to a precise dataset snapshot. They are essential for traceability, re-analysis and inspections.',
      },
      {
        id: 'q-p5-1-5',
        q: 'What is an interim data cut?',
        options: [
          'A permanently locked database before the trial ends',
          'A defined snapshot of data at a point during the trial (e.g., for a DSMB or interim analysis) with its own verification, transfer and access controls',
          'A random sample of data deleted for privacy',
          'The first participant’s screening data only',
        ],
        answer: 1,
        explain:
          'Interim cuts follow the same quality controls as final lock but the trial continues. Access controls are especially important to protect blinding and study integrity.',
      },
      {
        id: 'q-p5-1-6',
        q: 'What is an appropriate mindset when asked to sign a database lock certificate?',
        options: [
          'Sign immediately; it is a formality after all',
          'Sign only if the criteria within your responsibility have actually been verified and documented, and escalate concerns before signing',
          'Refuse to sign anything ever',
          'Ask a colleague to sign your name for speed',
        ],
        answer: 1,
        explain:
          'A signature is an attestation. Signing without verification undermines data integrity and regulatory trust; raising concerns before lock is the professional response.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    id: 'archiving-etmf-audit-trail',
    phaseId: 'p5',
    order: 17,
    title: 'Archiving, the eTMF & Audit Trail Review',
    subtitle: 'Keeping records alive for inspections and future research: retention, the trial master file, audit trail review and inspection readiness',
    minutes: 14,
    tags: ['Archiving', 'eTMF', 'Audit trail'],
    blocks: [
      {
        type: 'callout',
        variant: 'key',
        title: 'The big idea',
        text: 'A trial is not finished when the database locks. The data and the documents that show how they were produced must be **retained, readable and retrievable** for years — and ready to be explained to an auditor or inspector. Archives, the Trial Master File and audit trails are how you prove, long after the fact, that the data can be trusted.',
      },
      { type: 'h', text: 'Retention: how long, and what for' },
      {
        type: 'p',
        text: 'Retention periods are set by regulators and local law, and sponsor policy may be longer. Under ICH-GCP, essential documents are kept for at least **two years** after the last approval of a marketing application in an ICH region (or at least two years after formal discontinuation of development) — and longer if local law requires. Many sponsors keep trial records for 15–25 years or more, particularly when data may support other regulatory regions or future research. When records are destroyed at the end of retention, it happens under an approved, audited process so no needed records are lost while permission to destroy is unclear.',
      },
      { type: 'h', text: 'The Trial Master File (TMF)' },
      {
        type: 'p',
        text: 'The **TMF** is the sponsor’s and investigator’s collection of essential documents that shows the trial was conducted in accordance with GCP and applicable regulations. Most sponsors now run an electronic TMF (**eTMF**). Documents are filed into a standard structure (commonly the TMF Reference Model, organised by zone such as Trial Management, Central Trial Documents, IRB/IEC & Regulatory, Site Management, Data Management, Safety Reporting) and go through quality checks for completeness and timeliness.',
      },
      {
        type: 'table',
        headers: ['Zone (example)', 'Data-management documents you might file', 'Timeliness point'],
        rows: [
          ['Trial management', 'Data Management Plan, Data Validation Plan, Data Management SOPs, risk assessment', 'Before start-up / maintained during trial'],
          ['Central trial documents', 'Protocol and amendments, CRF and aCRF, EDC specifications, UAT records, validation summary, edit-check specifications', 'Before go-live and throughout'],
          ['Site management', 'Delegation logs, training records, CVs, site activation records, monitoring reports', 'Before first participant in / ongoing'],
          ['Data management / transfer', 'Data transfer specifications, reconciliation reports, coding reports, query metrics, lock checklist and certificate', 'Ongoing / at lock'],
          ['Safety reporting', 'SAE reconciliation reports, SUSAR line listings (PV), safety charter', 'Ongoing / before lock'],
          ['Final / close-out', 'Final analysis datasets and Define-XML, clinical study report, archival confirmation', 'After lock / close-out'],
        ],
      },
      {
        type: 'p',
        text: 'The **quality tolerance / completeness** of the eTMF is tracked as part of study conduct: inspectors look for missing, unsigned, outdated or misfiled documents, and a missing UAT sign-off or outdated DVP can be as serious as a data error. Data managers contribute to and review the TMF zones relevant to data management and often support eTMF quality checks.',
      },
      { type: 'h', text: 'Audit trails: why review them?' },
      {
        type: 'p',
        text: 'Part 11 and Annex 11 require secure, computer-generated, time-stamped audit trails for changes to electronic records. But simply having a trail is not enough: the sponsor should review it. **Audit trail review** checks that changes and actions in the EDC are expected, appropriate and documented — for example, that the right person changed data for a plausible reason, that no edits happened after lock (or that post-lock changes were authorised), and that there is no suspicious pattern (bulk edits, unusual times, repeated corrections of the same field).',
      },
      {
        type: 'code',
        lang: 'text',
        title: 'Audit trail excerpt (field-level)',
        code: `Audit trail - Subject 001-0007 - LB - HbA1c (Week 12)
Date/Time (IST)       User       Action      Field       Old value   New value   Reason
2026-04-02 10:12:03   coord01    Enter        LBORRES     (blank)     74          (entry)
2026-04-02 10:12:03   coord01    Enter        LBDTC       (blank)     2026-04-01  (entry)
2026-04-03 09:48:11   coord01    Update       LBORRES     74          7.4         "transcription error"
2026-04-03 11:20:42   dm01       Query close  Q-0421      Open        Closed      "value corrected"
2026-04-03 11:20:42   dm01       Sign-off     LB row      -           Reviewed    "query resolution reviewed"
Design note: old values are retained; entries are never deleted; user, time and reason are captured.`,
      },
      {
        type: 'list',
        items: [
          '**Critical data first.** Review audit trails for key data (primary and safety endpoints, serious adverse events, randomisation, database lock/unlock actions) on a defined schedule.',
          '**Look for patterns, not just individual edits.** Bulk changes, edits outside working hours, repeated toggling of a value, or edits after data cut-off deserve explanation.',
          '**Keep the evidence.** The review itself is documented: date, reviewer, what was reviewed, findings and actions.',
          '**Investigate with the site, not the user.** If something looks off, ask the site/data owner to clarify and document the resolution.',
        ],
      },
      { type: 'h', text: 'Inspection readiness: what an inspector may ask' },
      {
        type: 'table',
        headers: ['Question', 'Evidence you should be able to find quickly'],
        rows: [
          ['“Show me the validation of your EDC for this trial.”', 'URS, configuration spec, risk assessment, UAT scripts + results, validation summary, approvals'],
          ['“Show me your Data Validation Plan and evidence you followed it.”', 'DVP, executed review listings with dates and reviewer, query/closure reports'],
          ['“How do you know the data are complete and accurate?”', 'Lock checklist, reconciliation reports, medical review sign-off, coding status, audit trail reviews'],
          ['“Who had access to the database?”', 'User list with roles and dates, access reviews, training records'],
          ['“Show me the change history for this value.”', 'Audit trail with user, timestamp, old and new values, reason'],
          ['“How did you handle changes after lock?”', 'Post-lock change request, impact assessment, approvals, updated analyses and documentation'],
          ['“Where are the records kept?”', 'Archive/retention policy, archival confirmation, eTMF location and completeness reports'],
        ],
      },
      {
        type: 'callout',
        variant: 'warn',
        title: 'If it is not documented, it did not happen',
        text: 'An inspector cannot read your mind or recall your excellent intentions. Every review, decision and approval needs a dated record — an email in a personal mailbox is not a trial record. File it in the trial system.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Archiving the data itself',
        text: 'The trial archive includes the final datasets (raw, SDTM, ADaM), Define-XML, programs or scripts where applicable, the analysis plan, the CSR, database extracts, audit trails, metadata and transmission records. Media and formats must remain readable for the retention period (migration planning, documentation of format changes, periodic integrity checks). For many sponsors, the archive is electronic and held in a validated archive system.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Interview question you can now answer',
        text: '“What happens to a clinical database after lock?” — a strong answer covers data transfer and versioning, analysis and CSR, audit trail review, the eTMF, retention/archiving and the possibility of a documented post-lock change or inspection.',
      },
    ],
    quiz: [
      {
        id: 'q-p5-2-1',
        q: 'What is the main purpose of the Trial Master File (TMF)?',
        options: [
          'To store the trial’s statistical analysis code only',
          'To hold the essential documents that demonstrate the trial was conducted in accordance with GCP and applicable regulations',
          'To replace the EDC database',
          'To list every query raised in the study',
        ],
        answer: 1,
        explain:
          'The TMF is the sponsor’s and investigator’s record of essential documents, now commonly electronic (eTMF), organised in a standard structure and checked for completeness.',
      },
      {
        id: 'q-p5-2-2',
        q: 'Under ICH-GCP, what is the minimum period for retaining essential documents?',
        options: [
          'Six months after the last participant’s visit',
          'Until database lock is complete',
          'At least two years after the last approval of a marketing application (or formal discontinuation of development), or longer if local law requires',
          'Ten years in every country',
        ],
        answer: 2,
        explain:
          'ICH-GCP sets a minimum of two years after the last marketing approval (or discontinuation), and many sponsors and local laws require retention for much longer.',
      },
      {
        id: 'q-p5-2-3',
        q: 'What is the purpose of reviewing an EDC audit trail?',
        options: [
          'To check that users have made changes at an appropriate rate and that changes are expected, attributable and justified, especially for critical data',
          'To find someone to blame for data errors',
          'To replace the need for edit checks',
          'To allow the data manager to edit values directly',
        ],
        answer: 0,
        explain:
          'Audit trail review is a quality and integrity check on system use: expected changes, proper reasons, no suspicious patterns, no post-lock edits without approval.',
      },
      {
        id: 'q-p5-2-4',
        q: 'An audit trail shows a single user changing 150 lab values within two minutes, with the reason “fixed”. What should happen?',
        options: [
          'Nothing; the user entered a reason',
          'Investigate the bulk change: confirm whether it was authorised and documented, verify affected values against source, and document the investigation and outcome',
          'Delete the audit trail to avoid confusion',
          'Immediately lock the database',
        ],
        answer: 1,
        explain:
          'Bulk changes are a red flag for data integrity. They may be legitimate (e.g., a documented data correction), but must be authorised, traceable and verified against source; the investigation is documented.',
      },
      {
        id: 'q-p5-2-5',
        q: 'Which of these best describes inspection-ready record keeping?',
        options: [
          'Records are kept if someone remembers where to find them',
          'Every review, decision and approval is documented in a dated, retrievable trial record, so it can be produced on request',
          'Only the final clinical study report is needed',
          'Audit trails are saved in the data manager’s personal email',
        ],
        answer: 1,
        explain:
          'Inspectors ask for evidence. If decisions and reviews are not in the trial record system, they cannot be verified. Personal mailboxes are not trial archives.',
      },
      {
        id: 'q-p5-2-6',
        q: 'Which documents are typically kept in the trial archive after database lock?',
        options: [
          'Only the clinical study report',
          'Final datasets (raw, SDTM, ADaM), Define-XML, metadata, audit trails, reconciliation and lock records, and key plans (DMP, DVP, SAP) — in a readable, retrievable form for the retention period',
          'Only the EDC screenshots',
          'Nothing; everything can be deleted once the study report is written',
        ],
        answer: 1,
        explain:
          'The archive preserves the data and the evidence of how they were produced and verified, in formats that remain readable for the full retention period.',
      },
    ],
  },
];
