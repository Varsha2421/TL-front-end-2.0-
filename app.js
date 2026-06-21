// GST & MCA Team Operations Portal - Core Logic

class AppController {
  constructor() {
    this.db = APP_DATABASE;
    this.currentTab = 'dashboard';
    this.selectedEmployee = null;
    this.searchQuery = '';
    
    // Bindings
    this.initElements();
    this.initEvents();
  }

  initElements() {
    // Auth
    this.loginScreen = document.getElementById('login-screen');
    this.btnLogin = document.getElementById('btn-login');
    this.btnLogout = document.getElementById('btn-logout');
    
    // Global Header info
    this.sidebarAvatar = document.getElementById('sidebar-avatar');
    this.sidebarUsername = document.getElementById('sidebar-username');
    this.sidebarUserrole = document.getElementById('sidebar-userrole');
    this.headerAvatar = document.getElementById('header-avatar');
    
    // Search
    this.globalSearch = document.getElementById('global-search');
    
    // Drawers & Modals
    this.drawerBackdrop = document.getElementById('drawer-backdrop');
    this.employeeDrawer = document.getElementById('employee-drawer');
    this.btnCloseDrawer = document.getElementById('btn-close-drawer');
    
    this.modalBackdrop = document.getElementById('modal-backdrop');
    
    this.addClientModal = document.getElementById('add-client-modal');
    this.btnAddClient = document.getElementById('btn-add-client');
    this.btnCloseClientModal = document.getElementById('btn-close-client-modal');
    this.btnCancelClient = document.getElementById('btn-cancel-client');
    this.btnSaveClient = document.getElementById('btn-save-client');
    
    this.addTaskModal = document.getElementById('add-task-modal');
    this.btnAddTask = document.getElementById('btn-add-task');
    this.btnDashboardAssignTask = document.getElementById('btn-dashboard-assign-task');
    this.btnCloseTaskModal = document.getElementById('btn-close-task-modal');
    this.btnCancelTask = document.getElementById('btn-cancel-task');
    this.btnSaveTask = document.getElementById('btn-save-task');
  }

