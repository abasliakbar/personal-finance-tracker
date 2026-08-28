# Ledgerly

A fully client-side personal finance tracker. Track income and expenses, visualize spending by category, set monthly budgets, and monitor your cash flow over time — all in the browser, with no backend or account required.

![Status](https://img.shields.io/badge/status-active-brightgreen)

## Features

- **Transactions** — Add, edit, and delete income/expense entries with category, date, and notes.
- **Dashboard** — At-a-glance summary cards for Net Balance, Income, and Expenses for the current month.
- **Cash Flow Chart** — Visual income vs. expense trend over the last 6 months (or custom range).
- **Category Breakdown** — Donut chart showing spending distribution across categories.
- **Monthly Budgets** — Set an overall or per-category monthly budget and track progress with a visual indicator.
- **Filtering & Search** — Filter recent transactions by type, category, date range, or note text.
- **Import / Export** — Import or export your financial data.
- **Bilingual UI** — Full Azerbaijani (AZ) and English (EN) language support, switchable at any time with no reload.
- **Dark / Light Mode** — Toggle between themes; your preference is remembered.
- **No Backend Required** — All data is stored locally in the browser (`localStorage`). Nothing is sent to a server.

## Tech Stack

- HTML, CSS, JavaScript (single-page app)
- Chart library for cash flow and category visualizations
- Browser `localStorage` for data persistence
- Client-side i18n system for AZ/EN translations

## Getting Started

This is a static, frontend-only application — no build step or server required.

1. Clone or download the repository.
2. Open `index.html` directly in your browser.

```bash
git clone <repository-url>
cd ledgerly
open index.html   # or double-click the file
```

## Usage

1. Click **"+ Əməliyyat əlavə et" / "+ Add Transaction"** to log income or an expense.
2. View your monthly summary (Net Balance, Income, Expenses) at the top of the dashboard.
3. Check the **Cash Flow** chart for trends and the **Categories** donut chart for spending breakdown.
4. Set an **Aylıq Büdcə / Monthly Budget** to track spending limits.
5. Use the language toggle (AZ/EN) and theme toggle (☀/🌙) in the top bar to personalize the interface.
6. Use **Import Data** / **Export Data** to back up or transfer your records between devices.

## Data & Privacy

All data lives in your browser's `localStorage`. No data is transmitted to any server or third party. Clearing your browser storage or using a different browser/device will not carry over your data — use the export feature to back it up.

## Localization

The interface fully supports:
- 🇦🇿 Azerbaijani (AZ)
- 🇬🇧 English (EN)

Switching languages updates all UI text, labels, categories, and chart/date labels immediately.

## Roadmap / Possible Improvements

- [ ] Multi-currency support
- [ ] Recurring transactions
- [ ] Cloud sync / multi-device support
- [ ] Additional language support

## License

This project is open for personal use and modification. Add a license of your choice if distributing publicly.
