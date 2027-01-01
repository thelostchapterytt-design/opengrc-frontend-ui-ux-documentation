import type { BadgeVariant } from '../components/DocPrimitives';

export interface TocItem {
  number: string;
  id: string;
  title: string;
}

export const TOC_ITEMS: TocItem[] = [
  { number: '01', id: 'introduction', title: 'Introduction' },
  { number: '02', id: 'ui-design-system', title: 'UI Design System' },
  { number: '03', id: 'screens-and-modules', title: 'Screens and Modules' },
  { number: '04', id: 'main-features-and-workflows', title: 'Main Features and Workflows' },
  { number: '05', id: 'preview-roles', title: 'Preview Roles' },
  { number: '06', id: 'demo-behaviour-and-limitations', title: 'Demo Behaviour and Limitations' },
  { number: '07', id: 'production-boundary', title: 'Production Boundary' },
  { number: '08', id: 'prototype-coverage-vs-production-scope', title: 'Prototype Coverage vs. Production Scope' },
  { number: '09', id: 'production-implementation-transition', title: 'Production Implementation Transition' },
  { number: '10', id: 'pending-architecture-decisions', title: 'Pending Architecture Decisions & Dependencies' },
  { number: '11', id: 'pending-ui-review-points', title: 'Pending UI Review Points' },
];

export const COLOR_PALETTE = [
  { role: 'Canvas Background', hex: '#F4F6F5', usage: 'Page backdrop behind content cards and tables' },
  { role: 'Surface', hex: '#FFFFFF', usage: 'Cards, tables, modals, sidebar, and sticky header' },
  { role: 'Primary Text', hex: '#141F1A', usage: 'Headings, page titles, KPI values, and table emphasis' },
  { role: 'Body Text', hex: '#52615A', usage: 'Descriptions, body paragraphs, and secondary labels' },
  { role: 'Border / Hairline', hex: '#E5EAE7', usage: 'Subtle dividers between cards, rows, and layout panels' },
  { role: 'Primary Green', hex: '#118253', usage: 'Primary buttons, brand accent, links, and focus outlines' },
  { role: 'Hover Green', hex: '#0C6842', usage: 'Hover state for primary actions and active nav labels' },
  { role: 'Soft Green Tint', hex: '#ECF7F1', usage: 'Active sidebar highlights, quiet callouts, and subtle accents' },
  { role: 'Danger / Error', hex: '#B42318', usage: 'Validation errors, overdue states, and destructive warnings' },
];

export const STATUS_BADGES: { label: string; variant: BadgeVariant; meaning: string }[] = [
  { label: 'Effective', variant: 'green', meaning: 'Positive or complete states such as Active, Effective, Resolved, Approved, and Pass' },
  { label: 'In Review', variant: 'blue', meaning: 'Informational or active review states such as In Review and Under Review' },
  { label: 'Pending', variant: 'amber', meaning: 'Attention or incomplete states such as Pending, Warning, Draft Review, and Effective with Exceptions' },
  { label: 'Overdue', variant: 'red', meaning: 'High-priority or blocked states such as Overdue, Critical/High Risk, and Validation Error' },
  { label: 'Closed', variant: 'gray', meaning: 'Neutral or inactive states such as Draft, Closed, Archived, and Read-Only' },
];

