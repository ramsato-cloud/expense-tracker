# Testing Guide - Expense Tracker Mobile App

## Quick Start Testing

### Method 1: Open Directly in Browser (Easiest)

1. **Navigate to the project folder:**
   ```
   MOBILE APP PROJECT/
   ```

2. **Double-click `index.html`** or right-click and select "Open with" your preferred browser (Chrome, Firefox, Edge, Safari)

3. **For best mobile experience:**
   - Open browser Developer Tools (F12 or Right-click → Inspect)
   - Click the device toggle icon (📱) or press `Ctrl+Shift+M` (Windows) / `Cmd+Shift+M` (Mac)
   - Select a mobile device preset (iPhone, Android, etc.)

### Method 2: Using a Local Server (Recommended for PWA)

#### Option A: Using Python (if installed)
```bash
# Navigate to the project folder
cd "MOBILE APP PROJECT"

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open: `http://localhost:8000`

#### Option B: Using Node.js (if installed)
```bash
# Install http-server globally (one time)
npm install -g http-server

# Navigate to project folder
cd "MOBILE APP PROJECT"

# Start server
http-server -p 8000
```
Then open: `http://localhost:8000`

#### Option C: Using VS Code Live Server Extension
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Testing Checklist

### ✅ Basic Functionality

#### 1. Navigation
- [ ] Click menu button (☰) - sidebar should open
- [ ] Click outside sidebar or close button - sidebar should close
- [ ] Navigate between Dashboard, Home Expense, Other Expense, Credit from Others
- [ ] Active menu item should be highlighted

#### 2. Dashboard View
- [ ] All summary cards display $0.00 initially
- [ ] Cards show correct colors (Home Expense: red, Other Expense: teal, Credit: green)
- [ ] Previous Balance card shows with edit button
- [ ] Net Balance card shows at bottom (should exclude credit card expenses)
- [ ] Category Summary section shows "No expenses recorded yet" initially
- [ ] Recent Transactions section shows empty state message

#### 3. Adding Transactions

**Test from FAB (Floating Action Button):**
- [ ] Click the + button (bottom right)
- [ ] Modal opens with "Add Transaction" title
- [ ] Main Category dropdown is visible
- [ ] Select "Home Expense" → Expense Category dropdown appears
- [ ] Select "Other Expense" → Expense Category dropdown appears
- [ ] Select "Credit from Others" → Person Name field appears
- [ ] Fill all required fields:
  - Main Category: Home Expense
  - Expense Category: Food
  - Amount: 25.50
  - Description: Grocery shopping
  - Date: Today's date
- [ ] Click Save
- [ ] Transaction appears in Dashboard and Home Expense view
- [ ] Summary card updates with new total

**Test from Category-Specific Add Button:**
- [ ] Go to "Home Expense" view
- [ ] Click "Add Expense" button
- [ ] Main Category should be hidden (pre-selected)
- [ ] Select Expense Category: Rent
- [ ] Enter amount: 1200
- [ ] Enter description: Monthly rent
- [ ] Save and verify it appears in Home Expense list

**Test Credit Transaction:**
- [ ] Go to "Credit from Others" view
- [ ] Click "Add Credit" button
- [ ] Person Name field should be visible
- [ ] Payment Method field should be hidden (not applicable for credits)
- [ ] Select Expense Category: Transfer
- [ ] Enter amount: 100
- [ ] Enter description: Loan from friend
- [ ] Enter person name: John
- [ ] Save and verify it appears in Credit list

#### 4. Expense Categories
Test all 12 sub-categories:
- [ ] Travel/Presto Card
- [ ] Food
- [ ] Provisions/Food Items
- [ ] Mobile
- [ ] Car EMI
- [ ] Rent
- [ ] Utilities
- [ ] Auto/Home Ins
- [ ] Misc
- [ ] Medical/Pampers
- [ ] Transfer
- [ ] Credit Card Payment

#### 5. Editing Transactions
- [ ] Click edit button (✏️) on any transaction
- [ ] Modal opens with pre-filled data
- [ ] Change amount to 50.00
- [ ] Change description
- [ ] Change expense category
- [ ] Save and verify changes appear

#### 6. Deleting Transactions
- [ ] Click delete button (🗑️) on any transaction
- [ ] Confirmation modal appears
- [ ] Click Cancel - transaction should remain
- [ ] Click delete again, then Confirm Delete
- [ ] Transaction should be removed
- [ ] Summary totals should update

#### 7. Payment Method Tracking
- [ ] Add expense with "Checking Account" payment method
- [ ] Add expense with "Credit Card" payment method
- [ ] Verify both appear in transactions
- [ ] Verify Credit Card Expenses card shows only credit card expenses
- [ ] Verify Checking Account Expenses card shows only checking account expenses
- [ ] Verify Net Balance excludes credit card expenses

#### 8. Previous Balance
- [ ] Click edit button on Previous Balance card
- [ ] Select Account: Account 1
- [ ] Select Month: Current month
- [ ] Select Year: Current year
- [ ] Enter amount: 1000
- [ ] Save
- [ ] Verify Previous Balance card shows $1,000.00
- [ ] Add some expenses and credits
- [ ] Verify Net Balance calculation includes previous balance
- [ ] Set different balances for different accounts/months
- [ ] Verify filters show correct previous balance

#### 9. Data Persistence
- [ ] Add several transactions
- [ ] Set previous balance
- [ ] Close the browser tab
- [ ] Reopen `index.html`
- [ ] All transactions should still be there
- [ ] Previous balance should still be set
- [ ] Summary totals should be correct

### ✅ Dashboard Calculations

