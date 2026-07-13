# Software Requirements Specification (SRS)
## CardioAI – Intelligent Heart Disease Prediction & Clinical Decision Support System

---

## 1. Document Control & Metadata

| Field | Description |
| :--- | :--- |
| **Project Name** | CardioAI – Intelligent Heart Disease Prediction & Clinical Decision Support System |
| **Document Version** | 1.0.0 |
| **Document Owner** | Principal Systems Architect & Healthcare Domain Expert |
| **Effective Date** | July 13, 2026 |
| **Document Status** | Approved for Design (Phase 1 Complete) |
| **Security Classification** | Internal / Confidential (HIPAA Compliance Mock Draft) |

### Version History
| Version | Date | Author | Description of Changes | Status |
| :--- | :--- | :--- | :--- | :--- |
| 1.0.0 | July 13, 2026 | Arch Team | Initial generation of complete CardioAI functional & data requirements. | Approved |

---

## 2. Executive Summary
CardioAI is an enterprise-grade Clinical Decision Support System (CDSS) and predictive analytics dashboard designed to assist healthcare professionals in early detection and risk stratification of Cardiovascular Diseases (CVDs). By utilizing machine learning models trained on the combined UCI Heart Disease dataset, CardioAI analyzes clinical parameters—such as electrocardiogram (ECG) data, blood pressure, cholesterol levels, and patient demographics—to predict the likelihood of coronary artery disease.

### Need and Context
CVDs are the leading cause of mortality globally. Traditional diagnostic methods often suffer from localized access barriers, diagnostic delays, and visual/cognitive limits in interpreting complex multi-parameter data. CardioAI bridges this gap by providing:
1. A fast, browser-accessible diagnostic aid for clinicians.
2. Interactive risk-stratification dashboards.
3. Automated patient report generation (PDF).
4. A complete clinical history timeline with immutable auditing.

> [!NOTE]
> **Scope Disclaimer**: CardioAI is developed for educational, clinical research assistance, and portfolio demonstration purposes. It has not undergone FDA Class II/III medical device approval or CE marking and must not be used as a standalone diagnostic tool in clinical operations.

---

## 3. Business Problem
Cardiovascular diseases account for an estimated 17.9 million deaths annually (32% of all global deaths). The challenge of diagnosing coronary artery disease lies in its multi-factorial nature: symptoms are often silent or misattributed, and critical diagnostic assets (cardiologists, advanced cardiac imaging) are scarce in rural or low-resource settings.

Clinicians are faced with massive workloads and must quickly synthesize disparate clinical markers—such as chest pain indicators, resting electrocardiograms, exercise-induced angina parameters, and laboratory blood measurements. Cognitive overload and the lack of automated predictive systems increase the risk of delayed intervention or diagnostic errors. 

CardioAI addresses this by providing a unified web-based platform. A web interface allows for central model deployment, immediate clinical access across desktop and tablet formats, real-time collaboration between primary care physicians and remote cardiologists, and automated structured reports that speed up therapeutic decisions.

---

## 4. Problem Statement
Cardiologists and primary care practitioners lack a unified, scalable, and secure clinical decision support tool that synthesizes patient demographics, resting blood pressure, cholesterol, resting electrocardiograms, and exercise metrics to automatically predict heart disease risk. The absence of such tools contributes to diagnostic delays, lack of explanation transparency in AI findings, and clinical record fragmentation, leading to sub-optimal CVD outcomes.

---

## 5. Vision Statement
To establish CardioAI as the leading model for transparent, reliable, and compliant AI-assisted cardiac diagnostics, enabling primary care clinicians worldwide to perform rapid risk assessments and make proactive, data-driven therapeutic decisions.

---

## 6. Project Goals

### Primary Goals
* **G-001**: Build a highly accurate predictive engine (>85% target accuracy) using the combined UCI Heart Disease dataset.
* **G-002**: Create an intuitive, responsive web-based diagnostic console for clinicians and administrators.
* **G-003**: Provide clinical explanation modules illustrating the relative impact of patient attributes on predictions.

### Secondary Goals
* **G-004**: Integrate printable PDF diagnostic report exports for clinical workflows.
* **G-005**: Incorporate real-time notification warnings for critical-risk patients.
* **G-006**: Support patient self-service portals allowing individuals to view their prediction histories securely.

