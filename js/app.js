// ═══════════════════════════════════════════════
//  FINANCIAL CRIME TRACKER — Core JS Engine
// ═══════════════════════════════════════════════

// ── Mock Data ──────────────────────────────────
const ACCOUNTS = [
  { id: 'ACC001', name: 'Rajiv Malhotra',    bank: 'SBI',     balance: 12400,  risk: 'high',   phone: '9876543210', ip: '103.21.58.14',  email: 'r.malhotra@tempmail.com', device: 'iPhone 14', logins: ['Chennai','Mumbai','Berlin'] },
  { id: 'ACC002', name: 'Priya Nair',        bank: 'HDFC',    balance: 830000, risk: 'high',   phone: '9876543210', ip: '103.21.58.14',  email: 'priya.n@xmail.io',        device: 'Samsung S22', logins: ['Chennai','Dubai'] },
  { id: 'ACC003', name: 'Shell Corp A',      bank: 'Axis',    balance: 290000, risk: 'high',   phone: '8800112233', ip: '45.88.21.99',   email: 'admin@shellcorpa.biz',    device: 'Unknown', logins: ['VPN','TOR'] },
  { id: 'ACC004', name: 'Deepak Verma',      bank: 'PNB',     balance: 45000,  risk: 'medium', phone: '9900223344', ip: '49.37.211.8',   email: 'd.verma@gmail.com',       device: 'Redmi Note 11', logins: ['Delhi'] },
  { id: 'ACC005', name: 'Sunita Kapoor',     bank: 'Kotak',   balance: 520000, risk: 'high',   phone: '8800112233', ip: '45.88.21.99',   email: 'sunita.k@proton.me',      device: 'MacBook Pro', logins: ['Mumbai','Singapore'] },
  { id: 'ACC006', name: 'Ravi Logistics Ltd',bank: 'ICICI',   balance: 1200000,risk: 'high',   phone: '7700334455', ip: '92.118.160.44', email: 'info@ravilogistics.co',   device: 'Windows PC', logins: ['Hyderabad','Dubai','London'] },
  { id: 'ACC007', name: 'Meena Iyer',        bank: 'SBI',     balance: 9800,   risk: 'low',    phone: '9800556677', ip: '49.37.211.8',   email: 'meena.iyer@yahoo.com',    device: 'Redmi Note 11', logins: ['Chennai'] },
  { id: 'ACC008', name: 'Foreign Acc G',     bank: 'UAE NBD', balance: 4500000,risk: 'high',   phone: '+9712345678',ip: '5.101.219.12',  email: 'g.offshore@uae.ae',       device: 'Unknown', logins: ['Dubai','Cayman'] },
  { id: 'ACC009', name: 'Arjun Shetty',      bank: 'Canara',  balance: 71000,  risk: 'medium', phone: '9700445566', ip: '103.21.58.14',  email: 'arjun.s@email.com',       device: 'OnePlus 10', logins: ['Bangalore'] },
  { id: 'ACC010', name: 'Phantom Traders',   bank: 'YES',     balance: 680000, risk: 'high',   phone: '7700334455', ip: '92.118.160.44', email: 'ops@phantomtraders.net',  device: 'Kali Linux', logins: ['TOR','VPN'] },
];

