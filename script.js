// script.js 
let currentUser = null;
const users = [
    { id: 1, username: 'admin', password: 'Admin123!', role: 'admin', email: 'admin@example.com', phone: '+1234567890' },
    { id: 2, username: 'manager', password: 'Manager123!', role: 'restricted_admin', email: 'manager@example.com', phone: '+1234567891' },
    { id: 3, username: 'viewer', password: 'Viewer123!', role: 'viewer', email: 'viewer@example.com', phone: '+1234567892' }
];

const cases = [
    { id: 1, caseNumber: 'CRLP 13925/2024', srNumber: 'CRLPSR 16259/2024', status: 'closed', filingDate: '2024-11-13', registrationDate: '2024-11-16', primaryPetitioner: 'Preethi Sivaraman', primaryRespondent: 'The State of Telangana', purpose: 'ADMISSION', cnr: 'HBHC010619412024', petitionerAdv: 'MD FASIUDDIN', respondentAdv: 'PUBLIC PROSECUTOR', category: 'CRLP', subCategory: 'CRIMINAL PETITION', subSubCategory: 'U/s.482 Cr.p.c Quash the F.I.R', district: 'HYDERABAD', listingDate: '2025-04-04', pdrStatus: 'DISPOSED', dispDate: '2025-04-04', dispType: 'DISMISSED AS INFRUCTUOUS', judName: 'The Honourable Sri Justice K.SURENDER', disposalOrderUrl: 'https://csis.tshc.gov.in/hcorders/2024/crlp/crlp_13925_2024.pdf',
    prayer: 'to quash FIR No 91/2024 registered under Section 420 IPC 66D ITAAct20002008 at CCPS Warangal TSCSB TS Cyber Security BureauTSCSB on the file of IN THE COURT OF SPECIAL JUDICIAL MAGISTRATE OF FIRST CLASS FOR TRIAL OF CASES UNDER TELANGANA PROHIBITION and EXCISE ACT CUM IV AJCJ WARANGAL AT HANUMAKONDA and pass',
    petitioners: [{sno:1, name: 'Preethi Sivaraman', address: 'D/o Sivaraman Age 32 Occupation Business Address No A1 Subramanian street Vignarajapuram Vengaivasal selaiyur Chennai73'}],
    respondents: [{rno:1, name: 'The State of Telangana', address: 'Represented by its Public Prosecutor High Court for the State of Telangana Hyderabad'}, {rno:2, name: 'CCPS Warangal', address: 'TSCSB TS Cyber Security BureauTSCSB'}],
    iaDetails: [
      {iaNumber: 'IA 2/2024', filingDate: '16/11/2024', advName: 'MD FASIUDDIN', paperType: 'Stay Petition', status: 'Pending', prayer: 'to STAY of all further proceedings FIR No 91/2024, registered under Section 420, IPC, 66D ITAAct20002008 at CCPS Warangal, TSCSB TS Cyber Security BureauTSCSB on the file of IN THE COURT OF SPECIAL JUDICIAL MAGISTRATE OF FIRST CLASS FOR TRIAL OF CASES UNDER TELANGANA PROHIBITION  EXCISE ACT CUM IV AJCJ, WARANGAL AT HANUMAKONDA pending disposal of the above quash petition and pass', orderDate: '-', order: '', status: '1'},
      {iaNumber: 'IA 1/2024', filingDate: '16/11/2024', advName: 'MD FASIUDDIN', paperType: 'Dispense with Petition', status: 'Pending', prayer: 'to dispense with filing of in FIR No 91/2024, registered under Section 420, IPC, 66D ITAAct20002008 at Cyber CrimesPolice Station, town and pass', orderDate: '-', order: '', status: '1'},
      {iaNumber: 'IA 1/2025', filingDate: '28/03/2025', advName: 'MD FASIUDDIN', paperType: 'Amendment Petition', status: 'Pending', prayer: 'to permit the amendment of the cause title as mentioned, Incorrect Entry CCPS WARANGAL, TSCSB TS CYBER SECURITY BUREAUTSCSB Corrected Entry GUVVA SIDHARTHA S/O SHANKAR AGE 30YRS OCC PVT EMPLOYEE R/O H N0 3132249, BACK SIDE OF SHYAMALA GARDEN NEAR 100FEETS ROAD, HANAMKONDA Respondents and pass', orderDate: '-', order: '', status: '1'},
    ],
    iaSrDetails: [
      {iaSrNumber: ' IASR 97388/2024', filingDate: '13/11/2024', advName: 'MD FASIUDDIN (19272)', type: 'Dispense with Petition', status: 'PENDING FOR SCRUTINY'},
      {iaSrNumber: ' IASR 97389/2024', filingDate: '13/11/2024', advName: 'MD FASIUDDIN (19272)', type: 'Stay Petition', status: 'PENDING FOR SCRUTINY'},
    ],
    usrDetails: [
      {usrNumber: ' CRLPUSR 124337/2024', advName: 'MD FASIUDDIN', type: 'Memo Proof of Service', filingDate: '13/12/2024', remarks: 'ACCEPTED'},
    ],
    connectedMatters: [],
    vakalath: [],
    lowerCourtDetails: {},
    orders: [
      {orderOn: 'CRLP 13925/2024', judgeName: 'The Honourable Smt Justice JUVVADI SRIDEVI', dateOfOrders: '2024-11-19', orderType: 'DAILY ORDER', orderDetails: '<a target="new" href="https://csis.tshc.gov.in/hcorders/2024/202100139252024_1.pdf">View</a>'},
    ],
    otherDocuments: []
  },
];

const tasks = [
    { id: 1, title: 'Review case documents', caseNumber: 'CRLP 13925/2024', assignees: [1], dueDate: '2023-10-15', status: 'open', description: 'Review all documents for the upcoming hearing' },
    { id: 2, title: 'Prepare hearing notes', caseNumber: 'CRLP 13925/2024', assignees: [2], dueDate: '2023-10-10', status: 'in-progress', description: 'Prepare detailed notes for the hearing' },
    { id: 3, title: 'File motion to dismiss', caseNumber: 'CRLP 13925/2024', assignees: [3], dueDate: '2023-10-05', status: 'completed', description: 'File a motion to dismiss the case' }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', async function() {
    // Add New Case button
    document.getElementById('addNewCaseBtn')?.addEventListener('click', addNewCase);
    // Save Case button
    document.getElementById('saveCaseBtn')?.addEventListener('click', saveCase);
    // Cancel Case button
    document.getElementById('cancelCaseBtn')?.addEventListener('click', function() {
        bootstrap.Modal.getInstance(document.getElementById('addCaseModal')).hide();
    });
    // Sidebar navigation: show correct page on click
    document.querySelectorAll('.nav-link[data-page]').forEach(link => {
        link.addEventListener('click', function(e) {
            // Only handle SPA navigation for dashboard/cases in index.html
            if (location.pathname.endsWith('index.html')) {
                const targetPage = this.getAttribute('data-page');
                if (targetPage === 'dashboard' || targetPage === 'cases') {
                    e.preventDefault();
                    document.querySelectorAll('.page').forEach(p => p.classList.add('d-none'));
                    const pageEl = document.getElementById(targetPage + 'Page');
                    if (pageEl) pageEl.classList.remove('d-none');
                    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                    if (targetPage === 'cases') {
                        renderCasesTable();
                    }
                    if (targetPage === 'dashboard') {
                        renderRecentCasesTable();
                    }
                }
                // For other pages, let default navigation happen
            }
        });
    });
    // Initialize IndexedDB
    try {
        if (window.IDBUtils && window.IDBUtils.initDB) {
            await window.IDBUtils.initDB();
            await loadDataFromIndexedDB();
        }
    } catch (err) {
        console.error('IndexedDB init/load failed', err);
    }
    
    // Load from GitHub for shared data
    await loadDataFromGithub();
    
    const page = location.pathname.split('/').pop().replace('.html', '') || 'dashboard'; 
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showApp();
    } else if (location.pathname.endsWith('login.html')) {
        // Login page
    } else {
        location.href = 'login.html';
    }

    if (location.pathname.endsWith('login.html')) {
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const user = users.find(u => u.username === username && u.password === password);
            if (user) {
                currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(user));
                showNotification('Login successful! Welcome back, ' + user.username, 'success');
                location.href = 'index.html';
            } else {
                document.getElementById('loginError').textContent = 'Invalid username or password';
                document.getElementById('loginError').classList.remove('d-none');
            }
        });
        return;
    }

    // ...existing code...

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        currentUser = null;
        location.href = 'login.html';
    });

    // Page-specific init
    if (document.getElementById('reportsPage')) {
        updateStats();
        initCharts();
        renderReportCasesTable();
    }

    if (document.getElementById('dashboardPage')) {
        updateStats();
        initCharts();
        renderRecentCasesTable();
        // Show message if no cases
        const tbody = document.getElementById('recentCasesTable')?.querySelector('tbody');
        if (tbody && cases.length === 0) {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td colspan="6" class="text-center">No cases found.</td>`;
            tbody.appendChild(tr);
        }
    }
// ...existing code...
if (document.getElementById('dashboardPage')) {
    updateStats();
    initCharts();
    renderRecentCasesTable();
    // Show message if no cases
    const tbody = document.getElementById('recentCasesTable')?.querySelector('tbody');
    if (tbody && cases.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="6" class="text-center">No cases found.</td>`;
        tbody.appendChild(tr);
    }
}
if (addTaskBtn) {
    addTaskBtn.addEventListener('click', () => {
        // Reset form and modal state before opening
        document.getElementById('taskForm').reset();
        document.getElementById('taskId').value = '';
        document.getElementById('taskTitle').value = '';
        document.getElementById('taskCaseNumber').value = '';
        document.getElementById('taskDueDate').value = '';
        document.getElementById('taskStatus').value = 'open';
        document.getElementById('taskDescription').value = '';
        // Open modal
        new bootstrap.Modal(document.getElementById('taskModal')).show();
    });
}
const saveTaskBtn = document.getElementById('saveTaskBtn');
if (saveTaskBtn) {
    saveTaskBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        await saveTask();
    });
}

    if (document.getElementById('reportsPage')) {
        updateStats();
        initCharts();
        renderReportCasesTable();
    }

    if (document.getElementById('dashboardPage')) {
        updateStats();
        initCharts();
        renderRecentCasesTable();
    }

    // Download buttons for case details
    document.getElementById('downloadCasePdfBtn')?.addEventListener('click', () => {
        const caseId = Number(document.getElementById('caseDetailModal').dataset.caseId);
        downloadCasePdf(caseId);
    });

    document.getElementById('downloadCaseExcelBtn')?.addEventListener('click', () => {
        const caseId = Number(document.getElementById('caseDetailModal').dataset.caseId);
        downloadCaseExcel(caseId);
    });

    if (document.getElementById('exportsPage')) {
        const pdfBtn = document.getElementById('exportCasesPdf');
        const csvBtn = document.getElementById('exportCasesCsv');
        if (pdfBtn) pdfBtn.addEventListener('click', exportCasesPdf);
        if (csvBtn) csvBtn.addEventListener('click', exportCasesCsv);
    }

    if (document.getElementById('usersPage')) {
        renderUsersTable();
        setupUserFilters();
        const addUserBtn = document.getElementById('addUserBtn');
        if (addUserBtn) addUserBtn.addEventListener('click', () => openUserModal());
        document.getElementById('saveUserBtn').addEventListener('click', saveUser);
    }

    if (document.getElementById('notificationsPage')) {
        document.getElementById('checkReminders').addEventListener('click', checkReminders);
        document.getElementById('customNotificationForm').addEventListener('submit', sendCustomNotification);
        populateNotificationUserOptions();
    }

    // Exports and GitHub sync
    if (document.getElementById('exportsPage')) {
        const saveGhSettingsBtn = document.getElementById('saveGhSettings');
        const syncBtn = document.getElementById('syncToGithub');
        if (saveGhSettingsBtn) saveGhSettingsBtn.addEventListener('click', saveGithubSettings);
        if (syncBtn) syncBtn.addEventListener('click', syncDataToGithub);
        populateGithubSettingsForm();
    }

    // Profile
    if (document.getElementById('profileModal')) {
        document.getElementById('profileModal').addEventListener('show.bs.modal', function() {
            document.getElementById('profileUsername').value = currentUser.username;
            document.getElementById('profileEmail').value = currentUser.email;
            document.getElementById('profilePhone').value = currentUser.phone;
            document.getElementById('profileRole').value = currentUser.role;
        });
        document.getElementById('saveProfileBtn').addEventListener('click', saveProfile);
        document.getElementById('profileBtn').addEventListener('click', function() {
            new bootstrap.Modal(document.getElementById('profileModal')).show();
        });
    }

    // IA Prayer modal
    window.getPrayer = function(prayerText) {
        document.getElementById('iaPrayerContent').textContent = prayerText;
        new bootstrap.Modal(document.getElementById('iaPrayerModal')).show();
    };

    // Initialize reminders
    setInterval(checkFilingReminders, 60 * 60 * 1000); // Hourly check
    checkFilingReminders(); // Initial check
});