export const WORKSPACE_VIEWS = [
  {
    screen: 'Dashboard',
    purpose: 'Role-aware governance overview after sign-in',
    behaviour: 'Displays KPI summaries, project progress, risk posture, priority queues, and quick-action dialogs (such as creating a project or recording a finding). Adapts automatically to the selected preview role.',
  },
  {
    screen: 'My Work',
    purpose: 'Personal workload queue for Admin, Project Manager, and Auditor',
    behaviour: 'Separates assigned control tests, pending reviews, and open review notes into clear lists with direct links to open each record. Hidden for Viewer and Business User roles.',
  },
  {
    screen: 'Projects',
    purpose: 'Compliance programs and audit engagements',
    behaviour: 'Search and filter projects, create or edit engagements, manage objectives (including soft delete), step through lifecycle stages (Active -> In Review -> Closed), review closure blockers, and inspect the History tab. Labeled Assigned Projects for Auditor and Viewer.',
  },
  {
    screen: 'My Actions',
    purpose: 'Focused workspace for Business User contributors',
    behaviour: 'Displays assigned tasks and evidence requests as the sole navigation item for Business Users. Includes a simulated Submit Evidence dialog synced with linked issues.',
  },
  {
    screen: 'Risk Register',
    purpose: 'Central inventory of organizational risks',
    behaviour: 'Filter and sort risks by project, severity, or treatment status; add new risks (where role permits); inspect details and History; and export visible risks to CSV (disabled for Viewers).',
  },
  {
    screen: 'Risk Assessment',
    purpose: 'Likelihood x Impact risk scoring matrix',
    behaviour: 'Interactive heatmap synchronized with filters and project-type rating scales. Clicking any cell reveals the matching risks, and threshold changes in Settings update severity bands immediately.',
  },
  {
    screen: 'Controls',
    purpose: 'Library of governance and security controls',
    behaviour: 'Browse controls with frequency, owner, effectiveness badges, and linked risk counts; create or edit controls (Admin and Project Manager); and review each control\'s History tab.',
  },
  {
    screen: 'Risk Control Matrix',
    purpose: 'Cross-reference mapping risks to controls',
    behaviour: 'View coverage gaps, toggle risk-control links, preview a simulated Excel import with row-level error validation, and trigger a simulated Export Excel notice.',
  },
  {
    screen: 'Control Testing',
    purpose: 'Recurring test execution and sign-off reviews',
    behaviour: 'Create single or bulk tests, fill out a per-sample testing grid (capped at 50 demo rows), record mandatory written justification when marking Effective with Exceptions, add/resolve review notes, and complete preparer/reviewer sign-offs.',
  },
  {
    screen: 'Evidence',
    purpose: 'Audit evidence repository and review preview',
    behaviour: 'Browse artifacts with status badges, check allowed file extensions (.pdf, .txt, .eml, .csv, .xlsx, .png, .jpg, .jpeg), see a 10 MB warning banner and no-OCR notice, preview local images in browser, and update review statuses. Currently hidden from Viewers.',
  },
  {
    screen: 'Data Checks',
    purpose: 'Guided 3-step CSV data-checking workflow',
    behaviour: 'Upload a CSV (up to 5 MB demo cap) or load the built-in sample dataset, review auto-mapped columns, run 6 illustrative AP/access checks, promote flagged rows into a demo Control Test, and download flagged results as CSV.',
  },
  {
    screen: 'Issues & Actions',
    purpose: 'Findings register and remediation tracking',
    behaviour: 'Create findings as Draft or publish them immediately; filter by status (including derived Overdue); open a centered detail dialog with Details and History tabs; mark reviewed; and resolve or reopen issues.',
  },
  {
    screen: 'Reports & Analytics',
    purpose: 'Scoped summaries and reporting exports',
    behaviour: 'Switch across five tabs (Executive Summary, Risk Posture, Control Testing, Evidence Readiness, Issues & Remediation), filter by project and date range, print, download live CSV per tab, or view simulated Word/Excel export notices.',
  },
  {
    screen: 'History',
    purpose: 'Organization-wide chronological activity timeline',
    behaviour: 'Filter and search recorded workspace events across modules showing actor, time, module, and change reasons. Per-record History tabs also appear on Projects, Risks, Controls, Control Tests, Issues, and Project Types.',
  },
];

export const ADMIN_VIEWS = [
  {
    screen: 'Team Management',
    purpose: 'User directory, roles, and invitations',
    behaviour: 'Search and filter team members, edit role and project assignments, switch statuses (Active, Pending, Deactivated), resend/revoke invites, and copy a simulated invitation link shown on screen.',
  },
  {
    screen: 'Project Types & Settings',
    purpose: 'Workspace configuration across five tabs',
    behaviour: 'Manage Project Types (create, edit, archive, restore; deletion guarded when in use), Risk Scales & Thresholds (live-applied across risk views), Custom Fields, Workspace Preferences, and Organization & AI Governance (UI toggles only).',
  },
];