### Long-Term Goals
* **G-007**: Integrate with major Electronic Health Record (EHR) systems (Epic, Cerner) using FHIR standard APIs.
* **G-008**: Implement federated learning mechanisms to improve predictive accuracy without compromising private patient data.

---

## 7. Objectives

| Objective ID | Metric / KPI | Target |
| :--- | :--- | :--- |
| **OBJ-001** | Machine Learning Model Recall | &ge; 90% (Minimize false negatives) |
| **OBJ-002** | Machine Learning Model Accuracy | &ge; 85% |
| **OBJ-003** | Prediction API Response Latency | &le; 300 milliseconds |
| **OBJ-004** | Private Patient Data Separation | 100% data isolation under tenant boundaries |
| **OBJ-005** | UI Initial Load Time | &le; 2.0 seconds under standard broadband connection |
| **OBJ-006** | Clinician Decision Time Reduction | &ge; 25% reduction in reporting overhead |

---

## 8. Project Scope

### IN SCOPE
* Multi-tenant authentication and Role-Based Access Control (RBAC) for Admin, Doctor, Patient, and Viewer roles.
* Clinical parameter input console mapping all 13 clinical features of the UCI combined dataset.
* AI Decision Support model output reporting prediction likelihood, confidence score, and parameter impact breakdown.
* Patient historical records directory tracking all past predictions.
* Custom PDF report generator with medical summaries and charts.
* Real-time notifications for critical prediction updates.
* Audit logging of all clinical records access and alterations.

### OUT OF SCOPE
* Direct diagnostic hardware connections (real-time ECG streaming).
* Prescription management and checkout gateways.
* Native mobile applications (iOS/Android).
* FDA Class III medical device software certification.
* Multi-language support (English only in V1.0.0).

---

## 9. Stakeholder Analysis

| Stakeholder | Description | Role / Interest in Project |
| :--- | :--- | :--- |
| **Patients** | End receivers of clinical care | View their health trends and risk prediction history. |
| **Doctors** | Primary clinical users | Input patient metrics, evaluate prediction summaries, and export clinical report PDFs. |
| **Administrators** | System operators | Manage user accounts, verify access privileges, and monitor system health. |
| **Researchers** | Clinical research teams | Export anonymized statistics for epidemiological heart disease studies. |
| **ML Engineers** | AI development team | Train, validate, and optimize predictive model performance and updates. |
| **Developers** | Software development team | Program, compile, and maintain the frontend, backend, and API layers. |
| **QA Team** | Testing specialists | Verify compliance, security protections, API validations, and load capacity. |
| **Project Owner** | Portfolio & Business Owner | Overses development goals, timelines, and release quality. |

---

## 10. User Personas

### 1. Patient: Elena Vance
* **Age**: 58
* **Profession**: Retired Librarian
* **Goals**: Wants a clear, simple way to monitor her chronic cardiovascular risk indicators (cholesterol, blood pressure) without feeling overwhelmed by technical charts.
* **Pain Points**: Confused by dense clinical layouts; suffers from mild visual impairment; anxious about data leaks.
* **System Expectations**: Clean dashboard interfaces, simple text explanations, and secure login verification.

### 2. Doctor: Dr. Marcus Chen
* **Age**: 45
* **Profession**: Consultant Cardiologist
* **Goals**: Needs a reliable clinical dashboard to quickly evaluate risk scores and view parameter anomalies during patient rounds.
* **Pain Points**: Time-poor; struggles with administrative fatigue; highly skeptical of "black-box" AI predictions without explanation details.
* **System Expectations**: Fast predictions (<300ms), feature impact charts, clean navigation, and printable PDF report exports.

### 3. Administrator: Sarah Miller
* **Age**: 38
* **Profession**: Clinical Operations Director
* **Goals**: Needs to manage system onboarding, audit logs, and security compliance (HIPAA access logs).
* **Pain Points**: Vulnerable to audit failures; manages multiple user permissions; concerned about server performance issues.
* **System Expectations**: Robust log inspectors, simple role control tables, and reliable uptime.

---

## 11. User Roles & Permissions