const TRANSACTIONS = [
  { id: 'TXN001', from: 'ACC001', to: 'ACC002', amount: 950000,  time: '2024-03-12 09:14', method: 'NEFT', flag: 'rapid' },
  { id: 'TXN002', from: 'ACC002', to: 'ACC003', amount: 880000,  time: '2024-03-12 09:22', method: 'RTGS', flag: 'rapid' },
  { id: 'TXN003', from: 'ACC003', to: 'ACC005', amount: 290000,  time: '2024-03-12 10:05', method: 'IMPS', flag: 'split' },
  { id: 'TXN004', from: 'ACC003', to: 'ACC006', amount: 540000,  time: '2024-03-12 10:06', method: 'IMPS', flag: 'split' },
  { id: 'TXN005', from: 'ACC005', to: 'ACC008', amount: 280000,  time: '2024-03-12 14:30', method: 'Wire', flag: 'foreign' },
  { id: 'TXN006', from: 'ACC006', to: 'ACC008', amount: 510000,  time: '2024-03-12 14:45', method: 'Wire', flag: 'foreign' },
  { id: 'TXN007', from: 'ACC004', to: 'ACC007', amount: 38000,   time: '2024-03-13 11:20', method: 'UPI',  flag: null },
  { id: 'TXN008', from: 'ACC007', to: 'ACC001', amount: 35000,   time: '2024-03-13 11:45', method: 'UPI',  flag: 'circular' },
  { id: 'TXN009', from: 'ACC009', to: 'ACC003', amount: 120000,  time: '2024-03-14 08:00', method: 'NEFT', flag: null },
  { id: 'TXN010', from: 'ACC010', to: 'ACC008', amount: 670000,  time: '2024-03-14 15:10', method: 'Wire', flag: 'foreign' },
  { id: 'TXN011', from: 'ACC002', to: 'ACC010', amount: 150000,  time: '2024-03-15 09:00', method: 'RTGS', flag: 'rapid' },
  { id: 'TXN012', from: 'ACC001', to: 'ACC009', amount: 45000,   time: '2024-03-15 10:30', method: 'UPI',  flag: null },
];

const CASES = [
  { id: 'CASE-2024-001', title: 'Operation Shell Storm',  accounts: ['ACC001','ACC002','ACC003','ACC005','ACC008'], status: 'active', type: 'Money Laundering', amount: 2800000, sharedPhone: '9876543210', sharedIP: '103.21.58.14' },
  { id: 'CASE-2024-002', title: 'Phantom Trade Network',  accounts: ['ACC006','ACC010','ACC008'],                  status: 'active', type: 'Hawala + Fraud',   amount: 1720000, sharedPhone: '7700334455', sharedIP: '92.118.160.44' },
  { id: 'CASE-2024-003', title: 'Smurf Ring Alpha',       accounts: ['ACC004','ACC007','ACC001'],                  status: 'closed', type: 'Smurfing',          amount: 73000,   sharedPhone: null,         sharedIP: '49.37.211.8' },
];

const PATTERNS = [
  { type: 'Rapid Transfer Chain',    severity: 'critical', accounts: ['ACC001','ACC002','ACC003'], desc: 'Money moved through 3 accounts in under 8 minutes. Total: ₹8.8L. Pattern consistent with layering.', time: '2024-03-12 09:14–09:22' },
  { type: 'Smurfing / Splitting',    severity: 'critical', accounts: ['ACC003','ACC005','ACC006'], desc: 'Single account split ₹8.3L into 2 accounts within 1 minute to stay under reporting thresholds.', time: '2024-03-12 10:05' },
  { type: 'Circular Transaction',    severity: 'warning',  accounts: ['ACC001','ACC007','ACC004'], desc: 'Funds returned to origin account (ACC001) via 2 hops. Classic circular wash pattern detected.', time: '2024-03-13 11:20–11:45' },
  { type: 'Foreign Wire Clustering', severity: 'critical', accounts: ['ACC005','ACC006','ACC010'], desc: '3 accounts sent a combined ₹14.6L to same offshore account (UAE) within 24 hours.', time: '2024-03-12–14' },
  { type: 'Dormant Account Surge',   severity: 'warning',  accounts: ['ACC007'],                  desc: 'Account ACC007 was inactive for 14 months. Suddenly activated with 3 transactions in 25 min.', time: '2024-03-13 11:20' },
  { type: 'Impossible Travel',       severity: 'critical', accounts: ['ACC001'],                  desc: 'Login from Chennai at 09:14, then Berlin at 09:45. Physical travel impossible — account compromise suspected.', time: '2024-03-12 09:14/09:45' },
  { type: 'TOR/VPN Access',          severity: 'critical', accounts: ['ACC003','ACC010'],         desc: 'Both accounts accessed exclusively through TOR exit nodes and commercial VPNs. Identity obfuscation.', time: 'Ongoing' },
  { type: 'Shared Device Fraud Ring',severity: 'warning',  accounts: ['ACC004','ACC007'],         desc: 'Both accounts logged in from identical device fingerprint (Redmi Note 11, IMEI match). Likely same operator.', time: '2024-03-13' },
];