export const ENTRY_VIEWS = [
  {
    screen: 'Sign In',
    purpose: 'Authentication entry screen preview',
    behaviour: 'Centered card with email/password inputs, visibility toggle, demo login hint, inline validation alerts, and a simulated 5-attempt / 15-minute lockout countdown with a manual reset button.',
  },
  {
    screen: 'Accept Invitation',
    purpose: 'Invited user onboarding screen',
    behaviour: 'Preview three states (Valid, Expired, and Invalid) via an inline state switcher or link state, validate matching passwords, and return to Sign In.',
  },
  {
    screen: 'Page Not Found (404)',
    purpose: 'Friendly recovery for unknown routes',
    behaviour: 'Branded 404 screen inside the workspace frame with a clear message and a button to return safely to the default home view.',
  },
];

export const ROLE_MATRIX = [
  { capability: 'Dashboard & Global Search', admin: 'Yes', pm: 'Yes', auditor: 'Yes', viewer: 'Yes', business: 'No' },
  { capability: 'My Work', admin: 'Yes', pm: 'Yes', auditor: 'Yes', viewer: 'No', business: 'No' },
  { capability: 'My Actions', admin: 'No', pm: 'No', auditor: 'No', viewer: 'No', business: 'Yes (sole view)' },
  { capability: 'Projects', admin: 'All (5)', pm: 'Assigned (4)', auditor: 'Assigned (3)', viewer: 'Assigned (3, RO)', business: 'No' },
  { capability: 'Risk Register & Assessment', admin: 'Full', pm: 'Full', auditor: 'Read-only', viewer: 'Read-only', business: 'No' },
  { capability: 'Controls', admin: 'Full', pm: 'Full', auditor: 'Read-only', viewer: 'Read-only', business: 'No' },
  { capability: 'Risk Control Matrix', admin: 'Full + Import', pm: 'Full + Import', auditor: 'Link / Unlink (preview)*', viewer: 'Read-only', business: 'No' },
  { capability: 'Control Testing', admin: 'Full', pm: 'Full', auditor: 'Create / Edit', viewer: 'Read-only', business: 'No' },
  { capability: 'Evidence', admin: 'Full', pm: 'Full', auditor: 'Review only', viewer: 'Hidden*', business: 'Hidden' },
  { capability: 'Data Checks', admin: 'Yes', pm: 'Yes', auditor: 'Yes', viewer: 'Yes', business: 'No' },
  { capability: 'Issues & Actions', admin: 'Manage (All)', pm: 'Manage (Assigned)', auditor: 'Review (Assigned)', viewer: 'Read-only', business: 'Hidden' },
  { capability: 'Reports & Analytics', admin: 'Yes + CSV', pm: 'Yes + CSV', auditor: 'Yes + CSV', viewer: 'View only*', business: 'No' },
  { capability: 'History', admin: 'Yes', pm: 'Yes', auditor: 'Yes', viewer: 'Yes', business: 'No' },
  { capability: 'Team Management & Settings', admin: 'Yes', pm: 'No', auditor: 'No', viewer: 'No', business: 'No' },
];