| Role | Responsibilities | Permissions | Restrictions |
| :--- | :--- | :--- | :--- |
| **Admin** | System operations, logs, and account management | Manage users, view full audit logs, and modify system settings. | Cannot modify clinical prediction data or alter patient logs. |
| **Doctor** | Patient diagnosis and reporting | View all patients, input clinical parameters, trigger predictions, and generate PDFs. | Cannot alter global system settings or view system audit logs. |
| **Patient** | Self-monitoring | View their own profile, prediction history, and notification alerts. | Cannot view other patients' files, run predictions, or invite users. |
| **Viewer** | Clinical research / Audit | View read-only patient lists and anonymized data reports. | Cannot modify parameters, add patients, run predictions, or edit settings. |

---

## 12. Functional Requirements (FR)

### Module: Authentication & Access
* **FR-AUTH-001**: User Registration
  * *Description*: The system must allow users to register an account with name, email, password, and designated clinical role.
  * *Priority*: High
  * *Acceptance Criteria*: Successful registration redirects user to login; passwords must be hashed with bcrypt; role is verified by administrator.
* **FR-AUTH-002**: Multi-Tenant Sign In
  * *Description*: The system must authenticate users via email and password using JWT, injecting tenant IDs (`companyId` / clinic ID) into request headers.
  * *Priority*: Critical
  * *Acceptance Criteria*: Unauthenticated sessions are blocked; returns access token (15m expiry) and refresh token (7d expiry, HTTP-only cookie).

### Module: Patient Management
* **FR-PAT-001**: Register Patient
  * *Description*: Clinicians must be able to add patients to their database with name, age, biological sex, contact info, and medical ID.
  * *Priority*: High
  * *Acceptance Criteria*: Patients are linked to the doctor's clinic tenant; requires name and unique medical ID.
* **FR-PAT-002**: Patient Profile View (Customer 360)
  * *Description*: The system must provide a comprehensive view of patient details, historical predictions, clinical metrics, and diagnostic timelines.
  * *Priority*: High
  * *Acceptance Criteria*: All information renders in a single dashboard layout with tabs.

### Module: ML Prediction & Clinical Support
* **FR-PRED-001**: Parameter Input Console
  * *Description*: The system must render a structured input form mapping all 13 UCI features required for model ingestion.
  * *Priority*: Critical
  * *Acceptance Criteria*: Validates numeric limits (e.g., blood pressure between 50 and 250 mmHg) before prediction submission.
* **FR-PRED-002**: Prediction Execution & Output
  * *Description*: Clinicians must be able to trigger heart disease predictions returning absolute risk score (%) and target binary value.
  * *Priority*: Critical
  * *Acceptance Criteria*: Executes model in <300ms; creates an immutable prediction record in `AgentExecution` collection.