function showApp() {
    if (document.getElementById('appContainer')) document.getElementById('appContainer').classList.remove('d-none');
    document.getElementById('currentUsername').textContent = currentUser.username;
    if (currentUser.role === 'admin') {
        document.getElementById('userManagementNavItem').classList.remove('d-none');
        document.getElementById('exportsNavItem').classList.remove('d-none');
    } else if (currentUser.role === 'restricted_admin') {
        document.getElementById('userManagementNavItem').classList.add('d-none');
        document.getElementById('exportsNavItem').classList.remove('d-none');
    } else {
        document.getElementById('userManagementNavItem').classList.add('d-none');
        document.getElementById('exportsNavItem').classList.add('d-none');
    }
}

// ===== IndexedDB persistence helpers =====
async function loadDataFromIndexedDB() {
    try {
        const storedUsers = await window.IDBUtils.getAll(window.IDBUtils.STORES.users);
        if (storedUsers && storedUsers.length) {
            // Keep admin defaults if not present
            const byUsername = new Map(storedUsers.map(u => [u.username, u]));
            for (let i = 0; i < users.length; i++) {
                if (!byUsername.has(users[i].username)) {
                    await window.IDBUtils.add(window.IDBUtils.STORES.users, users[i]);
                }
            }
        } else {
            for (const u of users) {
                await window.IDBUtils.add(window.IDBUtils.STORES.users, u);
            }
        }

        const storedCases = await window.IDBUtils.getAll(window.IDBUtils.STORES.cases);
        if (storedCases && storedCases.length) {
            cases.length = 0;
            storedCases.forEach(c => cases.push(c));
        } else {
            for (const c of cases) {
                await window.IDBUtils.add(window.IDBUtils.STORES.cases, c);
            }
        }

        const storedTasks = await window.IDBUtils.getAll(window.IDBUtils.STORES.tasks);
        if (storedTasks && storedTasks.length) {
            tasks.length = 0;
            storedTasks.forEach(t => tasks.push(t));
        } else {
            for (const t of tasks) {
                await window.IDBUtils.add(window.IDBUtils.STORES.tasks, t);
            }
        }
    } catch (e) {
        console.warn('Failed loading from IndexedDB', e);
    }
}

async function persistCaseToDB(caseObj) {
    if (!window.IDBUtils) return;
    await window.IDBUtils.update(window.IDBUtils.STORES.cases, caseObj);
}

async function deleteCaseFromDB(caseId) {
    if (!window.IDBUtils) return;
    await window.IDBUtils.del(window.IDBUtils.STORES.cases, caseId);
}

async function persistTaskToDB(taskObj) {
    if (!window.IDBUtils) return;
    await window.IDBUtils.update(window.IDBUtils.STORES.tasks, taskObj);
}

async function deleteTaskFromDB(taskId) {
    if (!window.IDBUtils) return;
    await window.IDBUtils.del(window.IDBUtils.STORES.tasks, taskId);
}

async function persistUserToDB(userObj) {
    if (!window.IDBUtils) return;
    await window.IDBUtils.update(window.IDBUtils.STORES.users, userObj);
}