export const DEMO_RECORDS = [
  { type: 'Projects', count: '5', scenario: 'SOC 2, ISO 27001, Vendor Risk, GDPR, and NIST CSF engagements' },
  { type: 'Project Objectives', count: '8', scenario: 'Linked objectives across demo projects' },
  { type: 'Risks', count: '10', scenario: 'Scored against project-type risk scales' },
  { type: 'Controls', count: '10', scenario: 'Security, privacy, and operational governance controls' },
  { type: 'Control Tests', count: '11', scenario: 'Tests covering sample grids, review notes, and sign-offs' },
  { type: 'Evidence Items', count: '10', scenario: 'Artifacts awaiting or undergoing review' },
  { type: 'Issues & Actions', count: '5', scenario: 'Includes ISS-308 synced with contributor task TSK-102' },
  { type: 'Assigned Tasks', count: '3', scenario: 'Tasks visible in the Business User queue' },
  { type: 'Team Members', count: '11', scenario: 'Active, pending, and deactivated sample users' },
  { type: 'Project Types', count: '4', scenario: 'Reusable engagement templates' },
  { type: 'Custom Fields', count: '6', scenario: 'Configured field definitions shown in Settings' },
  { type: 'History Events', count: '24', scenario: 'Pre-populated timeline entries plus session changes' },
];

export const DATA_CHECKS = [
  {
    check: 'Duplicate Payments',
    behaviour: 'Flags matching vendor and invoice number, or matching vendor and amount paid within 7 days.',
    note: 'Placeholder window',
  },
  {
    check: 'Missing Vendors',
    behaviour: 'Flags rows where a sample vendor-list status column is blank or marked missing/unlisted.',
    note: 'Needs real vendor list',
  },
  {
    check: 'Same Person Entered & Approved',
    behaviour: 'Flags rows where the same name appears as both preparer and approver.',
    note: 'Name match only',
  },
  {
    check: 'Paid Before Approved',
    behaviour: 'Flags rows where the payment date falls earlier than the approval date.',
    note: 'Basic date check',
  },
  {
    check: 'Split Purchases',
    behaviour: 'Flags same-vendor, same-day payments with 2+ items each below a demo threshold (default 10,000) that add up above it.',
    note: 'Threshold unconfirmed',
  },
  {
    check: 'Leavers with Active Access',
    behaviour: 'Flags rows with a termination date where account access is still marked active, enabled, or open.',
    note: 'No HR/identity sync',
  },
];

export interface CoverageRow {
  capability: string;
  classification: string;
  badge: BadgeVariant;
  detail: string;
}

export const COVERAGE_MATRIX: CoverageRow[] = [
  {
    capability: 'Core workspace layout, visual design & navigation',
    classification: 'Implemented in React prototype',
    badge: 'green',
    detail: 'White-and-green theme, typography, tables, modals, role-aware sidebar/header preview, and 20 documented prototype views for visual review.',
  },
  {
    capability: 'Client-side workflow interactions & demo state',
    classification: 'Implemented in React prototype',
    badge: 'green',
    detail: 'Interactive filtering, risk heatmap, lifecycle blocker UI, review-note sign-off gating preview, and CSV Data Checks walkthrough using in-browser synthetic data (no backend persistence).',
  },
  {
    capability: 'Client-side CSV demo downloads',
    classification: 'Implemented in React prototype',
    badge: 'green',
    detail: 'Risk Register, Data Checks flagged rows, and Reports & Analytics tabs generate real CSV files locally from synthetic demo records.',
  },
  {
    capability: 'Sign-in, lockout countdown & invitation links',
    classification: 'Simulated in React prototype',
    badge: 'blue',
    detail: 'Preview-only credentials, 5-attempt / 15-minute lockout countdown, and copyable invite links. No sessions are created and no emails are sent.',
  },
  {
    capability: 'Word (.docx) & Excel (.xlsx) export notices',
    classification: 'Simulated in React prototype',
    badge: 'blue',
    detail: 'Buttons show preview notices only. Actual Word and Excel files are generated by the production backend.',
  },
  {
    capability: 'Excel import validation preview',
    classification: 'Simulated in React prototype',
    badge: 'blue',
    detail: 'Row-level validation UI is demonstrated with sample feedback; actual workbook parsing and template rules are backend-owned and pending contract alignment.',
  },
  {
    capability: 'Evidence image preview & 10 MB warning',
    classification: 'Simulated in React prototype',
    badge: 'blue',
    detail: 'Local browser image preview and extension allowlist messaging only. Permanent storage, content validation, malware scanning, and text extraction belong in production.',
  },
  {
    capability: 'Admin Restore',
    classification: 'Not Included in React Prototype — Required for Production',
    badge: 'amber',
    detail: 'A complete centralized Admin Restore screen is not represented in the current React prototype. It is a required production feature (not an optional future feature); its full scope, eligible record types, and restore behaviour still require confirmation.',
  },
  {
    capability: 'AI Screens and AI Run Log',
    classification: 'Not Included in Prototype — Deferred Pending AI Contracts',
    badge: 'gray',
    detail: 'AI Not Set Up, AI Unavailable, AI Drafter, Evidence Checker, Auditor-only Action Checker, Similar Issues, and AI Run Log are not included in the React prototype and remain deferred pending confirmed AI contracts from Rehan. This is distinct from the required Admin Restore functionality.',
  },
  {
    capability: 'Server-side authorization, persistence & background jobs',
    classification: 'Production backend responsibility',
    badge: 'gray',
    detail: 'Django Models, migrations, PostgreSQL with pgvector, django-q2 tasks, role enforcement (including strict Business User /my-actions/ URL restriction and cross-organization HTTP 404), rule execution for the six Data Checks, Word/Excel generation, and AI orchestration.',
  },
  {
    capability: 'Project Types backend status, /admin/ routes, G-06, G-12 & G-14',
    classification: 'Pending confirmation',
    badge: 'amber',
    detail: 'KAN-66 routing, Project Types implementation verification, Excel template columns, AI contracts, Viewer Evidence/CSV rules, custom fields in Add Risk/Control, and multiple remediation actions remain open.',
  },
];