* **FR-PRED-003**: Explainability Charts
  * *Description*: Render feature importances (e.g., showing how the patient's chest pain type or ST segment oldpeak contributed to the output score).
  * *Priority*: Medium
  * *Acceptance Criteria*: Visualized using horizontal bar charts or color-coded indicators.

### Module: Reports & Exports
* **FR-REP-001**: Generate Diagnostic PDF
  * *Description*: Generates structured PDF reports detailing patient info, metric inputs, risk score, and clinical recommendations.
  * *Priority*: High
  * *Acceptance Criteria*: Saves PDF to storage folder and returns secure link; must include "CardioAI Advisory Report" footer.

---

## 13. Non-Functional Requirements (NFR)

### Performance & Latency
* **NFR-PERF-001**: Prediction computation must complete in &le; 300ms from the time of submission.
* **NFR-PERF-002**: Core dashboard views must render in &le; 2.0s over standard networks.

### Security & Privacy (HIPAA Mock-Draft)
* **NFR-SEC-001**: All Protected Health Information (PHI) must be encrypted in transit using TLS 1.3 and at rest using AES-256.
* **NFR-SEC-002**: Audit trail must log every user read or mutation action on patient clinical records.

### Availability & Reliability
* **NFR-AVAIL-001**: System must target 99.9% uptime (SLA) excluding planned maintenance windows.
* **NFR-AVAIL-002**: Graceful fallback: If MongoDB/Redis fails, the system must show a clean warning without leaking stack details.

### Accessibility (ADA compliance)
* **NFR-ACC-001**: UI layouts must achieve WCAG 2.1 Level AA conformance, supporting keyboard controls and screen reader attributes.

---

## 14. Business Rules (BR)

* **BR-001**: Access to patient diagnostic information is restricted to authenticated users matching valid role tokens.
* **BR-002**: Patients can view only their own medical history.
* **BR-003**: Doctors can only view patient profiles belonging to their clinic's tenant ID (`companyId`).
* **BR-004**: Once generated, risk prediction outputs and historical metrics are immutable.
* **BR-005**: All AI predictions are advisory only and must carry a warning label stating "AI Decision Support: Not a certified medical diagnosis."
* **BR-006**: Administrators can manage accounts and system settings but cannot access medical records or clinical metrics.
* **BR-007**: A user account must be automatically locked for 15 minutes after 5 consecutive failed login attempts.

---

## 15. Assumptions
* **ASM-001**: Users (clinicians and assistants) have a stable internet connection and modern HTML5-compliant browsers.
* **ASM-002**: The UCI Combined Heart Disease dataset is clean and sufficiently representative of general coronary artery disease indicators.
* **ASM-003**: Local host environments provide sufficient memory and processing power to run Mongoose models and prediction APIs without execution errors.

---

## 16. Constraints
* **CON-001 (Data Limit)**: The system is designed to handle up to 1,000 active patient profiles for the initial implementation.
* **CON-002 (Compliance)**: CardioAI must implement HIPAA-style access logs, even if deployed as an educational portfolio asset.
* **CON-003 (Language)**: The interface is restricted to English.

---

## 17. Risks & Mitigations

| Risk ID | Description | Impact | Probability | Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **RISK-001** | Misdiagnosis (AI False Negatives) | High | Medium | Enforce OBJ-001 (Recall &ge; 90%). Provide explicit medical advisory warnings on PDF exports. |
| **RISK-002** | PHI Leak (Data Breach) | Critical | Low | Enforce AES-256 encryption. Automatically timeout sessions after 15 minutes of inactivity. |
| **RISK-003** | Server Outage | High | Low | Deploy redundant servers and implement standard backup schedules. |
| **RISK-004** | Missing Values in UCI Dataset | Medium | High | Implement imputation algorithms during dataset preprocessing. |

---

## 18. Dataset Specification: UCI Heart Disease (Combined)

### Source
* The combined dataset incorporates data from Cleveland, Hungary, Switzerland, and the Long Beach VA databases.

### Attribute Mapping
* **`Age`**: Age in years (Numerical)
* **`Sex`**: Biological sex (Categorical: 1 = Male, 0 = Female)
* **`Chest Pain Type (cp)`**: Chest pain categories (Categorical: 1 = typical angina, 2 = atypical angina, 3 = non-anginal pain, 4 = asymptomatic)
* **`Resting Blood Pressure (trestbps)`**: Resting blood pressure in mmHg (Numerical)
* **`Cholesterol (chol)`**: Serum cholesterol in mg/dl (Numerical)
* **`Fasting Blood Sugar (fbs)`**: Fasting blood sugar > 120 mg/dl (Categorical: 1 = true, 0 = false)
* **`Resting ECG (restecg)`**: Resting electrocardiographic results (Categorical: 0 = normal, 1 = ST-T wave abnormality, 2 = left ventricular hypertrophy)
* **`Max Heart Rate (thalach)`**: Maximum heart rate achieved (Numerical)
* **`Exercise Angina (exang)`**: Exercise-induced angina (Categorical: 1 = yes, 0 = no)
* **`Oldpeak`**: ST depression induced by exercise relative to rest (Numerical)
* **`Slope`**: Slope of the peak exercise ST segment (Categorical: 1 = upsloping, 2 = flat, 3 = downsloping)
* **`ca`**: Number of major vessels colored by fluoroscopy (Numerical: 0-3)
* **`thal`**: Thalassemia type (Categorical: 3 = normal, 6 = fixed defect, 7 = reversible defect)
* **`Target`**: Diagnosis of heart disease (Binary: 1 = heart disease present, 0 = absent)

### Preprocessing Strategy
1. **Imputation**: Replace missing fields (noted as `?` or `NaN`) using median values for numerical columns and mode values for categorical columns.
2. **Standardization**: Scale numeric variables (blood pressure, cholesterol, oldpeak) to mean=0 and variance=1.
3. **Encoding**: One-hot encode categorical attributes (`cp`, `restecg`, `slope`, `thal`).

---

## 19. Success Criteria

* **SC-001**: Prediction accuracy reaches &ge; 85% on cross-validation testing.
* **SC-002**: Recall reaches &ge; 90% to avoid missing high-risk cases.
* **SC-003**: The app successfully loads and processes inputs on desktop and tablet viewport limits.
* **SC-004**: Users report high usability ratings during validation sessions.

---

## 20. Future Enhancements

1. **EMR Integration (FHIR)**: Connect directly with Epic Systems EHR profiles.
2. **Wearable Synchronization**: Fetch heart rate variation metrics from Apple Watch and Fitbit.
3. **Interactive Telehealth**: Launch video clinics directly from patient profile screens.
4. **AI Medical Chatbot**: Add general symptoms checking helper bots.
5. **Smart Prescription Alerts**: Alert doctors to pharmaceutical clashes.
6. **Multi-Language Support**: Translate views to Spanish, French, and German.
7. **Voice Assistant Dictation**: Allow doctors to transcribe checkup notes verbally.
8. **Automated Follow-ups**: Email patients automated medication check reminders.
9. **Lab System Connections**: Automatically pull cholesterol metrics from external laboratory APIs.
10. **Federated Clinical Training**: Safely train AI weights across multiple hospital servers.
11. **Appointment Scheduler**: Coordinate calendar meetings for high-risk diagnostic follow-ups.
12. **SMS Notifications**: Text warnings and alerts directly to mobile devices.
13. **Dynamic Patient Onboarding**: Self-service register kiosk interfaces.
14. **Billing Gateways**: Process insurance codes and payments.
15. **Predictive Drug Dosage**: Calculate optimal medication amounts.
16. **Offline Model Mode**: Local execution of predictions when internet is dropped.
17. **Exercise ECG Uploads**: Direct import of treadmill test PDF waveforms.
18. **Dietary Recommendations**: AI nutritional planners for high-risk patients.
19. **Family Tree Mapping**: Map genetic cardiac anomalies visually.
20. **Audit Logs Exports**: CSV compliance file creators for clinic audits.
21. **Automated SLA Monitors**: Track server memory and latency parameters.
22. **Pediatric Mode**: Adjust baseline risk tables for child patients.
23. **Clinical Trial Matcher**: Match high-risk cases to trials.
24. **DICOM Viewer Integration**: Display echocardiogram scans inline.
25. **Stress Test Calculators**: Synthesize exercise metabolic profiles.
26. **Emergency Patient Flags**: Real-time popups for sudden risk spikes.
27. **Clinician Peer Review**: Let doctors share logs to confirm diagnostics.
28. **Dynamic Consent Manager**: Let patients toggle data visibility parameters.
29. **Discharge Summary Creator**: Auto-draft exit letters.
30. **Mobile Application Port**: Full iOS and Android layouts.

---

## 21. Glossary

* **Chest Pain Type (Typical Angina)**: Cardiac chest pain due to ischemia.
* **Resting ECG**: A recording of the heart's electrical activity during rest.
* **ST Depression**: An abnormal electrocardiogram wave indicator suggesting ischemia.
* **Thalassemia**: An inherited blood disorder that limits standard oxygen transport.
* **Fluoroscopy**: An imaging technique using X-rays to obtain real-time moving images.
* **Imputation**: Filling in missing dataset fields using mathematical estimates.
* **One-Hot Encoding**: Converting categorical data variables into numerical binary vectors.

---

## 22. Acronyms

* **SRS**: Software Requirements Specification
* **SDD**: Specification-Driven Development
* **CVD**: Cardiovascular Disease
* **CDSS**: Clinical Decision Support System
* **ECG**: Electrocardiogram
* **PHI**: Protected Health Information
* **HIPAA**: Health Insurance Portability and Accountability Act
* **JWT**: JSON Web Token
* **RBAC**: Role-Based Access Control
* **KPI**: Key Performance Indicator

---

## 23. References
* **World Health Organization (WHO)**: Cardiovascular Diseases (CVDs) Fact Sheets.
* **UCI Machine Learning Repository**: Combined Heart Disease Dataset details.
* **American Heart Association (AHA)**: Clinical Guidelines for Coronary Artery Disease Detection.
* **HIPAA Security Rule Standards**: Healthcare records security guidelines (45 CFR Part 160 and Part 164).