// ===== GitHub Shared Data =====
async function loadDataFromGithub() {
    try {
        const { owner, repo, branch, token } = getGithubSettings();
        if (!owner || !repo || !branch || !token) {
            console.log('GitHub settings not configured, skipping load');
            return false;
        }
        const api = `https://api.github.com/repos/${owner}/${repo}/contents/data/case-data.json?ref=${encodeURIComponent(branch)}`;
        const resp = await fetch(api, {
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' }
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${resp.statusText}`);
        const meta = await resp.json();
        const content = JSON.parse(atob(meta.content));
        // Overwrite local data with shared data
        users.length = 0;
        users.push(...content.users || []);
        cases.length = 0;
        cases.push(...content.cases || []);
        tasks.length = 0;
        tasks.push(...content.tasks || []);
        // Persist to IndexedDB for offline
        for (const u of users) await window.IDBUtils.add(window.IDBUtils.STORES.users, u);
        for (const c of cases) await window.IDBUtils.add(window.IDBUtils.STORES.cases, c);
        for (const t of tasks) await window.IDBUtils.add(window.IDBUtils.STORES.tasks, t);
        console.log('Data loaded from GitHub');
        return true;
    } catch (e) {
        console.error('Failed to load from GitHub:', e);
        // Fallback to local
        return false;
    }
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    notificationText.textContent = message;
    let iconClass = 'fas fa-check-circle text-success';
    if (type === 'error') iconClass = 'fas fa-exclamation-circle text-danger';
    if (type === 'info') iconClass = 'fas fa-info-circle text-info';
    notification.innerHTML = `<div class="d-flex align-items-center"><i class="${iconClass} me-2"></i><span>${message}</span></div>`;
    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3000);
}

function initCharts() {
    // Case Status Chart
    const statusCtx = document.getElementById('caseStatusChart');
    if (statusCtx) {
        new Chart(statusCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Open', 'Pending', 'Closed', 'Disposed'],
                datasets: [{
                    data: [
                        cases.filter(c => c.status === 'open').length,
                        cases.filter(c => c.status === 'pending').length,
                        cases.filter(c => c.status === 'closed').length,
                        cases.filter(c => c.status === 'disposed').length
                    ],
                    backgroundColor: ['#4361ee', '#f8961e', '#4cc9f0', '#7209b7']
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Cases by Year Chart
    const yearCtx = document.getElementById('casesByYearChart');
    if (yearCtx) {
        const years = [...new Set(cases.map(c => c.filingDate ? c.filingDate.substring(0,4) : '2024'))];
        const data = years.map(y => cases.filter(c => c.filingDate && c.filingDate.startsWith(y)).length);
        new Chart(yearCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: years,
                datasets: [{
                    label: 'Cases Filed',
                    data: data,
                    backgroundColor: '#4361ee'
                }]
            },
            options: { responsive: true, scales: { y: { beginAtZero: true } } }
        });
    }

    // Task Status Chart
    const taskStatusCtx = document.getElementById('taskStatusChart');
    if (taskStatusCtx) {
        new Chart(taskStatusCtx.getContext('2d'), {
            type: 'pie',
            data: {
                labels: ['Open', 'In Progress', 'Completed'],
                datasets: [{
                    data: [
                        tasks.filter(t => t.status === 'open').length,
                        tasks.filter(t => t.status === 'in-progress').length,
                        tasks.filter(t => t.status === 'completed').length
                    ],
                    backgroundColor: ['#ffc107', '#17a2b8', '#28a745']
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
}

function updateStats() {
    document.getElementById('totalCases').textContent = cases.length;
    document.getElementById('closedCases').textContent = cases.filter(c => c.status === 'closed').length;
    document.getElementById('pendingTasks').textContent = tasks.filter(t => t.status !== 'completed').length;
    document.getElementById('activeUsers').textContent = users.length;
}

function renderRecentCasesTable() {
    const tbody = document.getElementById('recentCasesTable')?.querySelector('tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    const recentCases = cases; // Show all cases on dashboard, no pagination
    
    recentCases.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><a href="#" class="text-decoration-none case-detail-link" data-id="${c.id}">${c.caseNumber}</a></td>
            <td>${c.primaryPetitioner}</td>
            <td>${c.primaryRespondent}</td>
            <td>${c.filingDate}</td>
            <td><span class="case-status status-${c.status}">${c.status.charAt(0).toUpperCase() + c.status.slice(1)}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1 view-case-btn" data-id="${c.id}"><i class="fas fa-eye"></i></button>
                <button class="btn btn-sm btn-outline-success me-1 edit-case-btn" data-id="${c.id}"><i class="fas fa-edit"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    // Bind events
    tbody.querySelectorAll('.view-case-btn, .case-detail-link').forEach(btn => btn.addEventListener('click', showCaseDetails));
    tbody.querySelectorAll('.edit-case-btn').forEach(btn => btn.addEventListener('click', editCase));
}

function renderCasesTable(page = 1, perPage = 10, filter = {}) {
    const tbody = document.getElementById('casesTable').querySelector('tbody');
    tbody.innerHTML = '';
    let filteredCases = cases.filter(c => {
        return (!filter.search || c.caseNumber.toLowerCase().includes(filter.search.toLowerCase()) || c.primaryPetitioner.toLowerCase().includes(filter.search.toLowerCase()))
            && (!filter.status || c.status === filter.status)
            && (!filter.date || c.filingDate === filter.date);
    });
    const start = (page - 1) * perPage;
    const end = start + perPage;
    filteredCases.slice(start, end).forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><a href="#" class="text-decoration-none case-detail-link" data-id="${c.id}">${c.caseNumber}</a></td>
            <td>${c.srNumber}</td>
            <td>${c.primaryPetitioner}</td>
            <td>${c.primaryRespondent}</td>
            <td>${c.filingDate}</td>
            <td><span class="case-status status-${c.status}">${c.status.charAt(0).toUpperCase() + c.status.slice(1)}</span></td>
            <td>${c.status === 'pending' ? '<span class="badge bg-warning">Pending</span>' : '-'}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1 view-case-btn" data-id="${c.id}"><i class="fas fa-eye"></i></button>
                <button class="btn btn-sm btn-outline-success me-1 edit-case-btn" data-id="${c.id}"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-outline-danger delete-case-btn" data-id="${c.id}"><i class="fas fa-trash"></i></button>
                ${c.disposalOrderUrl ? `<a href="${c.disposalOrderUrl}" class="btn btn-sm btn-outline-info" target="_blank" download><i class="fas fa-download"></i></a>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
    document.getElementById('casesPaginationInfo').textContent = `Showing ${start + 1} to ${Math.min(end, filteredCases.length)} of ${filteredCases.length} entries`;
    
    // Pagination implementation
    const pagination = document.getElementById('casesPagination');
    pagination.innerHTML = '';
    const pages = Math.ceil(filteredCases.length / perPage);
    for (let i = 1; i <= pages; i++) {
        const li = document.createElement('li');
        li.classList.add('page-item');
        if (i === page) li.classList.add('active');
        li.innerHTML = `<a class="page-link" href="#" data-page="${i}">${i}</a>`;
        pagination.appendChild(li);
    }
    pagination.querySelectorAll('a').forEach(a => a.addEventListener('click', (e) => {
        e.preventDefault();
        renderCasesTable(parseInt(e.target.dataset.page), perPage, filter);
    }));

    // Events
    tbody.querySelectorAll('.view-case-btn, .case-detail-link').forEach(btn => btn.addEventListener('click', showCaseDetails));
    tbody.querySelectorAll('.edit-case-btn').forEach(btn => btn.addEventListener('click', editCase));
    tbody.querySelectorAll('.delete-case-btn').forEach(btn => btn.addEventListener('click', deleteCase));
}

function renderReportCasesTable() {
    const tbody = document.getElementById('reportCasesTable')?.querySelector('tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    cases.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><a href="#" class="text-decoration-none case-detail-link" data-id="${c.id}">${c.caseNumber}</a></td>
            <td><span class="case-status status-${c.status}">${c.status.charAt(0).toUpperCase() + c.status.slice(1)}</span></td>
            <td>${c.filingDate}</td>
        `;
        tbody.appendChild(tr);
    });
    // Bind events
    tbody.querySelectorAll('.case-detail-link').forEach(link => link.addEventListener('click', showCaseDetails));
}

function setupCaseFilters() {
    const search = document.getElementById('caseSearch');
    const status = document.getElementById('statusFilter');
    const date = document.getElementById('dateFilter');
    const clear = document.getElementById('clearFilters');
    const filter = () => renderCasesTable(1, 10, {search: search.value, status: status.value, date: date.value});
    search.addEventListener('input', filter);
    status.addEventListener('change', filter);
    date.addEventListener('change', filter);
    clear.addEventListener('click', () => {
        search.value = '';
        status.value = '';
        date.value = '';
        filter();
    });
    filter();
}

function setupReportFilters() {
    // No filters for reports page
}

function setupTaskFilters() {
    // Implement task filters if needed
}

function setupUserFilters() {
    // Implement user filters if needed
}

function showCaseDetails(e) {
    const id = e.target.closest('button') ? e.target.closest('button').dataset.id : e.target.dataset.id;
    const c = cases.find(c => c.id == id);
    if (!c) return;
    document.getElementById('caseDetailNumber').textContent = c.caseNumber;
    document.getElementById('caseDetailModal').dataset.caseId = id;
    let tabstring = '<table class="minimalistBlack"><tbody>';
    tabstring += '<tr><th colspan="4" style="text-align:center;color:blue;font-weight:bold">PRIMARY DETAILS</th></tr>';
    tabstring += '<tr><td><b>Main Number</b></td><td style="font-weight:bold">' + c.caseNumber + '</td><td><b>SR Number</b></td><td style="font-weight:bold">' + c.srNumber + '</td></tr>';
    tabstring += '<tr><td class="tdstyle"><b>CNR No.</b></td><td colspan="3" class="tdstyle" style="color:red;font-weight:bold">' + c.cnr + '</td></tr>';
    tabstring += '<tr><td class="tdstyle"><b>Petitioner</b></td><td class="tdstyle" style="font-weight:bold">' + c.primaryPetitioner + '</td><td class="tdstyle"><b>Respondent</b></td><td class="tdstyle" style="font-weight:bold">' + c.primaryRespondent + '</td></tr>';
    tabstring += '<tr><td class="tdstyle"><b>Petitioner Advocate</b></td><td class="tdstyle" style="font-weight:bold">' + c.petitionerAdv + '</td><td class="tdstyle">Respondent Advocate</td><td class="tdstyle" style="font-weight:bold">' + c.respondentAdv + '</td></tr>';
    tabstring += '<tr><td class="tdstyle">Case Category</td><td class="tdstyle" style="font-weight:bold">' + c.category + '</td><td class="tdstyle">District</td><td class="tdstyle" style="font-weight:bold">' + c.district + '</td></tr>';
    tabstring += '<tr><td class="tdstyle">Filing Date</td><td class="tdstyle" style="font-weight:bold">' + c.filingDate + '</td><td class="tdstyle">Registration Date</td><td class="tdstyle" style="font-weight:bold">' + c.registrationDate + '</td></tr>';
    tabstring += '<tr><td class="tdstyle">Listing Date</td><td class="tdstyle" style="font-weight:bold">' + c.listingDate + '</td><td>Case Status</td><td style="text-align:center;color:red;font-weight:bold">' + c.pdrStatus;
    if (c.pdrStatus === 'DISPOSED' && c.disposalOrderUrl) {
        tabstring += ' <a target="_blank" href="' + c.disposalOrderUrl + '">Click here to see the Order</a>';
    }
    tabstring += '</td></tr>';
    if (c.pdrStatus === 'DISPOSED') {
        tabstring += '<tr><td class="tdstyle"><b>Disposal Date</b></td><td class="tdstyle" style="font-weight:bold">' + c.dispDate + '</td><td class="tdstyle"><b>Diposal Type</b></td><td class="tdstyle" style="font-weight:bold">' + c.dispType + '</td></tr>';
    }
    tabstring += '<tr><td class="tdstyle">Purpose</td><td class="tdstyle" style="font-weight:bold">' + c.purpose + '</td></tr>';
    tabstring += '<tr><td class="tdstyle">Hon\'ble Judges</td><td class="tdstyle" colspan="3" style="font-weight:bold">' + c.judName + '</td></tr>';
    tabstring += '<tr><th colspan="4" class="thstyle" style="text-align:center;color:blue;font-weight:bold">Category</th></tr>';
    tabstring += '<tr><td class="tdstyle"><b>Category</b></td><td class="tdstyle" style="font-weight:bold">' + c.category + '</td><td class="tdstyle"><b>Sub Category</b></td><td class="tdstyle" style="font-weight:bold">' + c.subCategory + '</td></tr>';
    tabstring += '<tr><td class="tdstyle"><b>Sub Sub Category</b></td><td class="tdstyle" style="font-weight:bold">' + c.subSubCategory + '</td></tr>';
    tabstring += '<tr><th colspan="4" class="thstyle" style="text-align:center;color:blue;font-weight:bold">IA DETAILS</th></tr>';
    tabstring += '<tr><td colspan="4"><table class="B2U-article" style="width: 100%"><tbody><tr><td>IA Number</td><td>Filing Date</td><td>Advocate Name</td><td>Misc.Paper Type</td><td>Status</td><td>Prayer</td><td>Order Date</td><td>Order</td></tr>';
    c.iaDetails.forEach(l => {
        let pdrurl = '';
        if (l.status === '1') {
            pdrurl = ''; // Add logic if needed
        }
        tabstring += '<tr><td style="font-weight:bold">' + l.iaNumber + '</td><td style="font-weight:bold">' + l.filingDate + '</td><td style="font-weight:bold">' + l.advName + '</td><td style="font-weight:bold">' + l.paperType + '</td><td style="font-weight:bold">' + l.status + '</td><td style="font-weight:bold"><a href="#" onclick=\'getPrayer("' + l.prayer.replace(/"/g, '\\"') + '")\'>IA PRAYER</a></td><td style="font-weight:bold">' + l.orderDate + '</td><td>' + (pdrurl ? '<a target="_blank" href="' + pdrurl + '">Click here to see the Order</a>' : l.order) + '</td></tr>';
    });
    c.iaSrDetails.forEach(l => {
        tabstring += '<tr style="color:green"><td style="font-weight:bold">' + l.iaSrNumber + '</td><td style="font-weight:bold">' + l.filingDate + '</td><td style="font-weight:bold">' + l.advName + '</td><td style="font-weight:bold">' + l.type + '</td><td style="font-weight:bold">' + l.status + '</td><td></td><td></td><td></td></tr>';
    });
    tabstring += '</tbody></table></td></tr>';
    tabstring += '<tr><th colspan="4" class="thstyle" style="text-align:center;color:blue;font-weight:bold">USR Details</th></tr>';
    tabstring += '<tr><td colspan="4"><table class="B2U-article" style="width: 100%"><tbody><tr><td>USR Number</td><td>Advocate Name</td><td>USR Type</td><td>USR Filing Date</td><td>Remarks</td></tr>';
    c.usrDetails.forEach(l => {
        tabstring += '<tr style="color:green"><td style="font-weight:bold">' + l.usrNumber + '</td><td style="font-weight:bold">' + l.advName + '</td><td style="font-weight:bold">' + l.type + '</td><td style="font-weight:bold">' + l.filingDate + '</td><td style="font-weight:bold">' + l.remarks + '</td></tr>';
    });
    tabstring += '</tbody></table></td></tr>';
    tabstring += '<tr><th colspan="4" style="text-align:center;color:blue;font-weight:bold">CONNECTED MATTERS</th></tr>';
    tabstring += '<tr><td colspan="4"><table class="B2U-article" style="width: 100%"><tbody><tr><td>Connected Case Number</td></tr>';
    c.connectedMatters.forEach(cm => {
        tabstring += '<tr><td style="font-weight:bold">' + cm + '</td></tr>';
    });
    tabstring += '</tbody></table></td></tr>';
    tabstring += '<tr><th colspan="4" style="text-align:center;color:blue;font-weight:bold">VAKALATH</th></tr>';
    tabstring += '<tr><td colspan="4"><table class="B2U-article" style="width: 100%"><tbody><tr><td>Advocate Code</td><td>Advocate Name</td><td>P/R No.</td><td>Remarks</td><td>File</td></tr>';
    c.vakalath.forEach(v => {
        const fileCell = v.fileUrl ? ('<a target="_blank" href="' + v.fileUrl + '">View</a>') : '';
        tabstring += '<tr><td style="font-weight:bold">' + v.advCode + '</td><td style="font-weight:bold">' + v.advName + '</td><td style="font-weight:bold">' + v.prNo + '</td><td>' + v.remarks + '</td><td>' + fileCell + '</td></tr>';
    });
    tabstring += '</tbody></table></td></tr>';
    tabstring += '<tr><th colspan="4" style="text-align:center;color:blue;font-weight:bold">LOWER COURT DETAILS</th></tr>';
    tabstring += '<tr><td colspan="4"><table class="B2U-article" style="width: 100%"><tbody>';
    if (Object.keys(c.lowerCourtDetails).length > 0) {
        tabstring += '<tr><td>Court Name</td><td>' + (c.lowerCourtDetails.court || '') + '</td></tr>';
        tabstring += '<tr><td>District</td><td>' + (c.lowerCourtDetails.dist || '') + '</td></tr>';
        tabstring += '<tr><td>Case No.</td><td>' + (c.lowerCourtDetails.caseNo || '') + '</td></tr>';
        tabstring += '<tr><td>Judge</td><td>' + (c.lowerCourtDetails.judge || '') + '</td></tr>';
        tabstring += '<tr><td>Judgement Date</td><td>' + (c.lowerCourtDetails.judgeDate || '') + '</td></tr>';
    }
    tabstring += '</tbody></table></td></tr>';
    tabstring += '<tr><th colspan="4" style="text-align:center;color:blue;font-weight:bold">PRAYER</th></tr>';
    tabstring += '<tr><td colspan="4" style="color:#333300;font-weight:bold">' + c.prayer + '</td></tr>';
    tabstring += '<tr><td colspan="4"><table class="B2U-article" style="width: 100%;text-align:justify"><tbody><tr><td colspan="2" style="width: 100%;text-align:center;color:blue">PETITIONER(S)</td></tr><tr><td>S.No</td><td>Petitioner(S) Name</td></tr>';
    c.petitioners.forEach(p => {
        tabstring += '<tr style="color:#333300;"><td style="font-weight:bold">' + p.sno + '</td><td style="font-weight:bold">' + p.name + '<br>' + p.address + '</td></tr>';
    });
    tabstring += '</tbody></table></td></tr>';
    tabstring += '<tr><td colspan="4"><table class="B2U-article" style="width: 100%;text-align:justify"><tbody><tr><td colspan="2" style="width: 100%;text-align:center;color:blue">RESPONDENT(S)</td></tr><tr><td>R.No</td><td>Respondent(S) Name</td></tr>';
    c.respondents.forEach(r => {
        tabstring += '<tr style="color:#333300;"><td style="font-weight:bold">' + r.rno + '</td><td style="font-weight:bold">' + r.name + '<br>' + r.address + '</td></tr>';
    });
    tabstring += '</tbody></table></td></tr>';
    tabstring += '<tr><th colspan="4" style="text-align:center;color:blue;font-weight:bold">ORDERS</th></tr>';
    tabstring += '<tr><td colspan="4"><table class="B2U-article" style="width: 100%"><tbody><tr><td>Order On</td><td>Judge Name</td><td>Date</td><td>Type</td><td>Details</td><td>File</td></tr>';
    c.orders.forEach(o => {
        const fileCell = o.fileUrl ? ('<a target="_blank" href="' + o.fileUrl + '">View</a>') : '';
        tabstring += '<tr><td>' + o.orderOn + '</td><td>' + o.judgeName + '</td><td>' + o.dateOfOrders + '</td><td>' + o.orderType + '</td><td>' + o.orderDetails + '</td><td>' + fileCell + '</td></tr>';
    });
    tabstring += '</tbody></table></td></tr>';
    tabstring += '</tbody></table>';
    document.getElementById('caseDetailContent').innerHTML = tabstring;
    document.getElementById('editCaseFromDetailBtn').dataset.id = id;
    document.getElementById('editCaseFromDetailBtn').addEventListener('click', function() {
        editCase({target: this});
        bootstrap.Modal.getInstance(document.getElementById('caseDetailModal')).hide();
    });
    new bootstrap.Modal(document.getElementById('caseDetailModal')).show();
}

function addNewCase() {
    document.querySelector('#addCaseModal .modal-title').textContent = 'Add New Case';
    document.getElementById('caseId').value = '';
    document.getElementById('addCaseForm').reset();
    
    // Clear all dynamic fields
    ['petitioners', 'respondents', 'iaDetails', 'iaSrDetails', 'usrDetails', 'connectedMatters', 'vakalath', 'orders'].forEach(type => {
        document.getElementById(type + 'Container').innerHTML = '';
    });
    
    // Clear file inputs
    document.getElementById('disposalOrderFile').value = '';
    document.getElementById('otherDocuments').value = '';
    document.getElementById('existingDisposalFile').innerHTML = '';
    document.getElementById('existingOtherDocs').innerHTML = '';
    
    // Toggle disposal file upload visibility
    const disposalUpload = document.getElementById('disposalOrderUpload');
    if (disposalUpload) disposalUpload.style.display = 'none';
    
    // Seed at least one row for each dynamic section
    ensureInitialDynamicFields();
    
    // Re-bind buttons after clearing
    setTimeout(() => {
        rebindDynamicFieldButtons();
    }, 50);

    new bootstrap.Modal(document.getElementById('addCaseModal')).show();
}

function editCase(e) {
    const id = e.target.closest('button').dataset.id || e.target.dataset.id;
    const c = cases.find(c => c.id == id);
    if (!c) return;
    
    document.querySelector('#addCaseModal .modal-title').textContent = 'Edit Case';
    document.getElementById('caseId').value = c.id;
    document.getElementById('caseNumber').value = c.caseNumber;
    document.getElementById('srNumber').value = c.srNumber;
    document.getElementById('cnr').value = c.cnr;
    document.getElementById('primaryPetitioner').value = c.primaryPetitioner;
    document.getElementById('primaryRespondent').value = c.primaryRespondent;
    document.getElementById('petitionerAdv').value = c.petitionerAdv;
    document.getElementById('respondentAdv').value = c.respondentAdv;
    document.getElementById('category').value = c.category;
    document.getElementById('district').value = c.district;
    document.getElementById('filingDate').value = c.filingDate;
    document.getElementById('registrationDate').value = c.registrationDate;
    document.getElementById('listingDate').value = c.listingDate;
    document.getElementById('status').value = c.status;
    document.getElementById('dispDate').value = c.dispDate;
    document.getElementById('dispType').value = c.dispType;
    document.getElementById('purpose').value = c.purpose;
    document.getElementById('judName').value = c.judName;
    document.getElementById('subCategory').value = c.subCategory;
    document.getElementById('subSubCategory').value = c.subSubCategory;
    document.getElementById('prayer').value = c.prayer;
    
    // Toggle disposal file upload based on status
    const disposalUpload = document.getElementById('disposalOrderUpload');
    if (disposalUpload) {
        disposalUpload.style.display = c.status === 'disposed' ? 'block' : 'none';
    }
    
    // Clear and add dynamic fields
    const petitionersContainer = document.getElementById('petitionersContainer');
    petitionersContainer.innerHTML = '';
    c.petitioners.forEach((p, index) => addDynamicField('petitioner', index, p));
    
    const respondentsContainer = document.getElementById('respondentsContainer');
    respondentsContainer.innerHTML = '';
    c.respondents.forEach((r, index) => addDynamicField('respondent', index, r));
    
    const iaDetailsContainer = document.getElementById('iaDetailsContainer');
    iaDetailsContainer.innerHTML = '';
    c.iaDetails.forEach((ia, index) => addDynamicField('iaDetail', index, ia));
    
    const iaSrDetailsContainer = document.getElementById('iaSrDetailsContainer');
    iaSrDetailsContainer.innerHTML = '';
    c.iaSrDetails.forEach((iasr, index) => addDynamicField('iaSrDetail', index, iasr));
    
    const usrDetailsContainer = document.getElementById('usrDetailsContainer');
    usrDetailsContainer.innerHTML = '';
    c.usrDetails.forEach((usr, index) => addDynamicField('usrDetail', index, usr));
    
    const connectedMattersContainer = document.getElementById('connectedMattersContainer');
    connectedMattersContainer.innerHTML = '';
    c.connectedMatters.forEach((cm, index) => addDynamicField('connectedMatter', index, cm));
    
    const vakalathContainer = document.getElementById('vakalathContainer');
    vakalathContainer.innerHTML = '';
    c.vakalath.forEach((v, index) => addDynamicField('vakalath', index, v));
    
    document.getElementById('lcCourt').value = c.lowerCourtDetails.court || '';
    document.getElementById('lcDist').value = c.lowerCourtDetails.dist || '';
    document.getElementById('lcCaseNo').value = c.lowerCourtDetails.caseNo || '';
    document.getElementById('lcJudge').value = c.lowerCourtDetails.judge || '';
    document.getElementById('lcJudgeDate').value = c.lowerCourtDetails.judgeDate || '';
    
    const ordersContainer = document.getElementById('ordersContainer');
    ordersContainer.innerHTML = '';
    c.orders.forEach((o, index) => addDynamicField('order', index, o));
    
    // Show existing files if any
    if (c.disposalOrderUrl) {
        document.getElementById('existingDisposalFile').innerHTML = 
            `<div class="form-text">Current file: <a href="${c.disposalOrderUrl}" target="_blank">View File</a></div>`;
    }
    
    if (c.otherDocuments && c.otherDocuments.length > 0) {
        let docsHtml = '<div class="form-text">Current files: ';
        c.otherDocuments.forEach(doc => {
            docsHtml += `<a href="${doc}" target="_blank" class="me-2">View File</a>`;
        });
        docsHtml += '</div>';
        document.getElementById('existingOtherDocs').innerHTML = docsHtml;
    }
    
    // Re-bind buttons after populating data
    setTimeout(() => {
        rebindDynamicFieldButtons();
    }, 100);
    
    new bootstrap.Modal(document.getElementById('addCaseModal')).show();
}

function setupDynamicFieldButtons() {
    // Set up all the "Add" buttons for dynamic fields
    document.getElementById('addPetitioner')?.addEventListener('click', () => {
        addDynamicField('petitioner', document.querySelectorAll('#petitionersContainer .dynamic-field').length);
    });
    
    document.getElementById('addRespondent')?.addEventListener('click', () => {
        addDynamicField('respondent', document.querySelectorAll('#respondentsContainer .dynamic-field').length);
    });
    
    document.getElementById('addIaDetail')?.addEventListener('click', () => {
        addDynamicField('iaDetail', document.querySelectorAll('#iaDetailsContainer .dynamic-field').length);
    });
    
    document.getElementById('addIaSrDetail')?.addEventListener('click', () => {
        addDynamicField('iaSrDetail', document.querySelectorAll('#iaSrDetailsContainer .dynamic-field').length);
    });
    
    document.getElementById('addUsrDetail')?.addEventListener('click', () => {
        addDynamicField('usrDetail', document.querySelectorAll('#usrDetailsContainer .dynamic-field').length);
    });
    
    document.getElementById('addConnectedMatter')?.addEventListener('click', () => {
        addDynamicField('connectedMatter', document.querySelectorAll('#connectedMattersContainer .dynamic-field').length);
    });
    
    document.getElementById('addVakalath')?.addEventListener('click', () => {
        addDynamicField('vakalath', document.querySelectorAll('#vakalathContainer .dynamic-field').length);
    });
    
    document.getElementById('addOrder')?.addEventListener('click', () => {
        addDynamicField('order', document.querySelectorAll('#ordersContainer .dynamic-field').length);
    });
    
    // Set up event delegation for remove buttons
    document.getElementById('addCaseModal')?.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-field')) {
            e.target.closest('.dynamic-field').remove();
        }
    });

    // Status change handler for disposal upload
    const statusSelect = document.getElementById('status');
    if (statusSelect) {
        statusSelect.addEventListener('change', function() {
            const disposalUpload = document.getElementById('disposalOrderUpload');
            if (disposalUpload) {
                disposalUpload.style.display = this.value === 'disposed' ? 'block' : 'none';
            }
        });
    }
}

// Re-bind all dynamic field buttons (called on modal show)
function rebindDynamicFieldButtons() {
    // Remove existing listeners to avoid duplicates
    const addButtons = ['addPetitioner', 'addRespondent', 'addIaDetail', 'addIaSrDetail', 'addUsrDetail', 'addConnectedMatter', 'addVakalath', 'addOrder'];
    addButtons.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            // Clone the button to remove all event listeners
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
        }
    });
    
    // Re-bind all buttons with proper error handling
    const bindButton = (id, type) => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                try {
                    addDynamicField(type, document.querySelectorAll(`#${type}sContainer .dynamic-field`).length);
                } catch (error) {
                    console.error(`Error adding ${type} field:`, error);
                }
            });
        } else {
            console.warn(`Button ${id} not found`);
        }
    };
    
    bindButton('addPetitioner', 'petitioner');
    bindButton('addRespondent', 'respondent');
    bindButton('addIaDetail', 'iaDetail');
    bindButton('addIaSrDetail', 'iaSrDetail');
    bindButton('addUsrDetail', 'usrDetail');
    bindButton('addConnectedMatter', 'connectedMatter');
    bindButton('addVakalath', 'vakalath');
    bindButton('addOrder', 'order');
}

