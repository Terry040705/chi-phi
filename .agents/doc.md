# SPEC-06 – PERSONAL EXPENSE MANAGEMENT APPLICATION

## Complete Product Requirements & AI Development Prompt Documentation

**Project:** Personal Expense Management Application
**Category:** Lifestyle / Basic
**Level:** Basic
**Version:** 1.0
**Development approach:** MVP-first, modular architecture

---

# PART 1. PROJECT OVERVIEW

## 1.1. Project Description

The Personal Expense Management Application is a web application that helps users record, organize, monitor, and analyze their personal income and expenses.

The system focuses on three primary functions:

1. Transaction recording and category management.
2. Monthly budget management.
3. Transaction visualization and personal financial reports.

The application also integrates AI to suggest suitable transaction categories based on transaction descriptions.

AI suggestions must be editable by users. The application does not require users to connect their bank accounts.

## 1.2. Business Objectives

| ID    | Objective                       | Expected Result                                            |
| ----- | ------------------------------- | ---------------------------------------------------------- |
| BO-01 | Simplify transaction recording  | Users can quickly record income and expenses               |
| BO-02 | Organize transactions           | Transactions are classified into categories                |
| BO-03 | Control monthly spending        | Users can create and monitor monthly budgets               |
| BO-04 | Visualize financial activities  | Users can understand spending through charts               |
| BO-05 | Provide intelligent suggestions | AI recommends categories from transaction descriptions     |
| BO-06 | Protect financial information   | Data is stored securely without requiring bank connections |

## 1.3. Scope

### In Scope – MVP

- Create, view, update, and delete transactions.
- Classify transactions into categories.
- Support income and expense transaction types.
- Create monthly budgets.
- View monthly financial summaries.
- Display expense charts.
- Filter transactions by date, category, and type.
- AI-based category suggestions.
- Allow users to edit AI suggestions.
- Provide sample transaction data.
- Generate monthly reports.

### Out of Scope – Initial MVP

- Direct bank account integration.
- Automatic bank transaction synchronization.
- Payment processing.
- Investment management.
- Cryptocurrency management.
- Multi-currency exchange.
- Automatic recurring payments.
- Advanced AI financial forecasting.

These features can be considered for future versions.

---

# PART 2. FUNCTIONAL REQUIREMENTS

| ID    | Functional Requirement | Description                                      | Priority |
| ----- | ---------------------- | ------------------------------------------------ | -------- |
| FR-01 | Transaction Management | Manage income and expense records                | High     |
| FR-02 | Category Management    | Organize transactions by category                | High     |
| FR-03 | Monthly Budget         | Create and monitor monthly budgets               | High     |
| FR-04 | Dashboard              | Display income, expenses, and balance            | High     |
| FR-05 | Financial Charts       | Visualize financial information                  | High     |
| FR-06 | Transaction Filtering  | Filter records using different criteria          | High     |
| FR-07 | Monthly Reports        | Summarize financial activities by month          | High     |
| FR-08 | AI Category Suggestion | Suggest categories from transaction descriptions | Medium   |
| FR-09 | Sample Data            | Provide demonstration transactions and reports   | High     |

## 2.1. Non-Functional Requirements

| ID     | Requirement       | Acceptance Goal                                                                                                    |
| ------ | ----------------- | ------------------------------------------------------------------------------------------------------------------ |
| NFR-01 | Performance       | Common dashboard and transaction queries should respond within 2 seconds under normal local development conditions |
| NFR-02 | Security          | Validate input on the server and protect AI API credentials                                                        |
| NFR-03 | Usability         | Users can record a transaction through a simple form                                                               |
| NFR-04 | Reliability       | Transactions must not be duplicated or partially saved                                                             |
| NFR-05 | Maintainability   | Separate UI, API, business logic, and database layers                                                              |
| NFR-06 | Data Integrity    | Transaction amounts, dates, types, and categories must be validated                                                |
| NFR-07 | Responsive Design | Support desktop, tablet, and mobile layouts                                                                        |

---

# PART 3. USER STORIES

## 3.1. User Role

**Primary Actor: Personal User**

The application is designed for an individual who wants to manage personal finances.

For the MVP, assume a single-user local deployment. Multi-user authentication and data isolation are future extensions unless required by the deployment environment.

## 3.2. User Story Table

