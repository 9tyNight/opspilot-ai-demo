import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  CircleDot,
  DatabaseZap,
  FileText,
  Filter,
  MailCheck,
  MessageSquareText,
  Play,
  RefreshCw,
  Search,
  Send,
  Settings2,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import "./styles.css";

const leads = [
  {
    company: "Northstar Clinics",
    signal: "Hiring operations coordinators",
    fit: 94,
    segment: "Healthcare services",
    stage: "Ready",
  },
  {
    company: "Brixley Supply",
    signal: "Manual quote follow-ups mentioned",
    fit: 88,
    segment: "B2B distribution",
    stage: "Review",
  },
  {
    company: "Aster Legal Group",
    signal: "New CRM rollout",
    fit: 82,
    segment: "Professional services",
    stage: "Enrich",
  },
  {
    company: "Harborline Homes",
    signal: "Lead response below target",
    fit: 79,
    segment: "Real estate",
    stage: "Queued",
  },
];

const playbooks = [
  "Map the lead intake workflow, remove duplicate handoffs, then connect CRM enrichment to outbound drafts.",
  "Create a prompt library for repeatable sales research, qualification notes, and first-touch personalization.",
  "Add approval gates before sending so AI accelerates the workflow without losing operator control.",
];

const sequenceSteps = [
  {
    title: "Step 1: relevance opener",
    body: "Reference the hiring or workflow signal, then ask about the manual process slowing the team down.",
  },
  {
    title: "Step 2: automation angle",
    body: "Show a small workflow idea: enrich lead, score fit, draft message, and sync next action to CRM.",
  },
  {
    title: "Step 3: consultative close",
    body: "Invite them to pick one workflow worth automating first instead of proposing a broad rebuild.",
  },
];

function Metric({ label, value, trend }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{trend}</small>
    </div>
  );
}

function App() {
  const [selectedLead, setSelectedLead] = useState(leads[0]);
  const [approved, setApproved] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const recommendation = useMemo(() => {
    return selectedLead.fit > 90
      ? playbooks[0]
      : selectedLead.fit > 84
        ? playbooks[1]
        : playbooks[2];
  }, [selectedLead]);

  const runAutomation = () => {
    setSyncing(true);
    window.setTimeout(() => {
      setApproved(true);
      setSyncing(false);
    }, 800);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Bot size={20} />
          </div>
          <div>
            <strong>OpsPilot AI</strong>
            <span>Automation cockpit</span>
          </div>
        </div>
        <nav>
          <a className="active" href="#workspace">
            <Workflow size={17} /> Workflow map
          </a>
          <a href="#workspace">
            <Target size={17} /> Lead scoring
          </a>
          <a href="#workspace">
            <MessageSquareText size={17} /> Prompt library
          </a>
          <a href="#workspace">
            <MailCheck size={17} /> Outbound queue
          </a>
          <a href="#workspace">
            <Settings2 size={17} /> Rules
          </a>
        </nav>
        <div className="sidebar-note">
          <Sparkles size={18} />
          <p>
            Demo focus: consult, design, and build practical AI workflows for
            outbound and operations teams.
          </p>
        </div>
      </aside>

      <main id="workspace" className="workspace">
        <header className="topbar">
          <div>
            <h1>AI workflow and outbound lead-gen console</h1>
            <p>
              Turn business signals into prioritized leads, AI-assisted
              playbooks, and approval-ready email sequences.
            </p>
          </div>
          <div className="topbar-actions">
            <button className="ghost">
              <RefreshCw size={16} /> Refresh signals
            </button>
            <button className="primary" onClick={runAutomation}>
              {syncing ? <CircleDot size={16} /> : <Play size={16} />}
              {syncing ? "Running" : "Run workflow"}
            </button>
          </div>
        </header>

        <section className="metrics-row">
          <Metric label="Qualified leads" value="42" trend="+18 this week" />
          <Metric label="Draft accuracy" value="91%" trend="human-reviewed" />
          <Metric label="Manual steps removed" value="7" trend="from intake" />
          <Metric label="CRM sync health" value="Live" trend="2 min ago" />
        </section>

        <section className="grid">
          <div className="panel lead-panel">
            <div className="panel-heading">
              <div>
                <h2>Lead inbox</h2>
                <span>Signals scored from CRM, hiring pages, and notes</span>
              </div>
              <button className="icon-button" aria-label="Filter leads">
                <Filter size={17} />
              </button>
            </div>
            <div className="searchbar">
              <Search size={16} />
              <span>Search companies, signals, or segments</span>
            </div>
            <div className="lead-list">
              {leads.map((lead) => (
                <button
                  className={
                    lead.company === selectedLead.company
                      ? "lead-row selected"
                      : "lead-row"
                  }
                  key={lead.company}
                  onClick={() => {
                    setSelectedLead(lead);
                    setApproved(false);
                  }}
                >
                  <div>
                    <strong>{lead.company}</strong>
                    <span>{lead.signal}</span>
                  </div>
                  <div className="fit">
                    <b>{lead.fit}</b>
                    <small>{lead.stage}</small>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="panel consultant-panel">
            <div className="panel-heading">
              <div>
                <h2>AI consultant brief</h2>
                <span>Recommended workflow for {selectedLead.company}</span>
              </div>
              <Bot size={20} />
            </div>
            <div className="brief-card">
              <span className="label">Best next automation</span>
              <p>{recommendation}</p>
            </div>
            <div className="checklist">
              <div>
                <Check size={16} />
                <span>Business signal captured</span>
              </div>
              <div>
                <Check size={16} />
                <span>Prompt template selected</span>
              </div>
              <div>
                <Check size={16} />
                <span>Human approval gate included</span>
              </div>
            </div>
            <button className="secondary" onClick={runAutomation}>
              Generate updated playbook <ArrowRight size={16} />
            </button>
          </div>

          <div className="panel sequence-panel">
            <div className="panel-heading">
              <div>
                <h2>Outbound sequence</h2>
                <span>AI draft with operator control</span>
              </div>
              <button className="icon-button" aria-label="Sequence options">
                <ChevronDown size={17} />
              </button>
            </div>
            <div className="sequence-list">
              {sequenceSteps.map((step) => (
                <article key={step.title}>
                  <span>{step.title}</span>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
            <div className={approved ? "approval approved" : "approval"}>
              {approved ? <Check size={17} /> : <FileText size={17} />}
              <span>
                {approved
                  ? "Sequence approved and queued for CRM sync"
                  : "Waiting for review before anything is sent"}
              </span>
            </div>
          </div>
        </section>

        <section className="pipeline">
          {[
            ["Enrich lead", "Clearbit-style fields added", DatabaseZap],
            ["Score fit", "ICP and pain signal evaluated", Target],
            ["Draft copy", "Prompt library generated sequence", Sparkles],
            ["Approve send", "Human review required", Send],
          ].map(([title, detail, Icon], index) => (
            <div className="pipeline-step" key={title}>
              <div className="step-icon">
                <Icon size={18} />
              </div>
              <div>
                <strong>{title}</strong>
                <span>{detail}</span>
              </div>
              {index < 3 && <div className="connector" />}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
