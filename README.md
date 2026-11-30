# UNIQUE BUSINESS MANAGEMENT (UBM) — Client Demo & Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=for-the-badge&logo=netlify)](https://www.netlify.com/)

> **Manage Your Business. Grow Your Success.**  
> An interactive portfolio showcase and client demonstration of a full-featured Business Management application engineered for automotive, HVAC, electrical, and technical field service operations.

---

## 📌 Client Demo & Portfolio Notice

> [!NOTE]
> **Purpose of this Build**: This repository and public deployment are prepared specifically as a **Professional Portfolio & Interactive Client Demo**.
>
> **Demo Architecture & Serverless Compatibility**:
> - **Zero-Database Public Rendering**: The public landing page, service highlights, workflow showcases, and pricing cards render server-side without requiring any database write operations.
> - **Local Development vs. Cloud SaaS**: The project is architected with **SQLite** for local development and self-contained demonstrations. For production deployments requiring permanent multi-tenant data storage, the Prisma schema can be mapped to an external managed relational database (e.g., PostgreSQL on Supabase, Neon, or AWS RDS).
> - **Security & Privacy**: No production credentials, real administrative accounts, private database records, or sensitive `.env` files are tracked in this repository.

---

## 👥 Role-Based Access Control (RBAC) Architecture

The application is structured around 5 granular operational tiers:

- **Super Admin**: SaaS platform-wide telemetry, tenant directory oversight, and subscription plan management.
- **Business Owner**: Full business operations, invoicing, expense tracking, and real-time Profit & Loss reports.
- **Manager**: Dispatch management, customer relations, and inventory stock adjustments.
- **Technician**: Field job tracking, assigned schedule inspection, and recording parts consumed on jobs.
- **Staff**: Front-desk scheduling and intake of incoming customer service requests.

---

## 🌟 Key Features & Architectural Modules

- 🏢 **Multi-Tenant Foundation**: Strict business tenant data isolation via `businessId` scoping and session-based role verification.
- 🎨 **Bespoke Luxury Palette (Strictly No Blue)**:
  - Deep Sea Green (`#0F4C45`)
  - Moss Green (`#3F5F4A`)
  - Emerald Green (`#19A974`)
  - Deep Purple (`#5B3A70`)
  - Plum Purple (`#7A4E78`)
  - Dark Charcoal Backdrops (`#101817`, `#17231F`)
- 👥 **Customer Management (CRM)**: Contact directory, vehicle/equipment histories, and lifetime spending totals.
- 🔧 **Service Requests & Job Dispatch**: Incoming request pipeline, converting requests into active jobs, and technician scheduling.
- 📦 **Automated Inventory Logic**:
  - Parts assigned to jobs automatically deduct from inventory stock.
  - Low stock warning triggers when items reach minimum reorder limits.
  - Supplier purchase orders increase stock counts upon completion.
- 💳 **Billing & Invoicing**: Automated calculation of line-items, tax rates, discounts, partial payments, and overdue balances.
- 📊 **Real-Time Financial Analytics**:
  $$\text{Net Profit} = \text{Gross Revenue} - \text{Parts Costs} - \text{Operating Expenses}$$
- 📑 **Data Export System**: Native CSV dataset export for Customers, Jobs, Invoices, Expenses, and Inventory.
- 🛡️ **Super Admin Control Center**: Accessible at `/admin` for tenant management, subscription tier configuration, and system activity logs.

---

## 🛠️ Technology Stack

| Component | Technology |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router, Server Actions, Dynamic API Endpoints) |
| **Language** | TypeScript 5.5 |
| **Styling** | Tailwind CSS with custom color tokens & glassmorphic surfaces |
| **ORM & Data** | Prisma ORM with SQLite configuration |
| **Authentication** | Jose (Stateless JWT in HTTP-Only Cookies) & BCryptJS Password Hashing |
| **Iconography** | Lucide React |
| **Deployment Target** | Netlify (`@netlify/plugin-nextjs`) / Vercel |

---

## 🚀 Local Setup Instructions

To run the application locally on your machine:

### 1. Clone the repository
```bash
git clone https://github.com/your-username/unique-business-management.git
cd unique-business-management
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
```bash
cp .env.example .env
```
Provide a secure random string for `JWT_SECRET`.

### 4. Initialize Database
```bash
npx prisma generate
npx prisma db push
```

### 5. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Netlify Public Client Demo Deployment

This project includes pre-configured `netlify.toml` settings for deployment using the Netlify Next.js runtime adapter:

1. **Push to GitHub**: Push the contents of this folder to your GitHub repository.
2. **Connect to Netlify**:
   - Go to [Netlify](https://app.netlify.com/) and select **"Add new site" > "Import an existing project"**.
   - Select your GitHub repository.
3. **Automatic Detection**: Netlify automatically reads `netlify.toml`:
   - **Build Command**: `npx prisma generate && next build`
   - **Publish Directory**: `.next`
   - **Plugin**: `@netlify/plugin-nextjs`
4. **Environment Variables**:
   In Netlify Site Settings > **Environment Variables**, set:
   - `JWT_SECRET`: A secure random 32+ character string.
   *(Note: For public frontend demos, no SQLite database URL configuration is needed on Netlify).*
5. **Deploy Site**: Click **Deploy site** to generate your live public showcase URL.

---

## 📁 Repository Structure

```text
├── prisma/
│   └── schema.prisma         # 26 Core multi-tenant database models
├── scripts/
│   └── seed.js               # Demo database seeder
├── src/
│   ├── app/                  # Next.js 14 App Router (Pages, APIs, Admin, Dashboard)
│   │   ├── admin/            # Super Admin SaaS control center
│   │   ├── api/              # Secure multi-tenant REST endpoints
│   │   ├── auth/             # Login, signup, and onboarding wizard
│   │   ├── dashboard/        # Business tenant operational modules
│   │   └── page.tsx          # High-converting SaaS landing page
│   ├── components/           # UI components, modals, sidebar, stat cards
│   └── lib/                  # Auth handlers, Prisma db instance, CSV exporter
├── .env.example              # Environment variables template (safe to commit)
├── .gitignore                # Production ignore list (excludes secrets/node_modules/db)
├── netlify.toml              # Netlify build & runtime configuration
├── next.config.js            # Next.js production configuration
├── package.json              # Project dependencies & build commands
└── tailwind.config.ts        # Luxury emerald/sea green/deep purple theme system
```

---

## 🔒 Security & Privacy Notice

- No actual API keys, production passwords, or secret `.env` files are tracked in this repository.
- Sensitive files (`.env`, `*.db`, `node_modules`, build outputs) are excluded by default in `.gitignore`.
- Password hashes use salt rounds via `bcryptjs`.
- Tenant data is strictly scoped per `businessId` in every query.

---

## 📄 License

This project is licensed under the MIT License.
