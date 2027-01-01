/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExternalLink, Printer, ShieldCheck } from 'lucide-react';
import {
  Callout,
  DocTable,
  InlineCode,
  SectionHeader,
  StatusTag,
  SubHeading,
  Td,
} from './components/DocPrimitives';
import {
  ADMIN_VIEWS,
  COLOR_PALETTE,
  COVERAGE_MATRIX,
  DATA_CHECKS,
  DEMO_RECORDS,
  ENTRY_VIEWS,
  OUTSTANDING_AREAS,
  PENDING_DECISIONS,
  ROLE_MATRIX,
  STATUS_BADGES,
  TOC_ITEMS,
  TRANSITION_PHASES,
  UI_REVIEW_POINTS,
  WORKSPACE_VIEWS,
} from './data/docData';

const PROTOTYPE_URL = 'https://opengrc-ui-prototype-design-ui.vercel.app/';

export default function App() {
  const handlePrint = () => {
    window.print();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F4F6F5] text-[#52615A]">
      {/* Sticky Minimal Document Header */}
      <header className="no-print sticky top-0 z-20 border-b border-[#DCE3DF] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1040px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#118253] text-white"
                aria-hidden="true"
              >
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.25} />
              </span>
              <span className="text-[14px] font-bold tracking-[-0.01em] text-[#141F1A]">
                OpenGRC
              </span>
            </div>
            <span className="hidden h-4 w-px bg-[#D5DDD8] sm:inline-block" aria-hidden="true" />
            <span className="hidden truncate text-[13px] font-normal text-[#4A5952] sm:inline">
              Frontend UI/UX Documentation
            </span>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[6px] border border-[#CFDAD3] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#141F1A] transition-colors hover:border-[#118253] hover:bg-[#ECF7F1] hover:text-[#0C6842] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#118253]"
          >
            <Printer className="h-3.5 w-3.5 text-[#52615A]" aria-hidden="true" />
            Print / Save as PDF
          </button>
        </div>
      </header>

      {/* Main Single-Column Editorial Sheet */}
      <main className="mx-auto max-w-[1040px] px-4 py-6 sm:px-6 sm:py-10 print:max-w-none print:p-0">
        <article className="print-sheet rounded-[8px] border border-[#DCE3DF] bg-white px-5 py-7 sm:px-10 sm:py-11 lg:px-12 lg:py-12">
          {/* Document Cover Header */}
          <header>
            <h1 className="text-[23px] font-bold leading-[1.2] tracking-[-0.025em] text-[#141F1A] sm:text-[26px] md:whitespace-nowrap md:text-[30px] lg:text-[32px]">
              OpenGRC – Frontend UI/UX Documentation
            </h1>
            <p className="mt-4 max-w-[68ch] text-[15.5px] leading-[1.7] text-[#4A5952] sm:text-[16px]">
              A concise guide to the interactive OpenGRC frontend UI prototype for stakeholders and
              team members. It outlines the visual design system, the 20 documented prototype views,
              core user workflows, preview roles, demo behaviour, production scope coverage, the
              approved Django 5.2 transition plan, pending decisions, and open UI review points.
            </p>

            {/* Metadata Strip */}
            <dl className="mt-7 grid grid-cols-1 gap-x-10 gap-y-4 border-t border-[#E0E7E3] pt-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.075em] text-[#5D6C64]">
                  Version
                </dt>
                <dd className="mt-1 text-[14px] font-semibold text-[#141F1A]">v1.0.0</dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.075em] text-[#5D6C64]">
                  Prepared
                </dt>
                <dd className="mt-1 text-[14px] font-semibold text-[#141F1A]">
                  31 December 2026
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.075em] text-[#5D6C64]">
                  Status
                </dt>
                <dd className="mt-1">
                  <StatusTag variant="amber" mono>
                    Draft — Pending Review
                  </StatusTag>
                </dd>
              </div>
              <div className="border-t border-[#EDF1EE] pt-4 sm:col-span-3">
                <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.075em] text-[#5D6C64]">
                  Live Prototype
                </dt>
                <dd className="mt-1 text-[14px]">
                  <a
                    href={PROTOTYPE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 break-all font-semibold text-[#118253] underline decoration-[#118253]/40 underline-offset-2 transition-colors hover:text-[#0C6842] hover:decoration-[#0C6842]"
                  >
                    <span>opengrc-ui-prototype-design-ui.vercel.app</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 no-print" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-7 h-[2px] w-full bg-[#141F1A]" />
          </header>

          {/* Table of Contents */}
          <nav aria-label="Document contents" className="mt-8 pb-9">
            <div className="mb-3.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#5D6C64]">
              Contents
            </div>
            <ol className="grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-baseline gap-2.5 rounded-[4px] py-0.5 text-[14px] text-[#141F1A] transition-colors hover:text-[#118253]"
                  >
                    <span className="font-mono text-[11.5px] font-medium text-[#118253]">
                      {item.number}
                    </span>
                    <span className="group-hover:underline group-hover:underline-offset-2">
                      {item.title}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Document Body */}
          <div className="space-y-12">
            {/* SECTION 01: Introduction */}
            <div>
              <SectionHeader
                id="introduction"
                number="01"
                title="Introduction"
                lead={
                  <>
                    <strong className="font-semibold text-[#141F1A]">OpenGRC</strong> is an
                    enterprise Governance, Risk, and Compliance (GRC) product designed to help
                    organizations manage compliance programs, risk registers, control libraries,
                    risk–control mappings, control testing, audit evidence, data checks, remediation
                    issues, reporting, and activity history in one unified workspace.
                  </>
                }
              />
              <div className="mt-4 max-w-[70ch] space-y-3.5 text-[15px] leading-[1.72] text-[#4A5952] sm:text-[16px]">
                <p>
                  This documentation distinguishes between two separate deliverables: the current
                  interactive React prototype (strictly for UI/UX review and demonstration) and the
                  approved production frontend architecture (
                  <strong className="font-semibold text-[#141F1A]">
                    Django 5.2, Django Templates, HTMX, and Bootstrap 5
                  </strong>
                  , with no JavaScript build step, per Frontend Architecture v2.4.2). The React
                  prototype serves as a visual and workflow reference before production
                  implementation begins—it is not the production application and will not simply be
                  converted or deployed as production.
                </p>
                <p className="pt-1 font-semibold text-[#141F1A]">
                  What the team can review in this React prototype:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    The white-and-green visual identity, typography, spacing, and responsive layout.
                  </li>
                  <li>
                    Navigation structure across workspace modules, administration screens, sign-in,
                    and invitation flows.
                  </li>
                  <li>
                    How key GRC workflows behave step by step (project closure checks, control
                    testing sign-offs, data check exceptions, and draft-to-published issues).
                  </li>
                  <li>
                    How the interface adapts across five preview roles using realistic synthetic
                    demo records.
                  </li>
                </ul>
              </div>
            </div>

            {/* SECTION 02: UI Design System */}
            <div>
              <SectionHeader
                id="ui-design-system"
                number="02"
                title="UI Design System"
                lead={
                  <>
                    OpenGRC uses a calm, high-clarity{' '}
                    <strong className="font-semibold text-[#141F1A]">
                      white-and-green visual identity
                    </strong>{' '}
                    tailored for data-rich compliance work. Soft gray-green backgrounds frame clean
                    white surfaces, subtle borders organize information without clutter, and green
                    accents highlight primary actions and active navigation.
                  </>
                }
              />

              <SubHeading>2.1 Main Color Palette</SubHeading>
              <DocTable headers={['Role', 'Color', 'Where It Is Used']}>
                {COLOR_PALETTE.map((item) => (
                  <tr key={item.role}>
                    <Td strong className="sm:whitespace-nowrap">
                      {item.role}
                    </Td>
                    <Td className="sm:whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="inline-block h-3 w-3 rounded-[2px] border border-[#CFD8D2]"
                          style={{ backgroundColor: item.hex }}
                          aria-hidden="true"
                        />
                        <InlineCode>{item.hex}</InlineCode>
                      </span>
                    </Td>
                    <Td>{item.usage}</Td>
                  </tr>
                ))}
              </DocTable>

              <SubHeading>2.2 Status Badges</SubHeading>
              <p className="mb-3 max-w-[70ch] text-[15px] leading-[1.68] text-[#4A5952] sm:text-[15.5px]">
                Compact status badges make record states easy to scan across lists, matrices, and
                detail dialogs:
              </p>
              <DocTable headers={['Badge Example', 'Meaning / Typical States']}>
                {STATUS_BADGES.map((badge) => (
                  <tr key={badge.label}>
                    <Td className="w-[155px] whitespace-nowrap">
                      <StatusTag variant={badge.variant} mono>
                        {badge.label}
                      </StatusTag>
                    </Td>
                    <Td>{badge.meaning}</Td>
                  </tr>
                ))}
              </DocTable>

              <SubHeading>2.3 Typography</SubHeading>
              <ul className="max-w-[70ch] list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-[#4A5952] sm:text-[15.5px]">
                <li>
                  <strong className="font-semibold text-[#141F1A]">Headings &amp; Body Text:</strong>{' '}
                  <InlineCode>Plus Jakarta Sans</InlineCode> provides clean, modern legibility
                  across dashboard cards, forms, tables, and navigation labels.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Identifiers &amp; Codes:</strong>{' '}
                  <InlineCode>JetBrains Mono</InlineCode> keeps record IDs (such as{' '}
                  <InlineCode>PRJ-201</InlineCode>, <InlineCode>RSK-101</InlineCode>,{' '}
                  <InlineCode>EVD-801</InlineCode>, and <InlineCode>ISS-308</InlineCode>) neatly
                  aligned for fast scanning.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Hierarchy:</strong> Bold dark
                  titles establish each screen&apos;s context, muted gray captions support secondary
                  metadata, and consistent sizing differentiates table headers, body rows, and form
                  labels.
                </li>
              </ul>

              <SubHeading>2.4 Core Components &amp; Application Layout</SubHeading>
              <ul className="max-w-[70ch] list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-[#4A5952] sm:text-[15.5px]">
                <li>
                  <strong className="font-semibold text-[#141F1A]">Buttons:</strong> Solid primary
                  green buttons for main actions (create, publish, save), soft-bordered neutral
                  buttons for secondary actions (cancel, filter, export), and subtle mint highlights
                  for key workspace CTAs.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Cards &amp; Summary Strips:</strong>{' '}
                  Rounded white surfaces with thin hairline borders display KPI metrics, charts, and
                  grouped workspace sections without heavy drop shadows.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Tables &amp; Filters:</strong>{' '}
                  Compact filter toolbars sit above crisp, aligned tables that scroll horizontally
                  on smaller screens so columns never break awkwardly.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Forms &amp; Modals:</strong>{' '}
                  Centered scrollable dialogs with clear field labels, inline validation messages,
                  visible focus outlines, and Escape-key dismissal.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Sidebar &amp; Header Shell:</strong>{' '}
                  A collapsible left sidebar organizes workspace and administration links (switching
                  to a slide-over drawer on mobile). A sticky top header shows the current
                  breadcrumb path, global search, and the preview role switcher.
                </li>
              </ul>
            </div>

            {/* SECTION 03: Screens and Modules */}
            <div>
              <SectionHeader
                id="screens-and-modules"
                number="03"
                title="Screens and Modules"
                lead={
                  <>
                    The React prototype includes{' '}
                    <strong className="font-semibold text-[#141F1A]">
                      20 currently documented prototype views
                    </strong>{' '}
                    across four groups: 14 workspace modules, 2 administration screens, 3
                    entry/fallback pages, and Global Search. All tables adapt to smaller screens
                    with horizontal scrolling, and dialogs remain within the viewport height.
                  </>
                }
              />

              <Callout title="Scope Clarification — Prototype Views vs. Production Target">
                The 20 views listed below represent the{' '}
                <strong className="font-semibold text-[#141F1A]">
                  currently documented React prototype views
                </strong>{' '}
                only. Additional production target screens and features from Frontend Architecture
                v2.4.2—including a centralized <strong className="font-semibold text-[#141F1A]">Admin Restore</strong>{' '}
                screen (required for production), the{' '}
                <strong className="font-semibold text-[#141F1A]">AI Run Log</strong>, and deferred
                AI screens (AI Not Set Up, AI Unavailable, AI Drafter, Evidence Checker,
                Auditor-only Action Checker, and Similar Issues)—are{' '}
                <strong className="font-semibold text-[#141F1A]">
                  not included in the React prototype
                </strong>
                . See Section 08 for full coverage details.
              </Callout>

              <SubHeading>3.1 Workspace Views (14)</SubHeading>
              <DocTable headers={['Screen', 'Purpose', 'Key Visible Interactions & UI Behaviour']}>
                {WORKSPACE_VIEWS.map((view) => (
                  <tr key={view.screen}>
                    <Td strong className="w-[165px]">
                      {view.screen}
                    </Td>
                    <Td className="w-[195px]">{view.purpose}</Td>
                    <Td>{view.behaviour}</Td>
                  </tr>
                ))}
              </DocTable>

              <SubHeading>3.2 Administration Views (2 — Admin Only)</SubHeading>
              <DocTable headers={['Screen', 'Purpose', 'Key Visible Interactions & UI Behaviour']}>
                {ADMIN_VIEWS.map((view) => (
                  <tr key={view.screen}>
                    <Td strong className="w-[165px]">
                      {view.screen}
                    </Td>
                    <Td className="w-[195px]">{view.purpose}</Td>
                    <Td>{view.behaviour}</Td>
                  </tr>
                ))}
              </DocTable>

              <SubHeading>3.3 Entry &amp; Fallback Views (3)</SubHeading>
              <DocTable headers={['Screen', 'Purpose', 'Key Visible Interactions & UI Behaviour']}>
                {ENTRY_VIEWS.map((view) => (
                  <tr key={view.screen}>
                    <Td strong className="w-[165px]">
                      {view.screen}
                    </Td>
                    <Td className="w-[195px]">{view.purpose}</Td>
                    <Td>{view.behaviour}</Td>
                  </tr>
                ))}
              </DocTable>

              <SubHeading>3.4 Global Search (1)</SubHeading>
              <DocTable headers={['Screen', 'Purpose', 'Key Visible Interactions & UI Behaviour']}>
                <tr>
                  <Td strong className="w-[165px]">
                    Global Search
                  </Td>
                  <Td className="w-[195px]">Cross-module search launched from the header</Td>
                  <Td>
                    Displays grouped results with category tabs, match counts, loading states, and
                    empty states scoped to the active preview role. Hidden for Business Users.
                  </Td>
                </tr>
              </DocTable>
            </div>

            {/* SECTION 04: Main Features and Workflows */}
            <div>
              <SectionHeader
                id="main-features-and-workflows"
                number="04"
                title="Main Features and Workflows"
                lead="Beyond individual screens, the prototype connects modules together so reviewers can walk through realistic day-to-day compliance operations."
              />

              <SubHeading>4.1 Feature Overview by Area</SubHeading>
              <DocTable headers={['Area', 'Key Capabilities Demonstrated']}>
                <tr>
                  <Td strong className="w-[195px]">
                    Project Lifecycle &amp; Closure
                  </Td>
                  <Td>
                    Linear status progression (<em>Active → In Review → Closed</em>), mandatory
                    written reason when moving backward or reopening, automatic closure blocker
                    checks (unreviewed tests and draft issues), and read-only closed projects.
                  </Td>
                </tr>
                <tr>
                  <Td strong>Risk Register &amp; Assessment</Td>
                  <Td>
                    Dynamic risk severity bands driven by Project Type scales, synchronized
                    Likelihood × Impact heatmap filtering, treatment tracking, and CSV export.
                  </Td>
                </tr>
                <tr>
                  <Td strong>Risk Control Matrix</Td>
                  <Td>
                    Interactive link/unlink grid highlighting coverage gaps, simulated Excel
                    template validation (accepting all rows only when zero errors exist), and
                    simulated Excel export feedback.
                  </Td>
                </tr>
                <tr>
                  <Td strong>Control Testing</Td>
                  <Td>
                    Single and bulk test creation, per-sample grid (50-row demo cap), written
                    justification required for <em>Effective with Exceptions</em> (minimum 8
                    characters), post-publish edit reason prompts, and sign-off gating when review
                    notes are open.
                  </Td>
                </tr>
                <tr>
                  <Td strong>Evidence Management</Td>
                  <Td>
                    File-type allowlist check, 10 MB warning banner, local browser image preview,
                    clear no-OCR notice, and status transitions during review.
                  </Td>
                </tr>
                <tr>
                  <Td strong>Data Checks</Td>
                  <Td>
                    Three-step upload → column mapping → results flow, downloadable CSV template,
                    built-in synthetic AP/access dataset, six illustrative checks, promotion to
                    Control Test samples, and CSV export of flagged rows.
                  </Td>
                </tr>
                <tr>
                  <Td strong>Issues &amp; Actions</Td>
                  <Td>
                    <em>Draft</em>, <em>Open</em>, derived <em>Overdue</em>, and <em>Resolved</em>{' '}
                    states; inline publishing; closure-blocker integration; Auditor review step; and
                    live status sync between sample issue <InlineCode>ISS-308</InlineCode> and
                    Business User task <InlineCode>TSK-102</InlineCode>.
                  </Td>
                </tr>
                <tr>
                  <Td strong>Reports &amp; Analytics</Td>
                  <Td>
                    Five reporting tabs with project/date filters, print view, live CSV downloads
                    per tab, and simulated preview notices for Word (<InlineCode>.docx</InlineCode>)
                    and Excel (<InlineCode>.xlsx</InlineCode>) exports.
                  </Td>
                </tr>
                <tr>
                  <Td strong>Team Management &amp; Project Types &amp; Settings</Td>
                  <Td>
                    Member directory with role/project editing and simulated invite links; five
                    settings tabs controlling Project Types, live Risk Scales, Custom Fields,
                    Workspace Preferences, and UI-only AI Governance placeholder toggles.
                  </Td>
                </tr>
              </DocTable>

              <SubHeading>4.2 Four End-to-End User Workflows</SubHeading>
              <div className="space-y-3.5">
                <div className="print-avoid-break rounded-[6px] border border-[#D7ECE0] bg-[#F5FBF8] px-4 py-4 text-[14px] leading-[1.68] sm:px-5 sm:text-[14.5px]">
                  <p className="font-semibold text-[#141F1A]">1. Project Closure Gate</p>
                  <p className="mt-1">
                    Open an <em>Active</em> project → move it to <em>In Review</em> → try to close
                    it → see the blocker alert if unreviewed control tests or <em>Draft</em> issues
                    remain → resolve or publish those blockers → close the project (becomes
                    read-only) → reopen back to <em>In Review</em> only after entering a written
                    reason.
                  </p>
                </div>

                <div className="print-avoid-break rounded-[6px] border border-[#D7ECE0] bg-[#F5FBF8] px-4 py-4 text-[14px] leading-[1.68] sm:px-5 sm:text-[14.5px]">
                  <p className="font-semibold text-[#141F1A]">
                    2. Data Check Exception to Control Test
                  </p>
                  <p className="mt-1">
                    Open <strong className="font-semibold text-[#141F1A]">Data Checks</strong> →
                    load the built-in sample CSV (or upload your own up to 5 MB) → confirm the
                    auto-mapped columns → run the six illustrative checks → select flagged rows →
                    click <strong className="font-semibold text-[#141F1A]">Promote</strong> to
                    assign them to a Control Test → export the flagged findings as CSV.
                  </p>
                </div>

                <div className="print-avoid-break rounded-[6px] border border-[#D7ECE0] bg-[#F5FBF8] px-4 py-4 text-[14px] leading-[1.68] sm:px-5 sm:text-[14.5px]">
                  <p className="font-semibold text-[#141F1A]">3. Draft Issue Lifecycle</p>
                  <p className="mt-1">
                    Create a finding using <em>Save as Draft</em> → confirm it appears as a project
                    closure blocker → publish it inline or from its detail dialog → switch to{' '}
                    <strong className="font-semibold text-[#141F1A]">Auditor</strong> to click{' '}
                    <em>Mark Reviewed</em> → resolve the issue (updating{' '}
                    <InlineCode>TSK-102</InlineCode> automatically when editing{' '}
                    <InlineCode>ISS-308</InlineCode>) or reopen it.
                  </p>
                </div>

                <div className="print-avoid-break rounded-[6px] border border-[#D7ECE0] bg-[#F5FBF8] px-4 py-4 text-[14px] leading-[1.68] sm:px-5 sm:text-[14.5px]">
                  <p className="font-semibold text-[#141F1A]">4. Control Test Sign-Off Gating</p>
                  <p className="mt-1">
                    Create or open a control test → populate sample rows → add an open review note →
                    confirm sign-off is blocked while the note remains open → resolve the note →
                    sign off → edit the test details to see the sign-off clearing notice and
                    post-publish edit reason prompt.
                  </p>
                </div>
              </div>
            </div>

            {/* SECTION 05: Preview Roles */}
            <div>
              <SectionHeader
                id="preview-roles"
                number="05"
                title="Preview Roles"
                lead={
                  <>
                    Use the profile menu in the top header to switch between{' '}
                    <strong className="font-semibold text-[#141F1A]">five preview roles</strong> and
                    see how navigation, project scope, and actions adjust for different users.
                  </>
                }
              />

              <Callout title="Important Security Note" tone="amber">
                Preview roles exist solely to demonstrate the user interface during prototype
                review. Switching roles, hiding navigation links, and disabling buttons do{' '}
                <strong className="font-semibold text-[#7A4900]">not</strong> provide real
                security. Production access control, organization isolation, cross-organization HTTP
                404 handling, and strict URL restriction for Business Users outside My Actions must
                be enforced on the server.
              </Callout>

              <SubHeading>5.1 Role Summaries</SubHeading>
              <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-[14px] leading-[1.68]">
                <li>
                  <strong className="font-semibold text-[#141F1A]">Admin:</strong> Full visibility
                  across all 5 demo projects, all 14 workspace modules, Global Search, Team
                  Management, and Project Types &amp; Settings.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Project Manager:</strong>{' '}
                  Manages 4 assigned projects and all workspace modules (including creating/editing
                  records and imports), without access to Administration screens.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Auditor:</strong> Reviews 3
                  assigned projects (labeled <em>Assigned Projects</em>). Can create/edit control
                  tests, review evidence and issues, and export CSVs, but cannot manage projects,
                  create risks/controls, upload evidence, or open Administration. (
                  <em>
                    Auditors can link/unlink mappings in the current prototype for preview purposes.
                    Final production permissions remain subject to stakeholder confirmation.
                  </em>
                  )
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Viewer:</strong> Read-only
                  access to 3 assigned projects for high-level monitoring. <em>My Work</em>,{' '}
                  <em>Evidence</em>, <em>My Actions</em>, Administration, and CSV exports are
                  currently hidden or disabled. (
                  <em>Viewer Evidence and CSV export rules are pending review.</em>)
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Business User:</strong> Focused
                  contributor experience showing only <strong className="font-semibold text-[#141F1A]">My Actions</strong>{' '}
                  in the navigation (with Global Search hidden). Allows viewing assigned tasks and
                  submitting demo evidence updates.
                </li>
              </ul>

              <SubHeading>5.2 Role Comparison Matrix</SubHeading>
              <DocTable
                compact
                headers={['Module / Capability', 'Admin', 'Project Mgr', 'Auditor', 'Viewer', 'Business User']}
              >
                {ROLE_MATRIX.map((row) => (
                  <tr key={row.capability}>
                    <Td strong className="w-[24%]">
                      {row.capability}
                    </Td>
                    <Td className="w-[14%]">{row.admin}</Td>
                    <Td className="w-[17%]">{row.pm}</Td>
                    <Td className="w-[16%]">{row.auditor}</Td>
                    <Td className="w-[14%]">{row.viewer}</Td>
                    <Td
                      className={`w-[15%] ${
                        row.business.includes('sole view') ? 'font-semibold text-[#141F1A]' : ''
                      }`}
                    >
                      {row.business}
                    </Td>
                  </tr>
                ))}
              </DocTable>
              <p className="mt-2 text-[12.5px] leading-[1.6] text-[#66756D]">
                * Items marked with an asterisk are open for stakeholder confirmation (see Section
                11, Pending UI Review Points). Auditors can link/unlink mappings in the current
                prototype for preview purposes; final production permissions remain subject to
                stakeholder and backend authorization confirmation. In the production target,
                Business Users are blocked server-side on direct URL access outside{' '}
                <InlineCode>/my-actions/</InlineCode>, and Action Checker results (future AI scope)
                are restricted strictly to Auditors.
              </p>
            </div>

            {/* SECTION 06: Demo Behaviour and Limitations */}
            <div>
              <SectionHeader
                id="demo-behaviour-and-limitations"
                number="06"
                title="Demo Behaviour and Limitations"
                lead="The prototype uses fictional data and runs entirely in your browser so anyone can explore workflows freely without affecting real systems."
              />

              <SubHeading>6.1 Synthetic Demo Records</SubHeading>
              <p className="mb-2 text-[14px] leading-[1.65]">
                Every session starts with pre-loaded fictional compliance records:
              </p>
              <DocTable headers={['Record Type', 'Demo Count', 'Example Scenarios']}>
                {DEMO_RECORDS.map((row) => (
                  <tr key={row.type}>
                    <Td strong className="w-[180px] sm:whitespace-nowrap">
                      {row.type}
                    </Td>
                    <Td className="w-[110px] font-mono text-[12.5px] text-[#141F1A]">
                      {row.count}
                    </Td>
                    <Td>{row.scenario}</Td>
                  </tr>
                ))}
              </DocTable>

              <SubHeading>6.2 What Persists vs. Resets on Reload</SubHeading>
              <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-[14px] leading-[1.68]">
                <li>
                  <strong className="font-semibold text-[#141F1A]">Remembered in your browser:</strong>{' '}
                  Only the sidebar collapsed/expanded state and the currently selected{' '}
                  <strong className="font-semibold text-[#141F1A]">preview role</strong> persist
                  across page refreshes.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Resets on reload:</strong> Every
                  project, risk, control, test, evidence update, issue, team change, setting
                  adjustment, history entry, login lockout preview, image preview, and Data Check
                  run resets to the default demo state when the page is refreshed.
                </li>
              </ul>

              <SubHeading>6.3 Simulated Interactions vs. Backend Requirements</SubHeading>
              <ul className="max-w-[70ch] list-disc space-y-2.5 pl-5 text-[15px] leading-[1.7] text-[#4A5952] sm:text-[15.5px]">
                <li>
                  <strong className="font-semibold text-[#141F1A]">Authentication &amp; Invitations:</strong>{' '}
                  Sign-in credentials (<InlineCode>admin@opengrc.demo</InlineCode> /{' '}
                  <InlineCode>Demo@123</InlineCode>), the 5-attempt lockout countdown, and copyable
                  invitation links are simulated previews. No emails are sent and no real accounts
                  are created.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Exports &amp; Imports:</strong>{' '}
                  Risk Register, Data Checks, and Reports &amp; Analytics{' '}
                  <strong className="font-semibold text-[#141F1A]">CSV downloads</strong> generate
                  real files locally from synthetic demo data. Word (<InlineCode>.docx</InlineCode>),
                  Excel (<InlineCode>.xlsx</InlineCode>), and Risk Control Matrix bulk Excel imports
                  are simulated UI previews only.
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">File Uploads &amp; Processing:</strong>{' '}
                  Evidence image previews happen locally in the browser. Permanent file storage,
                  malware scanning, content verification, and text extraction (PDF/TXT/EML/CSV)
                  require backend implementation.{' '}
                  <strong className="font-semibold text-[#141F1A]">OCR is not planned.</strong>
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Required Production Screen Not in Prototype:</strong>{' '}
                  A centralized <strong className="font-semibold text-[#141F1A]">Admin Restore</strong>{' '}
                  screen is not included in the React prototype, though it is a required production
                  feature (full scope, eligible record types, and restore behaviour still require
                  confirmation).
                </li>
                <li>
                  <strong className="font-semibold text-[#141F1A]">Deferred / Pending Items:</strong>{' '}
                  AI drafting and checking tools, the AI Run Log, and multiple independent
                  remediation actions per issue are not implemented in the React prototype and remain
                  deferred or pending confirmation.
                </li>
              </ul>

              <SubHeading>6.4 Six Illustrative Data Checks</SubHeading>
              <p className="mb-3 max-w-[68ch] text-[14px] leading-[1.65]">
                The Data Checks screen includes a 12-row synthetic accounts-payable and access
                extract so reviewers can test the workflow immediately. Its client-side upload limit
                is <strong className="font-semibold text-[#141F1A]">5 MB</strong> (separate from
                Evidence&apos;s 10 MB warning banner). All six rules below are{' '}
                <strong className="font-semibold text-[#141F1A]">
                  illustrative demo placeholders
                </strong>{' '}
                rather than finalized production rules (in production, execution of the six rules is
                owned by the backend):
              </p>
              <DocTable headers={['Demo Check', 'Illustrative Behaviour in Prototype', 'Demo Note']}>
                {DATA_CHECKS.map((row) => (
                  <tr key={row.check}>
                    <Td strong className="w-[190px]">
                      {row.check}
                    </Td>
                    <Td>{row.behaviour}</Td>
                    <Td className="w-[145px] text-[12.5px] text-[#66756D]">{row.note}</Td>
                  </tr>
                ))}
              </DocTable>
            </div>

            {/* SECTION 07: Production Boundary */}
            <div>
              <SectionHeader
                id="production-boundary"
                number="07"
                title="Production Boundary"
                lead={
                  <>
                    This React frontend is strictly a{' '}
                    <strong className="font-semibold text-[#141F1A]">UI/UX review prototype</strong>{' '}
                    and is not intended to be deployed as the production system.
                  </>
                }
              />
              <div className="mt-4 max-w-[70ch] space-y-3.5 text-[15px] leading-[1.72] text-[#4A5952] sm:text-[16px]">
                <p>
                  The approved production target is a server-rendered application built with{' '}
                  <strong className="font-semibold text-[#141F1A]">
                    Django 5.2, Django Templates, HTMX, and Bootstrap 5
                  </strong>
                  , with no JavaScript build step or separate React single-page application
                  (Frontend Architecture v2.4.2).
                </p>
                <p>
                  Real authentication, server-side role enforcement, organization isolation (with
                  cross-organization HTTP 404 responses), persistent database storage, file
                  processing, local test inbox email delivery, backend-generated Word and Excel
                  exports, execution of the six CSV Data Checks rules, and AI integrations belong in
                  the production application—not in this React prototype.
                </p>
              </div>
            </div>

            {/* SECTION 08: Prototype Coverage vs. Production Scope (NEW) */}
            <div>
              <SectionHeader
                id="prototype-coverage-vs-production-scope"
                number="08"
                title="Prototype Coverage vs. Production Scope"
                lead="To prevent confusion during stakeholder review and handoff, this section maps what is implemented or simulated in the React prototype against required unbuilt production features, deferred items, production backend responsibilities, and items pending confirmation under Frontend Architecture v2.4.2."
              />

              <SubHeading>8.1 Coverage Summary Matrix</SubHeading>
              <DocTable headers={['Capability / Area', 'Coverage Status', 'Notes']}>
                {COVERAGE_MATRIX.map((row) => (
                  <tr key={row.capability}>
                    <Td strong className="w-[215px]">
                      {row.capability}
                    </Td>
                    <Td className="w-[240px]">
                      <StatusTag variant={row.badge} wrap>
                        {row.classification}
                      </StatusTag>
                    </Td>
                    <Td>{row.detail}</Td>
                  </tr>
                ))}
              </DocTable>

              <SubHeading>8.2 Outstanding Areas &amp; Clarifications (A–I)</SubHeading>
              <div className="space-y-3.5">
                {OUTSTANDING_AREAS.map((item) => (
                  <div
                    key={item.code}
                    className="print-avoid-break rounded-[6px] border border-[#DCE3DF] bg-[#FBFDFC] px-4 py-4 sm:px-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2.5">
                      <h4 className="text-[14.5px] font-semibold text-[#141F1A]">
                        <span className="mr-1.5 font-mono text-[12px] font-medium text-[#118253]">
                          {item.code}.
                        </span>
                        {item.title}
                      </h4>
                      <StatusTag variant={item.variant} wrap>
                        {item.status}
                      </StatusTag>
                    </div>
                    <p className="mt-2.5 max-w-[72ch] text-[14px] leading-[1.7] text-[#4A5952] sm:text-[14.5px]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 09: Production Implementation Transition (NEW) */}
            <div>
              <SectionHeader
                id="production-implementation-transition"
                number="09"
                title="Production Implementation Transition"
                lead="The React prototype exists solely to align stakeholders on visual design, terminology, and workflow interactions. Production delivery follows a clean transition to the approved Django architecture."
              />

              <div className="mt-4 max-w-[70ch] space-y-3 text-[15px] leading-[1.72] text-[#4A5952] sm:text-[16px]">
                <ul className="list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="font-semibold text-[#141F1A]">Review comes first:</strong>{' '}
                    Final UI/UX review and stakeholder approval of the React prototype are completed
                    before production frontend implementation starts.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#141F1A]">No React-to-production conversion:</strong>{' '}
                    The React prototype is not itself the production deliverable and will not be
                    converted or deployed as the live application.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#141F1A]">Approved production stack:</strong>{' '}
                    Production frontend implementation uses{' '}
                    <strong className="font-semibold text-[#141F1A]">
                      Django 5.2, Django Templates, HTMX, and Bootstrap 5
                    </strong>
                    , delivering server-rendered HTML pages and HTMX partial updates with{' '}
                    <strong className="font-semibold text-[#141F1A]">
                      no JavaScript build step and no separate React SPA
                    </strong>
                    .
                  </li>
                  <li>
                    <strong className="font-semibold text-[#141F1A]">Backend-owned responsibilities:</strong>{' '}
                    Django Models, migrations, PostgreSQL with pgvector, django-q2 background tasks,
                    core business logic, server-side authorization (including Business User
                    restriction to <InlineCode>/my-actions/</InlineCode> and cross-organization HTTP
                    404 responses), persistence, file processing (content-based validation, 10 MB
                    limit, text extraction only for PDF, TXT, EML, and CSV with no OCR), execution
                    of the six CSV Data Checks rules, actual Word and Excel file generation, local
                    test inbox email delivery, and AI execution remain backend responsibilities.
                  </li>
                  <li>
                    <strong className="font-semibold text-[#141F1A]">Frontend responsibilities:</strong>{' '}
                    Django templates, Bootstrap 5 layouts, HTMX partial interactions, form
                    presentation, inline validation feedback, CSV Data Checks upload and mapping UI,
                    export buttons and file downloads, plain-text AI review interfaces, and
                    role-aware navigation (strictly as a presentation convenience, never a security
                    control).
                  </li>
                </ul>
              </div>

              <SubHeading>Proposed Implementation Phases (Frontend Architecture v2.4.2)</SubHeading>
              <DocTable headers={['Proposed Phase', 'Target Scope', 'Scheduling Basis']}>
                {TRANSITION_PHASES.map((row) => (
                  <tr key={row.phase}>
                    <Td strong className="w-[180px]">
                      {row.phase}
                    </Td>
                    <Td>{row.scope}</Td>
                    <Td className="w-[160px] text-[12.5px] text-[#66756D]">{row.note}</Td>
                  </tr>
                ))}
              </DocTable>
              <p className="mt-2 max-w-[68ch] text-[13px] leading-[1.6] text-[#66756D]">
                Note: The three stages above are proposed implementation phases reflecting suggested
                build order—they are <strong className="font-semibold text-[#52615A]">not</strong>{' '}
                fixed weekly deadlines. AI implementation in Phase 3 remains dependent on confirmed
                contracts and expected UI behaviour.
              </p>
            </div>

            {/* SECTION 10: Pending Architecture Decisions & Dependencies (NEW) */}
            <div>
              <SectionHeader
                id="pending-architecture-decisions"
                number="10"
                title="Pending Architecture Decisions & Dependencies"
                lead="The following unresolved architecture and coordination points need confirmation before or during Django implementation:"
              />

              <DocTable headers={['Decision / Dependency', 'What Needs Confirmation', 'Coordination']}>
                {PENDING_DECISIONS.map((item) => (
                  <tr key={item.topic}>
                    <Td strong className="w-[215px]">
                      {item.topic}
                    </Td>
                    <Td>{item.summary}</Td>
                    <Td className="w-[140px] text-[12.5px] text-[#66756D] sm:whitespace-nowrap">
                      {item.owner}
                    </Td>
                  </tr>
                ))}
              </DocTable>
            </div>

            {/* SECTION 11: Pending UI Review Points (Moved & refined as final section) */}
            <div>
              <SectionHeader
                id="pending-ui-review-points"
                number="11"
                title="Pending UI Review Points"
                lead="The following product and UI/UX questions remain open and need stakeholder confirmation before finalizing the design for production:"
              />

              <DocTable headers={['Topic', 'Decision Needed', 'Current State']}>
                {UI_REVIEW_POINTS.map((row) => (
                  <tr key={row.topic}>
                    <Td strong className="w-[195px]">
                      {row.topic}
                    </Td>
                    <Td>{row.question}</Td>
                    <Td className="w-[140px] sm:whitespace-nowrap">
                      <StatusTag variant={row.variant} mono>
                        {row.state}
                      </StatusTag>
                    </Td>
                  </tr>
                ))}
              </DocTable>

              <p className="mt-6 max-w-[68ch] text-[13px] leading-[1.65] text-[#66756D]">
                <strong className="font-semibold text-[#141F1A]">Screenshots:</strong> No captured
                screenshots are currently embedded in this document. Reviewers can inspect every
                view directly in the{' '}
                <a
                  href={PROTOTYPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#118253] underline decoration-[#118253]/40 underline-offset-2 hover:text-[#0C6842]"
                >
                  live prototype
                </a>
                , and verified captures can be added later once collected.
              </p>
            </div>
          </div>

          {/* Document Footer */}
          <footer className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E5EAE7] pt-5 text-[12.5px] text-[#66756D] sm:flex-row sm:items-center">
            <p>
              <strong className="font-semibold text-[#141F1A]">
                OpenGRC – Frontend UI/UX Documentation
              </strong>{' '}
              · v1.0.0 · Draft — Pending Review · 31 December 2026
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="no-print cursor-pointer font-medium text-[#118253] transition-colors hover:text-[#0C6842] hover:underline hover:underline-offset-2"
            >
              Back to top ↑
            </button>
          </footer>
        </article>
      </main>
    </div>
  );
}