export const OUTSTANDING_AREAS = [
  {
    code: 'A',
    title: 'Admin Restore',
    status: 'Not Included in Prototype — Required for Production',
    variant: 'amber' as BadgeVariant,
    body: 'A complete, centralized Admin Restore screen for soft-deleted records is not represented in the current React prototype (only localized restore/soft-delete previews appear in Project Types & Settings and project objectives). Admin Restore is a required production feature—not an optional future feature—and its full scope, eligible record types, and restore behaviour still require confirmation before production implementation.',
  },
  {
    code: 'B',
    title: 'Django /admin/ Namespace Conflict',
    status: 'Pending Confirmation (KAN-66)',
    variant: 'amber' as BadgeVariant,
    body: 'Target architecture paths /admin/users/, /admin/project-types/, and /admin/restore/ (along with creating and editing project types under /admin/project-types/) conflict with Django\'s built-in /admin/ site namespace. Final replacement routes are pending team confirmation under KAN-66, and this document intentionally does not propose or invent final replacement URLs.',
  },
  {
    code: 'C',
    title: 'Project Types',
    status: 'Verification Required',
    variant: 'amber' as BadgeVariant,
    body: 'The React prototype previews a five-tab Project Types & Settings screen, including create, edit, archive, restore, rating scales, custom fields, and preview controls. In the production target, Frontend Architecture v2.4.2 notes that project types are currently reported as loaded through environment variables, and whether a full create/edit/archive management workflow already exists requires repository verification before implementation begins.',
  },
  {
    code: 'D',
    title: 'AI Screens (G-06)',
    status: 'Deferred Pending AI Contracts',
    variant: 'gray' as BadgeVariant,
    body: 'Future AI experiences are intentionally held pending confirmed AI contracts from Rehan. Target scope covers AI Not Set Up, AI Unavailable (with retry), AI Drafter (with tick-box selection), Evidence Checker (with progress bar, cell/batch Accept, "Can\'t tell" / "Unsupported" outcomes, and truncation warnings), Auditor-only Action Checker, Similar Issues, and AI Run Log (read-only for Viewers on assigned projects, showing who ran what only). None of these screens are implemented in the React prototype; only UI governance placeholder toggles appear in Project Types & Settings. Target design rules remain fixed: all AI outputs are rendered strictly as plain text (never raw HTML), never auto-saved, governed by human Accept / Edit / Discard controls, and labeled "AI-drafted, accepted by [person\'s name]" when accepted.',
  },
  {
    code: 'E',
    title: 'Viewer Evidence and Custom Fields (G-14)',
    status: 'Pending Stakeholder Decision',
    variant: 'amber' as BadgeVariant,
    body: 'G-14 remains held pending stakeholder confirmation. Two UI permissions and form questions remain unresolved: whether Viewers should have read-only Evidence visibility and CSV export access (currently hidden/disabled in the React prototype), and whether custom fields should appear inside the Add Risk and Add Control forms.',
  },
  {
    code: 'F',
    title: 'Remediation Actions (G-12)',
    status: 'Pending Confirmation',
    variant: 'amber' as BadgeVariant,
    body: 'Whether each issue should support multiple independent remediation actions instead of a single action requires schema and behaviour confirmation (G-12). No data model or finalized multi-action UI behaviour is defined in this document.',
  },
  {
    code: 'G',
    title: 'Word / Excel Exports',
    status: 'Simulated Preview vs. Backend File',
    variant: 'blue' as BadgeVariant,
    body: 'Word (.docx full audit report) and Excel (.xlsx Risk Control Matrix and issues/actions workbook) buttons in the React prototype display simulated preview notices only. In production, generating the actual .docx and .xlsx files is a backend responsibility, while the frontend provides the export triggers and file downloads. Separately, the React prototype\'s CSV exports (Risk Register, Data Checks flagged results, and Reports & Analytics tabs) already generate real local CSV downloads from synthetic demo data.',
  },
  {
    code: 'H',
    title: 'Excel Import',
    status: 'Pending Coordination',
    variant: 'amber' as BadgeVariant,
    body: 'While the prototype demonstrates the visual concept of row-level validation errors and all-or-nothing import feedback, the exact downloadable Excel template columns and backend validation contract remain subject to team coordination. No finalized workbook schema is defined here.',
  },
  {
    code: 'I',
    title: 'History',
    status: 'Partial Prototype Coverage',
    variant: 'blue' as BadgeVariant,
    body: 'The React prototype includes an organization-wide History view and per-record History tabs on Projects, Risks, Controls, Control Tests, Issues, and Project Types using in-browser synthetic entries. Full production scope requires persistent organization-wide History alongside per-record History tabs across every record—specifically projects, objectives, risks, controls, tests, issues, actions, and project types—capturing chronological field changes, written status reasons, and restore events.',
  },
];