// ── Navigation ──────────────────────────────────
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.getElementById('nav-' + page).classList.add('active');
  document.querySelector('.page-title').textContent = {
    dashboard: 'DASHBOARD — OVERVIEW',
    transactions: 'TRANSACTION SEARCH',
    cases: 'CASE LINKING',
    alerts: 'SUSPICIOUS PATTERNS'
  }[page];
  if (page === 'dashboard') drawSpiderMap();
  if (page === 'cases') drawCaseGraph();
}

// ── Clock ──────────────────────────────────────
function updateClock() {
  const now = new Date();
  const el = document.getElementById('clock');
  if (el) el.textContent = now.toLocaleTimeString('en-IN', { hour12: false }) + ' IST';
}
setInterval(updateClock, 1000);
updateClock();

// ── Tooltip ────────────────────────────────────
const tooltip = document.getElementById('tooltip');
function showTooltip(html, x, y) {
  tooltip.innerHTML = html;
  tooltip.style.display = 'block';
  tooltip.style.left = (x + 14) + 'px';
  tooltip.style.top  = (y + 14) + 'px';
}
function hideTooltip() { tooltip.style.display = 'none'; }

// ═══════════════════════════════════════════════
//  SPIDER MAP (Dashboard)
// ═══════════════════════════════════════════════
let spiderNodes = [], spiderEdges = [], animFrame;

function buildSpiderData() {
  const centerAcc = ACCOUNTS.find(a => a.id === 'ACC001');
  const connectedIds = new Set();
  TRANSACTIONS.forEach(t => {
    if (t.from === 'ACC001' || t.to === 'ACC001') { connectedIds.add(t.from); connectedIds.add(t.to); }
  });
  TRANSACTIONS.forEach(t => {
    if (connectedIds.has(t.from) || connectedIds.has(t.to)) { connectedIds.add(t.from); connectedIds.add(t.to); }
  });

  const canvas = document.getElementById('spiderCanvas');
  if (!canvas) return;
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;

  const accList = ACCOUNTS.filter(a => connectedIds.has(a.id));
  spiderNodes = accList.map((acc, i) => {
    const isCentre = acc.id === 'ACC001';
    let x, y;
    if (isCentre) { x = cx; y = cy; }
    else {
      const angle = (i / (accList.length - 1)) * Math.PI * 2;
      const r = 160 + Math.random() * 60;
      x = cx + Math.cos(angle) * r;
      y = cy + Math.sin(angle) * r;
    }
    return { ...acc, x, y, vx: 0, vy: 0, r: isCentre ? 22 : 14, centre: isCentre };
  });

  spiderEdges = TRANSACTIONS.filter(t => connectedIds.has(t.from) && connectedIds.has(t.to)).map(t => ({
    ...t,
    fromNode: spiderNodes.find(n => n.id === t.from),
    toNode:   spiderNodes.find(n => n.id === t.to),
    progress: Math.random(),
  }));
}

function riskColor(risk) {
  return risk === 'high' ? '#ff3366' : risk === 'medium' ? '#ffd700' : '#00ff88';
}

function drawSpiderMap() {
  const canvas = document.getElementById('spiderCanvas');
  if (!canvas) return;
  canvas.width  = canvas.offsetWidth || 600;
  canvas.height = canvas.offsetHeight || 420;
  buildSpiderData();
  cancelAnimationFrame(animFrame);
  animateSpider();

  canvas.onmousemove = (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    let hit = spiderNodes.find(n => Math.hypot(n.x - mx, n.y - my) < n.r + 4);
    if (hit) {
      showTooltip(`<b>${hit.name}</b><br>${hit.id} · ${hit.bank}<br>Risk: ${hit.risk.toUpperCase()}<br>IP: ${hit.ip}<br>Phone: ${hit.phone}`, e.clientX, e.clientY);
      canvas.style.cursor = 'pointer';
    } else { hideTooltip(); canvas.style.cursor = 'default'; }
  };
  canvas.onmouseleave = hideTooltip;
}