function ensureInitialDynamicFields() {
    const sections = [
        { type: 'petitioner', container: 'petitionersContainer' },
        { type: 'respondent', container: 'respondentsContainer' },
        { type: 'iaDetail', container: 'iaDetailsContainer' },
        { type: 'iaSrDetail', container: 'iaSrDetailsContainer' },
        { type: 'usrDetail', container: 'usrDetailsContainer' },
        { type: 'connectedMatter', container: 'connectedMattersContainer' },
        { type: 'vakalath', container: 'vakalathContainer' },
        { type: 'order', container: 'ordersContainer' }
    ];
    sections.forEach(s => {
        const container = document.getElementById(s.container);
        if (container && container.querySelectorAll('.dynamic-field').length === 0) {
            addDynamicField(s.type, 0);
        }
    });
}

function addDynamicField(type, index, data = {}) {
    console.log(`Adding dynamic field: ${type}, index: ${index}`);
    const containerId = type + 'sContainer';
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container ${containerId} not found`);
        return;
    }
    const div = document.createElement('div');
    div.classList.add('mb-3', 'dynamic-field');
    div.dataset.index = index;
    let html = '';
    
    switch (type) {
        case 'petitioner':
            html = `
                <div class="field-group">
                    <label>Petitioner S.No</label>
                    <input type="text" class="form-control" name="petitioners[${index}][sno]" value="${data.sno || ''}">
                </div>
                <div class="field-group">
                    <label>Name</label>
                    <input type="text" class="form-control" name="petitioners[${index}][name]" value="${data.name || ''}">
                </div>
                <div class="field-group">
                    <label>Address</label>
                    <input type="text" class="form-control" name="petitioners[${index}][address]" value="${data.address || ''}">
                </div>
            `;
            break;
        case 'respondent':
            html = `
                <div class="field-group">
                    <label>Respondent R.No</label>
                    <input type="text" class="form-control" name="respondents[${index}][rno]" value="${data.rno || ''}">
                </div>
                <div class="field-group">
                    <label>Name</label>
                    <input type="text" class="form-control" name="respondents[${index}][name]" value="${data.name || ''}">
                </div>
                <div class="field-group">
                    <label>Address</label>
                    <input type="text" class="form-control" name="respondents[${index}][address]" value="${data.address || ''}">
                </div>
            `;
            break;
        case 'iaDetail':
            html = `
                <div class="field-group">
                    <label>IA Number</label>
                    <input type="text" class="form-control" name="iaDetails[${index}][iaNumber]" value="${data.iaNumber || ''}">
                </div>
                <div class="field-group">
                    <label>Filing Date</label>
                    <input type="date" class="form-control" name="iaDetails[${index}][filingDate]" value="${data.filingDate || ''}">
                </div>
                <div class="field-group">
                    <label>Advocate Name</label>
                    <input type="text" class="form-control" name="iaDetails[${index}][advName]" value="${data.advName || ''}">
                </div>
                <div class="field-group">
                    <label>Misc.Paper Type</label>
                    <input type="text" class="form-control" name="iaDetails[${index}][paperType]" value="${data.paperType || ''}">
                </div>
                <div class="field-group">
                    <label>Status</label>
                    <input type="text" class="form-control" name="iaDetails[${index}][status]" value="${data.status || ''}">
                </div>
                <div class="field-group">
                    <label>Prayer</label>
                    <textarea class="form-control" name="iaDetails[${index}][prayer]">${data.prayer || ''}</textarea>
                </div>
                <div class="field-group">
                    <label>Order Date</label>
                    <input type="date" class="form-control" name="iaDetails[${index}][orderDate]" value="${data.orderDate || ''}">
                </div>
                <div class="field-group">
                    <label>Order</label>
                    <input type="text" class="form-control" name="iaDetails[${index}][order]" value="${data.order || ''}">
                </div>
            `;
            break;
        case 'iaSrDetail':
            html = `
                <div class="field-group">
                    <label>IA SR Number</label>
                    <input type="text" class="form-control" name="iaSrDetails[${index}][iaSrNumber]" value="${data.iaSrNumber || ''}">
                </div>
                <div class="field-group">
                    <label>Filing Date</label>
                    <input type="date" class="form-control" name="iaSrDetails[${index}][filingDate]" value="${data.filingDate || ''}">
                </div>
                <div class="field-group">
                    <label>Advocate Name</label>
                    <input type="text" class="form-control" name="iaSrDetails[${index}][advName]" value="${data.advName || ''}">
                </div>
                <div class="field-group">
                    <label>Type</label>
                    <input type="text" class="form-control" name="iaSrDetails[${index}][type]" value="${data.type || ''}">
                </div>
                <div class="field-group">
                    <label>Status</label>
                    <input type="text" class="form-control" name="iaSrDetails[${index}][status]" value="${data.status || ''}">
                </div>
            `;
            break;
        case 'usrDetail':
            html = `
                <div class="field-group">
                    <label>USR Number</label>
                    <input type="text" class="form-control" name="usrDetails[${index}][usrNumber]" value="${data.usrNumber || ''}">
                </div>
                <div class="field-group">
                    <label>Advocate Name</label>
                    <input type="text" class="form-control" name="usrDetails[${index}][advName]" value="${data.advName || ''}">
                </div>
                <div class="field-group">
                    <label>Type</label>
                    <input type="text" class="form-control" name="usrDetails[${index}][type]" value="${data.type || ''}">
                </div>
                <div class="field-group">
                    <label>Filing Date</label>
                    <input type="date" class="form-control" name="usrDetails[${index}][filingDate]" value="${data.filingDate || ''}">
                </div>
                <div class="field-group">
                    <label>Remarks</label>
                    <input type="text" class="form-control" name="usrDetails[${index}][remarks]" value="${data.remarks || ''}">
                </div>
            `;
            break;
        case 'connectedMatter':
            html = `
                <div class="field-group">
                    <label>Connected Case Number</label>
                    <input type="text" class="form-control" name="connectedMatters[${index}]" value="${data || ''}">
                </div>
            `;
            break;
        case 'vakalath':
            html = `
                <div class="field-group">
                    <label>Advocate Code</label>
                    <input type="text" class="form-control" name="vakalath[${index}][advCode]" value="${data.advCode || ''}">
                </div>
                <div class="field-group">
                    <label>Advocate Name</label>
                    <input type="text" class="form-control" name="vakalath[${index}][advName]" value="${data.advName || ''}">
                </div>
                <div class="field-group">
                    <label>P/R No.</label>
                    <input type="text" class="form-control" name="vakalath[${index}][prNo]" value="${data.prNo || ''}">
                </div>
                <div class="field-group">
                    <label>Remarks</label>
                    <input type="text" class="form-control" name="vakalath[${index}][remarks]" value="${data.remarks || ''}">
                </div>
                <div class="field-group">
                    <label>Authorization File (PDF)</label>
                    <input type="file" accept=".pdf" class="form-control" name="vakalath[${index}][file]">
                    ${data.fileUrl ? `<div class="form-text">Current: <a href="${data.fileUrl}" target="_blank">View File</a></div>` : ''}
                </div>
            `;
            break;
        case 'order':
            html = `
                <div class="field-group">
                    <label>Order on</label>
                    <input type="text" class="form-control" name="orders[${index}][orderOn]" value="${data.orderOn || ''}">
                </div>
                <div class="field-group">
                    <label>Judge Name</label>
                    <input type="text" class="form-control" name="orders[${index}][judgeName]" value="${data.judgeName || ''}">
                </div>
                <div class="field-group">
                    <label>Date of Orders</label>
                    <input type="date" class="form-control" name="orders[${index}][dateOfOrders]" value="${data.dateOfOrders || ''}">
                </div>
                <div class="field-group">
                    <label>Order Type</label>
                    <input type="text" class="form-control" name="orders[${index}][orderType]" value="${data.orderType || ''}">
                </div>
                <div class="field-group">
                    <label>Order Details</label>
                    <input type="text" class="form-control" name="orders[${index}][orderDetails]" value="${data.orderDetails || ''}">
                </div>
                <div class="field-group">
                    <label>Order File (PDF)</label>
                    <input type="file" accept=".pdf" class="form-control" name="orders[${index}][file]">
                    ${data.fileUrl ? `<div class="form-text">Current: <a href="${data.fileUrl}" target="_blank">View File</a></div>` : ''}
                </div>
            `;
            break;
    }
    
    html += `<button type="button" class="btn btn-danger btn-sm remove-field mt-2">Remove</button>`;
    div.innerHTML = html;
    container.appendChild(div);
}

function saveCase() {
    const id = document.getElementById('caseId').value;
    const form = document.getElementById('addCaseForm');
    const data = {};
    
    // Basic fields
    data.caseNumber = document.getElementById('caseNumber').value;
    data.srNumber = document.getElementById('srNumber').value;
    data.cnr = document.getElementById('cnr').value;
    data.primaryPetitioner = document.getElementById('primaryPetitioner').value;
    data.primaryRespondent = document.getElementById('primaryRespondent').value;
    data.petitionerAdv = document.getElementById('petitionerAdv').value;
    data.respondentAdv = document.getElementById('respondentAdv').value;
    data.category = document.getElementById('category').value;
    data.district = document.getElementById('district').value;
    data.filingDate = document.getElementById('filingDate').value;
    data.registrationDate = document.getElementById('registrationDate').value;
    data.listingDate = document.getElementById('listingDate').value;
    data.status = document.getElementById('status').value;
    data.dispDate = document.getElementById('dispDate').value;
    data.dispType = document.getElementById('dispType').value;
    data.purpose = document.getElementById('purpose').value;
    data.judName = document.getElementById('judName').value;
    data.subCategory = document.getElementById('subCategory').value;
    data.subSubCategory = document.getElementById('subSubCategory').value;
    data.prayer = document.getElementById('prayer').value;
    
    // Dynamic fields
    data.petitioners = [];
    document.querySelectorAll('#petitionersContainer .dynamic-field').forEach(field => {
        data.petitioners.push({
            sno: field.querySelector('[name$="[sno]"]').value,
            name: field.querySelector('[name$="[name]"]').value,
            address: field.querySelector('[name$="[address]"]').value
        });
    });
    
    data.respondents = [];
    document.querySelectorAll('#respondentsContainer .dynamic-field').forEach(field => {
        data.respondents.push({
            rno: field.querySelector('[name$="[rno]"]').value,
            name: field.querySelector('[name$="[name]"]').value,
            address: field.querySelector('[name$="[address]"]').value
        });
    });
    
    data.iaDetails = [];
    document.querySelectorAll('#iaDetailsContainer .dynamic-field').forEach(field => {
        data.iaDetails.push({
            iaNumber: field.querySelector('[name$="[iaNumber]"]').value,
            filingDate: field.querySelector('[name$="[filingDate]"]').value,
            advName: field.querySelector('[name$="[advName]"]').value,
            paperType: field.querySelector('[name$="[paperType]"]').value,
            status: field.querySelector('[name$="[status]"]').value,
            prayer: field.querySelector('[name$="[prayer]"]').value,
            orderDate: field.querySelector('[name$="[orderDate]"]').value,
            order: field.querySelector('[name$="[order]"]').value
        });
    });
    
    data.iaSrDetails = [];
    document.querySelectorAll('#iaSrDetailsContainer .dynamic-field').forEach(field => {
        data.iaSrDetails.push({
            iaSrNumber: field.querySelector('[name$="[iaSrNumber]"]').value,
            filingDate: field.querySelector('[name$="[filingDate]"]').value,
            advName: field.querySelector('[name$="[advName]"]').value,
            type: field.querySelector('[name$="[type]"]').value,
            status: field.querySelector('[name$="[status]"]').value
        });
    });
    
    data.usrDetails = [];
    document.querySelectorAll('#usrDetailsContainer .dynamic-field').forEach(field => {
        data.usrDetails.push({
            usrNumber: field.querySelector('[name$="[usrNumber]"]').value,
            advName: field.querySelector('[name$="[advName]"]').value,
            type: field.querySelector('[name$="[type]"]').value,
            filingDate: field.querySelector('[name$="[filingDate]"]').value,
            remarks: field.querySelector('[name$="[remarks]"]').value
        });
    });
    
    data.connectedMatters = [];
    document.querySelectorAll('#connectedMattersContainer .dynamic-field').forEach(field => {
        data.connectedMatters.push(field.querySelector('input').value);
    });
    
    data.vakalath = [];
    document.querySelectorAll('#vakalathContainer .dynamic-field').forEach(field => {
        const fileInput = field.querySelector('[name$="[file]"]');
        let fileUrl = field.dataset.fileurl || '';
        if (fileInput && fileInput.files && fileInput.files[0]) {
            fileUrl = URL.createObjectURL(fileInput.files[0]);
        }
        data.vakalath.push({
            advCode: field.querySelector('[name$="[advCode]"]').value,
            advName: field.querySelector('[name$="[advName]"]').value,
            prNo: field.querySelector('[name$="[prNo]"]').value,
            remarks: field.querySelector('[name$="[remarks]"]').value,
            fileUrl: fileUrl
        });
    });
    
    data.lowerCourtDetails = {
        court: document.getElementById('lcCourt').value,
        dist: document.getElementById('lcDist').value,
        caseNo: document.getElementById('lcCaseNo').value,
        judge: document.getElementById('lcJudge').value,
        judgeDate: document.getElementById('lcJudgeDate').value
    };
    
    data.orders = [];
    document.querySelectorAll('#ordersContainer .dynamic-field').forEach(field => {
        const fileInput = field.querySelector('[name$="[file]"]');
        let fileUrl = field.dataset.fileurl || '';
        if (fileInput && fileInput.files && fileInput.files[0]) {
            fileUrl = URL.createObjectURL(fileInput.files[0]);
        }
        data.orders.push({
            orderOn: field.querySelector('[name$="[orderOn]"]').value,
            judgeName: field.querySelector('[name$="[judgeName]"]').value,
            dateOfOrders: field.querySelector('[name$="[dateOfOrders]"]').value,
            orderType: field.querySelector('[name$="[orderType]"]').value,
            orderDetails: field.querySelector('[name$="[orderDetails]"]').value,
            fileUrl: fileUrl
        });
    });
    
    // Handle file uploads (simplified, in real app use server upload)
    const disposalOrderFile = document.getElementById('disposalOrderFile').files[0];
    if (disposalOrderFile) {
        data.disposalOrderUrl = URL.createObjectURL(disposalOrderFile);
    } else if (id) {
        // Keep existing URL if not changing
        const existingCase = cases.find(c => c.id == id);
        if (existingCase) data.disposalOrderUrl = existingCase.disposalOrderUrl;
    }
    
    const otherDocs = document.getElementById('otherDocuments').files;
    if (otherDocs.length > 0) {
        data.otherDocuments = Array.from(otherDocs).map(file => URL.createObjectURL(file));
    } else if (id) {
        // Keep existing documents if not changing
        const existingCase = cases.find(c => c.id == id);
        if (existingCase && existingCase.otherDocuments) data.otherDocuments = existingCase.otherDocuments;
    }
    
    if (id) {
        const index = cases.findIndex(c => c.id == id);
        cases[index] = { ...cases[index], ...data };
        persistCaseToDB(cases[index]);
    } else {
        data.id = Math.max(...cases.map(c => c.id || 0), 0) + 1;
        cases.push(data);
        persistCaseToDB(data);
    }
    
    bootstrap.Modal.getInstance(document.getElementById('addCaseModal')).hide();
    renderCasesTable();
    showNotification('Case saved successfully!', 'success');
    maybeConditionalSync();
}

function deleteCase(e) {
    if (!confirm('Are you sure you want to delete this case?')) return;
    const id = e.target.closest('button').dataset.id;
    const index = cases.findIndex(c => c.id == id);
    if (index > -1) {
        const removed = cases.splice(index, 1)[0];
        deleteCaseFromDB(removed.id);
    }
    renderCasesTable();
    showNotification('Case deleted successfully', 'info');
    maybeConditionalSync();
}

// Tasks functions
function renderTasksTable() {
    const tbody = document.getElementById('tasksTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    tasks.forEach(t => {
        const assigneeNames = t.assignees.map(aId => users.find(u => u.id === aId)?.username || 'Unknown').join(', ');
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${t.id}</td>
            <td>${t.title}</td>
            <td>${t.caseNumber}</td>
            <td>${assigneeNames}</td>
            <td>${t.dueDate}</td>
            <td>${t.status}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1 btn-edit-task" data-id="${t.id}"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-outline-danger btn-delete-task" data-id="${t.id}"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    tbody.querySelectorAll('.btn-edit-task').forEach(btn => btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const task = tasks.find(t => t.id === id);
        if (task) openTaskModal(task);
    }));
    tbody.querySelectorAll('.btn-delete-task').forEach(btn => btn.addEventListener('click', async (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        if (!confirm('Delete this task?')) return;
        const idx = tasks.findIndex(t => t.id === id);
        if (idx > -1) {
            const removed = tasks.splice(idx, 1)[0];
            await deleteTaskFromDB(removed.id);
            renderTasksTable();
            showNotification('Task deleted', 'info');
            maybeConditionalSync();
        }
    }));
}

function populateTaskFormOptions() {
    // Case number is text input, no population needed
    // Assignee is text input, no population needed
}

function openTaskModal(task = null) {
    document.getElementById('taskForm').reset();
    document.getElementById('taskId').value = task ? task.id : '';
    document.getElementById('taskTitle').value = task ? task.title : '';
    document.getElementById('taskCaseNumber').value = task ? task.caseNumber : '';
    if (task && task.assignees && task.assignees.length > 0) {
        const assigneeUser = users.find(u => u.id === task.assignees[0]);
        if (assigneeUser) {
            document.getElementById('taskAssignee').value = assigneeUser.username;
        }
    }
    document.getElementById('taskDueDate').value = task ? task.dueDate : '';
    document.getElementById('taskStatus').value = task ? task.status : 'open';
    document.getElementById('taskDescription').value = task ? (task.description || '') : '';
    document.getElementById('taskModalLabel').textContent = task ? 'Edit Task' : 'Add Task';
    new bootstrap.Modal(document.getElementById('taskModal')).show();
}

async function saveTask() {
    const idVal = document.getElementById('taskId').value;
    const assigneeUsername = document.getElementById('taskAssignee').value.trim();
    const assigneeId = users.find(u => u.username === assigneeUsername)?.id || null;
    
    const taskData = {
        title: document.getElementById('taskTitle').value,
        caseNumber: document.getElementById('taskCaseNumber').value,
        assignees: assigneeId ? [assigneeId] : [],
        dueDate: document.getElementById('taskDueDate').value,
        status: document.getElementById('taskStatus').value,
        description: document.getElementById('taskDescription').value
    };

    if (idVal) {
        const id = parseInt(idVal);
        const idx = tasks.findIndex(t => t.id === id);
        tasks[idx] = { ...tasks[idx], ...taskData };
        await persistTaskToDB(tasks[idx]);
    } else {
        taskData.id = Math.max(0, ...tasks.map(t => t.id || 0)) + 1;
        tasks.push(taskData);
        await persistTaskToDB(taskData);
    }

    bootstrap.Modal.getInstance(document.getElementById('taskModal')).hide();
    renderTasksTable();
    showNotification('Task saved', 'success');
    maybeConditionalSync();
}

// Users
function renderUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    users.forEach(u => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${u.id}</td>
            <td>${u.username}</td>
            <td>${u.email}</td>
            <td>${u.role}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1 btn-edit-user" data-id="${u.id}"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-outline-danger btn-delete-user" data-id="${u.id}"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    tbody.querySelectorAll('.btn-edit-user').forEach(btn => btn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const user = users.find(u => u.id === id);
        if (user) openUserModal(user);
    }));
    tbody.querySelectorAll('.btn-delete-user').forEach(btn => btn.addEventListener('click', async (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        if (!confirm('Delete this user?')) return;
        const idx = users.findIndex(u => u.id === id);
        if (idx > -1) {
            const removed = users.splice(idx, 1)[0];
            await window.IDBUtils?.del(window.IDBUtils.STORES.users, removed.id);
            renderUsersTable();
            showNotification('User deleted', 'info');
            maybeConditionalSync();
        }
    }));
}

function openUserModal(user = null) {
    document.getElementById('userForm').reset();
    document.getElementById('userId').value = user ? user.id : '';
    document.getElementById('userUsername').value = user ? user.username : '';
    document.getElementById('userPassword').value = user ? user.password : '';
    document.getElementById('userEmail').value = user ? user.email : '';
    document.getElementById('userPhone').value = user ? user.phone : '';
    document.getElementById('userRole').value = user ? user.role : 'viewer';
    document.getElementById('userModalLabel').textContent = user ? 'Edit User' : 'Add User';
    new bootstrap.Modal(document.getElementById('userModal')).show();
}

async function saveUser() {
    const idVal = document.getElementById('userId').value;
    const userData = {
        username: document.getElementById('userUsername').value,
        password: document.getElementById('userPassword').value,
        email: document.getElementById('userEmail').value,
        phone: document.getElementById('userPhone').value,
        role: document.getElementById('userRole').value
    };

    if (idVal) {
        const id = parseInt(idVal);
        const idx = users.findIndex(u => u.id === id);
        users[idx] = { ...users[idx], ...userData };
        await persistUserToDB(users[idx]);
    } else {
        userData.id = Math.max(0, ...users.map(u => u.id || 0)) + 1;
        users.push(userData);
        await persistUserToDB(userData);
    }

    bootstrap.Modal.getInstance(document.getElementById('userModal')).hide();
    renderUsersTable();
    showNotification('User saved', 'success');
    maybeConditionalSync();
}

// Exports
function exportCasesPdf() {
    try {
        const { jsPDF } = window.jspdf || {};
        if (!jsPDF) throw new Error('jsPDF not loaded');
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text('Cases Export', 14, 16);
        doc.setFontSize(10);
        let y = 24;
        cases.slice(0, 100).forEach(c => {
            const line = `${c.caseNumber} | ${c.primaryPetitioner} vs ${c.primaryRespondent} | ${c.status}`;
            doc.text(line.substring(0, 95), 14, y);
            y += 6;
            if (y > 280) { doc.addPage(); y = 20; }
        });
        doc.save('cases.pdf');
        showNotification('PDF exported', 'success');
    } catch (e) {
        console.error(e);
        showNotification('PDF export failed', 'error');
    }
}

function exportCasesCsv() {
    const headers = ['caseNumber','srNumber','primaryPetitioner','primaryRespondent','filingDate','status'];
    const rows = cases.map(c => headers.map(h => (c[h] ?? '').toString().replace(/"/g, '""')));
    const csv = [headers.join(','), ...rows.map(r => r.map(v => `"${v}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cases.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('CSV exported', 'success');
}

