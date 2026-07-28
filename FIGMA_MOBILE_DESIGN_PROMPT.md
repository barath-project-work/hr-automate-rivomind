# 🎨 Figma Master Prompt & UI/UX Design System Specification
> **HR Automation Mobile App — Master Figma Prompt, Screen Layouts, Design Tokens & Components**  
> *Target Workspace: `hr-automation-frontend-share`*  
> *File Location: `FIGMA_MOBILE_DESIGN_PROMPT.md`*

---

## 🚀 Part 1: Master Figma AI Prompt (Copy-and-Paste Ready)

> **Copy and paste the prompt below into Figma AI, Galileo AI, Relume, Builder.io, or Stitch to generate the complete mobile app design System:**

```text
Create a modern, high-density, enterprise-grade iOS/Android mobile application design for an "HR Automation & Applicant Tracking System". The design language must support both "Corporate HR Light Mode" and "Obsidian Dark Mode" using Material 3 design tokens.

Color Palette Specs:
- Primary Brand Accent: Indigo Gradient (#4F46E5 to #4338CA in Light Mode; #6366F1 to #4F46E5 in Dark Mode)
- Light Canvas Background: #F8FAFC | Light Surface Cards: #FFFFFF | Border: #E2E8F0
- Dark Canvas Background: #0F172A | Dark Surface Cards: #1E293B | Border: rgba(255,255,255,0.08)
- Candidate Status Badge Fills:
  * NEW_APPLICANT: Blue (#3B82F6 fill, 12% opacity background)
  * SCREENING: Purple (#8B5CF6 fill)
  * TECHNICAL_INTERVIEW: Amber (#F59E0B fill)
  * HR_INTERVIEW: Orange (#F97316 fill)
  * OFFER_EXTENDED: Teal (#14B8A6 fill)
  * HIRED: Emerald Green (#10B981 fill)
  * REJECTED: Rose Red (#EF4444 fill)

Typography Specs:
- Primary Font Family: Inter (Google Fonts)
- Headings: Bold / SemiBold (28px H1, 20px H2, 16px Subtitle)
- Data Body & Labels: Regular / Medium (14px Body, 11px Micro Badge)

Key Screens to Design (390x844 iPhone 15 / Android Standard Frame):

1. HR SIGN-IN & AUTHENTICATION SCREEN:
   - Header with HR Automation logo badge and title "HR Portal Sign In".
   - Form Inputs: "HR Email Address" (with mail icon), "Password" (with eye show/hide toggle).
   - Primary Action Button: "Sign In to HR Portal" (Gradient Indigo fill, 48px height, 10px corner radius).
   - Secondary Quick Action: "Unlock with Biometrics (Fingerprint / Face ID)".

2. EXECUTIVE HR DASHBOARD SCREEN:
   - Header Bar: User avatar with green online badge, greeting "Welcome back, Sarah", notification bell with red badge (count: 3), and a Sun/Moon theme toggle icon.
   - 2x2 Metric Summary Grid:
     * Card 1: "142 Active Applicants" (+12% this week)
     * Card 2: "18 Technical Interviews" (Scheduled today)
     * Card 3: "6 Offers Extended" (Awaiting response)
     * Card 4: "24 Google Form Leads" (Ingested via Webhook)
   - Quick Action Horizontal Pill Bar: "Ingest Lead", "Schedule Interview", "Sync Google Sheets", "Export Candidates".
   - Recent Applicant Activity Feed with candidate status chips.

3. CANDIDATE KANBAN & PIPELINE SCREEN:
   - Top Header with Search Bar "Search applicants, email, role..." and Filter Icon Button.
   - Horizontal Swappable Pipeline Stage Tabs: [New (24)] | [Screening (14)] | [Tech Interview (18)] | [HR Interview (8)] | [Hired (12)].
   - Candidate Cards Stack: Candidate name, applied role, email icon, status badge, applied timestamp, and 3-dot action menu.

4. CANDIDATE DETAIL & RESUME VIEWER SHEET:
   - Expanded Profile Header: Avatar photo, Full Name "Alex Morgan", Applied Role "Senior Full-Stack Engineer", Email, Phone.
   - Horizontal Stage Transfer Stepper Bar.
   - Embedded Resume Preview Container: Resume PDF preview placeholder, "Download Resume PDF" button.
   - Dual Action Footer Bar: [Schedule Interview] (Outlined) | [Advance Candidate] (Solid Indigo).

5. INTERVIEW SCHEDULER & EVALUATION MODAL:
   - Modal Sheet overlaying candidate details.
   - Interactive Date & Time Picker field.
   - Interview Type Segmented Selector: [Technical Round] | [HR Culture Fit] | [Final Executive].
   - Assign Interviewers Dropdown with avatars.
   - Google Meet Auto-Link Toggle ("Generate Meet Link").
   - Scorecard Section: 5-Star Ratings for Technical Skill, Communication, Culture Fit.
   - Feedback Text Area and Final Recommendation Radio Group: (Advance / Offer / Reject).

6. AI RESUME SCREENER & CANDIDATE MATCHER SCREEN:
   - Header: "AI Resume Matcher & Screener".
   - Large Candidate Match Score Gauge Ring: "85% Profile Match".
   - AI Match Summary Box explaining strengths and skill gaps.
   - Skill Chips Container: [React], [TypeScript], [Node.js], [PostgreSQL], [System Design].

7. GOOGLE WORKSPACE & SYSTEM SETTINGS SCREEN:
   - Webhook Integration Section: "Google Forms Webhook Endpoint URL" (with Copy URL button and Secret Key).
   - "Google Sheets Master Sync" toggle with "Sync Now" trigger button.
   - Notification Toggles: "New Form Submissions", "Interview Reminders", "Offer Acceptances".
   - Theme Mode Switcher: Segmented control [☀️ Light] | [🌙 Dark] | [💻 System].

8. BOTTOM NAVIGATION BAR (FIXED 5-TAB):
   - Tab 1: Dashboard (LayoutGrid icon)
   - Tab 2: Candidates (Users icon)
   - Tab 3: Interviews (Calendar icon)
   - Tab 4: Openings (Briefcase icon)
   - Tab 5: Settings (Settings icon)
```