export const TRANSITION_PHASES = [
  {
    phase: 'Phase 1: Foundation',
    scope: 'Sign-in with 5 failed attempts in 15 minutes / 15-minute lockout, Admin user management with on-screen invitation links and local test inbox emails, and Project Types (configurable labels/terminology, impact and likelihood rating scales, testing rounds, custom fields, issue severity labels, and preview—subject to verification of existing implementation).',
    note: 'Proposed milestone order',
  },
  {
    phase: 'Phase 2: Core Audit Workflow',
    scope: 'Complete non-AI audit lifecycle: dashboards, Global Search, My Work, My Actions (sole Business User page and URL), Admin Restore for deleted records (required production feature), Projects (one-step forward, backward with written reason, closure checks, read-only closed state, manager reopening with written reason), Planning & Risk Control Matrix (plus Excel export), all-or-nothing Excel import, Control Testing (bulk tests for key controls, frequency defaults, samples grid, review-note sign-off gating, post-sign-off clearing, Effective-with-exceptions justification, content-checked 10 MB evidence upload with PDF/TXT/EML/CSV text extraction and no OCR), six CSV Data Checks, Org & Project Issues, History tabs on every record, and Word/Excel exports.',
    note: 'Proposed milestone order',
  },
  {
    phase: 'Phase 3: AI Screens & Features',
    scope: 'AI Not Set Up, AI Unavailable with retry, plain-text AI outputs using project-type labels, Accept / Edit / Discard controls with attribution, Drafter\'s tick-box list, Evidence Checker (Check All progress bar, cell/batch Accept, Can\'t tell / Unsupported states, truncation warnings), Auditor-only Action Checker, Similar Issues panel, and AI Run Log (Viewer read-only assigned-project view showing who ran what only).',
    note: 'Dependent on confirmed AI contracts',
  },
];