| Story ID | Feature                | User Story                                                                                                                          | Priority |
| -------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------- |
| US-01    | Add Transaction        | As a user, I want to add an income or expense so that I can record my financial activities                                          | High     |
| US-02    | View Transactions      | As a user, I want to see all transactions so that I can track my financial history                                                  | High     |
| US-03    | Edit Transaction       | As a user, I want to update a transaction so that I can correct incorrect information                                               | High     |
| US-04    | Delete Transaction     | As a user, I want to delete an incorrect transaction so that my financial records remain accurate                                   | High     |
| US-05    | Manage Categories      | As a user, I want to organize transactions into categories so that I can understand where my money goes                             | High     |
| US-06    | Set Monthly Budget     | As a user, I want to set a monthly spending budget so that I can control my expenses                                                | High     |
| US-07    | Monitor Budget         | As a user, I want to see my budget usage so that I know whether I am overspending                                                   | High     |
| US-08    | View Dashboard         | As a user, I want to see my total income, expenses, and balance so that I can understand my financial situation                     | High     |
| US-09    | View Charts            | As a user, I want to see charts of my expenses so that I can identify spending patterns                                             | High     |
| US-10    | Filter Transactions    | As a user, I want to filter transactions by date, category, and type so that I can find specific records                            | High     |
| US-11    | View Monthly Report    | As a user, I want to view monthly financial reports so that I can evaluate my spending habits                                       | High     |
| US-12    | AI Category Suggestion | As a user, I want AI to suggest a transaction category based on its description so that I can record transactions more conveniently | Medium   |
| US-13    | Edit AI Suggestion     | As a user, I want to change an AI-suggested category so that I remain in control of my financial records                            | High     |
| US-14    | View Sample Data       | As a user, I want sample transactions and reports so that I can understand how the application works                                | High     |

## 3.3. User Story Details

### US-01: Add Transaction

**User Story**

As a user, I want to add an income or expense so that I can record my financial activities.

**Required Fields**

- Transaction type: Income or Expense.
- Description.
- Amount.
- Category.
- Transaction date.
- Optional note.

**Business Rules**

- Amount must be greater than zero.
- Description cannot be empty.
- Transaction type must be valid.
- Category must exist and be appropriate for the transaction type.
- Date must be valid.
- Currency for the MVP is VND.

### US-02: View Transactions

Users can:

- View a list of transactions.
- See transaction descriptions.
- See transaction amounts.
- See categories.
- See transaction dates.
- Distinguish income and expenses.

### US-05: Manage Categories

Suggested default categories:

**Expense Categories**

- Food & Dining.
- Transportation.
- Shopping.
- Entertainment.
- Education.
- Healthcare.
- Housing.
- Utilities.
- Other Expenses.

**Income Categories**

- Salary.
- Business.
- Freelance.
- Investment Income.
- Gift.
- Other Income.

Users can select an existing category. Creating custom categories is a proposed MVP extension.

### US-06: Set Monthly Budget

Users can:

- Select a month.
- Select a spending category or overall budget.
- Enter a budget amount.
- Update the budget.
- View current spending against the budget.

### US-12: AI Category Suggestion

Example:

Input description: "Lunch at KFC"

AI suggestion:

- Suggested category: Food & Dining.
- Confidence: Optional.
- Reason: The description indicates a food purchase.

The user can accept or change the suggestion before saving.

**Important:** AI must suggest categories only from the categories available in the system. It must not automatically save a transaction or override a user's selection.

---

# PART 4. ACCEPTANCE CRITERIA

Acceptance Criteria define the conditions that must be satisfied before a feature is considered complete.

## 4.1. Acceptance Criteria Table

