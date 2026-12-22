<div align="center">

# 🌾 ShetiMitra (शेतीमित्र)

### A Digital Agricultural Marketplace & Decision-Support Platform

Empowering Indian farmers through market intelligence, agricultural commerce, AI-driven decision-support concepts and transparent supply chain management.

[![Live Prototype](https://img.shields.io/badge/LIVE_PROTOTYPE-Explore_Now-2E7D32?style=for-the-badge&logo=vercel)](https://shetimitra-sfqc.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/omkarsatpute18/Shetimitra)

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployment-Vercel-black?style=flat-square&logo=vercel)
![Status](https://img.shields.io/badge/Status-Functional_Prototype-success?style=flat-square)

### [🚀 Explore the Live Working Prototype](https://shetimitra-sfqc.vercel.app/)

</div>

---

## 📌 Project Overview

**ShetiMitra** is a digital agricultural marketplace and decision-support platform designed to bridge the gap between farmers, buyers, Farmer Producer Organizations (FPOs), and transportation service providers.

The platform brings together agricultural market information, crop management, buyer discovery, demand forecasting demonstrations, transportation planning, storage management, and digital trade workflows within a single multilingual interface.

Rather than focusing exclusively on the highest market price, ShetiMitra demonstrates how farmers can evaluate selling opportunities by considering transportation costs, market demand, location, and estimated net realization.

The project is developed as a functional proof of concept with a modular frontend architecture, sample agricultural datasets, browser-based persistence, and role-specific dashboards.

---

## 🎯 Problem Statement

Indian farmers frequently face challenges such as:

- Limited access to reliable agricultural market information.
- Difficulty identifying suitable buyers.
- Dependence on intermediaries.
- Uncertainty regarding crop prices and future demand.
- High transportation and logistics costs.
- Limited access to storage facilities.
- Fragmented agricultural services.
- Lack of transparency in agricultural trade.
- Language barriers in digital platforms.

ShetiMitra explores a unified digital solution to these challenges through data-driven decision support and agricultural supply chain coordination.

---

## 💡 Proposed Solution

ShetiMitra provides a centralized platform where users can:

- Compare agricultural market prices.
- Evaluate estimated net proceeds across different markets.
- Manage crops and create selling lots.
- Discover potential buyers.
- Review and manage purchase offers.
- Explore crop-demand forecasting demonstrations.
- Compare transportation and storage options.
- Explore collective selling through FPOs.
- Access agricultural scheme information.
- Interact with a multilingual digital interface.

---

## 🚀 Live Working Prototype

The application is deployed on Vercel and can be accessed without installing any software.

### 🔗 [Click Here to Access ShetiMitra](https://shetimitra-sfqc.vercel.app/)

### How to Explore the Application

1. Open the live prototype.
2. Click on the **Demo Login** option.
3. Choose one of the available user roles.
4. Explore the corresponding dashboard.
5. Navigate through the available agricultural tools and features.
6. Switch between English, Marathi, and Hindi using the language selector.

Use sample information while exploring the prototype.

---

## 👥 User Roles

| User Role | Responsibilities and Features |
|---|---|
| 🌾 Farmer | Crop management, market comparison, buyer discovery, crop lots, offers and agricultural decision support |
| 🛒 Buyer / Merchant | Explore agricultural procurement and available produce |
| 🏢 FPO Lead | Collective marketing, produce aggregation and farmer organization workflows |
| 🚚 Transport Operator | Agricultural logistics, shared transport and route planning demonstrations |

The repository also includes an administration dashboard component.

---

## ✨ Key Features

### 1. Farmer Dashboard

- Centralized agricultural activity overview.
- Crop management.
- Market information.
- Offers and sales overview.
- Navigation to agricultural services.

### 2. Agricultural Market Intelligence

- Sample APMC market prices.
- Minimum, maximum and modal price information.
- Market demand indicators.
- Market arrivals information.
- Agricultural price comparisons.

### 3. Smart Market Comparison

- Compare agricultural markets.
- Evaluate quoted crop prices.
- Consider transportation expenses.
- Estimate distance-related costs.
- Compare estimated net realization.

### 4. AI Decision-Support Assistant

- Keyword-based agricultural question answering.
- Data-driven market suggestions.
- Buyer discovery recommendations.
- Sell-now versus wait scenarios.
- Storage and transportation comparisons.
- Illustrative demand forecasting.

### 5. Crop Demand Forecasting

- Crop-specific sample demand forecasts.
- Illustrative future price ranges.
- Consumer and bulk-buyer demand breakdowns.
- Sample confidence indicators.
- Agricultural demand visualization.

The current forecasts use predefined demonstration data rather than a trained and evaluated machine-learning model.

### 6. Crop Quality Grading

- Crop-quality assessment interface.
- Demonstration of agricultural grading workflows.
- Foundation for future computer vision integration.

### 7. Buyer Discovery

- Browse sample buyer profiles.
- Explore crop procurement requirements.
- Review buyer-related information.
- Demonstrate direct agricultural marketing opportunities.

### 8. Crop Lot Management

- Manage produce information.
- Create agricultural selling lots.
- Explore buyer offers.
- Review agricultural sales workflows.

### 9. Transportation & Logistics

- Explore agricultural transport providers.
- Shared vehicle and freight concepts.
- Multi-stop route planning demonstrations.
- Illustrative transportation cost comparisons.

### 10. Storage & Warehouse Management

- Explore sample warehouse options.
- Compare storage capacity.
- Review storage costs and facilities.
- Evaluate proximity to agricultural markets.

### 11. Payments & Sales

- Demonstration of agricultural payment workflows.
- Illustrative escrow concepts.
- Sales records and transaction-related interfaces.

Actual financial transactions are not processed by this prototype.

### 12. Government Schemes & Grievances

- Government agricultural scheme information interfaces.
- Agricultural grievance-related workflows.

### 13. Multilingual Support

The application supports:

- 🇬🇧 English
- मराठी — Marathi
- हिन्दी — Hindi

This improves accessibility for users with different language preferences.

---

## 🏗️ System Architecture

ShetiMitra follows a modular client-side architecture that separates presentation, application state, agricultural domain logic and browser-based persistence.

```mermaid
flowchart TD
    A[Users] --> B[React Frontend]

    B --> C[Role-Based Dashboards]
    B --> D[Application Context]
    B --> E[Service Layer]

    C --> F[Farmer Dashboard]
    C --> G[Buyer Dashboard]
    C --> H[FPO Dashboard]
    C --> I[Transport Dashboard]

    E --> J[Market Intelligence]
    E --> K[AI Decision Support]
    E --> L[Buyer and Farmer Services]
    E --> M[Transport and Storage Services]
    E --> N[Payment Services]

    J --> O[Sample Datasets]
    K --> O
    L --> O
    M --> O

    D --> P[Browser Database]
    P --> Q[IndexedDB]
    P --> R[LocalStorage]
```

---

## 🔄 Application Workflow

```mermaid
flowchart TD
    A[Open ShetiMitra] --> B[Select Language]
    B --> C[Demo Login]
    C --> D[Select User Role]
    D --> E[Role-Specific Dashboard]
    E --> F[Manage Crop Information]
    F --> G[Compare Market Prices]
    G --> H[Explore AI Insights]
    H --> I[Discover Buyers]
    I --> J[Create Crop Lot]
    J --> K[Review Offers]
    K --> L[Sales Workflow]
    L --> M[Transport Planning]
    L --> N[Illustrative Payment Workflow]
```

---

## 📊 Real-World Use Case

Consider a farmer who has 10 quintals of onions available for sale.

The farmer wants to compare two agricultural markets.

| Parameter | Market A | Market B |
|---|---:|---:|
| Price per quintal | ₹2,800 | ₹3,000 |
| Crop quantity | 10 quintals | 10 quintals |
| Gross sale value | ₹28,000 | ₹30,000 |
| Estimated selling costs | ₹1,000 | ₹3,500 |
| Estimated net realization | ₹27,000 | ₹26,500 |

Although Market B offers a higher quoted price, Market A provides a higher estimated net realization in this illustrative scenario.

This demonstrates the importance of considering associated selling expenses instead of relying exclusively on quoted market prices.

### Calculation Concept

```text
Gross Sale Value = Crop Quantity × Market Price

Estimated Net Realization = Gross Sale Value - Applicable Selling Costs
```

Actual business profit would also require considering production, harvesting and other expenses.

---

## 🧠 AI and Data-Driven Decision Support

The AI service demonstrates how agricultural information can be converted into structured decision-support outputs.

The current implementation includes:

- Keyword-based question classification.
- Market data filtering and sorting.
- Agricultural cost calculations.
- Structured decision-support responses.
- Predefined crop-demand forecasting scenarios.
- Illustrative buyer recommendations.
- Mock vehicle route optimization results.

### AI Workflow

```mermaid
flowchart LR
    A[Farmer Question] --> B[Keyword Analysis]
    B --> C[Identify Query Category]
    C --> D[Retrieve Local Sample Data]
    D --> E[Apply Business Logic]
    E --> F[Calculate Estimated Results]
    F --> G[Structured Recommendations]
    G --> H[Display Insights]
```

### Implementation Status

| AI Capability | Current Implementation |
|---|---|
| Agricultural assistant | Rule-based question answering |
| Market recommendations | Dataset filtering and calculations |
| Demand forecasting | Predefined forecast scenarios |
| Route optimization | Mock multi-stop route results |
| Crop grading | Prototype interface |

The current architecture provides a foundation for future integration with machine-learning models, large language models and real-time agricultural APIs.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based frontend development |
| JavaScript | Application functionality and interaction logic |
| TypeScript | Type-safe application modules and services |
| Vite | Development server and production build tooling |
| Tailwind CSS | Responsive styling and interface design |
| React Context | Shared application state management |
| i18next | Internationalization |
| React i18next | Multilingual React integration |
| Recharts | Data visualization and charting |
| Leaflet | Geographic map visualization |
| React Leaflet | React-based map integration |
| Lucide React | User interface icons |
| IndexedDB | Browser-based user persistence |
| LocalStorage | Session storage and database fallback |
| Oxlint | Static code analysis |
| Git & GitHub | Version control |
| Vercel | Live application deployment |

---

## 🗄️ Database Architecture

ShetiMitra uses browser-based data persistence to demonstrate application functionality without requiring a separately deployed backend.

### IndexedDB

IndexedDB is used for storing application user records locally within the browser.

Its database module includes:

- User object storage.
- Phone number and role indexes.
- User lookup operations.
- User registration.
- User record persistence.

### LocalStorage

LocalStorage provides:

- User data fallback.
- Active demo session persistence.
- Local user information storage.

### Sample Datasets

The application uses local agricultural datasets containing:

- Crop information.
- Agricultural markets.
- Buyer profiles.
- Warehouse information.
- Farmer Producer Organizations.
- Transportation providers.

These datasets enable the application to demonstrate agricultural workflows without relying on external APIs.

```mermaid
flowchart TD
    A[React Application] --> B[Application Context]
    B --> C[ShetiMitra Database Module]
    C --> D[IndexedDB]
    C --> E[LocalStorage]
    D --> F[User Records]
    E --> G[Active Session]
    E --> H[Fallback User Records]
    A --> I[Service Modules]
    I --> J[Local Sample Datasets]
```

Browser-based persistence does not provide centralized, cross-device database synchronization.

---

## 📂 Project Structure

```text
Shetimitra/
│
├── .trae/
│   └── specs/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   │
│   ├── db/
│   │   └── shetiMitraDb.ts
│   │
│   ├── i18n/
│   ├── layouts/
│   ├── pages/
│   │
│   ├── services/
│   │   ├── aiService.ts
│   │   ├── buyerService.ts
│   │   ├── farmerService.ts
│   │   ├── fpoService.ts
│   │   ├── marketService.ts
│   │   ├── paymentService.ts
│   │   ├── storageService.ts
│   │   └── transportService.ts
│   │
│   ├── types/
│   ├── utils/
│   ├── App.css
│   ├── App.jsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.jsx
│   ├── main.tsx
│   └── test.js
│
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

---

## 📁 Directory Responsibilities

| Directory | Responsibility |
|---|---|
| `assets/` | Application visual assets |
| `components/` | Reusable user interface components |
| `context/` | Shared application state management |
| `data/` | Sample agricultural datasets |
| `db/` | Browser database and persistence logic |
| `i18n/` | Multilingual translation resources |
| `layouts/` | Application layout structures |
| `pages/` | Feature pages and user dashboards |
| `services/` | Agricultural domain and business logic |
| `types/` | TypeScript interfaces and data types |
| `utils/` | Reusable utility functions |

---

## ⚙️ Service Layer

| Service File | Responsibility |
|---|---|
| `aiService.ts` | Agricultural decision support, predefined forecasts and route scenarios |
| `buyerService.ts` | Buyer-related domain operations |
| `farmerService.ts` | Farmer-related domain operations |
| `fpoService.ts` | FPO-related domain operations |
| `marketService.ts` | Agricultural market operations |
| `paymentService.ts` | Illustrative payment-related operations |
| `storageService.ts` | Warehouse and storage-related operations |
| `transportService.ts` | Transportation and logistics operations |
| `shetiMitraDb.ts` | User database, registration and session persistence |

The service-oriented structure separates agricultural business logic from the user interface, improving maintainability and supporting future backend integration.

---

## 💻 Installation & Local Setup

### Prerequisites

Make sure the following tools are installed on your system:

- Git
- Node.js 22.13+ or a newer supported release
- npm

### Step 1: Clone the Repository

```bash
git clone https://github.com/omkarsatpute18/Shetimitra.git
```

### Step 2: Navigate to the Project Directory

```bash
cd Shetimitra
```

### Step 3: Install Dependencies

```bash
npm ci
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

Open the local URL displayed in your terminal, typically:

```text
http://localhost:5173
```

You can now explore ShetiMitra locally.

---

## 🧪 Available Commands

| Command | Description |
|---|---|
| `npm ci` | Install locked project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production build |
| `npm run lint` | Run static code analysis |
| `npm run preview` | Preview the production build |

### Generate a Production Build

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

---

## ☁️ Deployment

The application is deployed using Vercel.

### Live Application

**https://shetimitra-sfqc.vercel.app/**

### Deployment Configuration

| Configuration | Value |
|---|---|
| Hosting Platform | Vercel |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Version Control | GitHub |

---

## 🌍 Potential Impact

ShetiMitra explores how digital technology can contribute to:

- Improved agricultural market accessibility.
- More informed crop-selling decisions.
- Transparent agricultural trade.
- Better coordination between agricultural stakeholders.
- Reduced logistical inefficiencies.
- Collective marketing through FPOs.
- Increased accessibility through regional languages.
- Data-driven agricultural planning.

These are intended benefits of the proposed platform, rather than independently measured outcomes.

---

## 📈 Engineering Highlights

- Modular and reusable application architecture.
- Multiple role-specific agricultural dashboards.
- Data-driven agricultural market comparisons.
- Rule-based decision-support system.
- Browser-based database persistence.
- Multilingual application design.
- Responsive frontend development.
- Separation of UI and agricultural business logic.
- Deployment of an accessible working prototype.

---

## ⚠️ Project Status & Limitations

ShetiMitra is currently a functional agricultural technology prototype.

- Agricultural datasets contain sample information.
- AI forecasting outputs currently use predefined demonstration data.
- Route optimization results are illustrative.
- Authentication and role management are intended for demonstration purposes.
- Payment and escrow workflows do not process real financial transactions.
- Buyer verification and logistics workflows are not connected to production services.
- Browser-based data is not synchronized across multiple devices.
- Prototype adoption figures are illustrative and are not independently verified usage statistics.

---

## 🔮 Future Enhancements

- [ ] Real-time agricultural market API integration.
- [ ] Machine-learning-based crop price forecasting.
- [ ] Evaluated agricultural demand prediction models.
- [ ] Computer vision-based crop quality assessment.
- [ ] LLM-powered multilingual agricultural assistant.
- [ ] Secure backend API development.
- [ ] Centralized database integration.
- [ ] Server-side authentication and authorization.
- [ ] Verified buyer onboarding.
- [ ] Secure payment provider integration.
- [ ] Real vehicle route optimization.
- [ ] Agricultural weather information integration.
- [ ] Improved low-bandwidth accessibility.
- [ ] Automated application testing.
- [ ] Farmer and FPO feedback-based improvements.

---

## 🤝 Feedback & Contributions

Suggestions, feedback, and bug reports are welcome.

To report an issue or suggest an improvement, visit:

[GitHub Issues](https://github.com/omkarsatpute18/Shetimitra/issues)

---

## 👨‍💻 Author

### Omkar Satpute

Interested in Artificial Intelligence, Machine Learning, Data Science, and developing technology-driven solutions for real-world challenges.

[![GitHub](https://img.shields.io/badge/GitHub-omkarsatpute18-181717?style=for-the-badge&logo=github)](https://github.com/omkarsatpute18)
[![Live Project](https://img.shields.io/badge/Live_Project-ShetiMitra-2E7D32?style=for-the-badge&logo=vercel)](https://shetimitra-sfqc.vercel.app/)

---

<div align="center">

## 🌾 ShetiMitra — Technology for a Smarter Agricultural Ecosystem

**Connecting Farmers • Empowering Decisions • Enabling Digital Agriculture**

⭐ If you find this project interesting, consider starring the repository.

[View Live Prototype](https://shetimitra-sfqc.vercel.app/) | [GitHub Repository](https://github.com/omkarsatpute18/Shetimitra)

</div>
