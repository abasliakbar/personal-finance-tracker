(() => {
  'use strict';

  const STORAGE_KEY = 'ledgerly-data-v1';
  const palette = ['#c7f36b', '#6c93df', '#f4b944', '#e96f5b', '#a98be0', '#57c3b8', '#ed9dcc'];
  const currencies = ['AZN', 'USD', 'TRY', 'EUR', 'GBP'];
  const defaults = {
    categories: ['Food', 'Transport', 'Housing', 'Entertainment', 'Health', 'Shopping', 'Salary', 'Freelance', 'Other'],
    transactions: [], budgets: {}, theme: 'light', language: 'en'
  };
  const translations = {
    en: { add:'Add transaction', import:'Import data', export:'Export data', reset:'Reset', resetConfirm:'Are you sure you want to reset all data? This cannot be undone.', resetDone:'All data has been reset.', net:'NET BALANCE', income:'INCOME', expenses:'EXPENSES', cashFlow:'CASH FLOW', incomeSpending:'Income & spending', currency:'Currency', chartCurrency:'Chart currency', lastMonths:'Last {count} months', spending:'SPENDING', byCategory:'By category', details:'View details', activity:'ACTIVITY', recent:'Recent transactions', viewAll:'View all', showRecent:'Show recent', planning:'PLANNING', budgets:'Monthly budgets', manage:'Manage', allTypes:'All types', allCategories:'All categories', search:'Search notes', noTransactions:'No matching transactions yet.', noExpenses:'No expenses yet', noBudgets:'Set a category budget to track your progress.', noBudgetsSet:'No budgets set', overallBudget:'Overall monthly budget', spent:'spent', thisMonth:'This month', noIncome:'No income recorded', noExpensesRecorded:'No expenses recorded', positive:'Positive cash flow this month', negative:'Negative cash flow this month', startDate:'Start date', endDate:'End date', newEntry:'NEW ENTRY', editEntry:'EDIT ENTRY', addTransaction:'Add transaction', editTransaction:'Edit transaction', expense:'Expense', amount:'Amount', category:'Category', newCategory:'New category name', date:'Date', note:'Note', optional:'Optional', saveTransaction:'Save transaction', validation:'Enter a positive amount, category, and date.', saved:'Transaction saved.', updated:'Transaction updated.', deleted:'Transaction deleted.', editConfirm:'Edit “{category}”?\nChoose Cancel to delete it.', deleteConfirm:'Delete this transaction?', formPlanning:'PLANNING', manageBudgets:'Manage budgets', budgetCopy:'Set monthly limits for categories you want to track.', noLimit:'No limit', saveBudgets:'Save budgets', budgetsSaved:'Budgets saved.', exported:'Data exported as JSON.', imported:'Backup imported.', invalidBackup:'That file is not a valid Ledgerly backup.', saveFailed:'Could not save data in this browser.', legendIncome:'Income', legendExpenses:'Expenses', home:'Ledgerly home', toggleTheme:'Toggle dark theme', switchLanguage:'Switch language', greeting:'Good morning.', overview:'Here’s your financial overview for {month}.', financeMonth:'YOUR FINANCES · {month}', food:'Food', transport:'Transport', housing:'Housing', entertainment:'Entertainment', health:'Health', shopping:'Shopping', salary:'Salary', freelance:'Freelance', other:'Other' },
    az: { add:'Əməliyyat əlavə et', import:'Məlumatı idxal et', export:'Məlumatı ixrac et', reset:'Sıfırla', resetConfirm:'Bütün məlumatları sıfırlamaq istədiyinizə əminsiniz? Bu əməliyyat geri qaytarıla bilməz.', resetDone:'Bütün məlumatlar sıfırlandı.', net:'XALİS BALANS', income:'GƏLİR', expenses:'XƏRCLƏR', cashFlow:'PUL AXINI', incomeSpending:'Gəlir və xərcləmə', currency:'Valyuta', chartCurrency:'Qrafik valyutası', lastMonths:'Son {count} ay', spending:'XƏRCLƏMƏ', byCategory:'Kateqoriyalar üzrə', details:'Detallara bax', activity:'FƏALİYYƏT', recent:'Son əməliyyatlar', viewAll:'Hamısına bax', showRecent:'Sonları göstər', planning:'PLANLAŞDIRMA', budgets:'Aylıq büdcələr', manage:'İdarə et', allTypes:'Bütün növlər', allCategories:'Bütün kateqoriyalar', search:'Qeydlərdə axtar', noTransactions:'Uyğun əməliyyat yoxdur.', noExpenses:'Hələ xərc yoxdur', noBudgets:'İrəliləyişi izləmək üçün kateqoriya büdcəsi təyin edin.', noBudgetsSet:'Büdcə təyin edilməyib', overallBudget:'Ümumi aylıq büdcə', spent:'xərclənib', thisMonth:'Bu ay', noIncome:'Gəlir qeydə alınmayıb', noExpensesRecorded:'Xərc qeydə alınmayıb', positive:'Bu ay müsbət pul axını', negative:'Bu ay mənfi pul axını', startDate:'Başlanğıc tarixi', endDate:'Bitmə tarixi', newEntry:'YENİ ƏMƏLİYYAT', editEntry:'ƏMƏLİYYATI DƏYİŞ', addTransaction:'Əməliyyat əlavə et', editTransaction:'Əməliyyatı dəyiş', expense:'Xərc', amount:'Məbləğ', category:'Kateqoriya', newCategory:'Yeni kateqoriya adı', date:'Tarix', note:'Qeyd', optional:'İxtiyari', saveTransaction:'Əməliyyatı yadda saxla', validation:'Müsbət məbləğ, kateqoriya və tarix daxil edin.', saved:'Əməliyyat yadda saxlanıldı.', updated:'Əməliyyat yeniləndi.', deleted:'Əməliyyat silindi.', editConfirm:'“{category}” əməliyyatını dəyişmək istəyirsiniz?\nSilmək üçün Ləğv et seçin.', deleteConfirm:'Bu əməliyyat silinsin?', formPlanning:'PLANLAŞDIRMA', manageBudgets:'Büdcələri idarə et', budgetCopy:'İzləmək istədiyiniz kateqoriyalar üçün aylıq limit təyin edin.', noLimit:'Limit yoxdur', saveBudgets:'Büdcələri yadda saxla', budgetsSaved:'Büdcələr yadda saxlanıldı.', exported:'Məlumatlar JSON kimi ixrac edildi.', imported:'Yedəkləmə idxal edildi.', invalidBackup:'Bu, etibarlı Ledgerly yedəkləməsi deyil.', saveFailed:'Məlumatlar bu brauzerdə yadda saxlanıla bilmədi.', legendIncome:'Gəlir', legendExpenses:'Xərclər', home:'Ledgerly ana səhifəsi', toggleTheme:'Tünd rejimi dəyiş', switchLanguage:'Dili dəyiş', greeting:'Sabahınız xeyir.', overview:'{month} üçün maliyyə icmalınız.', financeMonth:'MALİYYƏNİZ · {month}', food:'Qida', transport:'Nəqliyyat', housing:'Mənzil', entertainment:'Əyləncə', health:'Sağlamlıq', shopping:'Alış-veriş', salary:'Maaş', freelance:'Sərbəst iş', other:'Digər' }
  };
  const $ = (id) => document.getElementById(id);
  const themeStyle = document.createElement('style'); themeStyle.textContent = "body.dark{--bg:#101713;--panel:#1a241e;--ink:#f3f8f2;--muted:#b5c1b8;--line:#35443a;--lime:#d0ff70;--lime-deep:#18371c;--red:#ff8b78;--yellow:#ffd166;--blue:#91b5ff}body.dark .summary-card.balance{background:#0c120f;border-color:#0c120f;color:#f3f8f2}body.dark .summary-card.balance p,body.dark .summary-card.balance small{color:#b8c9bd}body.dark .summary-card.balance .summary-icon{background:#253d2c;color:#d0ff70}body.dark .type-toggle button.active{background:#2b3b31;box-shadow:0 1px 7px #0008}body.dark .summary-icon{background:#304238;color:#e5f5e7}body.dark .bar.exp{background:#64756a}body.dark .progress{background:#314037}body.dark .export-button{background:#f1f7f0;color:#15211d}body.dark .icon-button,body.dark .modal input,body.dark .modal select,body.dark .filter-row input,body.dark .filter-row select{color:var(--ink)}.language-button{font:800 11px 'DM Mono'}"; document.head.append(themeStyle);
  const els = Object.fromEntries(['themeToggle','languageToggle','exportJson','importJson','resetData','openTransaction','openAllTransactions','heroTitle','heroCopy','transactionDialog','transactionForm','transactionId','formKicker','formTitle','amount','currency','currencySymbol','transactionCategory','customCategory','date','note','formError','filterType','filterCategory','filterStartDate','filterEndDate','filterSearch','transactionList','barChart','trendRange','chartCurrency','donut','donutTotal','categoryLegend','netBalance','totalIncome','totalExpense','balanceChange','incomeMeta','expenseMeta','monthName','todayLabel','budgetList','overallBudgetText','overallBudgetBar','manageBudgets','budgetDialog','budgetForm','budgetFields','toast','importFile','showAllCategories'].map(id => [id, $(id)]));
  let state = load();
  let transactionType = 'expense';
  let showingAll = false;

  function load() {
    try { const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); return { ...defaults, ...stored, categories: Array.isArray(stored.categories) ? stored.categories : [...defaults.categories], transactions: Array.isArray(stored.transactions) ? stored.transactions.map(item => ({ ...item, currency: currencies.includes(item.currency) ? item.currency : 'USD' })) : [], budgets: stored.budgets || {} }; }
    catch (_) { return { ...defaults, categories: [...defaults.categories], transactions: [], budgets: {} }; }
  }
  function t(key, values = {}) { return (translations[state.language]?.[key] || translations.en[key] || key).replace(/\{(\w+)\}/g, (_, k) => values[k] ?? ''); }
  function categoryName(category) { return t(category.toLowerCase().replace(/[^a-z]/g, '')) === category.toLowerCase().replace(/[^a-z]/g, '') ? category : t(category.toLowerCase().replace(/[^a-z]/g, '')); }
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { toast(t('saveFailed')); } }
  function toast(message) { els.toast.textContent = message; els.toast.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => els.toast.classList.remove('show'), 2400); }
  function money(value, currency = 'USD', rounded = false) { return new Intl.NumberFormat(state.language === 'az' ? 'az-AZ' : 'en-US', { style: 'currency', currency, maximumFractionDigits: rounded ? 0 : 2 }).format(value || 0); }
  function isoToday() { return new Date().toISOString().slice(0, 10); }
  const monthLabels = { en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], az: ['Yan','Fev','Mar','Apr','May','İyun','İyul','Avq','Sen','Okt','Noy','Dek'] };
  const fullMonthLabels = { en: ['January','February','March','April','May','June','July','August','September','October','November','December'], az: ['Yanvar','Fevral','Mart','Aprel','May','İyun','İyul','Avqust','Sentyabr','Oktyabr','Noyabr','Dekabr'] };
  function shortMonth(date) { return monthLabels[state.language][date.getMonth()]; }
  function fullMonth(date) { return fullMonthLabels[state.language][date.getMonth()]; }
  function displayDate(iso) { const date = new Date(`${iso}T12:00:00`); return `${shortMonth(date)} ${date.getDate()}`; }
  function monthKey(date) { return date.slice(0, 7); }
  function nowMonth() { return monthKey(isoToday()); }
  function categoryColor(category) { return palette[state.categories.indexOf(category) >= 0 ? state.categories.indexOf(category) % palette.length : 0]; }
  function isCurrentMonth(t) { return monthKey(t.date) === nowMonth(); }
  function setOptions(select, selected = '', includeBlank = false) {
    select.innerHTML = `${includeBlank ? `<option value="">${t('allCategories')}</option>` : ''}${state.categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(categoryName(c))}</option>`).join('')}`;
    select.value = selected;
  }
  function setCurrencyOptions(select, selected = 'USD') { select.innerHTML = currencies.map(currency => `<option value="${currency}">${currency}</option>`).join(''); select.value = currencies.includes(selected) ? selected : 'USD'; }
  function escapeHtml(value) { const d = document.createElement('div'); d.textContent = value; return d.innerHTML; }
  function monthlyTransactions() { return state.transactions.filter(isCurrentMonth); }
  function totals(items = monthlyTransactions(), currency = null) { return items.filter(item => !currency || item.currency === currency).reduce((a, item) => { a[item.type] += Number(item.amount); return a; }, { income: 0, expense: 0 }); }
  function totalsByCurrency(items = monthlyTransactions(), type = null) { return currencies.reduce((result, currency) => { const value = items.filter(item => item.currency === currency && (!type || item.type === type)).reduce((sum, item) => sum + Number(item.amount), 0); if (value) result.push([currency, value]); return result; }, []); }
  function currencyTotalsText(items, type = null, balance = false) { const values = balance ? currencies.map(currency => [currency, totals(items, currency).income - totals(items, currency).expense]).filter(([, value]) => value) : totalsByCurrency(items, type); return values.length ? values.map(([currency, value]) => money(value, currency)).join('\n') : money(0, 'USD'); }
  function render() {
    document.body.classList.toggle('dark', state.theme === 'dark');
    els.themeToggle.querySelector('.theme-icon').textContent = state.theme === 'dark' ? '☾' : '☼';
    localizeStatic();
    const date = new Date();
    const month = fullMonth(date);
    els.monthName.textContent = month; els.heroCopy.textContent = t('overview', { month });
    els.todayLabel.textContent = t('financeMonth', { month: `${month} ${date.getFullYear()}`.toUpperCase() });
    setOptions(els.filterCategory, els.filterCategory.value, true);
    setCurrencyOptions(els.chartCurrency, els.chartCurrency.value || 'USD');
    els.chartCurrency.setAttribute('aria-label', t('chartCurrency'));
    renderSummary(); renderChart(); renderCategories(); renderTransactions(); renderBudgets();
  }
  function localizeStatic() {
    document.documentElement.lang = state.language; document.title = 'Ledgerly'; els.languageToggle.textContent = state.language === 'en' ? 'AZ' : 'EN';
    els.languageToggle.setAttribute('aria-label', t('switchLanguage')); els.themeToggle.setAttribute('aria-label', t('toggleTheme')); els.heroTitle.textContent = t('greeting');
    const text = (selector, key, i = 0) => { const nodes = document.querySelectorAll(selector); if (nodes[i]) nodes[i].textContent = t(key); };
    text('.summary-card p','net',0); text('.summary-card p','income',1); text('.summary-card p','expenses',2); text('.chart-panel .eyebrow','cashFlow'); text('.chart-panel h2','incomeSpending'); text('.category-panel .eyebrow','spending'); text('.category-panel h2','byCategory'); text('.transactions-panel .eyebrow','activity'); text('.transactions-panel h2','recent'); text('.budget-panel .eyebrow','planning'); text('.budget-panel h2','budgets'); text('.legend span','legendIncome',0); text('.legend span','legendExpenses',1); text('.donut span','spent'); text('.overall-budget span','overallBudget');
    els.openTransaction.innerHTML = `<span>+</span> ${t('add')}`; els.importJson.innerHTML = `${t('import')} <span>↙</span>`; els.exportJson.innerHTML = `${t('export')} <span>↗</span>`; els.resetData.textContent = t('reset'); els.resetData.setAttribute('aria-label', t('reset')); els.showAllCategories.textContent = t('details'); els.manageBudgets.textContent = t('manage');
    const selectedType = els.filterType.value, selectedRange = els.trendRange.value; els.filterType.innerHTML = `<option value="">${t('allTypes')}</option><option value="income">${t('income')}</option><option value="expense">${t('expenses')}</option>`; els.filterType.value = selectedType; els.trendRange.innerHTML = `<option value="6">${t('lastMonths',{count:6})}</option><option value="3">${t('lastMonths',{count:3})}</option>`; els.trendRange.value = selectedRange; els.filterStartDate.setAttribute('aria-label', t('startDate')); els.filterEndDate.setAttribute('aria-label', t('endDate')); els.filterSearch.placeholder = t('search');
    els.formKicker.textContent = els.transactionId.value ? t('editEntry') : t('newEntry'); els.formTitle.textContent = els.transactionId.value ? t('editTransaction') : t('addTransaction');
    const formLabels = els.transactionForm.querySelectorAll('label'); if (formLabels[0]) formLabels[0].childNodes[0].textContent = `${t('amount')} `; if (formLabels[1]) formLabels[1].childNodes[0].textContent = `${t('currency')} `; if (formLabels[2]) formLabels[2].childNodes[0].textContent = `${t('category')} `; if (formLabels[3]) formLabels[3].childNodes[0].textContent = `${t('date')} `; if (formLabels[4]) formLabels[4].childNodes[0].textContent = `${t('note')} `;
    document.querySelectorAll('.type-toggle button')[0].textContent = t('expense'); document.querySelectorAll('.type-toggle button')[1].textContent = t('income'); els.customCategory.placeholder = t('newCategory'); els.note.placeholder = t('optional'); els.transactionForm.querySelector('.submit').textContent = t('saveTransaction');
    text('#budgetDialog .eyebrow','formPlanning'); text('#budgetDialog h2','manageBudgets'); text('#budgetDialog .modal-copy','budgetCopy'); els.budgetForm.querySelector('.submit').textContent = t('saveBudgets');
  }
  function renderSummary() {
    const income = totalsByCurrency(monthlyTransactions(), 'income'); const expense = totalsByCurrency(monthlyTransactions(), 'expense');
    els.netBalance.textContent = currencyTotalsText(monthlyTransactions(), null, true); els.totalIncome.textContent = currencyTotalsText(monthlyTransactions(), 'income'); els.totalExpense.textContent = currencyTotalsText(monthlyTransactions(), 'expense');
    els.balanceChange.textContent = state.transactions.length ? t('thisMonth') : t('add');
    els.incomeMeta.textContent = income.length ? t('thisMonth') : t('noIncome');
    els.expenseMeta.textContent = expense.length ? t('thisMonth') : t('noExpensesRecorded');
  }
  function renderChart() {
    const count = Number(els.trendRange.value); const currency = els.chartCurrency.value; const labels = [], data = [];
    const current = new Date(); current.setDate(1);
    for (let i = count - 1; i >= 0; i--) { const d = new Date(current.getFullYear(), current.getMonth() - i, 1); const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; labels.push(shortMonth(d)); data.push(totals(state.transactions.filter(t => monthKey(t.date) === key), currency)); }
    const max = Math.max(1, ...data.flatMap(x => [x.income, x.expense]));
    els.barChart.innerHTML = data.map((x, i) => `<div class="bar-group" title="${labels[i]}: ${t('legendIncome')} ${money(x.income, currency)}, ${t('legendExpenses')} ${money(x.expense, currency)}"><i class="bar inc" style="height:${Math.max(3, x.income / max * 100)}%"></i><i class="bar exp" style="height:${Math.max(3, x.expense / max * 100)}%"></i><span class="bar-label">${labels[i]}</span></div>`).join('');
  }
  function renderCategories() {
    const byCategory = {}; const currency = els.chartCurrency.value;
    monthlyTransactions().filter(t => t.type === 'expense' && t.currency === currency).forEach(t => byCategory[t.category] = (byCategory[t.category] || 0) + Number(t.amount));
    const entries = Object.entries(byCategory).sort((a,b) => b[1] - a[1]); const total = entries.reduce((sum, [,v]) => sum + v, 0);
    els.donutTotal.textContent = money(total, currency, true);
    if (!entries.length) { els.donut.style.background = 'conic-gradient(#e9eeeb 0 100%)'; els.categoryLegend.innerHTML = `<p class="empty">${t('noExpenses')}</p>`; return; }
    let cursor = 0; const stops = entries.map(([name, value]) => { const start = cursor; cursor += value / total * 100; return `${categoryColor(name)} ${start}% ${cursor}%`; });
    els.donut.style.background = `conic-gradient(${stops.join(',')})`;
    els.categoryLegend.innerHTML = entries.slice(0, 5).map(([name, value]) => `<div class="legend-row"><span class="legend-name"><i class="dot" style="background:${categoryColor(name)}"></i>${escapeHtml(categoryName(name))}</span><span class="legend-value">${money(value, currency, true)}</span></div>`).join('');
  }
  function filteredTransactions() {
    const type = els.filterType.value, category = els.filterCategory.value, start = els.filterStartDate.value, end = els.filterEndDate.value, term = els.filterSearch.value.trim().toLowerCase();
    return [...state.transactions].filter(t => (!type || t.type === type) && (!category || t.category === category) && (!start || t.date >= start) && (!end || t.date <= end) && (!term || (t.note || '').toLowerCase().includes(term))).sort((a,b) => b.date.localeCompare(a.date));
  }
  function renderTransactions() {
    const items = filteredTransactions(); const visible = showingAll ? items : items.slice(0, 6);
    els.openAllTransactions.textContent = showingAll ? t('showRecent') : t('viewAll');
    if (!visible.length) { els.transactionList.innerHTML = `<div class="empty">${t('noTransactions')}</div>`; return; }
    els.transactionList.innerHTML = visible.map(t => `<div class="transaction"><span class="txn-icon" style="background:${categoryColor(t.category)}33;color:${categoryColor(t.category)}">${t.type === 'income' ? '↗' : '↘'}</span><div><h3>${escapeHtml(categoryName(t.category))}</h3><p>${displayDate(t.date)}${t.note ? ` · ${escapeHtml(t.note)}` : ''}</p></div><strong class="${t.type === 'income' ? 'income-amount' : ''}">${t.type === 'income' ? '+' : '−'}${money(t.amount, t.currency)}</strong><button class="actions-menu" data-id="${t.id}" aria-label="${t('editTransaction')}">⋮</button></div>`).join('');
  }
  function renderBudgets() {
    const expenses = totals(monthlyTransactions(), 'USD').expense; const active = Object.entries(state.budgets).filter(([, limit]) => Number(limit) > 0);
    els.budgetList.innerHTML = active.length ? active.map(([category, limit]) => { const used = monthlyTransactions().filter(t => t.type === 'expense' && t.category === category && t.currency === 'USD').reduce((s,t) => s + Number(t.amount), 0); const pct = Math.min(100, used / limit * 100); return `<div class="budget"><div class="budget-line"><span>${escapeHtml(categoryName(category))}</span><small>${money(used, 'USD', true)} / ${money(limit, 'USD', true)}</small></div><div class="progress ${used > limit ? 'over' : ''}"><i style="width:${pct}%"></i></div></div>`; }).join('') : `<div class="empty">${t('noBudgets')}</div>`;
    const totalLimit = active.reduce((s,[,l]) => s + Number(l), 0); const pct = totalLimit ? Math.min(100, expenses / totalLimit * 100) : 0;
    els.overallBudgetText.textContent = totalLimit ? `${money(expenses, 'USD', true)} / ${money(totalLimit, 'USD', true)}` : t('noBudgetsSet'); els.overallBudgetBar.style.width = `${pct}%`; els.overallBudgetBar.parentElement.classList.toggle('over', totalLimit && expenses > totalLimit);
  }
  function openTransaction(transaction) {
    els.transactionForm.reset(); els.formError.textContent = ''; transactionType = transaction?.type || 'expense';
    els.transactionId.value = transaction?.id || ''; els.formKicker.textContent = transaction ? t('editEntry') : t('newEntry'); els.formTitle.textContent = transaction ? t('editTransaction') : t('addTransaction');
    setOptions(els.transactionCategory, transaction?.category || (transactionType === 'income' ? 'Salary' : 'Food'));
    setCurrencyOptions(els.currency, transaction?.currency || 'USD');
    updateCurrencySymbol();
    els.amount.value = transaction?.amount || ''; els.date.value = transaction?.date || isoToday(); els.note.value = transaction?.note || '';
    document.querySelectorAll('.type-toggle button').forEach(b => b.classList.toggle('active', b.dataset.type === transactionType)); els.transactionDialog.showModal(); els.amount.focus();
  }
  function submitTransaction(event) {
    event.preventDefault(); const amount = Number(els.amount.value); const custom = els.customCategory.value.trim(); const category = custom || els.transactionCategory.value;
    if (!amount || amount <= 0 || !els.date.value || !category) { els.formError.textContent = t('validation'); return; }
    if (custom && !state.categories.includes(custom)) state.categories.push(custom);
    const record = { id: els.transactionId.value || crypto.randomUUID(), type: transactionType, amount, currency: els.currency.value, category, date: els.date.value, note: els.note.value.trim() };
    const existing = state.transactions.findIndex(t => t.id === record.id); if (existing >= 0) state.transactions[existing] = record; else state.transactions.push(record);
    save(); els.transactionDialog.close(); render(); toast(existing >= 0 ? t('updated') : t('saved'));
  }
  function editOrDelete(id) { const item = state.transactions.find(t => t.id === id); if (!item) return; if (confirm(t('editConfirm', { category: categoryName(item.category) }))) openTransaction(item); else if (confirm(t('deleteConfirm'))) { state.transactions = state.transactions.filter(t => t.id !== id); save(); render(); toast(t('deleted')); } }
  function openBudgets() { els.budgetFields.innerHTML = state.categories.map(c => `<div class="budget-field"><label for="budget-${escapeHtml(c)}">${escapeHtml(categoryName(c))}</label><input id="budget-${escapeHtml(c)}" data-category="${escapeHtml(c)}" type="number" min="0" step="1" placeholder="${t('noLimit')}" value="${state.budgets[c] || ''}" /></div>`).join(''); els.budgetDialog.showModal(); }
  function saveBudgets(event) { event.preventDefault(); state.budgets = {}; els.budgetFields.querySelectorAll('input').forEach(input => { if (Number(input.value) > 0) state.budgets[input.dataset.category] = Number(input.value); }); save(); els.budgetDialog.close(); render(); toast(t('budgetsSaved')); }
  function exportJson() { const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `ledgerly-backup-${isoToday()}.json`; link.click(); URL.revokeObjectURL(link.href); toast(t('exported')); }
  function importJson(file) { const reader = new FileReader(); reader.onload = () => { try { const data = JSON.parse(reader.result); if (!Array.isArray(data.transactions)) throw new Error(); state = { ...defaults, ...data, categories: Array.isArray(data.categories) ? data.categories : [...defaults.categories], transactions: data.transactions.map(item => ({ ...item, currency: currencies.includes(item.currency) ? item.currency : 'USD' })), budgets: data.budgets || {} }; save(); render(); toast(t('imported')); } catch (_) { toast(t('invalidBackup')); } }; reader.readAsText(file); }
  function updateCurrencySymbol() { els.currencySymbol.textContent = money(0, els.currency.value).replace(/[\d\s., ]/g, '') || els.currency.value; }
  function resetData() { if (!confirm(t('resetConfirm'))) return; localStorage.clear(); state = { ...defaults, categories: [...defaults.categories], transactions: [], budgets: {} }; transactionType = 'expense'; showingAll = false; render(); toast(t('resetDone')); }
  els.openTransaction.addEventListener('click', () => openTransaction()); els.transactionForm.addEventListener('submit', submitTransaction); els.manageBudgets.addEventListener('click', openBudgets); els.budgetForm.addEventListener('submit', saveBudgets);
  els.transactionList.addEventListener('click', e => { const button = e.target.closest('[data-id]'); if (button) editOrDelete(button.dataset.id); });
  [els.filterType, els.filterCategory, els.filterStartDate, els.filterEndDate, els.filterSearch, els.trendRange, els.chartCurrency].forEach(input => input.addEventListener('input', render));
  els.openAllTransactions.addEventListener('click', () => { showingAll = !showingAll; renderTransactions(); }); els.showAllCategories.addEventListener('click', () => { els.filterType.value = 'expense'; showingAll = true; renderTransactions(); document.querySelector('.transactions-panel').scrollIntoView({ behavior: 'smooth' }); });
  document.querySelectorAll('.type-toggle button').forEach(button => button.addEventListener('click', () => { transactionType = button.dataset.type; document.querySelectorAll('.type-toggle button').forEach(b => b.classList.toggle('active', b === button)); }));
  els.themeToggle.addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; save(); render(); }); els.exportJson.addEventListener('click', exportJson);
  els.languageToggle.addEventListener('click', () => { state.language = state.language === 'en' ? 'az' : 'en'; save(); render(); });
  els.resetData.addEventListener('click', resetData); els.currency.addEventListener('change', updateCurrencySymbol);
  els.importJson.addEventListener('click', () => els.importFile.click()); els.importFile.addEventListener('change', e => e.target.files[0] && importJson(e.target.files[0]));
  render();
})();
