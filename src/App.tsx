import { useState } from "react";
import {
  ThemeProvider,
  NotificationProvider,
  Button,
  Tabs,
  Dropdown,
  Slider,
  RangeSlider,
  DatePicker,
  DateRangePicker,
  RadioGroup,
  Stepper,
  LinearProgress,
  CircularProgress,
  Modal,
  Drawer,
  Accordion,
  Notification,
  notification,
  VoiceRecorder,
} from "@vayuko/ui";
import "@vayuko/ui/dist/ui.css";

/* ─── Helpers ─────────────────────────────── */
const ACCENT = "#7c5cfc";
const TEAL = "#5ce1e6";

const tabItems = [
  { id: "forms", label: "🎛  Form Controls" },
  { id: "sliders", label: "⚡  Sliders & Progress" },
  { id: "nav", label: "🧭  Navigation" },
  { id: "overlays", label: "🪟  Overlays" },
  { id: "media", label: "🎙  Media" },
];

const dropdownOptions = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "SolidJS" },
];

const radioOptions = [
  { value: "sm", label: "Small" },
  { value: "md", label: "Medium" },
  { value: "lg", label: "Large" },
  { value: "xl", label: "X-Large" },
];

const stepperSteps = [
  { id: "1", label: "Account", description: "Create your account" },
  { id: "2", label: "Profile", description: "Set up your profile" },
  { id: "3", label: "Settings", description: "Configure preferences" },
  { id: "4", label: "Review", description: "Review & submit" },
];

const accordionItems = [
  {
    id: "1",
    label: "What is @vayuko/ui?",
    content:
      "Vayuko UI is a modern, accessible React component library that provides beautiful, customisable components out of the box. It supports theming, dark-mode, and ships with zero dependencies.",
  },
  {
    id: "2",
    label: "How do I install it?",
    content:
      "Simply run npm install @vayuko/ui and import the CSS file along with the components you need. Wrap your app in ThemeProvider for theming support.",
  },
  {
    id: "3",
    label: "Is it production-ready?",
    content:
      "Yes! Vayuko UI is MIT licensed, fully typed with TypeScript, and tested with Vitest. It supports React 18 and 19.",
  },
  {
    id: "4",
    label: "Can I customise the colors?",
    content:
      "Absolutely. Every component accepts a color prop. You can also wrap your app in ThemeProvider for global theming and use CSS custom properties.",
  },
];

const sliderMarks = [
  { value: 0, label: "0" },
  { value: 25, label: "25" },
  { value: 50, label: "50" },
  { value: 75, label: "75" },
  { value: 100, label: "100" },
];

/* ─── Tab Content Components ──────────────── */