| Story ID | Acceptance Criteria                                                                                                              | Expected Goal                       |
| -------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| US-01    | Given valid transaction information, when the user clicks Save, then the transaction is stored in the database                   | Transaction is created successfully |
| US-01    | Given an empty description or invalid amount, when the user submits, then the system displays validation errors                  | Invalid data is rejected            |
| US-02    | Given existing transactions, when the user opens the transaction page, then the system displays saved records                    | Transaction history is visible      |
| US-03    | Given an existing transaction, when the user updates valid information, then the database reflects the changes                   | Transaction is updated              |
| US-04    | Given an existing transaction, when the user confirms deletion, then the record is removed                                       | Transaction is deleted              |
| US-05    | Given an available category, when the user selects it, then the transaction is associated with that category                     | Correct classification              |
| US-06    | Given a valid monthly budget, when the user saves it, then the budget is stored for the selected month                           | Budget is created                   |
| US-07    | Given a budget and existing expenses, when the user views the budget, then the system displays spent amount and remaining amount | Budget usage is accurate            |
| US-08    | Given saved transactions, when the dashboard loads, then total income, total expenses, and balance are calculated correctly      | Financial summary is accurate       |
| US-09    | Given expense records, when the chart loads, then the chart represents expenses grouped by category                              | Chart matches transaction data      |
| US-10    | Given filter conditions, when the user applies filters, then only matching transactions are displayed                            | Correct filtering                   |
| US-11    | Given a selected month, when the user opens the report, then the system displays that month's income and expense summary         | Monthly report is accurate          |
| US-12    | Given a transaction description, when the user requests AI suggestions, then the system returns a valid suggested category       | AI suggestion is available          |
| US-13    | Given an AI suggestion, when the user selects another category, then the selected category is used when saving                   | User choice takes priority          |
| US-14    | Given a fresh application installation, when the user opens the dashboard, then sample transactions and reports are available    | Demonstration is functional         |

## 4.2. Important Calculation Rules

**Total Income**

Total Income = Sum of all income transactions in the selected period.

**Total Expenses**

Total Expenses = Sum of all expense transactions in the selected period.

**Balance**

Balance = Total Income - Total Expenses.

**Budget Remaining**

Remaining Budget = Budget Amount - Actual Expenses.

**Budget Usage Percentage**

Budget Usage = (Actual Expenses / Budget Amount) × 100%.

If the budget amount is zero, the system must handle the case without division by zero.

The dashboard, reports, and charts must use the same calculation rules and date boundaries.

---

# PART 5. UI/UX SPECIFICATION

## 5.1. Main Navigation

The proposed application contains five main navigation sections:

| Screen ID | Screen Name  | Purpose                       |
| --------- | ------------ | ----------------------------- |
| UI-01     | Dashboard    | Display financial overview    |
| UI-02     | Transactions | Manage income and expenses    |
| UI-03     | Budgets      | Manage monthly budgets        |
| UI-04     | Reports      | Analyze financial activities  |
| UI-05     | Categories   | Manage transaction categories |

## 5.2. Dashboard UI

**Components**

1. Total Income Card.
2. Total Expenses Card.
3. Current Balance Card.
4. Monthly Budget Overview.
5. Expense Distribution Chart.
6. Recent Transactions.
7. Month Selector.

**Expected Layout**

- Sidebar navigation.
- Header with current month.
- Financial summary cards.
- Expense chart.
- Recent transaction list.

## 5.3. Transaction UI

**Components**

- Add Transaction button.
- Income/Expense selector.
- Search input.
- Category filter.
- Date range filter.
- Transaction table.
- Edit and Delete actions.

**Add Transaction Form**

| Field       | UI Component      | Validation        |
| ----------- | ----------------- | ----------------- |
| Type        | Segmented control | Required          |
| Description | Text input        | Required          |
| Amount      | Number input      | Greater than zero |
| Category    | Dropdown          | Required          |
| Date        | Date picker       | Valid date        |
| Note        | Text area         | Optional          |

## 5.4. Budget UI

**Components**

- Monthly budget selector.
- Overall budget.
- Category budgets (optional extension).
- Actual spending.
- Remaining budget.
- Progress bar.
- Budget warning indicator.

## 5.5. Reports UI

**Components**

- Monthly report selector.
- Total income.
- Total expenses.
- Net balance.
- Expense distribution pie chart.
- Monthly spending bar chart.
- Category breakdown.
- Transaction filtering.

## 5.6. UI Design Guidelines

- Use a clean and modern financial dashboard.
- Use consistent spacing and typography.
- Use cards to separate financial information.
- Use green for income and red/orange for expenses.
- Use clear icons for categories.
- Display currency in VND formatting.
- Provide empty states when there are no transactions.
- Provide loading and error states.
- Include confirmation before deleting a transaction.
- Support responsive screen sizes.

---

# PART 6. API SPECIFICATION

## 6.1. Proposed Backend Architecture

Recommended stack:

- Frontend: React.
- Backend: Node.js + Express.
- Database: SQLite.
- Chart Library: Recharts.
- API Format: REST API.
- Data Format: JSON.

React communicates with Express through HTTP requests. Express handles business logic and database operations.

## 6.2. API Endpoint Table