// Notifications
function checkReminders() {
    const today = new Date().toISOString().slice(0,10);
    const due = tasks.filter(t => t.status !== 'completed' && t.dueDate && t.dueDate <= today);
    if (due.length) {
        showNotification(`${due.length} task(s) are due today or overdue`, 'info');
    } else {
        showNotification('No due tasks today', 'info');
    }
}

function sendCustomNotification(e) {
    e.preventDefault();
    const form = document.getElementById('customNotificationForm');
    const message = form.querySelector('textarea[name="message"]').value.trim();
    const targetUsersSelect = document.getElementById('targetUsers');
    let targets;
    if (targetUsersSelect) {
        const selectedUsers = Array.from(targetUsersSelect.selectedOptions).map(o => parseInt(o.value)).filter(id => id !== 'all');
        targets = selectedUsers.length > 0 ? selectedUsers : users.map(u => u.id);
    } else {
        targets = users.map(u => u.id);
    }
    
    if (message) {
        sendEmailSMSNotification(message, targets);
        showNotification('Notification sent: ' + message, 'success');
        form.querySelector('textarea[name="message"]').value = '';
    }
}

function populateNotificationUserOptions() {
    const targetUsersSelect = document.getElementById('targetUsers');
    if (!targetUsersSelect) return;
    
    // Clear existing options except "All Users"
    targetUsersSelect.innerHTML = '<option value="all">All Users</option>';
    
    users.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = `${user.username} (${user.role})`;
        targetUsersSelect.appendChild(option);
    });
}