---

## 🎨 Part 2: Complete Design Tokens & Variable Architecture

### 1. Color Tokens (Figma Variables Table)

| Figma Token Name | Light Hex | Dark Hex | Applied Elements |
| :--- | :--- | :--- | :--- |
| `color/primary/main` | `#4F46E5` | `#6366F1` | Primary Buttons, Active Tabs, Focused Input Outlines |
| `color/primary/dark` | `#4338CA` | `#4F46E5` | Button Hover/Pressed States, Gradient Endpoint |
| `color/bg/canvas` | `#F8FAFC` | `#0F172A` | Mobile Screen Background |
| `color/bg/surface` | `#FFFFFF` | `#1E293B` | Cards, Dialog Modals, Bottom Sheets, Top Bars |
| `color/bg/surface-variant` | `#F1F5F9` | `#334155` | Form Field Fills, Table Header Backgrounds |
| `color/text/primary` | `#0F172A` | `#F8FAFC` | Headings, Candidate Names, Primary Values |
| `color/text/secondary` | `#64748B` | `#94A3B8` | Subtitles, Email Addresses, Timestamps |
| `color/text/muted` | `#94A3B8` | `#64748B` | Input Placeholders, Disabled Text |
| `color/border/default` | `#E2E8F0` | `rgba(255,255,255,0.08)` | Card Borders, Outlines, Dividers |
| `color/status/new` | `#3B82F6` | `#60A5FA` | `NEW_APPLICANT` Badge Text & Icon |
| `color/status/screening` | `#8B5CF6` | `#A78BFA` | `SCREENING` Badge Text & Icon |
| `color/status/interview` | `#F59E0B` | `#FBBF24` | `TECHNICAL_INTERVIEW` Badge Text & Icon |
| `color/status/hired` | `#10B981` | `#34D399` | `HIRED` Badge Text & Icon |
| `color/status/rejected` | `#EF4444` | `#F87171` | `REJECTED` Badge Text & Icon |

---

### 2. Typography Token Scale (Figma Text Styles)

```
Font Family: Inter

- Display / H1      : 28px | Bold (700)      | Line Height: 34px | Letter Spacing: -0.5px
- Title / H2        : 20px | SemiBold (600)  | Line Height: 26px | Letter Spacing: -0.2px
- Title / H3        : 16px | SemiBold (600)  | Line Height: 22px | Letter Spacing: 0px
- Body / Large      : 15px | Medium (500)    | Line Height: 22px | Letter Spacing: 0px
- Body / Regular    : 14px | Regular (400)   | Line Height: 20px | Letter Spacing: 0px
- Caption / Small   : 12px | Regular (400)   | Line Height: 16px | Letter Spacing: 0px
- Badge / Micro     : 11px | SemiBold (600)  | Line Height: 14px | Letter Spacing: +0.5px (Uppercase)
```

---

## 🧩 Part 3: Figma Component Library & Button Matrix

