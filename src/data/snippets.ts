import type { Snippet } from '../types';

export const SNIPPETS: Snippet[] = [
  {
    id: 'sql-missing-w24-hba1c',
    title: 'SQL: participants missing a Week 24 primary endpoint value',
    description: 'LEFT JOIN from demographics to the lab table, keeping safety participants and filtering for the missing test. Change LBTESTCD and VISITNUM to find any missing endpoint assessment.',
    lang: 'sql',
    tags: ['SQL', 'Missing visits', 'Review'],
    code: `-- Participants with no Week 24 HbA1c result (expected endpoint assessment missing)
SELECT d.USUBJID, d.SITEID, d.ARM
FROM   dm d
LEFT   JOIN lb l
       ON l.USUBJID = d.USUBJID
      AND l.LBTESTCD = 'HBA1C'
      AND l.VISITNUM = 6            -- Week 24 (confirm against your TV domain)
WHERE  d.SAFFL = 'Y'
  AND  l.USUBJID IS NULL
ORDER  BY d.SITEID, d.USUBJID;

-- Variant: participants with a Week 24 visit date (SV) but no HbA1c row at that visit
-- (distinguishes "visit not done" from "visit done, lab missing")`,
  },
  {
    id: 'sql-query-ageing',
    title: 'SQL: query ageing by site',
    description: 'Summarises open and answered queries per site and flags sites with queries older than 14 days. Works on a query log table with SITEID, STATUS, OPENED_AT.',
    lang: 'sql',
    tags: ['SQL', 'Queries', 'Metrics'],
    code: `SELECT q.SITEID,
       COUNT(*)                                             AS TOTAL_OPEN,
       SUM(CASE WHEN q.STATUS = 'OPEN'     THEN 1 ELSE 0 END) AS OPEN_NEW,
       SUM(CASE WHEN q.STATUS = 'ANSWERED' THEN 1 ELSE 0 END) AS AWAITING_REVIEW,
       MAX(CASE WHEN q.STATUS = 'OPEN'
                THEN CAST(julianday('now') - julianday(q.OPENED_AT) AS INTEGER)
                ELSE 0 END)                               AS OLDEST_OPEN_DAYS
FROM   queries q
WHERE  q.STATUS IN ('OPEN', 'ANSWERED')
GROUP  BY q.SITEID
HAVING MAX(CASE WHEN q.STATUS = 'OPEN'
                THEN julianday('now') - julianday(q.OPENED_AT)
                ELSE 0 END) > 14
ORDER  BY OLDEST_OPEN_DAYS DESC;`,
  },
  {
    id: 'sql-out-of-range-labs',
    title: 'SQL: lab values outside the reference range',
    description: 'Finds results outside the reported low/high limits. For a review listing rather than auto-querying — clinical context matters and the site confirms source.',
    lang: 'sql',
    tags: ['SQL', 'Labs', 'Outliers'],
    code: `SELECT USUBJID, VISIT, VISITNUM, LBTESTCD, LBTEST,
       LBORRES, LBORRESU, LBSTRESN, LBSTNRLO, LBSTNRHI,
       CASE WHEN LBSTRESN < LBSTNRLO THEN 'LOW'
            WHEN LBSTRESN > LBSTNRHI THEN 'HIGH' END AS RANGE_FLAG
FROM   lb
WHERE  LBSTRESN IS NOT NULL
  AND  LBSTNRLO IS NOT NULL
  AND  LBSTNRHI IS NOT NULL
  AND  (LBSTRESN < LBSTNRLO OR LBSTRESN > LBSTNRHI)
ORDER  BY USUBJID, VISITNUM, LBTESTCD;`,
  },
  {
    id: 'sql-latest-value-window',
    title: 'SQL: latest post-baseline value per participant (window function)',
    description: 'ROW_NUMBER() ranks visits within each participant so you can keep one summary value per subject while keeping the visit and date columns. Adapt for any test.',
    lang: 'sql',
    tags: ['SQL', 'Window functions', 'ADaM-like'],
    code: `WITH hba1c AS (
  SELECT USUBJID, VISITNUM, VISIT, LBDTC, LBSTRESN,
         ROW_NUMBER() OVER (PARTITION BY USUBJID ORDER BY VISITNUM DESC) AS RN
  FROM   lb
  WHERE  LBTESTCD = 'HBA1C'
    AND  VISITNUM > 1               -- post-baseline only
    AND  LBSTRESN IS NOT NULL
)
SELECT USUBJID, VISIT, LBDTC, LBSTRESN
FROM   hba1c
WHERE  RN = 1
ORDER  BY USUBJID;`,
  },
  {
    id: 'sql-rand-no-dm',
    title: 'SQL: randomised in IRT but missing from the EDC',
    description: 'An anti-join that compares the randomisation system extract with demographics. Any row returned is a reconciliation issue to investigate before lock.',
    lang: 'sql',
    tags: ['SQL', 'Reconciliation', 'IRT'],
    code: `-- Randomisation records with no matching EDC demographic record
SELECT i.USUBJID, i.RANDNO, i.RANDDAT, i.SITEID
FROM   irt_randomisation i
LEFT   JOIN dm d
       ON d.USUBJID = i.USUBJID
WHERE  d.USUBJID IS NULL
ORDER  BY i.SITEID, i.RANDNO;

-- Reverse check: EDC participants with no randomisation number
SELECT d.USUBJID, d.SITEID, d.ARM
FROM   dm d
LEFT   JOIN irt_randomisation i
       ON i.USUBJID = d.USUBJID
WHERE  d.ARM IS NOT NULL
  AND  d.ARM <> 'SCREEN FAILURE'
  AND  i.USUBJID IS NULL;`,
  },
  {
    id: 'sql-duplicate-ae',
    title: 'SQL: potential duplicate adverse events',
    description: 'Finds rows with the same verbatim term and start date in a subject. Use as a review listing to decide whether the site entered the event twice.',
    lang: 'sql',
    tags: ['SQL', 'Duplicates', 'AE'],
    code: `SELECT USUBJID, AETERM, AESTDTC, COUNT(*) AS ROWS_ENTERED
FROM   ae
GROUP  BY USUBJID, AETERM, AESTDTC
HAVING COUNT(*) > 1
ORDER  BY USUBJID, AESTDTC;

-- Detail view for the flagged subjects
SELECT USUBJID, AESEQ, AETERM, AEDECOD, AESTDTC, AEENDTC, AESEV, AESER, AEREL
FROM   ae
WHERE  (USUBJID, AETERM, AESTDTC) IN (
         SELECT USUBJID, AETERM, AESTDTC
         FROM   ae
         GROUP  BY USUBJID, AETERM, AESTDTC
         HAVING COUNT(*) > 1)
ORDER  BY USUBJID, AESTDTC, AESEQ;`,
  },
  {
    id: 'sas-import-summarise',
    title: 'SAS: import a CSV extract, derive a review flag, summarise',
    description: 'A DATA step that keeps only completed HbA1c results, creates a review flag from reference range variables and drops unused help variables, followed by PROC FREQ.',
    lang: 'sas',
    tags: ['SAS', 'DATA step', 'PROC FREQ'],
    code: `/* Read the EDC lab extract */
PROC IMPORT DATAFILE="/data/edc_lb.csv" OUT=lb_raw DBMS=CSV REPLACE;
  GETNAMES=YES;
  GUESSINGROWS=MAX;
RUN;

/* Review dataset: only finalised HbA1c results */
DATA lb_review;
  SET lb_raw;
  WHERE UPCASE(LBTESTCD) = 'HBA1C' AND LBSTRESN IS NOT MISSING;
  LENGTH range_flag unit_std $12;

  IF NOT MISSING(LBSTNRLO) AND LBSTRESN < LBSTNRLO THEN range_flag = 'LOW';
  ELSE IF NOT MISSING(LBSTNRHI) AND LBSTRESN > LBSTNRHI THEN range_flag = 'HIGH';
  ELSE range_flag = 'IN RANGE';

  /* harmonise units to % for this test */
  IF UPCASE(LBORRESU) IN ('%', 'PCT', 'PERCENT') THEN unit_std = '%';
  ELSE IF UPCASE(LBORRESU) = 'MMOL/MOL' THEN DO;
    LBSTRESN = ROUND(LBSTRESN / 10.929, 1);  /* IFCC mmol/mol to DCCT % */
    unit_std = '%';
  END;
  ELSE unit_std = 'CHECK UNIT';

  KEEP USUBJID VISIT VISITNUM LBDTC LBSTRESN unit_std range_flag;
RUN;

/* Count results by visit, range flag and unit status */
PROC FREQ DATA=lb_review;
  TABLES visit * range_flag * unit_std / LIST MISSING;
RUN;`,
  },
  {
    id: 'sas-proc-sql-join',
    title: 'SAS: PROC SQL join for a missing-visit listing',
    description: 'PROC SQL lets you use the same query logic as your SQL workflow inside SAS. Use it to find safety participants lacking a post-baseline primary endpoint result.',
    lang: 'sas',
    tags: ['SAS', 'PROC SQL', 'Missing visits'],
    code: `PROC SQL;
  CREATE TABLE missing_w24 AS
  SELECT d.USUBJID, d.SITEID, d.ARM
  FROM   dm AS d
         LEFT JOIN lb AS l
           ON d.USUBJID = l.USUBJID
          AND l.LBTESTCD = 'HBA1C'
          AND l.VISITNUM = 6
  WHERE  d.SAFFL = 'Y'
    AND  l.USUBJID IS NULL
  ORDER BY d.SITEID, d.USUBJID;
QUIT;

PROC PRINT DATA=missing_w24 NOOBS;
  TITLE "Safety participants missing Week 24 HbA1c";
RUN;`,
  },
  {
    id: 'sas-proc-compare',
    title: 'SAS: reconcile EDC and central-lab extracts with PROC COMPARE',
    description: 'Sort both datasets by key, then compare shared variables. PROC COMPARE reports differing values and unmatched records — ideal for a reconciliation snapshot.',
    lang: 'sas',
    tags: ['SAS', 'Reconciliation', 'PROC COMPARE'],
    code: `PROC SORT DATA=edc_lb OUT=edc_s; BY USUBJID VISITNUM LBTESTCD; RUN;
PROC SORT DATA=central_lab OUT=cen_s; BY USUBJID VISITNUM LBTESTCD; RUN;

PROC COMPARE BASE=edc_s COMPARE=cen_s
              OUTBASE OUTCOMPARE OUTDIFF
              LISTALL NOMATCH;
  ID USUBJID VISITNUM LBTESTCD;
  VAR LBORRES LBDTC;
RUN;

/* Review OUTDIFF: _TYPE_ = 'DIF' means matched but different value;
   _TYPE_ = 'BASE'/'COMPARE' means present in only one dataset. */`,
  },
  {
    id: 'sas-means-by-arm',
    title: 'SAS: summary statistics by visit and treatment (blinded-safe)',
    description: 'PROC MEANS with CLASS gives N, mean, SD, min and max. In blinded review use a blinded treatment code variable or pool across arms rather than the real arm.',
    lang: 'sas',
    tags: ['SAS', 'PROC MEANS', 'Review'],
    code: `/* Use only your analysis-ready dataset after it is finalised */
PROC MEANS DATA=adlb N MEAN STD MIN MAX MEDIAN MAXDEC=2;
  CLASS paramcd avisitn trt01a;
  VAR aval chg;
  WHERE paramcd = 'HBA1C' AND ANL01FL = 'Y';
RUN;

/* Quick missing-data pattern by visit and test */
PROC FREQ DATA=lb_review;
  TABLES visit * range_flag / NOPERCENT MISSING;
RUN;`,
  },
  {
    id: 'excel-reconcile-xlookup',
    title: 'Excel: compound-key reconciliation with XLOOKUP',
    description: 'Build a key column (USUBJID|VISIT|TEST) in both sheets and use XLOOKUP to pull the central-lab value and date next to the EDC rows. Wrap missing matches with IFNA.',
    lang: 'excel',
    tags: ['Excel', 'Reconciliation', 'XLOOKUP'],
    code: `Sheet "EDC"      A USUBJID  B VISIT  C TEST  D RESULT  E DATE   F KEY (formula)  G Central result  H Value check
Sheet "CENTRAL"  A USUBJID  B VISIT  C TEST  D RESULT  E DATE   F KEY (formula)

F2 (EDC):      =A2&"|"&B2&"|"&C2
F2 (CENTRAL):  =A2&"|"&B2&"|"&C2

G2 (EDC):      =IFNA(XLOOKUP($F2, CENTRAL!$F$2:$F$5000, CENTRAL!$D$2:$D$5000), "NOT FOUND")
H2 (EDC):      =IF($G2="NOT FOUND", "NO CENTRAL RECORD",
                   IF(TRIM($D2)=TRIM($G2), "OK", "MISMATCH"))

I2 (EDC, date): =IF($G2="NOT FOUND", "NO CENTRAL RECORD",
                   IF($E2=XLOOKUP($F2, CENTRAL!$F$2:$F$5000, CENTRAL!$E$2:$E$5000), "OK", "DATE MISMATCH"))

Summary (COUNTIFS):  =COUNTIFS(EDC!$H:$H,"MISMATCH")
                     =COUNTIFS(EDC!$H:$H,"NO CENTRAL RECORD", EDC!$B:$B,"WEEK 12")

Tips: set IDs and dates to Text on import; sort/verify a few rows against source;
never edit the exported RESULT/DATE columns — fix in the EDC and re-export.`,
  },
  {
    id: 'excel-query-dashboard',
    title: 'Excel: query metrics with COUNTIFS / SUMIFS and a pivot',
    description: 'A small metrics sheet: open queries per site, ageing buckets and response rate. Refresh the pivot and record the data cut-off in the sheet header.',
    lang: 'excel',
    tags: ['Excel', 'Metrics', 'Pivot'],
    code: `QueryLog columns: A QueryID  B Site  C Subject  D Status  E Opened  F Answered  G Closed  H DaysOpen
DaysOpen (H2):   =IF(E2="","", IF(F2<>"", F2-E2, TODAY()-E2))      [format date columns as Date when importing]

Per-site metrics (Metrics sheet):
Site list A2:A12: site IDs
Open         B2: =COUNTIFS(QueryLog!$B:$B,$A2,QueryLog!$D:$D,"Open")
AwaitingRev  C2: =COUNTIFS(QueryLog!$B:$B,$A2,QueryLog!$D:$D,"Answered")
Closed       D2: =COUNTIFS(QueryLog!$B:$B,$A2,QueryLog!$D:$D,"Closed")
OpenAge>14d  E2: =COUNTIFS(QueryLog!$B:$B,$A2,QueryLog!$D:$D,"Open",QueryLog!$H:$H,">14")
AvgDaysToClose F2: =IFERROR(AVERAGEIFS(QueryLog!$H:$H,QueryLog!$B:$B,$A2,QueryLog!$D:$D,"Closed"),"")

Pivot: Rows = Site, Columns = Status, Values = Count of QueryID; add slicer on Opened month.
Header cell: "Data cut-off: 2026-06-15 18:00 IST — source: EDC query export (file name)".`,
  },
  {
    id: 'excel-clean-listing',
    title: 'Excel: cleaning a listing before review (TRIM, dates, duplicates)',
    description: 'Quick checks for spaces, inconsistent codelists, duplicates and missing values before you annotate a review listing. Keep the raw import untouched in its own sheet.',
    lang: 'excel',
    tags: ['Excel', 'Cleaning', 'Review'],
    code: `Assuming raw data on sheet "RAW" (A: USUBJID, B: SITE, C: SEX, D: AETERM, E: AESTDTC) and review copy on "REVIEW":

REVIEW!A2:  =TRIM(RAW!A2)                       copy down for all columns (paste as values once verified)

Check columns (on REVIEW, next free columns):
Space issue     =IF(RAW!D2<>TRIM(RAW!D2),"TRAILING SPACES","")
Sex not in Y/N  =IF(AND(TRIM(RAW!C2)<>"M",TRIM(RAW!C2)<>"F"),"CHECK SEX","")
Bad date format =IF(ISTEXT(RAW!E2)=FALSE,"NOT TEXT/ISO","")
Future date     =IF(AND(ISNUMBER(RAW!E2),RAW!E2>TODAY()),"FUTURE","")       (only if dates stored as dates)
Duplicate AE    =IF(COUNTIFS(RAW!$A:$A,RAW!A2,RAW!$D:$D,RAW!D2,RAW!$E:$E,RAW!E2)>1,"POSSIBLE DUP","")

Counts:
Flagged rows   =COUNTIF(REVIEW!$J:$J,"POSSIBLE DUP") + COUNTIF(REVIEW!$F:$F,"TRAILING SPACES")
Unique subjects =SUMPRODUCT((REVIEW!$A$2:$A$5000<>"")/COUNTIF(REVIEW!$A$2:$A$5000,REVIEW!$A$2:$A$5000&""))`,
  },
  {
    id: 'template-edit-check-spec',
    title: 'Template: edit-check specification row (CSV)',
    description: 'Columns for a Data Validation Plan edit-check tracker. Each row describes one check with logic, timing, action and message so build and UAT can trace to it.',
    lang: 'text',
    tags: ['Template', 'DVP', 'Edit checks'],
    code: `Check_ID,Form,Domain,Fields,Logic,Type,Timing,Action,Message,Version,Tested_By,Test_Ref
EC-AE-01,AE,AE,AEONGO;AEENDAT,"If AEONGO = 'Y' then AEENDAT must be blank",Consistency,On save/query,Open query,"Stop date should be empty while the event is ongoing. Please confirm or clear the stop date.",1.0,DM1,OQ-AE-01
EC-AE-02,AE,AE,AESTDAT;AEENDAT,"AEENDAT >= AESTDAT when both are present",Consistency,On save,Block save,"End date cannot be before start date.",1.0,DM1,OQ-AE-02
EC-AE-03,AE,AE,AESTDAT,"AESTDAT >= informed consent date",Cross-form,On save,Open query,"AE start date is before the informed consent date. Please confirm dates.",1.0,DM1,OQ-AE-03
EC-AE-04,AE,AE,AETERM;AESTDAT,"Same AETERM + AESTDAT not entered twice for the same subject",Duplicate,Nightly batch,Open query,"This event appears to be entered twice. Please confirm whether these are separate events.",1.0,DM1,OQ-AE-04
EC-VS-01,Vitals,VS,SYSBP,"SYSBP between 50 and 250 (warning)",Range,On save,Soft warning,"Systolic BP is outside the expected range. Please confirm the value and unit.",1.0,DM1,OQ-VS-01
EC-LB-01,Labs,LB,LBORRES;LBSTAT;LBREASND,"If LBORRES blank then LBSTAT = NOT DONE and reason present",Presence,On save,Open query,"Result or reason for not done is required.",1.0,DM1,OQ-LB-01
EC-DM-01,Demographics,DM,BRTHDAT,"Age at consent >= 18 and <= 99",Date logic,On save,Block save,"Participant does not meet the age eligibility criterion. Check date of birth and consent date.",1.0,DM1,OQ-DM-01
EC-CM-01,ConMed,CM,CMSTDAT;CMENDAT,"CMENDAT >= CMSTDAT; CMENDAT blank when CMONGO = 'Y'",Consistency,On save,Open query,"Please confirm the medication start/end dates and ongoing status.",1.0,DM1,OQ-CM-01`,
  },
  {
    id: 'template-uat-script',
    title: 'Template: UAT / OQ test script',
    description: 'A test script row structure with requirement traceability, step, test data, expected and actual results, status and evidence. Include positive, negative and boundary tests.',
    lang: 'text',
    tags: ['Template', 'UAT', 'Validation'],
    code: `Test_ID,Req_Ref,Scenario_Type,Step,Test_Data,Expected_Result,Actual_Result,Status,Evidence,Defect_ID,Tester,Date
OQ-ROLE-01,URS-021,Negative,Log in as monitor and open an AE entered by the site at Visit 3,Monitor account (test user mon01); AE row from OQ-AE-01,Edit fields are read-only; no save button; audit trail shows no change,,Not Run,Screenshot,,, 
OQ-AE-01,URS-014,Positive+Negative,Enter an AE with end date before start date,AESTDAT=2026-04-10; AEENDAT=2026-04-02,Save blocked; message 'End date cannot be before start date' shown; no row saved,,Not Run,Screenshot + timestamp,,,
OQ-AE-02,URS-014,Boundary,Enter an AE with end date equal to start date,AESTDAT=2026-04-10; AEENDAT=2026-04-10,Save allowed (same-day event),,Not Run,Screenshot,,,
OQ-AE-03,URS-014,Positive,Coordinator changes a saved AE start date,Old 2026-04-11 -> new 2026-04-10; reason 'transcription error',Save allowed; audit trail shows user, date/time, old value, new value, reason,,Not Run,Audit trail export,,,
OQ-EC-01,URS-015,Negative,Nightly batch consistency check across consent and AE,AE with AESTDAT before consent date,Query opened on AE; query text matches DVP EC-AE-03,,Not Run,Query report,,,
OQ-EC-02,URS-015,Positive+Negative,Run EC-LB-01 with blank result and no NOT DONE,Lab row with LBORRES blank; LBSTAT blank,Save blocked / query opened; message 'Result or reason for not done is required',,Not Run,Screenshot,,,
Sign-off: Tester name/date ________  Reviewer name/date ________  Defect retest status: ________`,
  },
  {
    id: 'template-dvp-listing-schedule',
    title: 'Template: manual data review listing schedule',
    description: 'Shows what the data manager reviews, how often, the source and the action. Attach it to the DVP so human reviews are as planned and auditable as programmed edit checks.',
    lang: 'text',
    tags: ['Template', 'DVP', 'Review'],
    code: `Review_ID,Listing / Report,What to look for,Frequency,Owner,Action,Documented_In
MR-01,Enrolled not dosed,"Randomised participants with no study drug administration record",Weekly,DM,Query site / check IRT,Review log v1.0
MR-02,Visit windows,"Visits outside protocol window; visit before consent; missing expected visit",Weekly,DM,Query site; flag protocol deviation,Review log v1.0
MR-03,AE dates and status,"Start/stop dates inconsistent; ongoing events at final visit; events before consent; missing outcome",Weekly,DM + Medical,Query site; medical review,Review log v1.0
MR-04,SAE reconciliation,"Serious AEs in EDC vs PV safety extract (term, dates, severity, causality, outcome)",Fortnightly then weekly before lock,DM + PV,Escalate discrepancies; query site,SAE recon log
MR-05,Lab outliers and trends,"Results outside range; sudden large changes; unit inconsistencies; missing central results",Weekly,DM + Medical,Query site; medical review,Review log v1.0
MR-06,Concomitant medications,"Missing indication/dose/start date; prohibited meds; ongoing status",Weekly,DM,Query site; coding follow-up,Review log v1.0
MR-07,Coding status,"Uncoded or unapproved AE/CM terms; coding queries outstanding",Weekly,Coding lead / DM,Follow up coding; query ambiguous terms,Coding report
MR-08,Query ageing,"Queries open >14/>30 days by site",Weekly,DM,Follow up sites; escalate via CRA,Query metrics
MR-09,Protocol deviations,"Deviation log completeness; classification; impact on analysis populations",Fortnightly,Study team,Confirm classification and reporting,Deviation log
MR-10,Lock readiness,"All lock criteria tracked (queries, coding, reconciliation, medical review, signatures)",Weekly from 8 weeks before lock,DM,Resolve blockers; update tracker,Readiness tracker`,
  },
  {
    id: 'xml-define-variable',
    title: 'XML: a Define-XML 2.x variable definition (excerpt)',
    description: 'Shows how one SDTM variable can be described: name, label, data type, length, origin and codelist reference. Real Define-XML is generated by tools from metadata.',
    lang: 'xml',
    tags: ['Define-XML', 'Metadata', 'SDTM'],
    code: `<?xml version="1.0" encoding="UTF-8"?>
<ODM xmlns="http://www.cdisc.org/ns/odm/v1.3"
     xmlns:def="http://www.cdisc.org/ns/def/v2.1"
     ODMVersion="1.3.2">
  <Study OID="DIA-301">
    <MetaDataVersion OID="MDV.1" Name="DIA-301 SDTM Define-XML"
                     def:DefineVersion="2.1.0" def:StandardName="SDTM-IG" def:StandardVersion="3.4">
      <ItemGroupDef OID="IG.LB" Name="LB" Repeating="Yes"
                    def:Structure="One record per lab test per time point per subject"
                    def:Class="FINDINGS" def:Domain="LB" def:Purpose="Tabulation">
        <Description><TranslatedText xml:lang="en">Laboratory Test Results</TranslatedText></Description>
        <ItemRef ItemOID="IT.LB.USUBJID" OrderNumber="1" Mandatory="Yes" KeySeq="1"/>
        <ItemRef ItemOID="IT.LB.LBTESTCD" OrderNumber="2" Mandatory="Yes" KeySeq="2"/>
        <ItemRef ItemOID="IT.LB.LBORRES"  OrderNumber="3" Mandatory="No"/>
        <ItemRef ItemOID="IT.LB.LBDTC"    OrderNumber="4" Mandatory="No"/>
      </ItemGroupDef>

      <ItemDef OID="IT.LB.LBORRES" Name="LBORRES" DataType="text" Length="20" def:Origin="Collected">
        <Description><TranslatedText xml:lang="en">Result or Finding in Original Units</TranslatedText></Description>
      </ItemDef>
      <ItemDef OID="IT.LB.LBDTC" Name="LBDTC" DataType="datetime" Length="19" def:Origin="Collected">
        <Description><TranslatedText xml:lang="en">Date/Time of Specimen Collection</TranslatedText></Description>
      </ItemDef>
      <ItemDef OID="IT.LB.LBSTNRLO" Name="LBSTNRLO" DataType="float" def:Origin="Collected">
        <Description><TranslatedText xml:lang="en">Reference Range Lower Limit-Std Units</TranslatedText></Description>
      </ItemDef>
    </MetaDataVersion>
  </Study>
</ODM>`,
  },
  {
    id: 'text-data-transfer-spec',
    title: 'Template: external data transfer specification (central lab)',
    description: 'The key sections of a transfer specification agreed with a vendor before data arrive. It is the contract used to validate each incoming file and to reconcile it.',
    lang: 'text',
    tags: ['Template', 'Data transfer', 'Vendor'],
    code: `DATA TRANSFER SPECIFICATION (v1.0) - Central Laboratory -> Sponsor
Study: DIA-301        Vendor: <Central Lab name>      Effective: 2026-03-01

1. SCOPE          Haematology, clinical chemistry, HbA1c, urinalysis, sample collection.
2. FILES          One CSV per transfer (UTF-8, comma-delimited, quoted text, header row).
                  Naming: DIA301_CENTRAL_YYYYMMDD_NN.csv    Frequency: daily at 03:00 IST; full reload on request.
3. TRANSMISSION   SFTP to sponsor transfer server (SSH key auth); PGP encryption at rest; access limited to named accounts.
4. KEYS           STUDYID; SITEID; SUBJECT (site subject number -> mapped to USUBJID by sponsor);
                  VISIT (CENTRAL_VISIT mapped to EDC VISITNUM via lookup agreed in Appendix A);
                  COLLECTION_DT (ISO 8601 date, local time at site); LBTESTCD / LBTEST (CDISC CT aligned, Appendix B).
5. UNITS & RANGES  Units fixed per test (Appendix B): HBA1C = %, GLUC = mg/dL, ...
                  Low/high reference limits supplied per result; ranges are lab- and sex/age-specific.
                  Values below/above quantitation reported as <x / >x with a qualifier column.
6. CODING         Result status: F=final, P=preliminary, C=corrected, X=cancelled (with previous value + reason).
                  Partial dates allowed only as YYYY-MM or YYYY (with a flag); no imputation by vendor.
7. CHANGE CONTROL New test, unit, codelist or layout change: written notice and revised spec version; regression file provided.
8. VALIDATION     Sponsor checks header/columns, record counts, date formats, codelist values, duplicates; rejects file with issue log.
                  Reconciliation report (EDC vs central) produced weekly: unmatched results, date mismatches, missing samples.
9. ISSUE CONTACT  Vendor data manager (named contact, escalation path, response times).
10. SIGN-OFF      Vendor DM ____________  Sponsor DM ____________  Date ________`,
  },
];