| Method | Endpoint                          | Purpose                        |
| ------ | --------------------------------- | ------------------------------ |
| GET    | /api/transactions                 | Retrieve transactions          |
| GET    | /api/transactions/:id             | Retrieve one transaction       |
| POST   | /api/transactions                 | Create a transaction           |
| PUT    | /api/transactions/:id             | Update a transaction           |
| DELETE | /api/transactions/:id             | Delete a transaction           |
| GET    | /api/categories                   | Retrieve categories            |
| POST   | /api/categories                   | Create a category              |
| PUT    | /api/categories/:id               | Update a category              |
| DELETE | /api/categories/:id               | Delete a category              |
| GET    | /api/budgets                      | Retrieve budgets               |
| POST   | /api/budgets                      | Create a budget                |
| PUT    | /api/budgets/:id                  | Update a budget                |
| GET    | /api/dashboard/summary            | Retrieve financial summary     |
| GET    | /api/reports/monthly              | Retrieve monthly report        |
| GET    | /api/reports/expenses-by-category | Retrieve category statistics   |
| POST   | /api/ai/suggest-category          | Request AI category suggestion |

## 6.3. Example API Request

**Create Transaction**

POST /api/transactions

Request:

```json
{
  "type": "expense",
  "description": "Lunch at KFC",
  "amount": 85000,
  "categoryId": 1,
  "transactionDate": "2026-12-02",
  "note": "Lunch"
}
```

Successful response:

```json
{
  "success": true,
  "message": "Transaction created successfully",
  "data": {
    "id": 101,
    "type": "expense",
    "description": "Lunch at KFC",
    "amount": 85000,
    "categoryId": 1,
    "transactionDate": "2026-12-02"
  }
}
```

## 6.4. Example AI API Request

POST /api/ai/suggest-category

Request:

```json
{
  "description": "Lunch at KFC",
  "type": "expense"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "suggestedCategoryId": 1,
    "suggestedCategoryName": "Food & Dining",
    "reason": "The description indicates a food purchase."
  }
}
```

The category ID must correspond to an existing category.

The backend must validate AI output before returning it to the frontend.

## 6.5. API Design Rules

- Use appropriate HTTP methods.
- Return consistent JSON responses.
- Validate all incoming data.
- Use correct HTTP status codes.
- Handle missing records.
- Handle database errors.
- Prevent invalid category references.
- Use parameterized SQL queries.
- Keep AI API credentials on the server.
- Never expose secret keys in React source code.

---

# PART 7. DATABASE DESIGN

## 7.1. Database Technology

**SQLite**

Reason:

- Lightweight database.
- Simple local setup.
- No separate database server required.
- Suitable for a small MVP.
- Supports SQL queries and relational data.

## 7.2. Proposed Database Tables

### Table 1: transactions

| Column           | Type                | Description             |
| ---------------- | ------------------- | ----------------------- |
| id               | INTEGER PRIMARY KEY | Transaction ID          |
| type             | TEXT                | income or expense       |
| description      | TEXT                | Transaction description |
| amount           | INTEGER             | Amount in VND           |
| category_id      | INTEGER             | Reference to categories |
| transaction_date | TEXT                | Transaction date        |
| note             | TEXT                | Optional note           |
| created_at       | TEXT                | Creation timestamp      |
| updated_at       | TEXT                | Last update timestamp   |

Use integer VND amounts to avoid floating-point rounding errors for this MVP.

### Table 2: categories

| Column     | Type                | Description        |
| ---------- | ------------------- | ------------------ |
| id         | INTEGER PRIMARY KEY | Category ID        |
| name       | TEXT                | Category name      |
| type       | TEXT                | income or expense  |
| icon       | TEXT                | Category icon      |
| color      | TEXT                | Display color      |
| created_at | TEXT                | Creation timestamp |

### Table 3: budgets

| Column      | Type                | Description                 |
| ----------- | ------------------- | --------------------------- |
| id          | INTEGER PRIMARY KEY | Budget ID                   |
| month       | TEXT                | Budget month, YYYY-MM       |
| amount      | INTEGER             | Budget amount               |
| category_id | INTEGER NULL        | Optional category reference |
| created_at  | TEXT                | Creation timestamp          |
| updated_at  | TEXT                | Update timestamp            |

For the MVP, allow one overall budget per month. Category-specific budgets can be added as an extension.

## 7.3. Database Relationships

- One category can contain many transactions.
- One transaction belongs to one category.
- One monthly budget can optionally reference a category.
- A category must not be deleted while referenced by transactions unless the system provides a safe reassignment strategy.

## 7.4. Database Integrity Rules

