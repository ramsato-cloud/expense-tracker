// Expense Tracker App
class ExpenseTracker {
    constructor() {
        this.transactions = this.loadTransactions();
        this.previousBalances = this.loadPreviousBalances();
        this.currentCategory = null;
        this.editingTransactionId = null;
        this.deletingTransactionId = null;
        this.currentFilters = {
            account: 'all',
            month: 'all',
            year: 'all'
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setTodayDate();
        this.populateYearDropdowns();
        this.setCurrentMonthYear();
        this.updateDashboard();
        this.renderAllTransactions();
    }

    setupEventListeners() {
        // Navigation
        document.getElementById('menuBtn').addEventListener('click', () => this.toggleNav());
        document.getElementById('closeNav').addEventListener('click', () => this.toggleNav());
        document.getElementById('navOverlay').addEventListener('click', () => this.toggleNav());
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.getAttribute('data-view');
                this.switchView(view);
                this.toggleNav();
            });
        });

        // FAB and Add Buttons
        document.getElementById('fabBtn').addEventListener('click', () => this.openAddModal());
        document.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.currentTarget.getAttribute('data-category');
                this.openAddModal(category);
            });
        });

        // Modal
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('modalOverlay').addEventListener('click', () => this.closeModal());
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('transactionForm').addEventListener('submit', (e) => this.handleSubmit(e));

        // Delete Modal
        document.getElementById('cancelDeleteBtn').addEventListener('click', () => this.closeDeleteModal());
        document.getElementById('deleteModalOverlay').addEventListener('click', () => this.closeDeleteModal());
        document.getElementById('confirmDeleteBtn').addEventListener('click', () => this.confirmDelete());

        // Filter Event Listeners
        document.getElementById('filterAccount').addEventListener('change', () => this.applyFilters('dashboard'));
        document.getElementById('filterMonth').addEventListener('change', () => this.applyFilters('dashboard'));
        document.getElementById('filterYear').addEventListener('change', () => this.applyFilters('dashboard'));

        document.getElementById('filterAccountHome').addEventListener('change', () => this.applyFilters('home-expense'));
        document.getElementById('filterMonthHome').addEventListener('change', () => this.applyFilters('home-expense'));
        document.getElementById('filterYearHome').addEventListener('change', () => this.applyFilters('home-expense'));

        document.getElementById('filterAccountOther').addEventListener('change', () => this.applyFilters('other-expense'));
        document.getElementById('filterMonthOther').addEventListener('change', () => this.applyFilters('other-expense'));
        document.getElementById('filterYearOther').addEventListener('change', () => this.applyFilters('other-expense'));

        document.getElementById('filterAccountCredit').addEventListener('change', () => this.applyFilters('credit'));
        document.getElementById('filterMonthCredit').addEventListener('change', () => this.applyFilters('credit'));
        document.getElementById('filterYearCredit').addEventListener('change', () => this.applyFilters('credit'));
        document.getElementById('filterPaymentMethod').addEventListener('change', () => this.applyFilters('dashboard'));
        document.getElementById('filterPaymentMethodHome').addEventListener('change', () => this.applyFilters('home-expense'));
        document.getElementById('filterPaymentMethodOther').addEventListener('change', () => this.applyFilters('other-expense'));
        document.getElementById('filterPaymentMethodCredit').addEventListener('change', () => this.applyFilters('credit'));
        
        // Category summary filter
        const categoryFilter = document.getElementById('filterCategorySummary');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => this.renderCategorySummary());
        }
        
        // Excel export button
        const exportBtn = document.getElementById('exportExcelBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportToExcel());
        } else {
            console.warn('Export button not found. Make sure the button exists in the HTML.');
        }

        // Previous Balance Modal
        document.getElementById('editPreviousBalanceBtn').addEventListener('click', () => this.openPreviousBalanceModal());
        document.getElementById('closePreviousBalanceModal').addEventListener('click', () => this.closePreviousBalanceModal());
        document.getElementById('previousBalanceModalOverlay').addEventListener('click', () => this.closePreviousBalanceModal());
        document.getElementById('cancelBalanceBtn').addEventListener('click', () => this.closePreviousBalanceModal());
        document.getElementById('previousBalanceForm').addEventListener('submit', (e) => this.handlePreviousBalanceSubmit(e));
    }

    populateYearDropdowns() {
        const currentYear = new Date().getFullYear();
        const startYear = 2025;
        const futureYears = 10; // Include 10 years into the future
        const endYear = Math.max(currentYear, startYear) + futureYears;
        const years = [];
        
        // Start from 2025 and go forward
        for (let i = startYear; i <= endYear; i++) {
            years.push(i);
        }

        const yearSelects = [
            'filterYear', 'filterYearHome', 'filterYearOther', 'filterYearCredit', 'balanceYear'
        ];

        yearSelects.forEach(selectId => {
            const select = document.getElementById(selectId);
            if (select) {
                // Clear existing options except "All Years" or placeholder
                if (selectId === 'balanceYear') {
                    select.innerHTML = '<option value="">Select year</option>';
                }
                years.forEach(year => {
                    const option = document.createElement('option');
                    option.value = year;
                    option.textContent = year;
                    select.appendChild(option);
                });
            }
        });
    }

    setCurrentMonthYear() {
        const now = new Date();
        const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
        const currentYear = now.getFullYear();

        // Set dashboard filters
        document.getElementById('filterMonth').value = currentMonth;
        document.getElementById('filterYear').value = currentYear;

        // Set view-specific filters
        document.getElementById('filterMonthHome').value = currentMonth;
        document.getElementById('filterYearHome').value = currentYear;
        document.getElementById('filterMonthOther').value = currentMonth;
        document.getElementById('filterYearOther').value = currentYear;
        document.getElementById('filterMonthCredit').value = currentMonth;
        document.getElementById('filterYearCredit').value = currentYear;
    }

    getFilters(view) {
        if (view === 'dashboard') {
            return {
                account: document.getElementById('filterAccount').value,
                month: document.getElementById('filterMonth').value,
                year: document.getElementById('filterYear').value,
                paymentMethod: document.getElementById('filterPaymentMethod').value
            };
        } else if (view === 'home-expense') {
            return {
                account: document.getElementById('filterAccountHome').value,
                month: document.getElementById('filterMonthHome').value,
                year: document.getElementById('filterYearHome').value,
                paymentMethod: document.getElementById('filterPaymentMethodHome').value
            };
        } else if (view === 'other-expense') {
            return {
                account: document.getElementById('filterAccountOther').value,
                month: document.getElementById('filterMonthOther').value,
                year: document.getElementById('filterYearOther').value,
                paymentMethod: document.getElementById('filterPaymentMethodOther').value
            };
        } else if (view === 'credit') {
            return {
                account: document.getElementById('filterAccountCredit').value,
                month: document.getElementById('filterMonthCredit').value,
                year: document.getElementById('filterYearCredit').value,
                paymentMethod: document.getElementById('filterPaymentMethodCredit').value
            };
        }
        return { account: 'all', month: 'all', year: 'all', paymentMethod: 'all' };
    }

    filterTransactions(transactions, filters) {
        return transactions.filter(transaction => {
            // Filter by account
            if (filters.account !== 'all' && transaction.account !== filters.account) {
                return false;
            }

            // Filter by payment method
            if (filters.paymentMethod && filters.paymentMethod !== 'all' && transaction.paymentMethod !== filters.paymentMethod) {
                return false;
            }

            // Filter by month and year
            if (filters.month !== 'all' || filters.year !== 'all') {
                const transactionDate = new Date(transaction.date);
                const transactionMonth = String(transactionDate.getMonth() + 1).padStart(2, '0');
                const transactionYear = transactionDate.getFullYear();

                if (filters.month !== 'all' && transactionMonth !== filters.month) {
                    return false;
                }
                if (filters.year !== 'all' && transactionYear !== parseInt(filters.year)) {
                    return false;
                }
            }

            return true;
        });
    }

    applyFilters(view) {
        if (view === 'dashboard') {
            this.updateDashboard();
        } else {
            this.renderAllTransactions();
        }
    }

    toggleNav() {
        const navMenu = document.getElementById('navMenu');
        const navOverlay = document.getElementById('navOverlay');
        navMenu.classList.toggle('active');
        navOverlay.classList.toggle('active');
    }

    switchView(viewName) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        // Show selected view
        document.getElementById(viewName).classList.add('active');

        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-view') === viewName) {
                link.classList.add('active');
            }
        });
    }

    setTodayDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
    }

    openAddModal(category = null) {
        const modal = document.getElementById('transactionModal');
        const form = document.getElementById('transactionForm');
        const modalTitle = document.getElementById('modalTitle');
        const personGroup = document.getElementById('personGroup');
        const mainCategoryGroup = document.getElementById('mainCategoryGroup');
        
        // Reset form
        form.reset();
        this.setTodayDate();
        this.editingTransactionId = null;
        this.currentCategory = category;

        // Set category if provided
        if (category) {
            document.getElementById('transactionCategory').value = category;
            document.getElementById('mainCategory').value = category;
            mainCategoryGroup.style.display = 'none';
        } else {
            mainCategoryGroup.style.display = 'block';
        }

        const paymentMethodGroup = document.getElementById('paymentMethodGroup');

        // Update modal title and show/hide person field and payment method
        if (category === 'credit') {
            modalTitle.textContent = 'Add Credit';
            personGroup.style.display = 'block';
            paymentMethodGroup.style.display = 'none';
        } else if (category === 'home-expense') {
            modalTitle.textContent = 'Add Home Expense';
            personGroup.style.display = 'none';
            paymentMethodGroup.style.display = 'block';
        } else if (category === 'other-expense') {
            modalTitle.textContent = 'Add Other Expense';
            personGroup.style.display = 'none';
            paymentMethodGroup.style.display = 'block';
        } else {
            modalTitle.textContent = 'Add Transaction';
            personGroup.style.display = 'none';
            paymentMethodGroup.style.display = 'block';
        }

        // Add event listener for main category change
        const mainCategorySelect = document.getElementById('mainCategory');
        mainCategorySelect.onchange = () => {
            const selectedCategory = mainCategorySelect.value;
            document.getElementById('transactionCategory').value = selectedCategory;
            
            if (selectedCategory === 'credit') {
                personGroup.style.display = 'block';
                paymentMethodGroup.style.display = 'none';
            } else {
                personGroup.style.display = 'none';
                paymentMethodGroup.style.display = 'block';
            }
        };

        modal.classList.add('active');
    }

    openEditModal(transactionId) {
        const transaction = this.transactions.find(t => t.id === transactionId);
        if (!transaction) return;

        const modal = document.getElementById('transactionModal');
        const form = document.getElementById('transactionForm');
        const modalTitle = document.getElementById('modalTitle');
        const personGroup = document.getElementById('personGroup');
        const paymentMethodGroup = document.getElementById('paymentMethodGroup');

        // Fill form with transaction data
        document.getElementById('transactionId').value = transaction.id;
        document.getElementById('transactionCategory').value = transaction.category;
        document.getElementById('mainCategory').value = transaction.category;
        document.getElementById('expenseCategory').value = transaction.expenseCategory || '';
        document.getElementById('account').value = transaction.account || '';
        document.getElementById('paymentMethod').value = transaction.paymentMethod || '';
        document.getElementById('amount').value = transaction.amount;
        document.getElementById('description').value = transaction.description;
        document.getElementById('date').value = transaction.date;
        if (transaction.person) {
            document.getElementById('person').value = transaction.person;
        }
        
        // Hide main category selector when editing
        document.getElementById('mainCategoryGroup').style.display = 'none';

        this.editingTransactionId = transactionId;
        this.currentCategory = transaction.category;

        // Update modal title and show/hide fields
        if (transaction.category === 'credit') {
            modalTitle.textContent = 'Edit Credit';
            personGroup.style.display = 'block';
            paymentMethodGroup.style.display = 'none';
        } else if (transaction.category === 'home-expense') {
            modalTitle.textContent = 'Edit Home Expense';
            personGroup.style.display = 'none';
            paymentMethodGroup.style.display = 'block';
        } else {
            modalTitle.textContent = 'Edit Other Expense';
            personGroup.style.display = 'none';
            paymentMethodGroup.style.display = 'block';
        }

        modal.classList.add('active');
    }

    closeModal() {
        const modal = document.getElementById('transactionModal');
        modal.classList.remove('active');
        document.getElementById('transactionForm').reset();
        this.editingTransactionId = null;
        this.currentCategory = null;
    }

    handleSubmit(e) {
        e.preventDefault();

        const mainCategory = document.getElementById('mainCategory').value;
        const transactionCategory = document.getElementById('transactionCategory').value;
        const category = transactionCategory || mainCategory || this.currentCategory;

        const formData = {
            id: document.getElementById('transactionId').value || this.generateId(),
            category: category,
            expenseCategory: document.getElementById('expenseCategory').value,
            account: document.getElementById('account').value,
            paymentMethod: document.getElementById('paymentMethod').value,
            amount: parseFloat(document.getElementById('amount').value),
            description: document.getElementById('description').value.trim(),
            date: document.getElementById('date').value,
            person: document.getElementById('person').value.trim() || null,
            timestamp: this.editingTransactionId 
                ? this.transactions.find(t => t.id === this.editingTransactionId).timestamp 
                : Date.now()
        };

        if (!formData.category) {
            alert('Please select a main category');
            return;
        }

        if (!formData.expenseCategory) {
            alert('Please select an expense category');
            return;
        }

        if (!formData.account) {
            alert('Please select an account');
            return;
        }

        // Payment method is only required for expenses (not credits)
        if (formData.category !== 'credit' && !formData.paymentMethod) {
            alert('Please select a payment method');
            return;
        }

        if (this.editingTransactionId) {
            // Update existing transaction
            const index = this.transactions.findIndex(t => t.id === this.editingTransactionId);
            if (index !== -1) {
                this.transactions[index] = formData;
            }
        } else {
            // Add new transaction
            this.transactions.push(formData);
        }

        this.saveTransactions();
        this.updateDashboard();
        this.renderAllTransactions();
        this.closeModal();
    }

    openDeleteModal(transactionId) {
        this.deletingTransactionId = transactionId;
        document.getElementById('deleteModal').classList.add('active');
    }

    closeDeleteModal() {
        document.getElementById('deleteModal').classList.remove('active');
        this.deletingTransactionId = null;
    }

    confirmDelete() {
        if (this.deletingTransactionId) {
            this.transactions = this.transactions.filter(t => t.id !== this.deletingTransactionId);
            this.saveTransactions();
            this.updateDashboard();
            this.renderAllTransactions();
            this.closeDeleteModal();
        }
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    getPreviousBalance(filters) {
        // If filtering by specific account, month, and year, get that balance
        if (filters.account !== 'all' && filters.month !== 'all' && filters.year !== 'all') {
            const key = `${filters.account}_${filters.year}_${filters.month}`;
            return this.previousBalances[key] || 0;
        }
        // If filtering by all accounts but specific month/year, sum all accounts
        if (filters.account === 'all' && filters.month !== 'all' && filters.year !== 'all') {
            let total = 0;
            ['Account 1', 'Account 2', 'Account 3', 'Account 4'].forEach(account => {
                const key = `${account}_${filters.year}_${filters.month}`;
                total += this.previousBalances[key] || 0;
            });
            return total;
        }
        // For other filter combinations, return 0 or sum appropriately
        return 0;
    }

    updateDashboard() {
        const filters = this.getFilters('dashboard');
        const filteredTransactions = this.filterTransactions(this.transactions, filters);

        // Calculate expenses (only home and other expenses, not credits)
        const allExpenses = filteredTransactions.filter(t => 
            t.category === 'home-expense' || t.category === 'other-expense'
        );

        // Home Expense: Only checking account expenses
        const homeExpensesChecking = filteredTransactions
            .filter(t => t.category === 'home-expense' && t.paymentMethod === 'Checking Account')
            .reduce((sum, t) => sum + t.amount, 0);

        // Other Expenses: All payment methods
        const otherExpenses = filteredTransactions
            .filter(t => t.category === 'other-expense')
            .reduce((sum, t) => sum + t.amount, 0);

        const credits = filteredTransactions
            .filter(t => t.category === 'credit')
            .reduce((sum, t) => sum + t.amount, 0);

        // Calculate credit card and checking account expenses separately
        const creditCardExpenses = allExpenses
            .filter(t => t.paymentMethod === 'Credit Card')
            .reduce((sum, t) => sum + t.amount, 0);

        const checkingAccountExpenses = allExpenses
            .filter(t => t.paymentMethod === 'Checking Account')
            .reduce((sum, t) => sum + t.amount, 0);

        // Overall Expense: Show when payment method filter is "all"
        const overallExpenses = filters.paymentMethod === 'all' 
            ? allExpenses.reduce((sum, t) => sum + t.amount, 0)
            : 0;

        const previousBalance = this.getPreviousBalance(filters);
        // Net balance should NOT include credit card expenses - only checking account expenses
        const netBalance = previousBalance + credits - checkingAccountExpenses;

        // Show/hide Overall Expense card based on payment method filter
        const overallExpenseCard = document.getElementById('overallExpenseCard');
        if (filters.paymentMethod === 'all') {
            overallExpenseCard.style.display = 'flex';
            document.getElementById('overallExpenseTotal').textContent = this.formatCurrency(overallExpenses);
        } else {
            overallExpenseCard.style.display = 'none';
        }

        document.getElementById('homeExpenseTotal').textContent = this.formatCurrency(homeExpensesChecking);
        document.getElementById('otherExpenseTotal').textContent = this.formatCurrency(otherExpenses);
        document.getElementById('creditTotal').textContent = this.formatCurrency(credits);
        document.getElementById('creditCardTotal').textContent = this.formatCurrency(creditCardExpenses);
        document.getElementById('checkingAccountTotal').textContent = this.formatCurrency(checkingAccountExpenses);
        document.getElementById('previousBalance').textContent = this.formatCurrency(previousBalance);
        document.getElementById('netBalance').textContent = this.formatCurrency(netBalance);

        // Update net balance color
        const netBalanceEl = document.getElementById('netBalance');
        if (netBalance >= 0) {
            netBalanceEl.style.color = 'var(--secondary-color)';
        } else {
            netBalanceEl.style.color = 'var(--danger-color)';
        }

        // Render recent transactions
        this.renderRecentTransactions();
        
        // Render category summary
        this.renderCategorySummary();
    }

    renderCategorySummary() {
        const filters = this.getFilters('dashboard');
        const filteredTransactions = this.filterTransactions(this.transactions, filters);
        
        // Get selected category filter
        const categoryFilter = document.getElementById('filterCategorySummary').value;
        
        // Get all expenses (home and other expenses)
        let allExpenses = filteredTransactions.filter(t => 
            t.category === 'home-expense' || t.category === 'other-expense'
        );

        // Filter by selected category if not "all"
        if (categoryFilter !== 'all') {
            allExpenses = allExpenses.filter(t => t.expenseCategory === categoryFilter);
        }

        // Group expenses by category
        const categoryTotals = {};
        allExpenses.forEach(expense => {
            const category = expense.expenseCategory || 'Uncategorized';
            if (!categoryTotals[category]) {
                categoryTotals[category] = {
                    total: 0,
                    count: 0,
                    creditCard: 0,
                    checkingAccount: 0
                };
            }
            categoryTotals[category].total += expense.amount;
            categoryTotals[category].count += 1;
            
            if (expense.paymentMethod === 'Credit Card') {
                categoryTotals[category].creditCard += expense.amount;
            } else if (expense.paymentMethod === 'Checking Account') {
                categoryTotals[category].checkingAccount += expense.amount;
            }
        });

        // Sort by total amount (descending)
        const sortedCategories = Object.entries(categoryTotals)
            .sort((a, b) => b[1].total - a[1].total);

        const container = document.getElementById('categorySummaryList');
        
        if (sortedCategories.length === 0) {
            const emptyMessage = categoryFilter !== 'all' 
                ? `No expenses found for ${categoryFilter}.`
                : 'No expenses recorded yet.';
            container.innerHTML = `<p class="empty-state">${emptyMessage}</p>`;
            return;
        }

        const totalExpenses = allExpenses.reduce((sum, t) => sum + t.amount, 0);

        container.innerHTML = sortedCategories.map(([category, data]) => {
            const percentage = totalExpenses > 0 ? ((data.total / totalExpenses) * 100).toFixed(1) : 0;
            return `
                <div class="category-summary-item">
                    <div class="category-summary-header">
                        <div class="category-summary-icon">
                            <i class="fas ${this.getCategoryIcon(category)}"></i>
                        </div>
                        <div class="category-summary-info">
                            <h4>${category}</h4>
                            <p class="category-count">${data.count} transaction${data.count !== 1 ? 's' : ''}</p>
                        </div>
                        <div class="category-summary-amount">
                            <span class="amount-total">${this.formatCurrency(data.total)}</span>
                            <span class="amount-percentage">${percentage}%</span>
                        </div>
                    </div>
                    <div class="category-summary-breakdown">
                        <div class="breakdown-item">
                            <span class="breakdown-label"><i class="fas fa-university"></i> Checking:</span>
                            <span class="breakdown-value">${this.formatCurrency(data.checkingAccount)}</span>
                        </div>
                        <div class="breakdown-item">
                            <span class="breakdown-label"><i class="fas fa-credit-card"></i> Credit Card:</span>
                            <span class="breakdown-value">${this.formatCurrency(data.creditCard)}</span>
                        </div>
                    </div>
                    <div class="category-summary-progress">
                        <div class="progress-bar" style="width: ${percentage}%"></div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderRecentTransactions() {
        const filters = this.getFilters('dashboard');
        const filteredTransactions = this.filterTransactions(this.transactions, filters);
        const recentTransactions = [...filteredTransactions]
            .sort((a, b) => b.timestamp - a.timestamp)
            .slice(0, 5);

        const container = document.getElementById('recentTransactionsList');
        
        if (recentTransactions.length === 0) {
            container.innerHTML = '<p class="empty-state">No transactions found for selected filters.</p>';
            return;
        }

        container.innerHTML = recentTransactions.map(t => this.createTransactionHTML(t)).join('');
        this.attachTransactionListeners(container);
    }

    renderAllTransactions() {
        // Render home expenses
        this.renderTransactionsByCategory('home-expense', 'homeExpenseList');
        
        // Render other expenses
        this.renderTransactionsByCategory('other-expense', 'otherExpenseList');
        
        // Render credits
        this.renderTransactionsByCategory('credit', 'creditList');
    }

    renderTransactionsByCategory(category, containerId) {
        let viewName = 'dashboard';
        if (containerId === 'homeExpenseList') viewName = 'home-expense';
        else if (containerId === 'otherExpenseList') viewName = 'other-expense';
        else if (containerId === 'creditList') viewName = 'credit';

        const filters = this.getFilters(viewName);
        const filteredTransactions = this.filterTransactions(this.transactions, filters);
        const categoryTransactions = filteredTransactions
            .filter(t => t.category === category)
            .sort((a, b) => new Date(b.date) - new Date(a.date));

        const container = document.getElementById(containerId);
        
        if (categoryTransactions.length === 0) {
            const emptyText = category === 'credit' 
                ? 'No credits found for selected filters.' 
                : category === 'home-expense'
                ? 'No home expenses found for selected filters.'
                : 'No other expenses found for selected filters.';
            container.innerHTML = `<p class="empty-state">${emptyText}</p>`;
            return;
        }

        container.innerHTML = categoryTransactions.map(t => this.createTransactionHTML(t)).join('');
        this.attachTransactionListeners(container);
    }

    getCategoryIcon(categoryName) {
        const iconMap = {
            'Travel/Presto Card': 'fa-bus',
            'Food': 'fa-utensils',
            'Provisions/Food Items': 'fa-shopping-basket',
            'Mobile': 'fa-mobile-alt',
            'Car EMI': 'fa-car',
            'Rent': 'fa-home',
            'Utilities': 'fa-bolt',
            'Auto/Home Ins': 'fa-shield-alt',
            'Misc': 'fa-ellipsis-h',
            'Medical/Pampers': 'fa-heartbeat',
            'Transfer': 'fa-exchange-alt',
            'Credit Card Payment': 'fa-credit-card'
        };
        return iconMap[categoryName] || 'fa-tag';
    }

    getPaymentMethodIcon(paymentMethod) {
        if (paymentMethod === 'Credit Card') {
            return 'fa-credit-card';
        } else if (paymentMethod === 'Checking Account') {
            return 'fa-university';
        }
        return 'fa-wallet';
    }

    createTransactionHTML(transaction) {
        const isDebit = transaction.category === 'home-expense' || transaction.category === 'other-expense';
        const amountClass = isDebit ? 'danger' : 'success';
        const sign = isDebit ? '-' : '+';
        const formattedDate = this.formatDate(transaction.date);
        const personInfo = transaction.person ? `<p><i class="fas fa-user"></i> ${transaction.person}</p>` : '';
        const categoryBadge = transaction.expenseCategory ? `<span class="category-badge"><i class="fas ${this.getCategoryIcon(transaction.expenseCategory)}"></i> ${transaction.expenseCategory}</span>` : '';
        const accountBadge = transaction.account ? `<span class="account-badge">${transaction.account}</span>` : '';
        const paymentMethodIcon = transaction.paymentMethod ? `<i class="fas ${this.getPaymentMethodIcon(transaction.paymentMethod)}"></i>` : '';
        const paymentMethodInfo = transaction.paymentMethod ? ` ${paymentMethodIcon} ${transaction.paymentMethod}` : '';

        return `
            <div class="transaction-item ${transaction.category}">
                <div class="transaction-icon">
                    <i class="fas ${this.getCategoryIcon(transaction.expenseCategory || 'Misc')}"></i>
                </div>
                <div class="transaction-info">
                    <h4>${transaction.description} ${categoryBadge}</h4>
                    <p><i class="fas fa-calendar"></i> ${formattedDate}${transaction.account ? ' • <i class="fas fa-wallet"></i> ' + transaction.account : ''}${paymentMethodInfo}${personInfo ? ' • <i class="fas fa-user"></i> ' + transaction.person : ''}</p>
                    ${personInfo}
                </div>
                <div style="display: flex; align-items: center;">
                    <span class="transaction-amount">${sign}${this.formatCurrency(transaction.amount)}</span>
                    <div class="transaction-actions">
                        <button class="action-btn edit" onclick="app.openEditModal('${transaction.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="app.openDeleteModal('${transaction.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    attachTransactionListeners(container) {
        // Event listeners are attached via onclick in HTML for simplicity
        // This could be refactored to use event delegation if needed
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2
        }).format(amount);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === yesterday.toDateString()) {
            return 'Yesterday';
        } else {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
            });
        }
    }

    saveTransactions() {
        localStorage.setItem('expenseTrackerTransactions', JSON.stringify(this.transactions));
    }

    loadTransactions() {
        const saved = localStorage.getItem('expenseTrackerTransactions');
        return saved ? JSON.parse(saved) : [];
    }

    openPreviousBalanceModal() {
        const modal = document.getElementById('previousBalanceModal');
        const form = document.getElementById('previousBalanceForm');
        const filters = this.getFilters('dashboard');
        
        // Pre-fill form with current filters if specific
        form.reset();
        if (filters.account !== 'all') {
            document.getElementById('balanceAccount').value = filters.account;
        }
        if (filters.month !== 'all') {
            document.getElementById('balanceMonth').value = filters.month;
        }
        if (filters.year !== 'all') {
            document.getElementById('balanceYear').value = filters.year;
        }

        // Load existing balance if available
        if (filters.account !== 'all' && filters.month !== 'all' && filters.year !== 'all') {
            const key = `${filters.account}_${filters.year}_${filters.month}`;
            const existingBalance = this.previousBalances[key];
            if (existingBalance !== undefined) {
                document.getElementById('balanceAmount').value = existingBalance;
            }
        }

        modal.classList.add('active');
    }

    closePreviousBalanceModal() {
        const modal = document.getElementById('previousBalanceModal');
        modal.classList.remove('active');
        document.getElementById('previousBalanceForm').reset();
    }

    handlePreviousBalanceSubmit(e) {
        e.preventDefault();

        const account = document.getElementById('balanceAccount').value;
        const month = document.getElementById('balanceMonth').value;
        const year = document.getElementById('balanceYear').value;
        const amount = parseFloat(document.getElementById('balanceAmount').value);

        if (!account || !month || !year) {
            alert('Please select account, month, and year');
            return;
        }

        const key = `${account}_${year}_${month}`;
        this.previousBalances[key] = amount;

        this.savePreviousBalances();
        this.updateDashboard();
        this.closePreviousBalanceModal();
    }

    savePreviousBalances() {
        localStorage.setItem('expenseTrackerPreviousBalances', JSON.stringify(this.previousBalances));
    }

    loadPreviousBalances() {
        const saved = localStorage.getItem('expenseTrackerPreviousBalances');
        return saved ? JSON.parse(saved) : {};
    }

    exportToExcel() {
        // Check if XLSX library is loaded
        if (typeof XLSX === 'undefined') {
            alert('Excel export library is not loaded. Please check your internet connection and refresh the page.');
            console.error('XLSX library not found. Make sure the script tag is included in index.html');
            return;
        }

        try {
            const filters = this.getFilters('dashboard');
            const filteredTransactions = this.filterTransactions(this.transactions, filters);
            
            // Check if there are any transactions to export
            if (filteredTransactions.length === 0) {
                alert('No transactions found to export. Please add some transactions or adjust your filters.');
                return;
            }
            
            // Get month name
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                              'July', 'August', 'September', 'October', 'November', 'December'];
            const monthName = filters.month !== 'all' ? monthNames[parseInt(filters.month) - 1] : 'All Months';
            const year = filters.year !== 'all' ? filters.year : 'All Years';
            const account = filters.account !== 'all' ? filters.account : 'All Accounts';
            
            // Prepare data for Excel
            const worksheetData = [];
            
            // Header row
            worksheetData.push(['Monthly Expense Report']);
            worksheetData.push([]);
            worksheetData.push(['Period:', `${monthName} ${year}`]);
            worksheetData.push(['Account:', account]);
            worksheetData.push(['Payment Method:', filters.paymentMethod !== 'all' ? filters.paymentMethod : 'All Methods']);
            worksheetData.push([]);
            
            // Summary section
            const allExpenses = filteredTransactions.filter(t => 
                t.category === 'home-expense' || t.category === 'other-expense'
            );
            const credits = filteredTransactions.filter(t => t.category === 'credit');
            
            const homeExpensesChecking = filteredTransactions
                .filter(t => t.category === 'home-expense' && t.paymentMethod === 'Checking Account')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const otherExpenses = filteredTransactions
                .filter(t => t.category === 'other-expense')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const creditCardExpenses = allExpenses
                .filter(t => t.paymentMethod === 'Credit Card')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const checkingAccountExpenses = allExpenses
                .filter(t => t.paymentMethod === 'Checking Account')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const previousBalance = this.getPreviousBalance(filters);
            const netBalance = previousBalance + credits.reduce((sum, t) => sum + t.amount, 0) - checkingAccountExpenses;
            
            worksheetData.push(['SUMMARY']);
            worksheetData.push(['Home Expense (Checking Account)', this.formatCurrency(homeExpensesChecking)]);
            worksheetData.push(['Other Expense', this.formatCurrency(otherExpenses)]);
            worksheetData.push(['Credit from Others', this.formatCurrency(credits.reduce((sum, t) => sum + t.amount, 0))]);
            worksheetData.push(['Credit Card Expenses', this.formatCurrency(creditCardExpenses)]);
            worksheetData.push(['Checking Account Expenses', this.formatCurrency(checkingAccountExpenses)]);
            worksheetData.push(['Previous Balance', this.formatCurrency(previousBalance)]);
            worksheetData.push(['Net Balance', this.formatCurrency(netBalance)]);
            worksheetData.push([]);
            
            // Category summary
            const categoryTotals = {};
            allExpenses.forEach(expense => {
                const category = expense.expenseCategory || 'Uncategorized';
                if (!categoryTotals[category]) {
                    categoryTotals[category] = {
                        total: 0,
                        count: 0,
                        creditCard: 0,
                        checkingAccount: 0
                    };
                }
                categoryTotals[category].total += expense.amount;
                categoryTotals[category].count += 1;
                
                if (expense.paymentMethod === 'Credit Card') {
                    categoryTotals[category].creditCard += expense.amount;
                } else if (expense.paymentMethod === 'Checking Account') {
                    categoryTotals[category].checkingAccount += expense.amount;
                }
            });
            
            worksheetData.push(['EXPENSES BY CATEGORY']);
            worksheetData.push(['Category', 'Total', 'Transactions', 'Checking Account', 'Credit Card']);
            
            const sortedCategories = Object.entries(categoryTotals)
                .sort((a, b) => b[1].total - a[1].total);
            
            sortedCategories.forEach(([category, data]) => {
                worksheetData.push([
                    category,
                    this.formatCurrency(data.total),
                    data.count,
                    this.formatCurrency(data.checkingAccount),
                    this.formatCurrency(data.creditCard)
                ]);
            });
            
            worksheetData.push([]);
            
            // Transaction details
            worksheetData.push(['TRANSACTION DETAILS']);
            worksheetData.push(['Date', 'Category', 'Sub-Category', 'Description', 'Account', 'Payment Method', 'Amount', 'Person']);
            
            const sortedTransactions = [...filteredTransactions]
                .sort((a, b) => new Date(a.date) - new Date(b.date));
            
            sortedTransactions.forEach(transaction => {
                const date = new Date(transaction.date);
                const formattedDate = date.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                });
                
                worksheetData.push([
                    formattedDate,
                    transaction.category === 'home-expense' ? 'Home Expense' : 
                    transaction.category === 'other-expense' ? 'Other Expense' : 'Credit from Others',
                    transaction.expenseCategory || '',
                    transaction.description || '',
                    transaction.account || '',
                    transaction.paymentMethod || '',
                    this.formatCurrency(transaction.amount),
                    transaction.person || ''
                ]);
            });
        
            // Create workbook and worksheet
            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.aoa_to_sheet(worksheetData);
            
            // Set column widths
            const colWidths = [
                { wch: 20 }, // Date
                { wch: 15 }, // Category
                { wch: 20 }, // Sub-Category
                { wch: 30 }, // Description
                { wch: 12 }, // Account
                { wch: 15 }, // Payment Method
                { wch: 15 }, // Amount
                { wch: 15 }  // Person
            ];
            ws['!cols'] = colWidths;
            
            // Add worksheet to workbook
            XLSX.utils.book_append_sheet(wb, ws, 'Monthly Report');
            
            // Generate filename
            const filename = `Expense_Report_${monthName}_${year}_${account.replace(/\s+/g, '_')}.xlsx`;
            
            // Save file
            XLSX.writeFile(wb, filename);
            
            // Show success message
            console.log('Excel file exported successfully:', filename);
        } catch (error) {
            console.error('Error exporting to Excel:', error);
            alert('An error occurred while exporting to Excel. Please try again.\n\nError: ' + error.message);
        }
    }
}

// Initialize app
const app = new ExpenseTracker();

// Make app globally available for onclick handlers
window.app = app;

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then((registration) => {
                console.log('Service Worker registered:', registration);
                
                // Check for updates periodically
                setInterval(() => {
                    registration.update();
                }, 60000); // Check every minute
            })
            .catch((error) => {
                console.log('Service Worker registration failed:', error);
            });
    });
    
    // Check for updates when app becomes visible
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            navigator.serviceWorker.getRegistration().then(registration => {
                if (registration) {
                    registration.update();
                }
            });
        }
    });
}