export const PENDING_DECISIONS = [
  {
    topic: 'KAN-66 /admin/ route resolution',
    summary: 'Confirm final replacement routing with the backend team for user management, project types, and restore views that conflict with Django\'s built-in /admin/ namespace.',
    owner: 'Team confirmation',
  },
  {
    topic: 'Project Types implementation & configuration verification',
    summary: 'Verify what already exists in the production repository (currently reported as loaded from environment variables) and confirm remaining scope for full create, edit, and archive management.',
    owner: 'Team verification',
  },
  {
    topic: 'Excel import template & validation contract',
    summary: 'Confirm exact workbook columns, accepted values, and row-level validation feedback format for all-or-nothing planning imports.',
    owner: 'Frontend & backend',
  },
  {
    topic: 'AI contracts & expected UI behaviour (Rehan)',
    summary: 'Confirm contracts for plain-text drafting, Evidence Checker truncation metadata, Auditor-only Action Checker, Similar Issues, and AI Run Log responses before Phase 3 begins.',
    owner: 'Rehan & team',
  },
  {
    topic: 'Local test inbox & environment configuration',
    summary: 'Confirm local test inbox setup, environment configuration, and deployment parameters (no production email delivery or real data).',
    owner: 'Sodiq & team',
  },
  {
    topic: 'Remediation action structure',
    summary: 'Confirm whether issues support multiple independent remediation actions or a single action so data structure and UI flows stay aligned.',
    owner: 'Stakeholders & backend',
  },
  {
    topic: 'Shared Django template & view integration points',
    summary: 'Coordinate file placement and integration points between frontend templates/HTMX partials and backend Django views before modifying shared files.',
    owner: 'Harshal & Ravi',
  },
];

export const UI_REVIEW_POINTS: { topic: string; question: string; state: string; variant: BadgeVariant }[] = [
  {
    topic: 'Overall Visual Sign-Off',
    question: 'Confirm the white-and-green styling, labels, modal layouts, and responsive behavior across key flows.',
    state: 'Pending Review',
    variant: 'amber',
  },
  {
    topic: 'Viewer Evidence & CSV Export',
    question: 'Confirm whether Viewers should see read-only Evidence items and export CSV reports (currently hidden/disabled in the prototype).',
    state: 'Needs Decision',
    variant: 'amber',
  },
  {
    topic: 'Auditor Matrix Editing',
    question: 'Auditors can link/unlink mappings in the current prototype for preview purposes. Final production permissions remain subject to stakeholder confirmation (edit mappings vs. read-only access).',
    state: 'Needs Decision',
    variant: 'amber',
  },
  {
    topic: 'Custom Fields in Modals',
    question: 'Confirm whether custom fields should appear inside the Add Risk and Add Control forms (currently shown in Projects).',
    state: 'Needs Decision',
    variant: 'amber',
  },
  {
    topic: 'Key Control & Sample Sizes',
    question: 'Confirm how Key Controls are flagged and what default sample sizes should apply to each control frequency during Control Testing.',
    state: 'Needs Decision',
    variant: 'amber',
  },
  {
    topic: 'Final Data Checks Rules',
    question: 'Confirm the real column formats, vendor matching method, and thresholds (such as the split-purchase approval limit).',
    state: 'Needs Decision',
    variant: 'amber',
  },
  {
    topic: 'Multiple Remediation Actions',
    question: 'Confirm whether each issue should support multiple independent remediation actions instead of a single action.',
    state: 'Needs Decision',
    variant: 'amber',
  },
  {
    topic: 'Future AI Screens',
    question: 'Confirm which AI helper experiences (such as drafting, evidence checks, action checks, and run logs) belong in upcoming designs.',
    state: 'Not Designed',
    variant: 'gray',
  },
];
