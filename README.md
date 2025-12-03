# Daily Expense Tracker Mobile App

A modern, mobile-first Progressive Web App (PWA) for tracking daily expenses with three main categories and comprehensive expense tracking.

## Features

### Three Main Categories

1. **Home Expense** - Tracks debit transactions for home-related expenses
2. **Other Expense** - Tracks debit transactions for other expenses
3. **Credit from Others** - Tracks credit transactions received from others

### Expense Sub-Categories

- Travel/Presto Card
- Food
- Provisions/Food Items
- Mobile
- Car EMI
- Rent
- Utilities
- Auto/Home Ins
- Misc
- Medical/Pampers
- Transfer
- Credit Card Payment

### Key Functionality

- ✅ Add, edit, and delete transactions
- ✅ View transactions by category
- ✅ Dashboard with summary cards showing totals
- ✅ **Category Summary Dashboard** - View expenses broken down by sub-category with payment method breakdown
- ✅ Separate tracking of Credit Card and Checking Account expenses
- ✅ Net balance calculation (Previous Balance + Credits - Checking Account Expenses)
  - Note: Credit card expenses are tracked separately and do not affect net balance
- ✅ Previous Balance tracking per account/month/year
- ✅ Recent transactions view
- ✅ Advanced filtering by account, month, year, and payment method
- ✅ Local storage for data persistence
- ✅ Mobile-responsive design
- ✅ Progressive Web App (PWA) support
- ✅ Offline functionality

## Getting Started

### Installation

1. Open `index.html` in a web browser
2. For best experience, use a mobile device or mobile browser emulator
3. To install as a PWA:
   - On mobile: Use "Add to Home Screen" option
   - On desktop: Use browser's install prompt

### Usage

1. **Dashboard**: 
   - View summary cards for all expense categories
   - See category-wise expense breakdown with payment method details
   - View recent transactions
   - Set previous balance for accurate net balance calculation
2. **Add Transaction**: 
   - Click the floating action button (FAB) or category-specific "Add" button
   - Select main category (Home Expense, Other Expense, or Credit from Others)
   - Choose expense sub-category
   - Select payment method (Checking Account or Credit Card) for expenses
   - Fill in amount, description, date, account, and person (for credits)
   - Save the transaction
3. **View by Category**: Navigate using the menu to view transactions by category
4. **Filter Transactions**: Use filters to view transactions by account, month, year, or payment method
5. **Edit/Delete**: Use the edit/delete buttons on any transaction
6. **Set Previous Balance**: Click the edit button on Previous Balance card to set opening balance

## File Structure

```
MOBILE APP PROJECT/
├── index.html          # Main HTML structure
├── styles.css          # Mobile-first responsive styles
├── app.js              # Application logic and functionality
├── manifest.json       # PWA manifest file
├── service-worker.js   # Service worker for offline support
└── README.md           # This file
```

## Technical Details

- **Storage**: Uses browser's localStorage for data persistence
- **Framework**: Vanilla JavaScript (no dependencies)
- **Icons**: Font Awesome 6.4.0 (CDN)
- **PWA**: Fully functional Progressive Web App
- **Responsive**: Mobile-first design, works on all screen sizes

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- PWA features require HTTPS (or localhost for development)

## Notes

- **Net Balance Calculation**: Net balance = Previous Balance + Credits - Checking Account Expenses
  - Credit card expenses are tracked separately and do not reduce net balance
  - This allows you to see your actual cash/checking account balance
- Data is stored locally in the browser
- Clearing browser data will remove all transactions
- Previous balances are stored per account/month/year combination
- For production use, consider adding cloud backup functionality

## Future Enhancements

- Export/Import functionality
- Enhanced data visualization (charts and graphs)
- Monthly/yearly reports with PDF export
- Cloud sync capability
- Budget setting and tracking
- Recurring expense reminders