- Amount must be greater than zero.
- Type must be income or expense.
- Category must exist.
- Category type must match transaction type.
- Month must follow YYYY-MM.
- Budget amount cannot be negative.
- Foreign keys must be enabled.
- Use database transactions for operations that modify multiple related records.

---

# PART 8. SERVER & DEVELOPMENT TOOLS

## 8.1. Recommended Technology Stack

| Layer            | Technology                  | Responsibility                              |
| ---------------- | --------------------------- | ------------------------------------------- |
| Frontend         | React                       | Build the user interface                    |
| Styling          | CSS / Tailwind CSS          | Manage interface styling                    |
| Charts           | Recharts                    | Visualize financial information             |
| Backend          | Node.js                     | Run server-side JavaScript                  |
| API Framework    | Express.js                  | Handle REST API requests                    |
| Database         | SQLite                      | Store transactions, categories, and budgets |
| Database Library | better-sqlite3 or sqlite3   | Connect backend to SQLite                   |
| AI Provider      | Configurable AI API         | Suggest transaction categories              |
| HTTP Client      | Fetch or Axios              | Connect frontend to backend                 |
| Code Editor      | Visual Studio Code / Cursor | Develop the application                     |
| Version Control  | Git                         | Track source code changes                   |
| API Testing      | Postman                     | Test API endpoints                          |

## 8.2. Suggested Project Structure

```text
personal-expense-manager/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── SummaryCard.jsx
│   │   │   ├── TransactionForm.jsx
│   │   │   ├── TransactionTable.jsx
│   │   │   ├── BudgetProgress.jsx
│   │   │   └── ExpenseChart.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Transactions.jsx
│   │   │   ├── Budgets.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── Categories.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── transactionService.js
│   │   │   ├── categoryService.js
│   │   │   ├── budgetService.js
│   │   │   └── reportService.js
│   │   │
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── transactionRoutes.js
│   │   │   ├── categoryRoutes.js
│   │   │   ├── budgetRoutes.js
│   │   │   ├── dashboardRoutes.js
│   │   │   └── aiRoutes.js
│   │   │
│   │   ├── controllers/
│   │   ├── services/
│   │   │   ├── transactionService.js
│   │   │   ├── budgetService.js
│   │   │   ├── reportService.js
│   │   │   └── aiService.js
│   │   │
│   │   ├── repositories/
│   │   ├── middleware/
│   │   ├── database/
│   │   │   ├── connection.js
│   │   │   ├── migrations/
│   │   │   └── seed.js
│   │   │
│   │   └── app.js
│   │
│   ├── data/
│   │   └── expenses.db
│   │
│   └── package.json
│
├── .env
├── .gitignore
└── README.md
```

## 8.3. Environment Variables

Example:

```env
PORT=5000
DATABASE_PATH=./data/expenses.db
AI_API_KEY=your_secret_key
AI_MODEL=your_configured_model
```

The actual AI provider, model, and API endpoint must be configured during implementation.

Add `.env` to `.gitignore`. Provide a `.env.example` file without real credentials.

---

# PART 9. SYSTEM INTEGRATION

## 9.1. Overall Architecture

```text
              USER
                |
                v
        REACT FRONTEND
                |
        User Interaction
                |
                v
          API SERVICES
                |
          HTTP / JSON
                |
                v
       NODE.JS + EXPRESS
                |
        BUSINESS LOGIC
                |
        +-------+-------+
        |       |       |
        v       v       v
    Transaction Budget  AI
      Service  Service Service
        |       |       |
        +-------+-------+
                |
                v
           SQLITE DB
                |
          Query Results
                |
                v
        EXPRESS RESPONSE
                |
                v
        REACT STATE UPDATE
                |
                v
         UPDATED UI / CHARTS
```

## 9.2. Transaction Creation Flow

1. User opens the Transactions page.
2. User clicks Add Transaction.
3. React displays the transaction form.
4. User enters transaction information.
5. React validates basic form fields.
6. React sends POST /api/transactions.
7. Express receives the request.
8. Backend validates the data.
9. Transaction service applies business rules.
10. Repository saves the transaction in SQLite.
11. Backend returns a success response.
12. React updates the transaction list.
13. Dashboard statistics are refreshed.

## 9.3. Dashboard Data Flow

1. User opens Dashboard.
2. React requests dashboard summary.
3. Express calls the dashboard service.
4. Service queries transactions and budgets.
5. Database returns relevant records.
6. Backend calculates totals and statistics.
7. API returns summary data.
8. React displays summary cards and charts.