#### Test Net Balance (Excludes Credit Card Expenses):
1. Set Previous Balance: $500
2. Add Home Expense (Checking Account): $100
3. Add Other Expense (Credit Card): $50
4. Add Credit: $200
5. **Expected Net Balance: $600** (500 + 200 - 100)
   - Note: Credit card expense ($50) is NOT deducted from net balance
   - Only checking account expenses affect net balance

#### Test Category Summary Dashboard:
- [ ] Add multiple expenses with different categories
- [ ] Go to Dashboard
- [ ] Scroll to "Expenses by Category" section
- [ ] Verify each category shows:
  - Category icon and name
  - Total amount spent
  - Number of transactions
  - Percentage of total expenses
  - Breakdown by Checking Account and Credit Card
  - Progress bar showing percentage
- [ ] Categories should be sorted by total amount (highest first)
- [ ] Verify filtering updates category summary correctly

#### Test Category Totals:
- [ ] Add 3 Home Expenses ($10, $20, $30) → Total should be $60
- [ ] Add 2 Other Expenses ($15, $25) → Total should be $40
- [ ] Add 2 Credits ($50, $100) → Total should be $150

### ✅ Mobile Responsiveness

#### Test on Different Screen Sizes:
- [ ] Desktop view (1920x1080)
- [ ] Tablet view (768x1024)
- [ ] Mobile view (375x667 - iPhone)
- [ ] Small mobile (320x568)

**Check:**
- [ ] All buttons are easily tappable
- [ ] Text is readable
- [ ] Forms are not cut off
- [ ] Modals fit on screen
- [ ] Summary cards stack properly on mobile

### ✅ PWA Features (Progressive Web App)

#### Install as PWA:
1. Open app in Chrome/Edge
2. Look for install prompt or click menu (⋮) → "Install Expense Tracker"
3. App should install and appear as standalone app

#### Test Offline Functionality:
1. Install the app
2. Add some transactions
3. Turn off internet/WiFi
4. App should still work
5. Transactions should save locally
6. Turn internet back on
7. Data should persist

### ✅ Edge Cases & Error Handling

- [ ] Try to submit form without selecting main category → Should show alert
- [ ] Try to submit form without selecting expense category → Should show alert
- [ ] Try to submit form with empty amount → Browser validation should prevent
- [ ] Try to submit form with empty description → Browser validation should prevent
- [ ] Try negative amount → Should be allowed (for corrections)
- [ ] Try very large amount (999999) → Should work
- [ ] Try special characters in description → Should work
- [ ] Try long description → Should display properly

### ✅ Visual Testing

- [ ] Colors match design (Home: red, Other: teal, Credit: green)
- [ ] Icons display correctly (Font Awesome)
- [ ] Category badges appear next to descriptions
- [ ] Transaction items have left border color matching category
- [ ] Amounts show with proper currency formatting ($XX.XX)
- [ ] Dates show as "Today", "Yesterday", or formatted date
- [ ] Empty states show appropriate messages
- [ ] Modals have smooth animations
- [ ] Buttons have hover/active states

## Testing on Real Mobile Devices

### Android:
1. **Using Chrome:**
   - Connect phone to computer via USB
   - Enable USB Debugging
   - Open Chrome on computer → `chrome://inspect`
   - Open app on phone's Chrome browser
   - Debug remotely

2. **Direct Testing:**
   - Host app on local network (use your computer's IP: `http://192.168.x.x:8000`)
   - Open on phone's browser
   - Add to Home Screen for PWA experience

### iOS:
1. **Using Safari:**
   - Connect iPhone to Mac
   - Enable Web Inspector on iPhone (Settings → Safari → Advanced)
   - Open Safari on Mac → Develop → [Your iPhone] → [App URL]

2. **Direct Testing:**
   - Host on local network
   - Open in Safari on iPhone
   - Share → Add to Home Screen

## Common Issues & Solutions

### Issue: Service Worker not registering
**Solution:** Make sure you're using `http://localhost` or `https://`, not `file://`

### Issue: Data not persisting
**Solution:** Check browser settings - ensure cookies/localStorage are enabled

### Issue: Icons not showing
**Solution:** Check internet connection (Font Awesome loads from CDN)

### Issue: Modal not closing
**Solution:** Click outside modal or use close button (X)

### Issue: Form validation not working
**Solution:** Check browser console for JavaScript errors (F12)

## Performance Testing

- [ ] App loads quickly (< 2 seconds)
- [ ] Smooth scrolling on transaction lists
- [ ] No lag when adding/editing transactions
- [ ] Dashboard calculations are instant
- [ ] Works smoothly with 100+ transactions

## Browser Compatibility

Test on:
- [ ] Chrome (Desktop & Mobile)
- [ ] Firefox (Desktop & Mobile)
- [ ] Safari (Desktop & iOS)
- [ ] Edge (Desktop & Mobile)

## Quick Test Script

Run through this quick test sequence:

1. **Add Home Expense:**
   - Category: Food, Amount: $25, Description: "Lunch"

2. **Add Other Expense:**
   - Category: Travel/Presto Card, Amount: $5, Description: "Bus fare"

3. **Add Credit:**
   - Category: Transfer, Amount: $100, Description: "Loan", Person: "Friend"

4. **Verify Dashboard:**
   - Home Expense: $25
   - Other Expense: $5
   - Credit: $100
   - Net Balance: $70

5. **Edit the Home Expense:**
   - Change amount to $30

6. **Delete the Other Expense**

7. **Refresh page** - All data should persist

## Reporting Issues

If you find any issues, note:
- Browser and version
- Device/OS
- Steps to reproduce
- Expected vs actual behavior
- Console errors (F12 → Console tab)