function animateSpider() {
  const canvas = document.getElementById('spiderCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  // Edges
  spiderEdges.forEach(edge => {
    if (!edge.fromNode || !edge.toNode) return;
    const { x: x1, y: y1 } = edge.fromNode;
    const { x: x2, y: y2 } = edge.toNode;
    const color = edge.flag === 'rapid' ? '#ff3366' : edge.flag === 'foreign' ? '#ffd700' : edge.flag === 'circular' ? '#ff8c00' : '#00f5ff';

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color + '44';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Animated dot
    edge.progress = (edge.progress + 0.004) % 1;
    const px = x1 + (x2 - x1) * edge.progress;
    const py = y1 + (y2 - y1) * edge.progress;
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Arrow
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const ax = x2 - Math.cos(angle) * 18, ay = y2 - Math.sin(angle) * 18;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax - 8 * Math.cos(angle - 0.4), ay - 8 * Math.sin(angle - 0.4));
    ctx.lineTo(ax - 8 * Math.cos(angle + 0.4), ay - 8 * Math.sin(angle + 0.4));
    ctx.closePath();
    ctx.fillStyle = color + 'aa';
    ctx.fill();
  });

  // Nodes
  spiderNodes.forEach(node => {
    const color = riskColor(node.risk);
    // Glow ring
    const grad = ctx.createRadialGradient(node.x, node.y, node.r * 0.5, node.x, node.y, node.r * 2.5);
    grad.addColorStop(0, color + '33');
    grad.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Circle
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
    ctx.fillStyle = '#0a1a2e';
    ctx.strokeStyle = color;
    ctx.lineWidth = node.centre ? 3 : 2;
    ctx.shadowColor = color;
    ctx.shadowBlur = node.centre ? 20 : 10;
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Label
    ctx.fillStyle = '#e0f0ff';
    ctx.font = `${node.centre ? '11px' : '9px'} "Share Tech Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(node.id, node.x, node.y + node.r + 12);
    if (node.centre) {
      ctx.font = '10px "Share Tech Mono", monospace';
      ctx.fillStyle = color;
      ctx.fillText('⬤ ORIGIN', node.x, node.y + 4);
    }
  });

  animFrame = requestAnimationFrame(animateSpider);
}

// ═══════════════════════════════════════════════
//  CASE GRAPH
// ═══════════════════════════════════════════════
function drawCaseGraph() {
  const canvas = document.getElementById('caseGraphCanvas');
  if (!canvas) return;
  canvas.width = canvas.offsetWidth || 600;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  const caseNodes = CASES.map((c, i) => ({
    ...c, x: 80 + i * (W - 160) / (CASES.length - 1), y: H / 2,
    r: 28, color: c.status === 'active' ? '#ff3366' : '#00ff88'
  }));

  // Shared links
  const links = [];
  for (let i = 0; i < CASES.length; i++) {
    for (let j = i + 1; j < CASES.length; j++) {
      const shared = [];
      const ci = CASES[i], cj = CASES[j];
      if (ci.sharedPhone && ci.sharedPhone === cj.sharedPhone) shared.push('📞 Phone: ' + ci.sharedPhone);
      if (ci.sharedIP   && ci.sharedIP   === cj.sharedIP)    shared.push('🌐 IP: ' + ci.sharedIP);
      const sharedAcc = ci.accounts.filter(a => cj.accounts.includes(a));
      if (sharedAcc.length) shared.push('🏦 Account: ' + sharedAcc.join(', '));
      if (shared.length) links.push({ from: caseNodes[i], to: caseNodes[j], shared });
    }
  }

  ctx.clearRect(0, 0, W, H);

  links.forEach(link => {
    ctx.beginPath();
    ctx.moveTo(link.from.x, link.from.y);
    ctx.lineTo(link.to.x,   link.to.y);
    ctx.strokeStyle = '#ffd70066';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    const mx = (link.from.x + link.to.x) / 2;
    const my = (link.from.y + link.to.y) / 2 - 18;
    ctx.fillStyle = '#ffd700';
    ctx.font = '10px "Share Tech Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LINKED', mx, my);
  });

  caseNodes.forEach(cn => {
    const grad = ctx.createRadialGradient(cn.x, cn.y, 0, cn.x, cn.y, cn.r * 2.5);
    grad.addColorStop(0, cn.color + '44');
    grad.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(cn.x, cn.y, cn.r * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cn.x, cn.y, cn.r, 0, Math.PI * 2);
    ctx.fillStyle = '#0a1a2e';
    ctx.strokeStyle = cn.color;
    ctx.lineWidth = 2.5;
    ctx.shadowColor = cn.color;
    ctx.shadowBlur = 16;
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#e0f0ff';
    ctx.font = 'bold 10px "Share Tech Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(cn.id.split('-')[2], cn.x, cn.y + 4);
    ctx.font = '9px "Rajdhani", sans-serif';
    ctx.fillStyle = '#7a9ab8';
    ctx.fillText(cn.title.substring(0, 16) + '…', cn.x, cn.y + cn.r + 14);
    ctx.fillStyle = cn.color;
    ctx.fillText(cn.status.toUpperCase(), cn.x, cn.y + cn.r + 26);
  });

  canvas.onmousemove = (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const hit = caseNodes.find(n => Math.hypot(n.x - mx, n.y - my) < n.r + 4);
    if (hit) {
      showTooltip(`<b>${hit.title}</b><br>${hit.id}<br>Type: ${hit.type}<br>Amount: ₹${(hit.amount/100000).toFixed(1)}L<br>Accounts: ${hit.accounts.length}`, e.clientX, e.clientY);
    } else { hideTooltip(); }
  };
  canvas.onmouseleave = hideTooltip;
}

// ═══════════════════════════════════════════════
//  TRANSACTION SEARCH
// ═══════════════════════════════════════════════
function renderTransactions(list) {
  const tbody = document.getElementById('txn-tbody');
  if (!tbody) return;
  tbody.innerHTML = list.map(t => {
    const fromAcc = ACCOUNTS.find(a => a.id === t.from);
    const toAcc   = ACCOUNTS.find(a => a.id === t.to);
    const flagBadge = t.flag ? `<span class="badge high">${t.flag}</span>` : '<span class="badge low">NORMAL</span>';
    return `<tr>
      <td class="mono">${t.id}</td>
      <td><span class="mono">${t.from}</span><br><small style="color:var(--text-dim)">${fromAcc?.name || ''}</small></td>
      <td><span class="mono">${t.to}</span><br><small style="color:var(--text-dim)">${toAcc?.name || ''}</small></td>
      <td style="color:var(--accent-cyan);font-family:'Orbitron',monospace;font-size:12px">₹${t.amount.toLocaleString('en-IN')}</td>
      <td><span class="badge medium">${t.method}</span></td>
      <td class="mono" style="color:var(--text-dim);font-size:10px">${t.time}</td>
      <td>${flagBadge}</td>
    </tr>`;
  }).join('');
}

function searchTransactions() {
  const q     = document.getElementById('search-q').value.toLowerCase();
  const flag  = document.getElementById('filter-flag').value;
  const method= document.getElementById('filter-method').value;
  let list = TRANSACTIONS;
  if (q) {
    list = list.filter(t =>
      t.from.toLowerCase().includes(q) || t.to.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q) ||
      ACCOUNTS.find(a => a.id === t.from)?.name.toLowerCase().includes(q) ||
      ACCOUNTS.find(a => a.id === t.to)?.name.toLowerCase().includes(q) ||
      ACCOUNTS.find(a => a.id === t.from)?.phone.includes(q) ||
      ACCOUNTS.find(a => a.id === t.to)?.ip.includes(q)
    );
  }
  if (flag)   list = list.filter(t => t.flag === flag);
  if (method) list = list.filter(t => t.method === method);
  renderTransactions(list);
  document.getElementById('result-count').textContent = list.length + ' records';
}

function initTransactions() {
  renderTransactions(TRANSACTIONS);
}

// ═══════════════════════════════════════════════
//  CASES PAGE
// ═══════════════════════════════════════════════
function renderCaseList() {
  const el = document.getElementById('case-list');
  if (!el) return;
  el.innerHTML = CASES.map(c => `
    <div class="pattern-card ${c.status === 'active' ? 'critical' : ''}" style="margin-bottom:12px;cursor:pointer" onclick="selectCase('${c.id}')">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
        <span class="badge ${c.status === 'active' ? 'high' : 'low'}">${c.status.toUpperCase()}</span>
        <span style="font-family:'Orbitron',monospace;font-size:12px;color:var(--text-primary)">${c.title}</span>
        <span class="case-tag active" style="margin-left:auto">${c.id}</span>
      </div>
      <div style="font-size:12px;color:var(--text-secondary)">${c.type} · ${c.accounts.length} accounts · ₹${(c.amount/100000).toFixed(1)}L</div>
      <div class="pattern-accounts">${c.accounts.map(a => `<span class="acc-chip">${a}</span>`).join('')}</div>
    </div>
  `).join('');
}

function selectCase(id) {
  const c = CASES.find(x => x.id === id);
  if (!c) return;
  const el = document.getElementById('case-detail');
  const linked = CASES.filter(other => {
    if (other.id === id) return false;
    return (c.sharedPhone && other.sharedPhone === c.sharedPhone) ||
           (c.sharedIP && other.sharedIP === c.sharedIP) ||
           c.accounts.some(a => other.accounts.includes(a));
  });

  el.innerHTML = `
    <div class="card-header"><span class="card-title">📁 ${c.id}</span></div>
    <div class="card-body">
      <div style="font-family:'Orbitron',monospace;font-size:15px;color:var(--text-primary);margin-bottom:12px">${c.title}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
        <div><div class="filter-label">Type</div><div style="color:var(--accent-cyan)">${c.type}</div></div>
        <div><div class="filter-label">Status</div><div class="badge ${c.status==='active'?'high':'low'}">${c.status}</div></div>
        <div><div class="filter-label">Total Amount</div><div style="color:var(--risk-high);font-family:'Orbitron',monospace">₹${(c.amount/100000).toFixed(1)}L</div></div>
        <div><div class="filter-label">Accounts</div><div>${c.accounts.length} linked</div></div>
      </div>
      ${c.sharedPhone ? `<div style="margin-bottom:8px"><span class="filter-label">Shared Phone: </span><span class="case-tag linked">📞 ${c.sharedPhone}</span></div>` : ''}
      ${c.sharedIP ? `<div style="margin-bottom:8px"><span class="filter-label">Shared IP: </span><span class="case-tag linked">🌐 ${c.sharedIP}</span></div>` : ''}
      <div class="filter-label" style="margin-bottom:6px">Accounts</div>
      <div class="pattern-accounts">${c.accounts.map(a=>`<span class="acc-chip">${a}</span>`).join('')}</div>
      ${linked.length ? `
        <div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--border)">
          <div class="filter-label" style="margin-bottom:8px">⚠ LINKED TO OTHER CASES</div>
          ${linked.map(l=>`<div class="case-tag linked" style="display:inline-block;margin-bottom:4px">${l.id} · ${l.title}</div><br>`).join('')}
        </div>` : ''}
    </div>`;
}

// ═══════════════════════════════════════════════
//  ALERTS / PATTERNS
// ═══════════════════════════════════════════════
function renderAlerts() {
  const el = document.getElementById('alerts-list');
  if (!el) return;
  el.innerHTML = PATTERNS.map(p => `
    <div class="pattern-card ${p.severity}" onclick="showPatternDetail(this)" style="cursor:pointer">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
        <span class="badge ${p.severity === 'critical' ? 'high' : 'medium'}">${p.severity.toUpperCase()}</span>
        <div class="pattern-name">${p.type}</div>
        <span style="margin-left:auto;font-family:'Share Tech Mono',monospace;font-size:10px;color:var(--text-dim)">${p.time}</span>
      </div>
      <div class="pattern-desc">${p.desc}</div>
      <div class="pattern-accounts">${p.accounts.map(a=>`<span class="acc-chip">${a}</span>`).join('')}</div>
    </div>
  `).join('');
}

// ═══════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
  navigate('dashboard');
  initTransactions();
  renderCaseList();
  renderAlerts();
  selectCase('CASE-2024-001');
});

window.navigate = navigate;
window.searchTransactions = searchTransactions;
window.selectCase = selectCase;