## 9.4. AI Category Suggestion Flow

1. User enters a transaction description.
2. User clicks Suggest Category.
3. React sends the description and transaction type to the backend.
4. Backend retrieves valid categories from SQLite.
5. AI service sends the description and allowed categories to the AI provider.
6. AI returns a structured category suggestion.
7. Backend validates the suggested category.
8. Backend returns the suggestion to React.
9. React displays the suggested category.
10. User accepts or changes the suggestion.
11. User saves the transaction.

**AI is an optional assistance layer. The application must remain usable if the AI provider is unavailable.**

---

# PART 10. AI INTEGRATION DESIGN

## 10.1. AI Responsibilities

AI is responsible for:

- Understanding transaction descriptions.
- Suggesting suitable existing categories.
- Providing a short explanation.
- Returning structured output.

AI is NOT responsible for:

- Saving transactions directly.
- Changing existing transaction records.
- Accessing bank accounts.
- Calculating authoritative financial balances.
- Making financial decisions for users.

## 10.2. AI Prompt Template

```text
You are a transaction categorization assistant.

Your task is to suggest the most suitable category
for a personal financial transaction.

Transaction:
Description: {{description}}
Type: {{transaction_type}}

Available categories:
{{available_categories}}

Rules:
1. Select only one category from the provided list.
2. Do not invent category IDs.
3. The category type must match the transaction type.
4. If the description is unclear, return needs_review.
5. Do not create or save transactions.
6. Return valid JSON only.

Expected output:
{
  "suggestedCategoryId": 1,
  "suggestedCategoryName": "Food & Dining",
  "reason": "The transaction appears to be a food purchase.",
  "needsReview": false
}
```

## 10.3. AI Error Handling

- If the AI API fails, allow manual category selection.
- If AI returns an unknown category ID, reject the suggestion.
- If the description is ambiguous, request user confirmation.
- Never trust AI output without backend validation.
- Avoid sending unnecessary personal financial information to the AI provider.

---

# PART 11. TESTING & PRODUCT ACCEPTANCE

## 11.1. Main Test Scenarios

| Test ID | Scenario                           | Expected Result                    |
| ------- | ---------------------------------- | ---------------------------------- |
| TC-01   | Create a valid expense             | Transaction is saved               |
| TC-02   | Create a valid income              | Transaction is saved               |
| TC-03   | Submit an empty description        | Validation error appears           |
| TC-04   | Enter an amount of zero            | Transaction is rejected            |
| TC-05   | Select an invalid category         | Request is rejected                |
| TC-06   | Update a transaction               | Updated data is displayed          |
| TC-07   | Delete a transaction               | Transaction disappears             |
| TC-08   | Create monthly budget              | Budget is saved                    |
| TC-09   | Calculate monthly expenses         | Total is correct                   |
| TC-10   | Apply category filter              | Matching transactions appear       |
| TC-11   | Load expense chart                 | Chart reflects database records    |
| TC-12   | Request AI suggestion              | Suggested category is displayed    |
| TC-13   | AI provider unavailable            | Manual entry still works           |
| TC-14   | Start application with sample data | Dashboard shows demonstration data |

## 11.2. Final MVP Acceptance Checklist

- [ ] Application starts successfully.
- [ ] SQLite database is initialized.
- [ ] Sample categories are available.
- [ ] Sample transactions are available.
- [ ] User can add income.
- [ ] User can add expenses.
- [ ] User can edit transactions.
- [ ] User can delete transactions.
- [ ] User can filter transactions.
- [ ] User can create monthly budgets.
- [ ] Dashboard calculations are correct.
- [ ] Charts use actual database data.
- [ ] Monthly reports work.
- [ ] AI category suggestions work when configured.
- [ ] Users can manually change AI suggestions.
- [ ] AI failure does not break the application.
- [ ] API keys are not exposed in frontend code.
- [ ] UI works on desktop and mobile.

---

# PART 12. DESIGN EXPLANATION

## 12.1. Why React?

React is selected to build a component-based frontend.

Advantages:

- Reusable components.
- Easier state management.
- Dynamic interface updates.
- Clear separation between pages and components.
- Suitable for dashboard applications.

Example:

The SummaryCard component can be reused for Total Income, Total Expenses, and Current Balance.

## 12.2. Why Recharts?

Recharts is designed for chart visualization in React.