// Download individual case as PDF
function downloadCasePdf(caseId) {
    const caseData = cases.find(c => c.id === caseId);
    if (!caseData) return;
    
    try {
        const { jsPDF } = window.jspdf || {};
        if (!jsPDF) throw new Error('jsPDF not loaded');
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text('Case Details', 14, 20);
        
        doc.setFontSize(12);
        let y = 30;
        const details = [
            `Case Number: ${caseData.caseNumber}`,
            `SR Number: ${caseData.srNumber}`,
            `Primary Petitioner: ${caseData.primaryPetitioner}`,
            `Primary Respondent: ${caseData.primaryRespondent}`,
            `Filing Date: ${caseData.filingDate}`,
            `Status: ${caseData.status}`,
            `CNR: ${caseData.cnr}`
        ];
        
        details.forEach(detail => {
            doc.text(detail, 14, y);
            y += 8;
        });
        
        doc.save(`case-${caseData.caseNumber}.pdf`);
        showNotification('Case PDF downloaded', 'success');
    } catch (e) {
        console.error(e);
        showNotification('PDF download failed', 'error');
    }
}

// Download individual case as Excel (CSV)
function downloadCaseExcel(caseId) {
    const caseData = cases.find(c => c.id === caseId);
    if (!caseData) return;
    
    const headers = ['Field', 'Value'];
    const rows = [
        ['Case Number', caseData.caseNumber],
        ['SR Number', caseData.srNumber],
        ['Primary Petitioner', caseData.primaryPetitioner],
        ['Primary Respondent', caseData.primaryRespondent],
        ['Filing Date', caseData.filingDate],
        ['Status', caseData.status],
        ['CNR', caseData.cnr]
    ];
    
    const csv = [headers.join(','), ...rows.map(r => r.map(v => `"${v}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `case-${caseData.caseNumber}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('Case Excel downloaded', 'success');
}

// Email/SMS Integration
function sendEmailSMSNotification(message, targetUserIds) {
    // This would integrate with your email/SMS service
    // For now, we'll just log the notification
    console.log('Sending notification:', { message, targetUserIds });
    
    // In a real implementation, you would:
    // 1. Send email to users' emails
    // 2. Send SMS to users' phones
    // 3. Use services like EmailJS for email (add <script src="https://cdn.emailjs.com/dist/email.min.js"></script> in HTML)
    //    Example for EmailJS:
    //    emailjs.init("YOUR_PUBLIC_KEY");
    //    targetUserIds.forEach(id => {
    //      const user = users.find(u => u.id === id);
    //      if (user.email) {
    //        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", { to_email: user.email, message: message })
    //          .then(() => console.log('Email sent'));
    //      }
    //    });
    // 4. For SMS, use Twilio: Add Twilio SDK, configure with SID, Token, phone number.
    //    Example: client.messages.create({body: message, from: 'YOUR_TWILIO_NUMBER', to: user.phone});
    
    // To set your email and phone: Use the profile modal or add a settings page to update currentUser.email and currentUser.phone.
    // For all notifications, loop through targetUserIds and send to each user's email/phone from the users array.
}

// Filing Date Reminders
function checkFilingReminders() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().slice(0, 10);
    const todayStr = new Date().toISOString().slice(0, 10);
    
    // Tomorrow filings
    const dueTomorrow = cases.filter(c => c.filingDate === tomorrowStr);
    // Missed today
    const missedToday = cases.filter(c => c.filingDate === todayStr && c.status !== 'filed'); // Assume 'filed' status for filed cases
    
    const admins = users.filter(u => u.role === 'admin' || u.role === 'restricted_admin').map(a => a.id);
    
    if (dueTomorrow.length > 0 && admins.length > 0) {
        const message = `${dueTomorrow.length} case(s) need filing tomorrow. Please review and file accordingly.`;
        sendEmailSMSNotification(message, admins);
        showNotification('Filing reminders sent to admins', 'info');
    }
    
    if (missedToday.length > 0 && admins.length > 0) {
        const message = `You missed filing ${missedToday.length} case(s) today. Please file them immediately.`;
        sendEmailSMSNotification(message, admins);
        showNotification('Missed filing reminders sent', 'info');
    }
}

// Email/SMS Configuration
function configureEmailSMS() {
    const email = prompt('Enter your email address for notifications:');
    const phone = prompt('Enter your phone number for SMS notifications:');
    
    if (email || phone) {
        localStorage.setItem('notificationEmail', email || '');
        localStorage.setItem('notificationPhone', phone || '');
        showNotification('Email/SMS configuration saved', 'success');
    }
}

// Get notification settings
function getNotificationSettings() {
    return {
        email: localStorage.getItem('notificationEmail') || '',
        phone: localStorage.getItem('notificationPhone') || ''
    };
}

// Profile
function saveProfile() {
    const email = document.getElementById('profileEmail').value;
    const phone = document.getElementById('profilePhone').value;
    const newPass = document.getElementById('newPassword').value;
    const confirmPass = document.getElementById('confirmNewPassword').value;
    
    if (newPass && newPass !== confirmPass) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (newPass && newPass.length < 8) {
        showNotification('Password must be at least 8 characters', 'error');
        return;
    }
    
    // Update user
    currentUser.email = email;
    currentUser.phone = phone;
    if (newPass) currentUser.password = newPass;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showNotification('Profile updated successfully', 'success');
    bootstrap.Modal.getInstance(document.getElementById('profileModal')).hide();
}

// Initialize dynamic field buttons when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('casesPage')) {
        setupDynamicFieldButtons();
    }
});