  initEvents() {
    // Login
    this.btnLogin.addEventListener('click', () => this.handleLogin());
    this.btnLogout.addEventListener('click', (e) => {
      e.stopPropagation();
      this.handleLogout();
    });
    
    // Tab switching
    document.querySelectorAll('.menu-item').forEach(item => {
      item.addEventListener('click', () => {
        const tab = item.getAttribute('data-tab');
        this.switchTab(tab);
      });
    });
    
    // Search filters
    this.globalSearch.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.toLowerCase();
      this.handleGlobalSearch();
    });
    
    // Drawer dismiss
    this.drawerBackdrop.addEventListener('click', () => this.closeDrawer());
    this.btnCloseDrawer.addEventListener('click', () => this.closeDrawer());
    
    // Modals trigger & dismiss
    this.modalBackdrop.addEventListener('click', () => this.closeAllModals());
    
    // Add Client modal triggers
    this.btnAddClient.addEventListener('click', () => this.openClientModal());
    this.btnCloseClientModal.addEventListener('click', () => this.closeAllModals());
    this.btnCancelClient.addEventListener('click', () => this.closeAllModals());
    this.btnSaveClient.addEventListener('click', () => this.saveNewClient());
    
    // Add Task modal triggers
    if (this.btnAddTask) this.btnAddTask.addEventListener('click', () => this.openTaskModal());
    if (this.btnDashboardAssignTask) this.btnDashboardAssignTask.addEventListener('click', () => this.openTaskModal());
    this.btnCloseTaskModal.addEventListener('click', () => this.closeAllModals());
    this.btnCancelTask.addEventListener('click', () => this.closeAllModals());
    this.btnSaveTask.addEventListener('click', () => this.saveNewTask());

    // Filter sub-search inputs
    document.getElementById('client-search').addEventListener('input', (e) => {
      this.renderClients(e.target.value.toLowerCase());
    });
    document.getElementById('employee-search').addEventListener('input', (e) => {
      this.renderEmployees(e.target.value.toLowerCase());
    });
    document.getElementById('task-search').addEventListener('input', (e) => {
      this.renderTasks(e.target.value.toLowerCase());
    });
    
    // Clear notifications in Dashboard
    document.getElementById('btn-clear-activities').addEventListener('click', () => {
      this.db.documents.activity = [];
      this.addActivityLog("System Notification", "Activity feed cleared by Manager", "delete");
      this.renderDashboardActivities();
    });

    // Alert broadcast
    document.getElementById('btn-broadcast-alert').addEventListener('click', () => {
      const msg = prompt("Enter emergency broadcast alert content for field staff:");
      if (msg) {
        this.addActivityLog("Broadcast Alert", msg, "upload");
        alert("Alert broadcasted successfully to all active field nodes.");
        this.renderDashboardActivities();
      }
    });

    // Reward team milestone
    document.getElementById('btn-reward-team').addEventListener('click', () => {
      alert("Incentive rewards dispatched to all eligible Team Leads and Senior Associates!");
      this.addActivityLog("Reward Program", "Team lead Alex Rivera approved milestone bonuses", "upload");
      this.renderDashboardActivities();
    });
  }

  // --- Auth Handlers ---
  handleLogin() {
    this.loginScreen.classList.add('hidden');
    this.loadUserData();
    this.renderAll();
  }

  handleLogout() {
    this.loginScreen.classList.remove('hidden');
  }

  loadUserData() {
    const user = this.db.currentUser;
    this.sidebarAvatar.src = user.avatar;
    this.headerAvatar.src = user.avatar;
    this.sidebarUsername.textContent = user.name;
    this.sidebarUserrole.textContent = user.role;
    document.getElementById('header-division').textContent = user.division;
  }

  // --- Tab Switching & Routing ---
  switchTab(tabId) {
    this.currentTab = tabId;
    
    // Update menu bar
    document.querySelectorAll('.menu-item').forEach(item => {
      if (item.getAttribute('data-tab') === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
    
    // Toggle container views
    document.querySelectorAll('.page-container').forEach(page => {
      page.classList.remove('active');
    });
    
    const activePage = document.getElementById(`view-${tabId}`);
    if (activePage) {
      activePage.classList.add('active');
    }
    
    // Post-rendering hooks (e.g. redraw charts with correct dimensions)
    this.renderTabContent(tabId);
  }

  renderTabContent(tabId) {
    switch (tabId) {
      case 'dashboard':
        this.renderDashboardKPIs();
        this.renderWeeklyProgressChart();
        this.renderTaskDistributionChart();
        this.renderDashboardLeaderboard();
        this.renderDashboardActivities();
        break;
      case 'employees':
        this.renderEmployees();
        break;
      case 'clients':
        this.renderClients();
        break;
      case 'taskboard':
        this.renderTasks();
        break;
      case 'attendance':
        this.renderAttendancePage();
        break;
      case 'dailyupdates':
        this.renderDailyUpdatesPage();
        break;
      case 'documents':
        this.renderDocumentsPage();
        break;
      case 'incentives':
        this.renderIncentivesPage();
        break;
      case 'reports':
        this.renderReportsPage();
        break;
    }
    lucide.createIcons();
  }

  renderAll() {
    // Trigger initial updates
    this.renderDashboardKPIs();
    this.renderWeeklyProgressChart();
    this.renderTaskDistributionChart();
    this.renderDashboardLeaderboard();
    this.renderDashboardActivities();
    
    // Load lists into memory selectors
    const assigneeSelect = document.getElementById('task-assignee-select');
    assigneeSelect.innerHTML = '';
    this.db.employees.forEach(emp => {
      const option = document.createElement('option');
      option.value = emp.name;
      option.textContent = `${emp.name} (${emp.role})`;
      assigneeSelect.appendChild(option);
    });

    lucide.createIcons();
  }

  // --- Dynamic Dashboard KPIs ---
  renderDashboardKPIs() {
    // Dynamic counts
    document.getElementById('dash-stat-clients').textContent = this.db.clients.length;
    document.getElementById('dash-stat-employees').textContent = this.db.employees.length;
    
    const pendingTasks = this.db.tasks.filter(t => t.status !== 'review').length;
    document.getElementById('dash-stat-tasks').textContent = pendingTasks;
    
    const overdueTasks = this.db.tasks.filter(t => t.dueDate === 'Today' || t.dueDate === 'Delayed').length;
    document.getElementById('dash-stat-overdue').textContent = '0' + overdueTasks;

    // Sync other lists KPI metrics
    document.getElementById('emp-stat-total').textContent = this.db.employees.length;
    document.getElementById('emp-stat-present').textContent = this.db.employees.filter(e => e.status === 'Active').length;
    
    document.getElementById('client-stat-total').textContent = this.db.clients.length;
    document.getElementById('client-stat-pending').textContent = this.db.clients.filter(c => c.status === 'Pending').length;
  }

  // --- Dynamic Charts (SVG Vector Generators) ---
  
  renderWeeklyProgressChart() {
    const box = document.getElementById('weekly-progress-chart-box');
    box.innerHTML = '';
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const values = [42, 68, 55, 82, 60, 48, 75]; // Task completion rates (%)
    
    const width = 500;
    const height = 200;
    const padding = 30;
    
    // Draw SVG grid
    let gridLines = '';
    for (let i = 0; i <= 4; i++) {
      const y = padding + ((height - 2 * padding) / 4) * i;
      const val = 100 - i * 25;
      gridLines += `
        <line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" stroke="var(--border-color)" stroke-dasharray="4" stroke-width="1" />
        <text x="${padding - 10}" y="${y + 4}" fill="var(--text-light)" font-size="9" text-anchor="end">${val}%</text>
      `;
    }
    
    // Draw points coordinates
    const points = [];
    const step = (width - 2 * padding) / (days.length - 1);
    
    days.forEach((day, index) => {
      const x = padding + index * step;
      const y = height - padding - ((values[index] / 100) * (height - 2 * padding));
      points.push({ x, y, day, val: values[index] });
    });
    
    // Draw Bezier path line
    let pathString = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const cpX1 = points[i].x + step / 2;
      const cpY1 = points[i].y;
      const cpX2 = points[i + 1].x - step / 2;
      const cpY2 = points[i + 1].y;
      pathString += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${points[i+1].x} ${points[i+1].y}`;
    }
    
    // Draw gradient area underneath the line
    const areaString = `${pathString} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;
    
    // Draw dots and text labels
    let dots = '';
    let xAxis = '';
    points.forEach(p => {
      dots += `
        <circle cx="${p.x}" cy="${p.y}" r="4" fill="#fff" stroke="var(--accent-gold)" stroke-width="2" />
        <text x="${p.x}" y="${p.y - 10}" fill="var(--text-primary)" font-size="9" font-weight="600" text-anchor="middle">${p.val}</text>
      `;
      xAxis += `<text x="${p.x}" y="${height - padding + 18}" fill="var(--text-muted)" font-size="10" font-weight="500" text-anchor="middle">${p.day}</text>`;
    });

    const svg = `
      <svg class="chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent-gold)" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="var(--accent-gold)" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        ${gridLines}
        <path d="${areaString}" fill="url(#chartGrad)" />
        <path d="${pathString}" fill="none" stroke="var(--accent-gold)" stroke-width="3" stroke-linecap="round" />
        ${dots}
        ${xAxis}
      </svg>
    `;
    
    box.innerHTML = svg;
  }

  renderTaskDistributionChart() {
    const box = document.getElementById('distribution-chart-box');
    const legend = document.getElementById('distribution-chart-legend');
    box.innerHTML = '';
    legend.innerHTML = '';
    
    const categories = [
      { name: 'Done', value: 26, color: 'var(--success)' },
      { name: 'Review', value: 16, color: 'var(--accent-blue)' },
      { name: 'In Progress', value: 13, color: 'var(--accent-gold)' },
      { name: 'To Do', value: 9, color: 'var(--text-light)' }
    ];
    
    const total = categories.reduce((sum, c) => sum + c.value, 0);
    
    // SVG Donut metrics
    const size = 140;
    const r = 50;
    const cx = size / 2;
    const cy = size / 2;
    const circ = 2 * Math.PI * r;
    
    let currentOffset = 0;
    let paths = '';
    
    categories.forEach(cat => {
      const pct = cat.value / total;
      const strokeVal = pct * circ;
      const dashArray = `${strokeVal} ${circ - strokeVal}`;
      const angle = (currentOffset / total) * 360;
      
      paths += `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${cat.color}" 
          stroke-width="14" stroke-dasharray="${dashArray}" 
          transform="rotate(${angle - 90} ${cx} ${cy})" stroke-linecap="round" />
      `;
      
      currentOffset += cat.value;
      
      // Add item to legend HTML
      const itemHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <span style="display: flex; align-items: center; gap: 8px;">
            <span style="width: 10px; height: 10px; border-radius: 2px; background-color: ${cat.color};"></span>
            <span style="color: var(--text-muted);">${cat.name}</span>
          </span>
          <strong style="color: var(--text-primary); font-weight: 600;">${cat.value}</strong>
        </div>
      `;
      legend.innerHTML += itemHTML;
    });

    const svg = `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        ${paths}
        <circle cx="${cx}" cy="${cy}" r="38" fill="#fff" />
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="18" font-family="'Outfit'" font-weight="800" fill="var(--text-primary)">${total}</text>
        <text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="8" font-weight="700" fill="var(--text-light)" letter-spacing="1">TOTAL</text>
      </svg>
    `;
    
    box.innerHTML = svg;
  }

  // --- Dashboard Leaderboard & Activities ---
  renderDashboardLeaderboard() {
    const list = document.getElementById('dash-leaderboard-container');
    list.innerHTML = '';
    
    const items = this.db.employees.slice(0, 3).sort((a, b) => b.tasksDone - a.tasksDone);
    
    items.forEach((emp, index) => {
      const row = `
        <div class="leaderboard-item" onclick="app.showEmployeeDrawer('${emp.id}')" style="cursor: pointer;">
          <div class="leaderboard-rank">${index + 1}</div>
          <div class="leaderboard-user">
            <img class="table-user-avatar" src="${emp.avatar}" alt="${emp.name}">
            <div>
              <div class="leaderboard-name">${emp.name}</div>
              <div class="leaderboard-dept">${emp.role}</div>
            </div>
          </div>
          <div class="leaderboard-stats">
            <div>
              <div class="leaderboard-score">${emp.tasksDone} Tasks</div>
              <div class="leaderboard-dept" style="color: var(--success); font-weight: 600;">Efficiency: ${emp.avgPerformance}%</div>
            </div>
            <span class="badge ${emp.status === 'Active' ? 'badge-success' : 'badge-neutral'}">${emp.status === 'Active' ? 'Online' : 'Offline'}</span>
          </div>
        </div>
      `;
      list.innerHTML += row;
    });
  }

  renderDashboardActivities() {
    const list = document.getElementById('dash-activity-container');
    list.innerHTML = '';
    
    const logs = this.db.documents.activity.slice(0, 4);
    
    if (logs.length === 0) {
      list.innerHTML = `<div style="text-align: center; color: var(--text-light); padding: 16px; font-size: 0.85rem;">No recent operations activities logged today.</div>`;
      return;
    }
    
    logs.forEach(log => {
      let icon = 'upload';
      if (log.type === 'download') icon = 'download';
      if (log.type === 'delete') icon = 'trash-2';
      
      const item = `
        <div class="activity-item">
          <div class="activity-icon ${log.type}" style="display:flex; align-items:center; justify-content:center; color:#fff;">
            <i data-lucide="${icon}" style="width: 11px; height: 11px; stroke-width: 2.5px;"></i>
          </div>
          <div class="activity-details">
            <div class="activity-text">
              <strong>${log.user}</strong> ${log.action} <span style="color: var(--accent-blue); font-weight: 500;">${log.target}</span>
            </div>
            <div class="activity-time">${log.time}</div>
          </div>
        </div>
      `;
      list.innerHTML += item;
    });
    lucide.createIcons();
  }

  addActivityLog(user, action, type, target = "") {
    this.db.documents.activity.unshift({
      user,
      action,
      target,
      time: "Just now",
      type
    });
  }

  // --- Employees Directory & Profile Drawer ---
  renderEmployees(filterQuery = '') {
    const tbody = document.getElementById('employee-table-body');
    tbody.innerHTML = '';
    
    let list = this.db.employees;
    if (filterQuery) {
      list = list.filter(e => e.name.toLowerCase().includes(filterQuery) || e.role.toLowerCase().includes(filterQuery) || e.dept.toLowerCase().includes(filterQuery));
    }
    
    list.forEach(emp => {
      let badgeClass = 'badge-success';
      if (emp.status === 'On Leave') badgeClass = 'badge-warning';
      
      let attendanceClass = 'badge-success';
      if (emp.attendance.includes('Late')) attendanceClass = 'badge-warning';
      if (emp.attendance === 'N/A') attendanceClass = 'badge-neutral';
      
      const tr = document.createElement('tr');
      tr.style.cursor = 'pointer';
      tr.onclick = () => this.showEmployeeDrawer(emp.id);
      
      tr.innerHTML = `
        <td>
          <div class="table-user">
            <img class="table-user-avatar" src="${emp.avatar}" alt="${emp.name}">
            <div>
              <div style="font-weight: 600; font-size: 0.9rem;">${emp.name}</div>
              <div style="font-size: 0.75rem; color: var(--text-light);">${emp.id}</div>
            </div>
          </div>
        </td>
        <td>
          <div style="font-weight: 500;">${emp.role}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${emp.dept}</div>
        </td>
        <td><span class="badge ${badgeClass}">${emp.status}</span></td>
        <td>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="badge ${attendanceClass}" style="border-radius: var(--radius-full); width: 8px; height: 8px; padding: 0;"></span>
            <span style="font-size: 0.8rem;">${emp.attendance}</span>
          </div>
        </td>
        <td style="text-align: right;">
          <button class="btn btn-secondary btn-icon-only" style="width: 28px; height: 28px;">
            <i data-lucide="eye" style="width: 14px; height: 14px;"></i>
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
    lucide.createIcons();
  }

  showEmployeeDrawer(empId) {
    const emp = this.db.employees.find(e => e.id === empId);
    if (!emp) return;
    
    this.selectedEmployee = emp;
    const body = document.getElementById('employee-drawer-body');
    
    // Generate SVG Performance Trend line in Drawer
    const trendW = 340;
    const trendH = 120;
    const trendPad = 20;
    const trendStep = (trendW - 2 * trendPad) / 4;
    const pts = emp.performanceTrend.map((val, idx) => {
      const x = trendPad + idx * trendStep;
      const y = trendH - trendPad - ((val - 50) / 50 * (trendH - 2 * trendPad));
      return { x, y };
    });
    
    let path = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const cpX1 = pts[i].x + trendStep / 2;
      const cpY1 = pts[i].y;
      const cpX2 = pts[i + 1].x - trendStep / 2;
      const cpY2 = pts[i + 1].y;
      path += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${pts[i+1].x} ${pts[i+1].y}`;
    }
    
    const area = `${path} L ${pts[pts.length - 1].x} ${trendH - trendPad} L ${pts[0].x} ${trendH - trendPad} Z`;
    
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY'];
    let dots = '';
    let xLabels = '';
    pts.forEach((pt, idx) => {
      dots += `<circle cx="${pt.x}" cy="${pt.y}" r="3.5" fill="#fff" stroke="var(--accent-gold)" stroke-width="2" />`;
      xLabels += `<text x="${pt.x}" y="${trendH - trendPad + 14}" fill="var(--text-light)" font-size="8" text-anchor="middle">${months[idx]}</text>`;
    });

    const trendSVG = `
      <svg width="100%" height="${trendH}" viewBox="0 0 ${trendW} ${trendH}">
        <defs>
          <linearGradient id="drawerGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent-gold)" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="var(--accent-gold)" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        <path d="${area}" fill="url(#drawerGrad)" />
        <path d="${path}" fill="none" stroke="var(--accent-gold)" stroke-width="2.5" />
        ${dots}
        ${xLabels}
      </svg>
    `;

    // History logs
    let historyRows = '';
    emp.attendanceHistory.forEach(hist => {
      const isLate = hist.status === 'Late';
      const isLeave = hist.status === 'On Leave';
      
      let badgeDot = 'var(--success)';
      let textCol = 'var(--text-primary)';
      if (isLate) {
        badgeDot = 'var(--warning)';
        textCol = 'var(--warning)';
      }
      if (isLeave) {
        badgeDot = 'var(--text-light)';
        textCol = 'var(--text-muted)';
      }
      
      historyRows += `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1px solid var(--border-color); border-radius: var(--radius-sm); font-size: 0.8rem;">
          <span style="font-weight: 500;">${hist.date}</span>
          <strong style="color: ${textCol}; font-weight: 600; display: flex; align-items: center; gap: 6px;">
            <span style="display: inline-block; width: 6px; height: 6px; border-radius: 50%; background-color: ${badgeDot};"></span>
            ${hist.time} ${isLate ? '(Late)' : ''}
          </strong>
        </div>
      `;
    });

    body.innerHTML = `
      <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 16px; padding-bottom: 24px; border-bottom: 1px solid var(--border-color);">
        <img style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid #eff6ff; box-shadow: 0 4px 6px rgba(0,0,0,0.05);" src="${emp.avatar}" alt="">
        <div>
          <h2 style="font-size: 1.3rem; font-weight: 700; color: #0f172a;">${emp.name}</h2>
          <p style="font-size: 0.8rem; font-weight: 500; color: var(--text-muted); margin-top: 4px;">${emp.role} | <strong>${emp.dept}</strong></p>
        </div>
      </div>
      
      <div style="margin-top: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <h4 style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px;">Performance Trend</h4>
          <span style="font-size: 0.75rem; font-weight: 600; color: var(--success);">${emp.trendPercentage}</span>
        </div>
        
        <div style="background-color: #f8fafc; border: 1px solid var(--border-color); padding: 16px; border-radius: var(--radius-md);">
          ${trendSVG}
        </div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 24px;">
        <div style="background-color: #f8fafc; border: 1px solid var(--border-color); padding: 16px; border-radius: var(--radius-md); text-align: center;">
          <span style="font-size: 0.7rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Avg Performance</span>
          <div style="font-size: 1.5rem; font-weight: 800; color: var(--accent-blue); margin-top: 8px;">${emp.avgPerformance}/100</div>
        </div>
        <div style="background-color: #f8fafc; border: 1px solid var(--border-color); padding: 16px; border-radius: var(--radius-md); text-align: center;">
          <span style="font-size: 0.7rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Tasks Done</span>
          <div style="font-size: 1.5rem; font-weight: 800; color: #0f172a; margin-top: 8px;">${emp.tasksDone}</div>
        </div>
      </div>
      
      <div style="margin-top: 24px;">
        <h4 style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 12px; letter-spacing: 0.5px;">Attendance History</h4>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${historyRows}
        </div>
      </div>
    `;

    // Slide out drawer
    this.drawerBackdrop.classList.add('active');
    this.employeeDrawer.classList.add('active');
    lucide.createIcons();
  }

  closeDrawer() {
    this.drawerBackdrop.classList.remove('active');
    this.employeeDrawer.classList.remove('active');
    this.selectedEmployee = null;
  }

  // --- Clients Directory & Creation ---
  renderClients(filterQuery = '') {
    const tbody = document.getElementById('client-table-body');
    tbody.innerHTML = '';
    
    let list = this.db.clients;
    if (filterQuery) {
      list = list.filter(c => c.name.toLowerCase().includes(filterQuery) || c.gstin.toLowerCase().includes(filterQuery) || c.industry.toLowerCase().includes(filterQuery));
    }
    
    list.forEach(cli => {
      let badgeClass = 'badge-success';
      if (cli.status === 'Pending') badgeClass = 'badge-warning';
      if (cli.status === 'Critical Delay') badgeClass = 'badge-danger';
      
      let leadsHTML = '';
      cli.assignedLeads.forEach(avatar => {
        leadsHTML += `<img class="table-user-avatar" style="border: 2px solid #fff; margin-left:-8px;" src="${avatar}">`;
      });
      if (cli.leadCount > 2) {
        leadsHTML += `<span style="font-size: 0.7rem; font-weight: 600; color: var(--text-muted); margin-left: 4px;">+${cli.leadCount - 2}</span>`;
      }

      let serviceTags = '';
      cli.serviceTypes.forEach(tag => {
        let tagColor = 'badge-info';
        if (tag === 'GST RETURN') tagColor = 'badge-success';
        if (tag === 'MCA FILING') tagColor = 'badge-warning';
        serviceTags += `<span class="badge ${tagColor}" style="font-size: 0.65rem; margin-right: 4px; padding: 2px 6px;">${tag}</span>`;
      });

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div>
            <div style="font-weight: 600; font-size: 0.9rem; color:#0f172a;">${cli.name}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${cli.industry}</div>
          </div>
        </td>
        <td><code style="font-size: 0.8rem; background-color:#f1f5f9; padding: 2px 6px; border-radius: var(--radius-sm); font-weight:500;">${cli.gstin}</code></td>
        <td><div style="display:flex; flex-wrap:wrap; gap:4px;">${serviceTags}</div></td>
        <td><div style="display:flex; align-items:center; padding-left:8px;">${leadsHTML}</div></td>
        <td><span class="badge ${badgeClass}">${cli.status}</span></td>
        <td><span style="font-size:0.8rem; font-weight:500;">${cli.lastUpdate}</span></td>
        <td style="text-align: right;">
          <button class="btn btn-secondary btn-icon-only" style="width: 28px; height: 28px;">
            <i data-lucide="more-vertical" style="width: 14px; height: 14px;"></i>
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
    
    // Pagination placeholder numbers
    const pag = document.getElementById('client-pagination');
    pag.innerHTML = `
      <button class="btn btn-secondary" style="padding: 2px 8px; font-size: 0.75rem; height: auto;">Previous</button>
      <button class="btn btn-primary" style="padding: 2px 8px; font-size: 0.75rem; height: auto;">1</button>
      <button class="btn btn-secondary" style="padding: 2px 8px; font-size: 0.75rem; height: auto;">2</button>
      <button class="btn btn-secondary" style="padding: 2px 8px; font-size: 0.75rem; height: auto;">3</button>
      <button class="btn btn-secondary" style="padding: 2px 8px; font-size: 0.75rem; height: auto;">Next</button>
    `;
    lucide.createIcons();
  }

  openClientModal() {
    this.modalBackdrop.classList.add('active');
    this.addClientModal.classList.add('active');
  }

  saveNewClient() {
    const name = document.getElementById('client-name-input').value;
    const gstin = document.getElementById('client-gstin-input').value;
    const industry = document.getElementById('client-industry-input').value;
    
    // Get service checkboxes
    const serviceTypes = [];
    document.querySelectorAll('input[name="client-services"]:checked').forEach(cb => {
      serviceTypes.push(cb.value);
    });
    
    if (!name || !gstin) {
      alert("Please enter both Client Name and GSTIN.");
      return;
    }
    
    const newClient = {
      name,
      gstin,
      industry: industry || "Consulting Services",
      serviceTypes: serviceTypes.length > 0 ? serviceTypes : ["COMPLIANCE"],
      assignedLeads: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80"
      ],
      leadCount: 1,
      status: "Active",
      lastUpdate: "Just now"
    };
    
    this.db.clients.unshift(newClient);
    this.addActivityLog("Client Added", `Registered client ${name}`, "upload");
    
    this.closeAllModals();
    this.renderClients();
    this.renderDashboardKPIs();
    this.renderDashboardActivities();
    
    // Clear form inputs
    document.getElementById('client-name-input').value = '';
    document.getElementById('client-gstin-input').value = '';
    document.getElementById('client-industry-input').value = '';
    
    alert(`Client "${name}" has been successfully added to the database.`);
  }

  // --- Task Board (Kanban Board) ---
  renderTasks(filterQuery = '') {
    const colTodo = document.getElementById('tasks-todo');
    const colInprogress = document.getElementById('tasks-inprogress');
    const colWaiting = document.getElementById('tasks-waiting');
    const colReview = document.getElementById('tasks-review');
    
    colTodo.innerHTML = '';
    colInprogress.innerHTML = '';
    colWaiting.innerHTML = '';
    colReview.innerHTML = '';
    
    let list = this.db.tasks;
    if (filterQuery) {
      list = list.filter(t => t.title.toLowerCase().includes(filterQuery) || t.client.toLowerCase().includes(filterQuery));
    }
    
    list.forEach(task => {
      const priorityClass = task.priority === 'High' ? 'priority-high' : 'priority-normal';
      const indicatorText = task.dueDate === 'Today' || task.dueDate === 'Delayed' ? 'style="color: var(--danger); font-weight: 700;"' : '';
      
      const card = document.createElement('div');
      card.className = `kanban-card ${priorityClass}`;
      card.draggable = true;
      card.setAttribute('data-id', task.id);
      
      // HTML5 Drag events
      card.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', task.id);
        card.style.opacity = '0.5';
      });
      card.addEventListener('dragend', () => {
        card.style.opacity = '1';
      });

      // Quick move buttons in card footer
      let nextStatus = '';
      let moveBtnHTML = '';
      if (task.status === 'todo') { nextStatus = 'inprogress'; moveBtnHTML = '<i data-lucide="arrow-right" title="Start Task" style="width: 14px; height: 14px; color: var(--accent-blue);"></i>'; }
      else if (task.status === 'inprogress') { nextStatus = 'waiting'; moveBtnHTML = '<i data-lucide="help-circle" title="Wait for client" style="width: 14px; height: 14px; color: var(--warning);"></i>'; }
      else if (task.status === 'waiting') { nextStatus = 'review'; moveBtnHTML = '<i data-lucide="check" title="Submit review" style="width: 14px; height: 14px; color: var(--success);"></i>'; }
      else if (task.status === 'review') { nextStatus = 'todo'; moveBtnHTML = '<i data-lucide="rotate-ccw" title="Re-open task" style="width: 14px; height: 14px; color: var(--text-light);"></i>'; }
      
      card.innerHTML = `
        <div class="kanban-card-category">${task.category}</div>
        <div class="kanban-card-title">${task.title}</div>
        <div class="kanban-card-client">${task.client}</div>
        <div class="kanban-card-footer">
          <span class="kanban-card-date" ${indicatorText}>
            <i data-lucide="calendar" style="width: 12px; height: 12px;"></i> ${task.dueDate}
          </span>
          <div style="display: flex; align-items: center; gap: 8px;">
            <img class="kanban-card-assignee" src="${task.assignee}" alt="">
            <button class="btn btn-secondary btn-icon-only" style="width: 22px; height: 22px; padding: 0; border: none; background: #f1f5f9; display: flex; align-items: center; justify-content: center; border-radius: var(--radius-sm);" 
              onclick="app.moveTaskStatus('${task.id}', '${nextStatus}')">
              ${moveBtnHTML}
            </button>
          </div>
        </div>
      `;
      
      if (task.status === 'todo') colTodo.appendChild(card);
      else if (task.status === 'inprogress') colInprogress.appendChild(card);
      else if (task.status === 'waiting') colWaiting.appendChild(card);
      else if (task.status === 'review') colReview.appendChild(card);
    });
    
    // Setup Column dragover/drop behaviors
    document.querySelectorAll('.kanban-column').forEach(column => {
      column.addEventListener('dragover', (e) => {
        e.preventDefault();
        column.style.background = '#e2e8f0';
      });
      column.addEventListener('dragleave', () => {
        column.style.background = '#f1f5f9';
      });
      column.addEventListener('drop', (e) => {
        e.preventDefault();
        column.style.background = '#f1f5f9';
        const taskId = e.dataTransfer.getData('text/plain');
        const targetStatus = column.getAttribute('data-status');
        this.moveTaskStatus(taskId, targetStatus);
      });
    });

    // Update counts
    document.getElementById('count-todo').textContent = this.db.tasks.filter(t => t.status === 'todo').length;
    document.getElementById('count-inprogress').textContent = this.db.tasks.filter(t => t.status === 'inprogress').length;
    document.getElementById('count-waiting').textContent = this.db.tasks.filter(t => t.status === 'waiting').length;
    document.getElementById('count-review').textContent = this.db.tasks.filter(t => t.status === 'review').length;
    
    lucide.createIcons();
  }

  moveTaskStatus(taskId, newStatus) {
    const task = this.db.tasks.find(t => t.id === taskId);
    if (!task) return;
    
    const oldStatus = task.status;
    task.status = newStatus;
    
    // Change category tag nicely depending on state
    if (newStatus === 'inprogress') task.category = 'In Progress';
    if (newStatus === 'waiting') task.category = 'Pending Info';
    if (newStatus === 'review') task.category = 'Lead Review';
    if (newStatus === 'todo') task.category = task.priority === 'High' ? 'High Priority' : 'GST Return';
    
    this.addActivityLog("Task Shift", `Moved "${task.title}" to ${newStatus}`, "upload");
    
    this.renderTasks();
    this.renderDashboardKPIs();
    this.renderDashboardActivities();
  }

  openTaskModal() {
    this.modalBackdrop.classList.add('active');
    this.addTaskModal.classList.add('active');
  }

  saveNewTask() {
    const title = document.getElementById('task-title-input').value;
    const client = document.getElementById('task-client-input').value;
    const assigneeName = document.getElementById('task-assignee-select').value;
    const dueDate = document.getElementById('task-date-input').value;
    const priority = document.getElementById('task-priority-select').value;
    
    if (!title || !client) {
      alert("Please fill in the Task Title and Client Name.");
      return;
    }
    
    const emp = this.db.employees.find(e => e.name === assigneeName) || this.db.employees[0];
    
    const newTask = {
      id: 'task-' + (this.db.tasks.length + 1),
      title,
      client,
      category: priority === 'High' ? 'High Priority' : 'GST Return',
      status: 'todo',
      dueDate: dueDate || "15 Oct",
      priority,
      assignee: emp.avatar
    };
    
    this.db.tasks.push(newTask);
    this.addActivityLog("Task Created", `Assigned "${title}" to ${emp.name}`, "upload");
    
    this.closeAllModals();
    this.renderTasks();
    this.renderDashboardKPIs();
    this.renderDashboardActivities();
    
    // Clear fields
    document.getElementById('task-title-input').value = '';
    document.getElementById('task-client-input').value = '';
    document.getElementById('task-date-input').value = '';
    
    alert(`Task "${title}" created and assigned successfully.`);
  }

  closeAllModals() {
    this.modalBackdrop.classList.remove('active');
    this.addClientModal.classList.remove('active');
    this.addTaskModal.classList.remove('active');
  }

  // --- Attendance Views & Map Graphics ---
  renderAttendancePage() {
    // Stat counters are already synced by renderDashboardKPIs
    
    // Table
    const tbody = document.getElementById('attendance-logs-body');
    tbody.innerHTML = '';
    
    const logs = [
      { name: "Jordan Smith", role: "Field Associate", checkin: "08:45 AM", checkout: "--:--", duration: "6h 15m", status: "ON-TIME", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" },
      { name: "Amara Miller", role: "Compliance Officer", checkin: "09:15 AM", checkout: "--:--", duration: "5h 45m", status: "LATE (15m)", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80" },
      { name: "Rahul Patel", role: "Legal Intern", checkin: "08:52 AM", checkout: "--:--", duration: "6h 08m", status: "ON-TIME", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80" },
      { name: "Sarah Chen", role: "Tax Consultant", checkin: "09:00 AM", checkout: "03:30 PM", duration: "6h 30m", status: "CHECKED-OUT", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80" }
    ];
    
    logs.forEach(log => {
      let badgeClass = 'badge-success';
      if (log.status.includes('LATE')) badgeClass = 'badge-danger';
      if (log.status === 'CHECKED-OUT') badgeClass = 'badge-neutral';
      
      const tr = `
        <tr>
          <td>
            <div class="table-user">
              <img class="table-user-avatar" src="${log.avatar}" alt="">
              <div>
                <div style="font-weight:600;">${log.name}</div>
                <div style="font-size:0.75rem; color:var(--text-light);">${log.role}</div>
              </div>
            </div>
          </td>
          <td><strong style="font-size:0.8rem;">${log.checkin}</strong></td>
          <td><span style="font-size:0.8rem; color:var(--text-muted);">${log.checkout}</span></td>
          <td><span style="font-size:0.8rem;">${log.duration}</span></td>
          <td><span class="badge ${badgeClass}">${log.status}</span></td>
        </tr>
      `;
      tbody.innerHTML += tr;
    });

    // On Field list
    const fieldList = document.getElementById('field-employees-list');
    fieldList.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; background:#fff; padding:10px 14px; border-radius:var(--radius-sm); border:1px solid var(--border-color);">
        <span style="display:flex; align-items:center; gap:8px; font-size:0.8rem; font-weight:600;">
          <span style="width:8px; height:8px; background:var(--success); border-radius:50%;"></span> Jordan Smith
          <span style="font-weight:400; color:var(--text-muted); font-size:0.75rem;">(Sector 5, Salt Lake)</span>
        </span>
        <i data-lucide="phone-call" style="width:14px; height:14px; color:var(--accent-blue); cursor:pointer;"></i>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; background:#fff; padding:10px 14px; border-radius:var(--radius-sm); border:1px solid var(--border-color);">
        <span style="display:flex; align-items:center; gap:8px; font-size:0.8rem; font-weight:600;">
          <span style="width:8px; height:8px; background:var(--success); border-radius:50%;"></span> Amara Miller
          <span style="font-weight:400; color:var(--text-muted); font-size:0.75rem;">(Park Street Cluster)</span>
        </span>
        <i data-lucide="phone-call" style="width:14px; height:14px; color:var(--accent-blue); cursor:pointer;"></i>
      </div>
    `;

    // Map canvas simulation with SVG markers
    const mapBox = document.getElementById('attendance-map-box');
    mapBox.innerHTML = `
      <!-- Mock Map Graphics -->
      <svg width="100%" height="100%" style="background:#e0f2fe;">
        <!-- Streets grid outline -->
        <path d="M 0,50 L 350,150 M 50,0 L 250,300 M 0,220 L 350,100" stroke="#bae6fd" stroke-width="6" fill="none" />
        <path d="M 100,50 Q 150,150 250,220" stroke="#bae6fd" stroke-width="12" fill="none" />
        <circle cx="200" cy="180" r="45" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-dasharray="2" />
        <text x="120" y="80" fill="#7dd3fc" font-size="16" font-family="'Outfit'" font-weight="800" opacity="0.6">KOLKATA DIVISION</text>
        
        <!-- Live Markers -->
        <g class="map-marker-group" style="cursor:pointer;" onclick="alert('Jordan Smith: Client Office A - Sector 5')">
          <circle cx="150" cy="120" r="18" fill="var(--accent-gold)" opacity="0.3" class="animate-pulse" />
          <circle cx="150" cy="120" r="8" fill="var(--accent-gold)" stroke="#fff" stroke-width="2" />
        </g>
        
        <g class="map-marker-group" style="cursor:pointer;" onclick="alert('Amara Miller: Park Street')">
          <circle cx="220" cy="200" r="18" fill="var(--accent-blue)" opacity="0.3" />
          <circle cx="220" cy="200" r="8" fill="var(--accent-blue)" stroke="#fff" stroke-width="2" />
        </g>
      </svg>
      <div class="map-marker-label" style="top:75px; left:125px;">Jordan Smith • Client Office A</div>
      <div class="map-marker-label" style="top:155px; left:190px;">Amara Miller • Site Visit</div>
    `;
    lucide.createIcons();
  }

  // --- Daily Updates Workflow ---
  renderDailyUpdatesPage() {
    const todayTimeline = document.getElementById('daily-timeline-today');
    const yesterdayTimeline = document.getElementById('daily-timeline-yesterday');
    
    todayTimeline.innerHTML = '';
    yesterdayTimeline.innerHTML = '';
    
    this.db.dailyUpdates.forEach(update => {
      const isPending = update.status === 'Pending';
      const isApproved = update.status === 'Approved';
      
      let badgeHTML = '';
      if (isApproved) {
        badgeHTML = `<span class="badge badge-success"><i data-lucide="check" style="width:10px; height:10px; display:inline-block; vertical-align:middle; margin-right:3px;"></i> Approved by TL</span>`;
      } else if (update.status === 'Rejected') {
        badgeHTML = `<span class="badge badge-danger">Rejected</span>`;
      }
      
      let attachmentHTML = '';
      if (update.attachment) {
        attachmentHTML = `
          <div>
            <a href="#" class="timeline-attachment">
              <i data-lucide="paperclip" style="width:14px; height:14px;"></i> ${update.attachment}
            </a>
          </div>
        `;
      }
      
      let actionsHTML = '';
      if (isPending) {
        actionsHTML = `
          <div class="timeline-actions">
            <button class="btn btn-secondary" style="color:var(--danger); border-color:var(--danger-bg); background:var(--danger-bg); padding:6px 14px; font-size:0.75rem;" 
              onclick="app.handleUpdateReview('${update.id}', 'Rejected')">Reject</button>
            <button class="btn btn-primary" style="padding:6px 14px; font-size:0.75rem;" 
              onclick="app.handleUpdateReview('${update.id}', 'Approved')">Approve Update</button>
          </div>
        `;
      }

      const timelineItem = `
        <div class="timeline-item">
          <div class="timeline-avatar-wrapper">
            <img class="timeline-avatar" src="${update.avatar}" alt="">
          </div>
          <div class="timeline-content">
            <div class="timeline-header">
              <div class="timeline-name">${update.employee} <span>• ${update.client}</span></div>
              <div class="timeline-time">${update.time}</div>
            </div>
            <div class="timeline-desc">${update.content}</div>
            ${attachmentHTML}
            ${badgeHTML}
            ${actionsHTML}
          </div>
        </div>
      `;
      
      if (update.time.includes('Yesterday')) {
        yesterdayTimeline.innerHTML += timelineItem;
      } else {
        todayTimeline.innerHTML += timelineItem;
      }
    });

    // Update summary metrics
    const pendingCount = this.db.dailyUpdates.filter(u => u.status === 'Pending').length;
    const approvedCount = this.db.dailyUpdates.filter(u => u.status === 'Approved').length;
    const rejectedCount = this.db.dailyUpdates.filter(u => u.status === 'Rejected').length;
    
    document.getElementById('update-summary-pending').textContent = pendingCount;
    document.getElementById('update-summary-approved').textContent = approvedCount;
    document.getElementById('update-summary-rejected').textContent = rejectedCount;
    
    const sum = pendingCount + approvedCount + rejectedCount;
    document.getElementById('update-bar-pending').style.width = (pendingCount / sum * 100) + '%';
    document.getElementById('update-bar-approved').style.width = (approvedCount / sum * 100) + '%';
    document.getElementById('update-bar-rejected').style.width = (rejectedCount / sum * 100) + '%';

    // Contributors
    const contributorsBox = document.getElementById('contributors-container');
    contributorsBox.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="display:flex; align-items:center; gap:10px; font-size:0.8rem; font-weight:600;">
          <span class="leaderboard-rank" style="background:#fef3c7; color:#d97706;">AM</span>
          <div>
            <div>Amit Mishra</div>
            <div style="font-weight:400; color:var(--text-light); font-size:0.7rem;">8 updates submitted</div>
          </div>
        </span>
        <strong style="color:var(--success); font-size:0.8rem;">98% Appr.</strong>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="display:flex; align-items:center; gap:10px; font-size:0.8rem; font-weight:600;">
          <span class="leaderboard-rank" style="background:#e2e8f0; color:#475569;">SK</span>
          <div>
            <div>Sneha Kapoor</div>
            <div style="font-weight:400; color:var(--text-light); font-size:0.7rem;">6 updates submitted</div>
          </div>
        </span>
        <strong style="color:var(--success); font-size:0.8rem;">100% Appr.</strong>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="display:flex; align-items:center; gap:10px; font-size:0.8rem; font-weight:600;">
          <span class="leaderboard-rank" style="background:#ffedd5; color:#ea580c;">RJ</span>
          <div>
            <div>Rahul Jain</div>
            <div style="font-weight:400; color:var(--text-light); font-size:0.7rem;">5 updates submitted</div>
          </div>
        </span>
        <strong style="color:var(--success); font-size:0.8rem;">92% Appr.</strong>
      </div>
    `;

    lucide.createIcons();
  }

  handleUpdateReview(updateId, finalStatus) {
    const update = this.db.dailyUpdates.find(u => u.id === updateId);
    if (!update) return;
    
    update.status = finalStatus;
    this.addActivityLog("Report Audit", `${finalStatus} task report by ${update.employee}`, finalStatus === 'Approved' ? 'upload' : 'delete');
    
    this.renderDailyUpdatesPage();
    this.renderDashboardActivities();
    this.renderDashboardKPIs();
  }

  // --- Shared Documents Repo ---
  renderDocumentsPage() {
    const foldersGrid = document.getElementById('documents-folders-grid');
    foldersGrid.innerHTML = '';
    
    this.db.documents.folders.forEach(f => {
      foldersGrid.innerHTML += `
        <div class="folder-card" onclick="app.filterFilesByCategory('${f.name}')">
          <div class="folder-icon"><i data-lucide="folder"></i></div>
          <div class="folder-title">${f.name}</div>
          <div class="folder-details">
            <span>${f.files} files</span>
            <strong>${f.size}</strong>
          </div>
        </div>
      `;
    });

    // Categories
    const categoriesList = document.getElementById('documents-categories-list');
    categoriesList.innerHTML = '';
    this.db.documents.categories.forEach(c => {
      categoriesList.innerHTML += `
        <div class="doc-category-item ${c.active ? 'active' : ''}" onclick="app.filterFilesByCategory('${c.name}')">
          <span>${c.name}</span>
          <span style="font-size:0.75rem; background:rgba(0,0,0,0.05); padding:1px 6px; border-radius:10px; font-weight:700;">${c.count}</span>
        </div>
      `;
    });

    // Files list
    this.renderFilesList(this.db.documents.files);
    
    // Repository activities
    const activityBox = document.getElementById('documents-activity-container');
    activityBox.innerHTML = '';
    this.db.documents.activity.slice(0, 3).forEach(act => {
      let icon = 'upload';
      if (act.type === 'download') icon = 'download';
      if (act.type === 'delete') icon = 'trash-2';
      
      activityBox.innerHTML += `
        <div class="activity-item">
          <div class="activity-icon ${act.type}" style="display:flex; align-items:center; justify-content:center; color:#fff;">
            <i data-lucide="${icon}" style="width: 11px; height: 11px;"></i>
          </div>
          <div class="activity-details">
            <div class="activity-text" style="font-size:0.8rem;">
              <strong>${act.user}</strong> ${act.action} <span style="color:var(--accent-blue);">${act.target}</span>
            </div>
            <div class="activity-time" style="font-size:0.7rem;">${act.time}</div>
          </div>
        </div>
      `;
    });
    
    // Simulating file upload triggers
    document.getElementById('btn-upload-document').onclick = () => {
      const filename = prompt("Enter the document file name you want to upload:");
      if (filename) {
        const client = prompt("Enter associated Client name:");
        const categorySelect = prompt("Select category: GST, MCA, or CLIENT FILES").toUpperCase();
        
        const newFile = {
          name: filename,
          client: client || "Acme Corporation Ltd.",
          size: "1.2 MB",
          type: categorySelect || "GST",
          date: "Just Now"
        };
        
        this.db.documents.files.unshift(newFile);
        this.addActivityLog("Admin", `uploaded ${filename} to`, "upload", "Shared Documents");
        
        // Inc storage
        this.db.documents.storageUsed = Math.min(50, this.db.documents.storageUsed + 0.1);
        document.getElementById('doc-storage-used').textContent = this.db.documents.storageUsed.toFixed(1);
        document.getElementById('doc-storage-bar').style.width = (this.db.documents.storageUsed / 50 * 100) + '%';
        
        this.renderDocumentsPage();
        this.renderDashboardActivities();
      }
    };

    lucide.createIcons();
  }

  renderFilesList(files) {
    const tbody = document.getElementById('documents-files-body');
    tbody.innerHTML = '';
    files.forEach(file => {
      let tagCol = 'badge-info';
      if (file.type === 'GST') tagCol = 'badge-success';
      if (file.type === 'MCA') tagCol = 'badge-warning';

      tbody.innerHTML += `
        <tr>
          <td>
            <div style="display:flex; align-items:center; gap:8px;">
              <i data-lucide="file-text" style="color:var(--text-light); width:18px; height:18px;"></i>
              <div>
                <div style="font-weight:600; color:#0f172a;">${file.name}</div>
                <div style="font-size:0.7rem; color:var(--text-light);">${file.size}</div>
              </div>
            </div>
          </td>
          <td><span style="font-size:0.8rem; font-weight:500;">${file.client}</span></td>
          <td><span class="badge ${tagCol}" style="font-size:0.65rem;">${file.type}</span></td>
          <td><span style="font-size:0.8rem; color:var(--text-muted);">${file.date}</span></td>
          <td style="text-align: right;">
            <div style="display:flex; gap:6px; justify-content:flex-end;">
              <button class="btn btn-secondary btn-icon-only" style="width:24px; height:24px;" onclick="alert('Preview file layout')"><i data-lucide="eye" style="width:12px; height:12px;"></i></button>
              <button class="btn btn-secondary btn-icon-only" style="width:24px; height:24px;" onclick="alert('Downloading file...')" title="Download"><i data-lucide="download" style="width:12px; height:12px;"></i></button>
            </div>
          </td>
        </tr>
      `;
    });
    lucide.createIcons();
  }

  filterFilesByCategory(catName) {
    // Modify active styles
    this.db.documents.categories.forEach(c => {
      c.active = (c.name === catName);
    });
    
    // Filter
    let files = this.db.documents.files;
    if (catName === 'GST Documents') {
      files = files.filter(f => f.type === 'GST');
    } else if (catName === 'MCA Documents') {
      files = files.filter(f => f.type === 'MCA');
    } else if (catName === 'Client Files') {
      files = files.filter(f => f.type === 'CLIENT FILES');
    } else if (catName !== 'All Documents') {
      // Folder search matches
      files = files.filter(f => f.name.includes(catName.split(' ')[0]));
    }
    
    // Redraw table
    this.renderFilesList(files);
  }

  // --- Incentives dashboard render ---
  renderIncentivesPage() {
    const inc = this.db.incentives;
    
    // Payout stats
    document.getElementById('inc-stat-payout').textContent = '₹' + inc.estimatedPayout.toLocaleString('en-IN');
    document.getElementById('inc-stat-payout-change').innerHTML = `<i data-lucide="trending-up"></i> ${inc.payoutChange}`;
    document.getElementById('inc-stat-score').textContent = inc.teamAvgScore;
    document.getElementById('inc-stat-score-change').innerHTML = `<i data-lucide="trending-down"></i> ${inc.avgScoreChange}`;
    
    document.getElementById('inc-leader-avatar').src = inc.currentLeader.avatar;
    document.getElementById('inc-leader-name').textContent = inc.currentLeader.name;
    document.getElementById('inc-leader-score').textContent = inc.currentLeader.score;

    // Monthly trends bar SVG chart
    const trendsBox = document.getElementById('incentive-trends-chart-box');
    trendsBox.innerHTML = '';
    
    const trendW = 500;
    const trendH = 200;
    const trendPad = 30;
    
    const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct (Proj)'];
    const currentScores = [80, 85, 70, 95, 90, 98]; // values out of 100
    const targetScores = [75, 80, 80, 90, 88, 95];
    
    let chartBars = '';
    const step = (trendW - 2 * trendPad) / months.length;
    
    months.forEach((m, idx) => {
      const xStart = trendPad + idx * step + 12;
      const barW = 10;
      
      const currH = (currentScores[idx] / 100) * (trendH - 2 * trendPad);
      const currY = trendH - trendPad - currH;
      
      const targH = (targetScores[idx] / 100) * (trendH - 2 * trendPad);
      const targY = trendH - trendPad - targH;
      
      chartBars += `
        <!-- Target bar (Grey) -->
        <rect x="${xStart}" y="${targY}" width="${barW}" height="${targH}" fill="#a8a29e" rx="2" />
        <!-- Current bar (Blue) -->
        <rect x="${xStart + 14}" y="${currY}" width="${barW}" height="${currH}" fill="var(--accent-blue)" rx="2" />
        
        <!-- X Axis labels -->
        <text x="${xStart + 12}" y="${trendH - trendPad + 16}" fill="var(--text-muted)" font-size="9" text-anchor="middle">${m}</text>
      `;
    });

    trendsBox.innerHTML = `
      <svg width="100%" height="${trendH}" viewBox="0 0 ${trendW} ${trendH}">
        <!-- Gridlines -->
        <line x1="${trendPad}" y1="${trendPad}" x2="${trendW - trendPad}" y2="${trendPad}" stroke="var(--border-color)" stroke-dasharray="4" />
        <line x1="${trendPad}" y1="${trendH/2}" x2="${trendW - trendPad}" y2="${trendH/2}" stroke="var(--border-color)" stroke-dasharray="4" />
        <line x1="${trendPad}" y1="${trendH - trendPad}" x2="${trendW - trendPad}" y2="${trendH - trendPad}" stroke="var(--border-color)" />
        
        ${chartBars}
      </svg>
    `;

    // Leaderboard table
    const leaderboardBody = document.getElementById('inc-leaderboard-body');
    leaderboardBody.innerHTML = '';
    
    inc.leaderboard.forEach(emp => {
      const trendIcon = emp.trend === 'up' ? 'trending-up' : (emp.trend === 'down' ? 'trending-down' : 'minus');
      const trendColor = emp.trend === 'up' ? 'var(--success)' : (emp.trend === 'down' ? 'var(--danger)' : 'var(--text-light)');
      
      let badge = 'badge-success';
      if (emp.status === 'ON TRACK') badge = 'badge-info';
      
      leaderboardBody.innerHTML += `
        <tr>
          <td><div class="leaderboard-rank">${emp.rank}</div></td>
          <td>
            <div style="font-weight:600; color:#0f172a;">${emp.name}</div>
            <div style="font-size:0.75rem; color:var(--text-light);">${emp.team}</div>
          </td>
          <td>
            <div style="display:flex; align-items:center; gap:8px;">
              <strong style="font-size:0.85rem;">${emp.score}</strong>
              <i data-lucide="${trendIcon}" style="width:14px; height:14px; color:${trendColor};"></i>
            </div>
          </td>
          <td><strong style="color:var(--success); font-size:0.85rem;">₹${emp.incentive.toLocaleString('en-IN')}</strong></td>
          <td><span class="badge ${badge}">${emp.status}</span></td>
        </tr>
      `;
    });

    // Donut Tier Distribution
    const donutBox = document.getElementById('tier-chart-box');
    const donutLegend = document.getElementById('tier-chart-legend');
    donutBox.innerHTML = '';
    donutLegend.innerHTML = '';
    
    const tierColors = ['var(--accent-blue)', 'var(--success)', 'var(--warning)', 'var(--text-light)'];
    const totalStaff = inc.tiers.reduce((s, t) => s + t.count, 0);
    
    const size = 140;
    const r = 50;
    const cx = size / 2;
    const cy = size / 2;
    const circ = 2 * Math.PI * r;
    
    let currentOffset = 0;
    let paths = '';
    
    inc.tiers.forEach((t, idx) => {
      const pct = t.count / totalStaff;
      const strokeVal = pct * circ;
      const dashArray = `${strokeVal} ${circ - strokeVal}`;
      const angle = (currentOffset / totalStaff) * 360;
      const color = tierColors[idx];
      
      paths += `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" 
          stroke-width="14" stroke-dasharray="${dashArray}" 
          transform="rotate(${angle - 90} ${cx} ${cy})" stroke-linecap="round" />
      `;
      currentOffset += t.count;
      
      donutLegend.innerHTML += `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="display:flex; align-items:center; gap:8px;">
            <span style="width:10px; height:10px; border-radius:2px; background-color:${color};"></span>
            <span style="color:var(--text-muted); font-size:0.75rem;">${t.title}</span>
          </span>
          <strong style="font-size:0.75rem;">${t.count} Staff</strong>
        </div>
      `;
    });
    
    donutBox.innerHTML = `
      <svg width="${size}" height="${size}">
        ${paths}
        <circle cx="${cx}" cy="${cy}" r="38" fill="#fff" />
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="18" font-family="'Outfit'" font-weight="800" fill="var(--text-primary)">${totalStaff}</text>
        <text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="8" font-weight="700" fill="var(--text-light)">Active Staff</text>
      </svg>
    `;

    // Tasks list
    const tasksBox = document.getElementById('inc-performance-tasks-box');
    tasksBox.innerHTML = '';
    inc.tasks.forEach(t => {
      tasksBox.innerHTML += `
        <div style="border: 1px solid var(--border-color); padding: 12px; border-radius: var(--radius-sm); border-left: 4px solid var(--accent-gold);">
          <div style="font-size:0.8rem; font-weight:600; color:#0f172a;">${t.title}</div>
          <div style="font-size:0.7rem; color:var(--text-muted); margin-top:4px;">${t.info}</div>
        </div>
      `;
    });

    lucide.createIcons();
  }

  // --- Reports & Advanced Analytics ---
  renderReportsPage() {
    // Line Trend SVG Charts (Actual vs Target)
    const chartBox = document.getElementById('rep-productivity-chart-box');
    chartBox.innerHTML = '';
    
    const w = 500;
    const h = 200;
    const pad = 30;
    const step = (w - 2 * pad) / 4; // 5 weeks (Week 1 to 5)
    
    const actualPoints = [65, 75, 70, 95, 82]; // out of 100
    const targetPoints = [68, 70, 78, 92, 85];
    
    const ptsAct = actualPoints.map((val, idx) => {
      return { x: pad + idx * step, y: h - pad - (val/100 * (h - 2 * pad)) };
    });
    
    const ptsTarg = targetPoints.map((val, idx) => {
      return { x: pad + idx * step, y: h - pad - (val/100 * (h - 2 * pad)) };
    });
    
    let pathAct = `M ${ptsAct[0].x} ${ptsAct[0].y}`;
    let pathTarg = `M ${ptsTarg[0].x} ${ptsTarg[0].y}`;
    for (let i = 0; i < 4; i++) {
      const cpX1 = ptsAct[i].x + step/2;
      const cpY1 = ptsAct[i].y;
      const cpX2 = ptsAct[i+1].x - step/2;
      const cpY2 = ptsAct[i+1].y;
      pathAct += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${ptsAct[i+1].x} ${ptsAct[i+1].y}`;
      
      const cpX1t = ptsTarg[i].x + step/2;
      const cpY1t = ptsTarg[i].y;
      const cpX2t = ptsTarg[i+1].x - step/2;
      const cpY2t = ptsTarg[i+1].y;
      pathTarg += ` C ${cpX1t} ${cpY1t}, ${cpX2t} ${cpY2t}, ${ptsTarg[i+1].x} ${ptsTarg[i+1].y}`;
    }

    const areaAct = `${pathAct} L ${ptsAct[ptsAct.length-1].x} ${h-pad} L ${ptsAct[0].x} ${h-pad} Z`;
    
    let gridLines = '';
    for (let i = 0; i <= 3; i++) {
      const y = pad + ((h - 2 * pad)/3) * i;
      gridLines += `<line x1="${pad}" y1="${y}" x2="${w - pad}" y2="${y}" stroke="var(--border-color)" stroke-dasharray="2" />`;
    }
    
    let xLabels = '';
    for (let i = 0; i < 5; i++) {
      xLabels += `<text x="${pad + i * step}" y="${h - pad + 16}" fill="var(--text-light)" font-size="9" text-anchor="middle">Week ${i+1}</text>`;
    }

    chartBox.innerHTML = `
      <svg width="100%" height="${h}" viewBox="0 0 ${w} ${h}">
        <defs>
          <linearGradient id="repGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent-gold)" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="var(--accent-gold)" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        ${gridLines}
        <path d="${areaAct}" fill="url(#repGrad)" />
        <path d="${pathTarg}" fill="none" stroke="var(--accent-blue)" stroke-width="2.5" stroke-dasharray="5 5" />
        <path d="${pathAct}" fill="none" stroke="var(--accent-gold)" stroke-width="3" />
        ${xLabels}
      </svg>
    `;

    // Workload category distribution Ring
    const workloadBox = document.getElementById('rep-workload-chart-box');
    const workloadLegend = document.getElementById('rep-workload-legend');
    workloadBox.innerHTML = '';
    workloadLegend.innerHTML = '';
    
    const workloads = [
      { name: 'GST Returns', pct: 45, color: 'var(--accent-gold)' },
      { name: 'MCA Audit', pct: 35, color: 'var(--accent-blue)' },
      { name: 'Consulting', pct: 20, color: 'var(--text-light)' }
    ];
    
    const r = 50;
    const circ = 2 * Math.PI * r;
    let currentOffset = 0;
    let paths = '';
    
    workloads.forEach(wl => {
      const strokeVal = (wl.pct / 100) * circ;
      const dashArray = `${strokeVal} ${circ - strokeVal}`;
      const angle = (currentOffset / 100) * 360;
      
      paths += `
        <circle cx="70" cy="70" r="${r}" fill="none" stroke="${wl.color}" 
          stroke-width="12" stroke-dasharray="${dashArray}" 
          transform="rotate(${angle - 90} 70 70)" stroke-linecap="round" />
      `;
      currentOffset += wl.pct;
      
      workloadLegend.innerHTML += `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="display:flex; align-items:center; gap:8px;">
            <span style="width:10px; height:10px; border-radius:2px; background-color:${wl.color};"></span>
            <span style="color:var(--text-muted); font-size:0.75rem;">${wl.name}</span>
          </span>
          <strong style="font-size:0.75rem;">${wl.pct}%</strong>
        </div>
      `;
    });

    workloadBox.innerHTML = `
      <svg width="140" height="140" viewBox="0 0 140 140">
        ${paths}
        <circle cx="70" cy="70" r="38" fill="#fff" />
        <text x="70" y="66" text-anchor="middle" font-size="16" font-family="'Outfit'" font-weight="800" fill="var(--text-primary)">12</text>
        <text x="70" y="80" text-anchor="middle" font-size="7" font-weight="700" fill="var(--text-light)" letter-spacing="0.5">KEY CLIENTS</text>
      </svg>
    `;

    // Employee Efficiency Score Bar Chart
    const efficiencyBox = document.getElementById('rep-efficiency-chart-box');
    efficiencyBox.innerHTML = '';
    
    const effW = 600;
    const effH = 260;
    const effPad = 40;
    
    const employees = ['Rahul S.', 'Anita P.', 'Vikram K.', 'Sneha M.', 'Arjun V.', 'Pooja D.', 'Kiran G.', 'Meera R.'];
    const scores = [85, 92, 78, 88, 70, 95, 80, 89];
    
    const barSpacing = (effW - 2 * effPad) / employees.length;
    const barWidth = 28;
    
    let bars = '';
    employees.forEach((name, idx) => {
      const score = scores[idx];
      const hVal = (score / 100) * (effH - 2 * effPad);
      const x = effPad + idx * barSpacing + (barSpacing - barWidth)/2;
      const y = effH - effPad - hVal;
      
      const isAltColor = idx === 1 || idx === 5; // Anita P and Pooja D (mocked peach colors matching PDF)
      const color = isAltColor ? '#ffedd5' : '#dbeafe';
      const textCol = isAltColor ? '#ea580c' : 'var(--accent-blue)';
      
      bars += `
        <rect x="${x}" y="${y}" width="${barWidth}" height="${hVal}" fill="${color}" rx="4" />
        <text x="${x + barWidth/2}" y="${y - 8}" text-anchor="middle" fill="${textCol}" font-size="9" font-weight="700">${score}%</text>
        <text x="${x + barWidth/2}" y="${effH - effPad + 16}" text-anchor="middle" fill="var(--text-muted)" font-size="9" font-weight="500">${name}</text>
      `;
    });

    efficiencyBox.innerHTML = `
      <svg width="100%" height="100%" viewBox="0 0 ${effW} ${effH}" preserveAspectRatio="xMidYMid meet">
        <line x1="${effPad}" y1="${effH - effPad}" x2="${effW - effPad}" y2="${effH - effPad}" stroke="var(--border-color)" />
        ${bars}
      </svg>
    `;

    // Alerts
    const alertsBox = document.getElementById('rep-alerts-container');
    alertsBox.innerHTML = '';
    this.db.reports.alerts.forEach(al => {
      alertsBox.innerHTML += `
        <div class="activity-item" style="border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding:12px; margin-bottom: 8px;">
          <div class="activity-icon delete" style="display:flex; align-items:center; justify-content:center; color:#fff;">
            <i data-lucide="alert-triangle" style="width:11px; height:11px;"></i>
          </div>
          <div class="activity-details">
            <div style="font-size:0.8rem; font-weight:600; color:#0f172a;">${al.title} <span style="font-weight:400; color:var(--text-light); float:right;">${al.time}</span></div>
            <p style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">${al.desc}</p>
          </div>
        </div>
      `;
    });
    lucide.createIcons();
  }

  handleGlobalSearch() {
    if (!this.searchQuery) {
      this.renderAll();
      return;
    }
    
    // Switch to dashboard and filter list inputs
    if (this.currentTab === 'clients') {
      this.renderClients(this.searchQuery);
    } else if (this.currentTab === 'employees') {
      this.renderEmployees(this.searchQuery);
    } else if (this.currentTab === 'taskboard') {
      this.renderTasks(this.searchQuery);
    } else {
      // General dashboard metrics search
      this.renderClients(this.searchQuery);
      this.renderEmployees(this.searchQuery);
      this.renderTasks(this.searchQuery);
    }
  }
}

// Instantiate global app logic controller
let app;
window.addEventListener('DOMContentLoaded', () => {
  app = new AppController();
  
  // Set default initial state for mock dashboard load
  app.loadUserData();
  app.renderAll();
});