It supports:

- Pie charts.
- Bar charts.
- Line charts.
- Responsive charts.
- Data-driven visualization.

For this application:

- Pie chart: Show expense distribution by category.
- Bar chart: Compare income and expenses across months.
- Line chart: Track spending trends over time.

Charts must be generated from actual API data, not hardcoded demonstration values.

## 12.3. Why SQLite?

SQLite is suitable for a small personal expense application.

Advantages:

- Easy to configure.
- Lightweight.
- No separate database server.
- Supports relational data.
- Suitable for local development and MVP demonstration.

If the application later requires multiple users, cloud deployment, or higher concurrency, PostgreSQL can be considered.

## 12.4. Why Node.js and Express?

Express provides a clear API layer between React and SQLite.

The backend is responsible for:

- Validating data.
- Enforcing business rules.
- Processing calculations.
- Managing database operations.
- Handling AI requests.
- Returning consistent responses.

This prevents important business logic from being implemented only in the frontend.

## 12.5. Why Separate Services and Repositories?

**Routes:** Define API URLs.

**Controllers:** Receive requests and return responses.

**Services:** Implement business rules.

**Repositories:** Execute database operations.

**Database:** Persist application information.

This structure makes the application easier to test, maintain, and expand.

## 12.6. Why AI Category Suggestions?

AI reduces the effort required to classify transactions.

However, AI may misunderstand ambiguous descriptions.

Therefore:

- AI suggests.
- Backend validates.
- User confirms.
- Database stores the final user-approved category.

This design preserves user control and data accuracy.

---

# PART 13. MASTER PROMPT FOR AI CODING AGENTS

Copy the following prompt into Cursor, Claude, or another AI coding agent.

## MASTER PROMPT

You are a senior full-stack software engineer and system architect.

Your task is to build a complete Personal Expense Management Application based on the following requirements.

### 1. Project Objective

Build a web application that helps users:

- Record income and expenses.
- Manage transaction categories.
- Set monthly budgets.
- Monitor financial activities.
- View charts and monthly reports.
- Receive AI-based transaction category suggestions.

The application must not require bank account integration.

### 2. Technology Stack

Frontend:

- React.
- CSS or Tailwind CSS.
- Recharts.
- Fetch API or Axios.

Backend:

- Node.js.
- Express.js.
- REST API.

Database:

- SQLite.

AI:

- Configurable external AI API.
- Server-side API key management.

### 3. Functional Requirements

Implement:

1. Transaction CRUD.
2. Income and expense categories.
3. Monthly budget management.
4. Financial dashboard.
5. Expense distribution charts.
6. Transaction filtering.
7. Monthly reports.
8. AI category suggestions.
9. Manual category correction.
10. Sample data initialization.

### 4. Architecture Requirements

Use a modular architecture.

Frontend must communicate with the backend through REST APIs.

Backend must separate:

- Routes.
- Controllers.
- Services.
- Repositories.
- Database.

Do not place database queries directly inside React components.

Do not place all business logic inside API route handlers.

### 5. Database Requirements

Create:

- transactions table.
- categories table.
- budgets table.

Implement:

- Primary keys.
- Foreign keys.
- Data validation.
- Appropriate indexes.
- Database initialization.
- Sample data seeding.

Use integer VND amounts.

### 6. UI/UX Requirements

Build a modern, clean financial dashboard.

Include:

- Sidebar navigation.
- Summary cards.
- Transaction forms.
- Transaction table.
- Budget progress.
- Expense charts.
- Monthly report.
- Responsive layout.

The UI must display:

- Loading states.
- Empty states.
- Validation errors.
- API errors.
- Success notifications.

### 7. AI Requirements

AI must suggest categories based on transaction descriptions.

AI must:

- Use categories retrieved from the database.
- Return structured JSON.
- Never invent category IDs.
- Never automatically save transactions.
- Allow users to edit suggestions.

Keep all AI API credentials on the backend.

If AI is unavailable, users must still be able to manage transactions manually.

### 8. Code Quality Requirements

- Use reusable components.
- Use clear naming conventions.
- Follow separation of concerns.
- Handle exceptions.
- Validate input on the backend.
- Use parameterized SQL queries.
- Avoid duplicated code.
- Write understandable comments.
- Avoid unnecessary dependencies.

### 9. Implementation Rules

Do not generate the entire application in one uncontrolled response.

Follow these stages:

Stage 1: Analyze requirements and propose the architecture.