// ===== GitHub Sync =====
function getGithubSettings() {
    try {
        const raw = localStorage.getItem('githubSettings');
        return raw ? JSON.parse(raw) : { owner: '', repo: '', branch: 'main', token: '' };
    } catch { return { owner: '', repo: '', branch: 'main', token: '' }; }
}

function populateGithubSettingsForm() {
    const s = getGithubSettings();
    const owner = document.getElementById('ghOwner');
    if (!owner) return;
    document.getElementById('ghOwner').value = s.owner || '';
    document.getElementById('ghRepo').value = s.repo || '';
    document.getElementById('ghBranch').value = s.branch || 'main';
    document.getElementById('ghToken').value = s.token || '';
}

function saveGithubSettings() {
    const settings = {
        owner: document.getElementById('ghOwner').value.trim(),
        repo: document.getElementById('ghRepo').value.trim(),
        branch: document.getElementById('ghBranch').value.trim() || 'main',
        token: document.getElementById('ghToken').value.trim()
    };
    localStorage.setItem('githubSettings', JSON.stringify(settings));
    showNotification('GitHub settings saved', 'success');
    // Reload data after saving settings
    loadDataFromGithub();
}

async function githubPutFile(path, content, message) {
    const { owner, repo, branch, token } = getGithubSettings();
    if (!owner || !repo || !branch || !token) throw new Error('Missing GitHub settings');
    const api = `https://api.github.com/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}`;
    // Check if file exists to include sha
    let sha = undefined;
    const headResp = await fetch(`${api}?ref=${encodeURIComponent(branch)}`, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' } });
    if (headResp.ok) {
        const meta = await headResp.json();
        sha = meta.sha;
    }
    const body = {
        message,
        content: btoa(unescape(encodeURIComponent(content))),
        branch,
        sha
    };
    const resp = await fetch(api, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
        body: JSON.stringify(body)
    });
    if (!resp.ok) {
        const txt = await resp.text();
        throw new Error('GitHub error: ' + txt);
    }
}

async function syncDataToGithub() {
    try {
        const payload = {
            exportedAt: new Date().toISOString(),
            users,
            cases,
            tasks
        };
        await githubPutFile('data/case-data.json', JSON.stringify(payload, null, 2), 'Sync case management data');
        showNotification('Data synced to GitHub', 'success');
    } catch (e) {
        console.error(e);
        showNotification('GitHub sync failed: ' + (e.message || e), 'error');
    }
}

function maybeConditionalSync() {
    const s = getGithubSettings();
    if (s && s.owner && s.repo && s.branch && s.token) {
        // Fire and forget
        syncDataToGithub().catch(() => {});
    }
}