### 1. Primary Action Button (`Component / Button / Primary`)
- **Figma Auto Layout**: Horizontal Padding: 24px | Vertical Padding: 12px | Fixed Height: 48px | Width: Hug / Fill.
- **Corner Radius**: 10px.
- **Fill**: Linear Gradient (`#4F46E5` -> `#4338CA` at 135deg).
- **Text Style**: `Title / H3` (16px SemiBold White `#FFFFFF`).
- **Variants**:
  - `State=Default`: Normal gradient, elevation 2dp shadow.
  - `State=Hover`: Slightly darker gradient `#4338CA`, elevation 4dp shadow.
  - `State=Pressed`: Scale down to 97%, no shadow.
  - `State=Loading`: Text hidden, centered 20px spinning progress indicator.
  - `State=Disabled`: Fill `#CBD5E1`, Text `#94A3B8`.

### 2. Candidate Status Badge (`Component / Badge / Status`)
- **Figma Auto Layout**: Horizontal Padding: 10px | Vertical Padding: 4px | Height: 24px.
- **Corner Radius**: 16px (Pill shape).
- **Variants**:
  - `Type=NEW`: Fill `#EFF6FF`, Border `#BFDBFE`, Text `#1D4ED8` ("NEW").
  - `Type=SCREENING`: Fill `#F5F3FF`, Border `#DDD6FE`, Text `#6D28D9` ("SCREENING").
  - `Type=INTERVIEW`: Fill `#FEF3C7`, Border `#FDE68A`, Text `#B45309` ("INTERVIEW").
  - `Type=HIRED`: Fill `#ECFDF5`, Border `#A7F3D0`, Text `#047857` ("HIRED").
  - `Type=REJECTED`: Fill `#FEF2F2`, Border `#FECACA`, Text `#B91C1C` ("REJECTED").

### 3. Text Input Field (`Component / Input / Outlined`)
- **Figma Auto Layout**: Horizontal Padding: 16px | Vertical Padding: 12px | Height: 52px | Corner Radius: 10px.
- **Fill**: `color/bg/surface-variant`.
- **Outline Border**: 1px solid `color/border/default`.
- **Variants**:
  - `State=Default`: Outline `#E2E8F0`.
  - `State=Focused`: Outline 2px `#4F46E5`, glowing shadow `rgba(79, 70, 229, 0.15)`.
  - `State=Error`: Outline 2px `#EF4444`, Red helper text below.

---

## 📱 Part 4: Detailed Figma Screen Layout Specifications

### Screen 1: HR Sign-In Screen
```
┌─────────────────────────────────────────┐
│ [09:41]                     🔋 5G 📶     │
├─────────────────────────────────────────┤
│                                         │
│             [ 💼 HR Logo ]              │
│           HR Portal Sign In             │
│   Manage applicants & automated hiring   │
│                                         │
│  [ 📧 Email Address                   ] │
│  [ 🔒 Password               (👁️ Eye) ] │
│                                         │
│  [ ⚡ SIGN IN TO HR PORTAL           ] │
│                                         │
│      ──────────  OR  ──────────         │
│                                         │
│  [ 👆 Unlock with Biometrics          ] │
│                                         │
└─────────────────────────────────────────┘
```

### Screen 2: Executive HR Dashboard
```
┌─────────────────────────────────────────┐
│ 👤 Sarah Jenkins       [ 🌙 ]  [ 🔔(3) ] │
│ HR Operations Director                  │
├─────────────────────────────────────────┤
│ ┌──────────────────┐ ┌────────────────┐ │
│ │ 142              │ │ 18             │ │
│ │ Active Applicants│ │ Tech Interviews│ │
│ └──────────────────┘ └────────────────┘ │
│ ┌──────────────────┐ ┌────────────────┐ │
│ │ 6                │ │ 24             │ │
│ │ Offers Extended  │ │ Form Leads     │ │
│ └──────────────────┘ └────────────────┘ │
├─────────────────────────────────────────┤
│ Quick Actions:                          │
│ ( + Add Candidate )  ( 📗 Sync Sheets ) │
├─────────────────────────────────────────┤
│ Recent Inbound Leads:                   │
│ • Alex Morgan  - Senior Engineer [NEW]  │
│ • Priya Sharma - Product Designer [INT] │
└─────────────────────────────────────────┘
```

---

## 🛠️ Part 5: Instructions for Importing into Figma

1. **Open Figma**: Create a new design file named **"HR Automation Mobile App System"**.
2. **Setup Styles & Variables**: Create Color & Typography variables using the tables in Part 2.
3. **Run Figma AI / Plugin**:
   * Open **Figma AI** or plugins like **Relume**, **Builder.io**, or **Galileo AI**.
   * Paste the **Master Figma AI Prompt** from Part 1.
4. **Apply Design Tokens**: Bind the generated frames to your Figma local variables (`color/primary/main`, `color/bg/canvas`, etc.).
5. **Verify Layout Rules**: Ensure all primary touch buttons have a minimum height of 48px and all interactive components use Auto Layout with `Hug` or `Fill` constraints.