Stage 2: Create the project structure and configure dependencies.

Stage 3: Create SQLite database, migrations, and sample data.

Stage 4: Implement backend APIs.

Stage 5: Test backend APIs.

Stage 6: Implement React pages and reusable components.

Stage 7: Connect React to backend APIs.

Stage 8: Implement Recharts visualizations.

Stage 9: Integrate AI category suggestions.

Stage 10: Perform testing, fix bugs, and write documentation.

At the end of each stage:

1. List created files.
2. Explain their responsibilities.
3. Explain how they connect to other components.
4. Identify incomplete tasks.
5. Run or describe relevant tests.
6. Wait for approval before moving to the next stage.

### 10. Final Deliverables

Provide:

- Complete frontend source code.
- Complete backend source code.
- SQLite database initialization.
- Sample transaction data.
- API documentation.
- README.md.
- Environment configuration example.
- Test cases.
- Instructions to run the application.

The final application must be functional, not just a static UI prototype.

Do not claim a feature is complete unless its actual implementation and tests support that claim.

---

# PART 14. IMPLEMENTATION PROMPTS

Use these prompts individually after the Master Prompt.

## Prompt 01 – Requirement Analysis

Analyze the Personal Expense Management Application requirements.

Create:

- Functional requirements.
- Non-functional requirements.
- User stories.
- Acceptance criteria.
- Business rules.
- System architecture.
- Database relationship design.

Do not write implementation code yet.

Identify missing requirements and state your assumptions explicitly.

## Prompt 02 – Project Setup

Create the React frontend and Node.js + Express backend.

Configure:

- Project structure.
- Dependencies.
- Development scripts.
- Environment variables.
- Frontend/backend connection.
- Error handling structure.

Provide installation and startup instructions.

## Prompt 03 – Database Implementation

Create the SQLite database.

Implement:

- Transactions.
- Categories.
- Budgets.
- Foreign keys.
- Constraints.
- Indexes.
- Database initialization.
- Sample data.

Explain every table and its relationships.

## Prompt 04 – Backend API

Implement all required REST API endpoints.

Use:

- Routes.
- Controllers.
- Services.
- Repositories.

Include validation, error handling, HTTP status codes, and API testing examples.

## Prompt 05 – Frontend Development

Build the React interface.

Implement:

- Dashboard.
- Transactions.
- Budgets.
- Reports.
- Categories.

Use reusable components and a consistent design system.

Do not use hardcoded data when real API data is available.

## Prompt 06 – Dashboard & Charts

Connect dashboard data to backend APIs.

Implement:

- Total income.
- Total expenses.
- Balance.
- Budget remaining.
- Expense pie chart.
- Monthly bar chart.
- Recent transactions.

Verify that chart values match database calculations.

## Prompt 07 – AI Integration

Implement AI-based category suggestions.

Requirements:

- Send transaction description to backend.
- Retrieve valid categories from SQLite.
- Request an AI suggestion.
- Validate the returned category.
- Display the suggestion in React.
- Allow manual correction.
- Handle AI API errors.

Do not expose API keys in the frontend.

## Prompt 08 – Testing & Debugging

Review the complete application.

Test:

- Transaction CRUD.
- Category validation.
- Budget calculations.
- Dashboard calculations.
- Chart data.
- Report filtering.
- AI category suggestions.
- Error handling.
- Responsive interface.

Fix identified problems and report the actual test results.

## Prompt 09 – Final Documentation

Generate:

- README.md.
- Installation instructions.
- System architecture explanation.
- Database schema documentation.
- API documentation.
- User guide.
- Test case documentation.

Ensure the documentation matches the actual source code.

---

# PART 15. FINAL DEVELOPMENT PRINCIPLES

1. Follow the original SPEC-06 requirements.
2. Build the MVP before adding advanced features.
3. Do not integrate bank accounts.
4. Keep AI optional.
5. Never let AI overwrite user decisions.
6. Calculate financial values on the backend.
7. Use SQLite as the initial database.
8. Connect charts to actual database records.
9. Keep UI, API, business logic, and data layers separate.
10. Test each feature against its Acceptance Criteria.
11. Do not use fake functionality or buttons that do nothing.
12. Document every important design decision.

**FINAL PRODUCT GOAL**

Deliver a working personal expense management web application that allows users to record transactions, manage monthly budgets, visualize their spending habits, and receive editable AI category suggestions.

The product must be simple, reliable, maintainable, and suitable for an MVP demonstration.