function FormControls() {
  const [radio, setRadio] = useState("md");
  const [dropdown, setDropdown] = useState("react");

  return (
    <div className="fade-section">
      <div className="grid-2">
        {/* Buttons */}
        <div className="glass-card">
          <div className="component-label">Button</div>
          <h3>Button Variants</h3>
          <p className="card-desc">
            Primary and secondary button styles with smooth hover transitions.
          </p>
          <div className="btn-row">
            <Button variant="primary" style={{ background: ACCENT }}>
              Primary
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="primary" style={{ background: "#ff6b9d" }}>
              Accent
            </Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
        </div>

        {/* Dropdown */}
        <div className="glass-card">
          <div className="component-label">Dropdown</div>
          <h3>Searchable Dropdown</h3>
          <p className="card-desc">
            Select your favourite framework with keyboard-accessible search.
          </p>
          <Dropdown
            options={dropdownOptions}
            value={dropdown}
            onChange={setDropdown}
            searchable
            color={ACCENT}
            placeholder="Pick a framework…"
          />
        </div>

        {/* RadioGroup */}
        <div className="glass-card">
          <div className="component-label">RadioGroup · pill</div>
          <h3>Size Selector</h3>
          <p className="card-desc">
            Pill-style radio buttons for quick selection.
          </p>
          <RadioGroup
            name="size-pill"
            options={radioOptions}
            value={radio}
            onChange={setRadio}
            variant="pill"
            color={ACCENT}
          />
          <div className="mt-20">
            <div className="component-label">RadioGroup · card</div>
            <RadioGroup
              name="size-card"
              options={radioOptions}
              value={radio}
              onChange={setRadio}
              variant="card"
              color={TEAL}
            />
          </div>
        </div>

        {/* Date Pickers */}
        <div className="glass-card">
          <div className="component-label">DatePicker</div>
          <h3>Select a Date</h3>
          <p className="card-desc">
            Feature-rich date picker with optional time selection.
          </p>
          <DatePicker placeholder="Choose a date…" color={ACCENT} showTime />
          <div className="mt-20">
            <div className="component-label">DateRangePicker</div>
            <DateRangePicker
              placeholderFrom="Check-in"
              placeholderTo="Check-out"
              color={TEAL}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function SlidersProgress() {
  const [slider, setSlider] = useState(42);
  const [range, setRange] = useState({ from: 20, to: 75 });
  const [progress, setProgress] = useState(68);

  return (
    <div className="fade-section">
      <div className="grid-2">
        {/* Slider */}
        <div className="glass-card">
          <div className="component-label">Slider</div>
          <h3>Volume — {slider}%</h3>
          <p className="card-desc">
            Smooth slider with value label and custom marks.
          </p>
          <div className="mt-16">
            <Slider
              value={slider}
              onChange={setSlider}
              min={0}
              max={100}
              marks={sliderMarks}
              valueLabelDisplay="auto"
            />
          </div>
        </div>

        {/* Range Slider */}
        <div className="glass-card">
          <div className="component-label">RangeSlider</div>
          <h3>
            Price Range — ${range.from} – ${range.to}
          </h3>
          <p className="card-desc">
            Dual-thumb range slider for filtering values.
          </p>
          <div className="mt-16">
            <RangeSlider
              value={range}
              onChange={setRange}
              min={0}
              max={100}
              valueLabelDisplay="auto"
            />
          </div>
        </div>

        {/* Linear Progress */}
        <div className="glass-card">
          <div className="component-label">LinearProgress</div>
          <h3>Upload Progress</h3>
          <p className="card-desc">
            Animated progress bar with label and status message.
          </p>
          <div className="mt-16">
            <LinearProgress
              value={progress}
              color={ACCENT}
              label="Uploading files…"
              statusMessage={
                progress < 100 ? "Transfer in progress" : "Complete!"
              }
              showValue
              rounded
              height={10}
            />
          </div>
          <div className="btn-row mt-16">
            <Button
              variant="secondary"
              onClick={() => setProgress((p) => Math.max(0, p - 20))}
            >
              −20
            </Button>
            <Button
              variant="primary"
              style={{ background: ACCENT }}
              onClick={() => setProgress((p) => Math.min(100, p + 20))}
            >
              +20
            </Button>
            <Button variant="secondary" onClick={() => setProgress(0)}>
              Reset
            </Button>
          </div>
        </div>

        {/* Circular Progress */}
        <div className="glass-card">
          <div className="component-label">CircularProgress</div>
          <h3>Status Indicators</h3>
          <p className="card-desc">
            Circular gauges for status and step tracking.
          </p>
          <div className="progress-row mt-16">
            <CircularProgress
              value={75}
              max={100}
              color={ACCENT}
              label="75%"
              subLabel="Score"
              size={90}
              strokeWidth={6}
            />
            <CircularProgress
              value={2}
              max={4}
              color={TEAL}
              label="2 of 4"
              subLabel="Steps"
              size={90}
              strokeWidth={6}
            />
            <CircularProgress
              value={45}
              max={100}
              color="#ff6b9d"
              label="45%"
              subLabel="Used"
              size={90}
              strokeWidth={6}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  const [step, setStep] = useState(1);
  const [nestedTab, setNestedTab] = useState("tab1");

  const nestedTabs = [
    { id: "tab1", label: "Overview" },
    { id: "tab2", label: "Analytics" },
    { id: "tab3", label: "Reports" },
  ];

  return (
    <div className="fade-section">
      <div className="grid-2">
        {/* Stepper dots */}
        <div className="glass-card">
          <div className="component-label">Stepper · dots</div>
          <h3>Setup Wizard</h3>
          <p className="card-desc">
            Multi-step progress tracker with click navigation.
          </p>
          <div className="mt-16">
            <Stepper
              steps={stepperSteps}
              currentStep={step}
              variant="dots"
              color={ACCENT}
              clickable
              onStepClick={setStep}
            />
          </div>
          <div className="btn-row mt-16">
            <Button
              variant="secondary"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              ← Back
            </Button>
            <Button
              variant="primary"
              style={{ background: ACCENT }}
              onClick={() => setStep((s) => Math.min(3, s + 1))}
            >
              Next →
            </Button>
          </div>
        </div>

        {/* Stepper segmented */}
        <div className="glass-card">
          <div className="component-label">Stepper · segmented</div>
          <h3>Checkout Flow</h3>
          <p className="card-desc">
            Segmented bar variant for clean e-commerce flows.
          </p>
          <div className="mt-16">
            <Stepper
              steps={stepperSteps}
              currentStep={step}
              variant="segmented"
              color={TEAL}
              clickable
              onStepClick={setStep}
            />
          </div>
        </div>

        {/* Stepper fill */}
        <div className="glass-card">
          <div className="component-label">Stepper · fill</div>
          <h3>Onboarding Steps</h3>
          <p className="card-desc">
            Filled style with vivid completion states.
          </p>
          <div className="mt-16">
            <Stepper
              steps={stepperSteps}
              currentStep={step}
              variant="fill"
              color="#f43f5e"
              clickable
              onStepClick={setStep}
            />
          </div>
        </div>

        {/* Nested Tabs */}
        <div className="glass-card">
          <div className="component-label">Tabs</div>
          <h3>Tab Navigation</h3>
          <p className="card-desc">
            Different tab variants for organising content.
          </p>
          <div className="mt-16 mb-16">
            <Tabs
              tabs={nestedTabs}
              value={nestedTab}
              onChange={setNestedTab}
              variant="filled"
              color={ACCENT}
            />
          </div>
          <div className="mt-12 mb-16">
            <Tabs
              tabs={nestedTabs}
              value={nestedTab}
              onChange={setNestedTab}
              variant="underline"
              color={TEAL}
            />
          </div>
          <div
            style={{
              padding: "16px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            {nestedTab === "tab1" && (
              <p style={{ color: "var(--text-secondary)" }}>
                📊 Overview content goes here — high-level dashboard metrics and
                project summary.
              </p>
            )}
            {nestedTab === "tab2" && (
              <p style={{ color: "var(--text-secondary)" }}>
                📈 Analytics charts and data insights would render in this
                panel.
              </p>
            )}
            {nestedTab === "tab3" && (
              <p style={{ color: "var(--text-secondary)" }}>
                📋 Generated reports and exportable tables live in this section.
              </p>
            )}
          </div>
        </div>

        {/* Accordion */}
        <div className="glass-card" style={{ gridColumn: "1 / -1" }}>
          <div className="component-label">Accordion</div>
          <h3>Frequently Asked Questions</h3>
          <p className="card-desc">
            Expandable accordion for structured content sections.
          </p>
          <div className="mt-16">
            <Accordion items={accordionItems} allowMultiple color={ACCENT} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Overlays() {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSide, setDrawerSide] = useState<"left" | "right">("right");
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifVariant, setNotifVariant] = useState<
    "success" | "error" | "warning" | "info"
  >("success");

  return (
    <div className="fade-section">
      <div className="grid-2">
        {/* Modal */}
        <div className="glass-card">
          <div className="component-label">Modal</div>
          <h3>Dialog / Modal</h3>
          <p className="card-desc">
            Accessible modal with backdrop click to close.
          </p>
          <div className="btn-row mt-16">
            <Button
              variant="primary"
              style={{ background: ACCENT }}
              onClick={() => setModalOpen(true)}
            >
              Open Modal
            </Button>
          </div>
          <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Confirm Action"
            maxWidth={460}
            footer={
              <div className="btn-row" style={{ justifyContent: "flex-end" }}>
                <Button variant="secondary" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  style={{ background: ACCENT }}
                  onClick={() => setModalOpen(false)}
                >
                  Confirm
                </Button>
              </div>
            }
          >
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Are you sure you want to proceed with this action? This will apply
              changes immediately and cannot be easily undone.
            </p>
          </Modal>
        </div>

        {/* Drawer */}
        <div className="glass-card">
          <div className="component-label">Drawer</div>
          <h3>Slide-out Panel</h3>
          <p className="card-desc">
            Side drawer for settings, filters, or navigation.
          </p>
          <div className="btn-row mt-16">
            <Button
              variant="primary"
              style={{ background: TEAL, color: "#0a0a1a" }}
              onClick={() => {
                setDrawerSide("right");
                setDrawerOpen(true);
              }}
            >
              Right Drawer
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setDrawerSide("left");
                setDrawerOpen(true);
              }}
            >
              Left Drawer
            </Button>
          </div>
          <Drawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            side={drawerSide}
            title="Settings Panel"
            width={360}
          >
            <div
              style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div>
                <p
                  style={{ fontSize: "14px", fontWeight: 600, marginBottom: 8 }}
                >
                  Brightness
                </p>
                <Slider value={70} min={0} max={100} />
              </div>
              <div>
                <p
                  style={{ fontSize: "14px", fontWeight: 600, marginBottom: 8 }}
                >
                  Volume
                </p>
                <Slider value={45} min={0} max={100} />
              </div>
              <div>
                <p
                  style={{ fontSize: "14px", fontWeight: 600, marginBottom: 8 }}
                >
                  Theme
                </p>
                <RadioGroup
                  name="drawer-theme"
                  options={[
                    { value: "dark", label: "Dark" },
                    { value: "light", label: "Light" },
                    { value: "auto", label: "Auto" },
                  ]}
                  defaultValue="dark"
                  variant="pill"
                  color={ACCENT}
                />
              </div>
              <Button
                variant="primary"
                style={{ background: ACCENT, marginTop: 8 }}
                onClick={() => setDrawerOpen(false)}
              >
                Save & Close
              </Button>
            </div>
          </Drawer>
        </div>

        {/* Notification - Inline */}
        <div className="glass-card">
          <div className="component-label">Notification · inline</div>
          <h3>Inline Notification</h3>
          <p className="card-desc">
            Persistent inline notification banner with actions.
          </p>
          <div className="mt-16">
            <Notification
              open
              onClose={() => {}}
              variant="info"
              message="Welcome to Vayuko UI!"
              description="Explore all the components available in this showcase demo."
              inline
              showClose={false}
              duration={0}
              color={ACCENT}
            />
          </div>
        </div>

        {/* Notification - Toast triggers */}
        <div className="glass-card">
          <div className="component-label">Notification · toast API</div>
          <h3>Toast Triggers</h3>
          <p className="card-desc">
            Fire toast notifications programmatically via the notification API.
          </p>
          <div className="notif-grid mt-16">
            <Button
              variant="primary"
              style={{ background: "#34d399" }}
              onClick={() =>
                notification.success({
                  message: "Success!",
                  description: "Your changes have been saved.",
                  duration: 4,
                })
              }
            >
              ✓ Success
            </Button>
            <Button
              variant="primary"
              style={{ background: "#f87171" }}
              onClick={() =>
                notification.error({
                  message: "Error!",
                  description: "Something went wrong. Please try again.",
                  duration: 4,
                })
              }
            >
              ✕ Error
            </Button>
            <Button
              variant="primary"
              style={{ background: "#fbbf24", color: "#0a0a1a" }}
              onClick={() =>
                notification.warning({
                  message: "Warning",
                  description: "This action may have side effects.",
                  duration: 4,
                })
              }
            >
              ⚠ Warning
            </Button>
            <Button
              variant="primary"
              style={{ background: "#60a5fa" }}
              onClick={() =>
                notification.info({
                  message: "Did you know?",
                  description: "Vayuko UI supports 16 components.",
                  duration: 4,
                })
              }
            >
              ℹ Info
            </Button>
          </div>

          <div className="mt-20">
            <div className="component-label">Notification · controlled</div>
            <div className="btn-row">
              <Button
                variant="secondary"
                onClick={() => {
                  setNotifVariant("success");
                  setNotifOpen(true);
                }}
              >
                Show Controlled
              </Button>
            </div>
            <Notification
              open={notifOpen}
              onClose={() => setNotifOpen(false)}
              variant={notifVariant}
              message="Controlled Notification"
              description="This one uses open/onClose props."
              position="bottom-right"
              duration={5}
              showClose
              pauseOnHover
              color={ACCENT}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Media() {
  return (
    <div className="fade-section">
      <div className="grid-2">
        <div className="glass-card">
          <div className="component-label">VoiceRecorder</div>
          <h3>Voice Recorder</h3>
          <p className="card-desc">
            Hold-to-record microphone component with colour states.
          </p>
          <div
            className="mt-16"
            style={{ display: "flex", gap: 24, alignItems: "center" }}
          >
            <VoiceRecorder color={ACCENT} />
            <VoiceRecorder color={TEAL} />
            <VoiceRecorder color="#f43f5e" />
          </div>
        </div>

        <div className="glass-card">
          <div className="component-label">VoiceRecorder · disabled</div>
          <h3>Disabled State</h3>
          <p className="card-desc">
            Recorder in disabled mode with muted styling.
          </p>
          <div className="mt-16">
            <VoiceRecorder disabled />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main App ────────────────────────────── */
export default function App() {
  const [activeTab, setActiveTab] = useState("forms");

  return (
    <ThemeProvider>
      <NotificationProvider>
        <div className="app-container">
          {/* ── Hero ─────────────────────────── */}
          <header className="hero">
            <div className="hero-badge">
              <span className="dot" />
              Component Library
            </div>
            <h1>Vayuko UI Showcase</h1>
            <p>
              Explore every component from <strong>@vayuko/ui</strong> —
              buttons, sliders, modals, toasts, and more — all in one place.
            </p>
            <div className="stats-bar">
              <div className="stat-item">
                <span className="stat-value">16</span>
                <span className="stat-label">Components</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">5</span>
                <span className="stat-label">Categories</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">MIT</span>
                <span className="stat-label">License</span>
              </div>
            </div>
          </header>

          {/* ── Main Tabs ────────────────────── */}
          <div className="main-tabs-wrapper">
            <Tabs
              tabs={tabItems}
              value={activeTab}
              onChange={setActiveTab}
              variant="filled"
              color={ACCENT}
            />
          </div>

          {/* ── Tab Panels ───────────────────── */}
          {activeTab === "forms" && <FormControls />}
          {activeTab === "sliders" && <SlidersProgress />}
          {activeTab === "nav" && <Navigation />}
          {activeTab === "overlays" && <Overlays />}
          {activeTab === "media" && <Media />}
        </div>
      </NotificationProvider>
    </ThemeProvider>
  );
}
