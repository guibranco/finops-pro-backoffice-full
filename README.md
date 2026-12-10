# Finance Ops — Internal Tooling Platform

A production-grade internal platform for managing complex insurance financial operations, including payment schedules, refunds, collections, and automated reconciliation.

## 🚀 Tech Stack

- **Framework**: React 18 (TypeScript)
- **Styling**: Tailwind CSS (Utility-first)
- **Icons**: Lucide React
- **Animations**: motion (Framer Motion)
- **Build Tool**: Vite
- **State Management**: React Hooks (useState, useMemo, useContext)

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

### Running Locally

```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

## 🔐 Role System

The platform implements a strict **Role-Based Access Control (RBAC)** system:

- **IT_ENGINEER**: Full access to all modules, including destructive actions (Resubmissions, XML generation, Ledger retry).
- **FINANCE_USER**: Restricted access to viewing and reporting modules. Destructive IT-only modules are locked.

## 📊 Mock Data & Services

The application is currently configured with a robust **Mock Data Layer** located in `/src/mock/`. 

- **Services**: All API interactions are abstracted into `/src/services/`.
- **Integration**: To connect to real backends, update the service stubs to use `fetch` or `axios` targeting the URLs defined in your `.env` file.

## 📱 Features

- **Dynamic Dashboard**: Real-time KPIs and quick access shortcuts.
- **Payment Schedule Builder**: Complex schedule generation with multi-source comparison.
- **Refunds Management**: Step-by-step wizard for policy and ad-hoc refunds.
- **Collections Lifecycle**: Full tracking of collection items from creation to SEPA export.
- **Cross-Check**: Automated 4-way reconciliation between Schedule, Collections, Ledger, and Gateway.
- **Accessibility**: Full keyboard navigation support and ARIA compliance.
- **Responsive**: Mobile-friendly layout with collapsible sidebar.

## 📝 Next Steps

1. **API Integration**: Replace mock service implementations with real HTTP calls.
2. **Authentication**: Integrate with your organization's SSO (e.g., Azure AD, Okta).
3. **Logging**: Implement centralized error tracking (e.g., Sentry).
4. **Testing**: Add Vitest/Cypress for unit and E2E coverage.
