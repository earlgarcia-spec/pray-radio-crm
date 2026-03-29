// ============================================================
// Pray Radio — Pastor CRM  |  app.js
// ============================================================

const STALE = 14;
const STORE_KEY = 'prayradio_crm_v2';
let nid = 100, editing = null, editingReq = null, viewing = null, sortCol = 'name', sortDir = 1, formSlots = [];
let formFresh = false;

// ── Fresh-content toggle ──────────────────────────────────────
function setFreshSwitch(val) {
  formFresh = !!val;
  const sw = document.getElementById('freshSwitch');
  if (sw) sw.classList.toggle('on', formFresh);
}
function toggleFresh() { setFreshSwitch(!formFresh); }

// ── Default data ──────────────────────────────────────────────
const DEF_PASTORS = [
  {id:1,  name:"Hope In The Night",         org:"Hope for the Heart",                        email:'',ae:'',status:"Active",  slots:["Mon-Fri 12:00am","Mon-Fri 1:00am","Mon-Fri 3:00am (awaiting confirmation)"],freq:'Weekly',lastContent:'2026-04-03',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:2,  name:"Tim Hatch",                 org:"Waters Church",                             email:'',ae:'',status:"Active",  slots:["Mon-Fri 1:30am"],                                                          freq:'Weekly',lastContent:'2024-07-24',freshWeekly:false,churnDate:"2024-07-01",churnReason:"",schedFlag:'',notes:"About to churn per schedule notes."},
  {id:3,  name:"Hope Talks",                org:"Hope for the Heart",                        email:'',ae:'',status:"Active",  slots:["Mon-Fri 2:00am","Sat 3:00pm"],                                            freq:'Weekly',lastContent:'2026-05-22',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:"Mon-Fri slot was added on 1/19/26"},
  {id:4,  name:"A. R. Bernard",             org:"A R Bernard Ministries",                   email:'',ae:'',status:"Active",  slots:["Mon-Fri 3:30am"],                                                          freq:'Weekly',lastContent:'2022-09-01',freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:5,  name:"Dr. Abidan Shah",           org:"Dr. Abidan Shah",                           email:'',ae:'',status:"Active",  slots:["Mon-Fri 4:00am"],                                                          freq:'Weekly',lastContent:'2026-03-11',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:6,  name:"Richard Ellis",             org:"Richard Ellis Talks",                       email:'',ae:'',status:"Active",  slots:["Mon-Fri 4:30am"],                                                          freq:'Weekly',lastContent:'2026-03-27',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:7,  name:"Mike Kai",                  org:"Pound for Pound with Mike Kai",             email:'',ae:'',status:"Active",  slots:["Mon-Fri 5:00am"],                                                          freq:'Weekly',lastContent:'2025-04-22',freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:8,  name:"Adam Mesa",                 org:"Abundant Living Family Church",             email:'',ae:'',status:"Active",  slots:["Mon-Fri 5:30am"],                                                          freq:'Weekly',lastContent:'2023-12-25',freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:9,  name:"Jim Daly",                  org:"Focus on the Family",                       email:'',ae:'',status:"Active",  slots:["Mon-Fri 6:00am","Mon-Fri 12:30pm","Sat 7:00am"],                          freq:'Weekly',lastContent:'2026-04-25',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:10, name:"Dr. Baruch Korman",         org:"Love Israel",                               email:'',ae:'',status:"Active",  slots:["Mon-Fri 6:30am","Mon-Fri 7:00pm"],                                        freq:'Weekly',lastContent:'2026-05-01',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:11, name:"Tony Evans",                org:"The Urban Alternative",                     email:'',ae:'',status:"Active",  slots:["Mon-Fri 7:00am","Mon-Fri 7:30pm"],                                        freq:'Weekly',lastContent:'2026-04-03',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:12, name:"Skip Heitzig",              org:"Connect with Skip",                         email:'',ae:'',status:"Active",  slots:["Mon-Fri 7:30am"],                                                          freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:13, name:"Jeff Schreve",              org:"From His Heart with Jeff Schreve",          email:'',ae:'',status:"Active",  slots:["Mon-Fri 8:30am"],                                                          freq:'Weekly',lastContent:'2026-03-31',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:14, name:"Dr. Ché Ahn",              org:"Dr. Ché Ahn",                               email:'',ae:'',status:"Active",  slots:["Mon-Fri 9:00am"],                                                          freq:'Weekly',lastContent:'2026-03-24',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:15, name:"Chip Ingram",               org:"Living on the Edge",                        email:'',ae:'',status:"Active",  slots:["Mon-Fri 9:30am"],                                                          freq:'Weekly',lastContent:'2026-03-31',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:16, name:"Billy Lambert",             org:"Getting to Know your Bible",                email:'',ae:'',status:"Active",  slots:["Mon-Fri 10:00am"],                                                         freq:'Weekly',lastContent:'2026-03-18',freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:17, name:"Hank and Brenda Kunneman",  org:"Hank and Brenda Kunneman",                  email:'',ae:'',status:"Active",  slots:["Mon-Thu 10:30am","Mon-Fri 6:30pm"],                                       freq:'Weekly',lastContent:'2026-04-23',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:18, name:"Matt and Anthony",          org:"Gamechangers",                              email:'',ae:'',status:"Active",  slots:["Fri 10:30am"],                                                             freq:'Weekly',lastContent:'2026-04-03',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:19, name:"Yael Eckstein",             org:"IFCJ",                                      email:'',ae:'',status:"Active",  slots:["Mon-Fri 1:30pm"],                                                          freq:'Weekly',lastContent:'2026-03-27',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:20, name:"Dr. Jeff Schwarzentraub",   org:"Brave Church",                              email:'',ae:'',status:"Active",  slots:["Mon-Fri 2:00pm"],                                                          freq:'Weekly',lastContent:'2026-03-18',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:21, name:"Jack Graham",               org:"Power Point Ministries",                    email:'',ae:'',status:"Active",  slots:["Mon-Fri 2:30pm","Mon-Fri 9:30pm","Mon-Fri 11:00pm"],                      freq:'Weekly',lastContent:'2026-03-31',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:22, name:"Michele Jackson",           org:"Michele Jackson",                           email:'',ae:'',status:"Active",  slots:["Mon-Fri 3:30pm"],                                                          freq:'Weekly',lastContent:'2025-12-15',freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:23, name:"Rachel Rodgers",            org:"The Rachel Rodgers Podcast",                email:'',ae:'',status:"Active",  slots:["Mon-Fri 5:00pm"],                                                          freq:'Weekly',lastContent:'2026-01-22',freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:24, name:"Dr. Ed Young",              org:"The Winning Walk with Dr Ed Young",         email:'',ae:'',status:"Active",  slots:["Mon-Fri 5:30pm"],                                                          freq:'Weekly',lastContent:'2024-09-30',freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:25, name:"Pastor Ed Young",           org:"Fellowship One with Pastor Ed Young",       email:'',ae:'',status:"Active",  slots:["Mon-Fri 6:00pm"],                                                          freq:'Weekly',lastContent:'2024-08-30',freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:26, name:"Rick Warren",               org:"Daily Hope",                                email:'',ae:'',status:"Active",  slots:["Mon-Fri 8:00pm"],                                                          freq:'Weekly',lastContent:'2026-03-31',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:27, name:"Jeff Vines",                org:"Today with Jeff Vines",                     email:'',ae:'',status:"Active",  slots:["Mon-Fri 8:30pm"],                                                          freq:'Weekly',lastContent:'2026-04-06',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:28, name:"Cross-Examined",            org:"Cross-Examined",                            email:'',ae:'',status:"Active",  slots:["Mon-Fri 9:00pm"],                                                          freq:'Weekly',lastContent:'2026-04-03',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:29, name:"Dr. Tom Tufts",             org:"REAL-COMM",                                 email:'',ae:'',status:"Active",  slots:["Sat 12:00am","Sat 3:30pm"],                                               freq:'Weekly',lastContent:'2026-03-21',freshWeekly:true, churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:30, name:"Chris Winans",              org:"Chris Winans",                              email:'',ae:'',status:"Active",  slots:["Sat 12:30am"],                                                             freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:31, name:"Dr. Mike Sherbino",         org:"Dr. Mike Sherbino",                         email:'',ae:'',status:"Active",  slots:["Sat 1:00am"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:"Flagged as double post/duplicate in schedule."},
  {id:32, name:"Matt & Tim",                org:"CC Podcasts",                               email:'',ae:'',status:"Active",  slots:["Sat 3:30am"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:33, name:"GEB America",               org:"GEB America",                               email:'',ae:'',status:"Active",  slots:["Sat 4:30am","Sat 5:00am"],                                                freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:34, name:"Nina & Michelle",           org:"Grace Grace",                               email:'',ae:'',status:"Active",  slots:["Sat 5:30am"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:35, name:"ICR",                       org:"ICR",                                       email:'',ae:'',status:"Active",  slots:["Sat 6:00am"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:36, name:"Pastor Chris Oyakhilome",   org:"Pastor Chris Oyakhilome",                   email:'',ae:'',status:"Active",  slots:["Sat 7:30am","Sat 10:00pm"],                                               freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:37, name:"Russell Gray",              org:"Russell Gray",                              email:'',ae:'',status:"Active",  slots:["Sat 8:00am"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:38, name:"Beth Jones",                org:"Beth Jones",                                email:'',ae:'',status:"Active",  slots:["Sat 8:30am","Sat 7:30pm"],                                                freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:39, name:"Dr. Nick Gatzke",           org:"A Better Word",                             email:'',ae:'',status:"Active",  slots:["Sat 9:00am"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:40, name:"Chris Mitchell",            org:"Chris Mitchell",                            email:'',ae:'',status:"Active",  slots:["Sat 9:30am"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:41, name:"Voice of the Martyrs",      org:"Voice of the Martyrs",                      email:'',ae:'',status:"Active",  slots:["Sat 10:00am"],                                                             freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:42, name:"theDove",                   org:"theDove",                                   email:'',ae:'',status:"Active",  slots:["Sat 10:30am"],                                                             freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:43, name:"Roy Edwards",               org:"Roy Edwards",                               email:'',ae:'',status:"Active",  slots:["Sat 11:00am"],                                                             freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:44, name:"Tony Perkins",              org:"Tony Perkins",                              email:'',ae:'',status:"Active",  slots:["Sat 11:30am"],                                                             freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:45, name:"Pastor Lorenzo Sewell",     org:"Pastor Lorenzo Sewell",                     email:'',ae:'',status:"Active",  slots:["Sat 12:00pm"],                                                             freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:46, name:"Love and Truth Network",    org:"Love and Truth Network",                    email:'',ae:'',status:"Active",  slots:["Sat 12:30pm","Sat 7:00pm"],                                               freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:47, name:"Andre Butler",              org:"Andre Butler",                              email:'',ae:'',status:"Active",  slots:["Sat 1:00pm"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:48, name:"Dr. Susan Michael",         org:"ICEJ",                                      email:'',ae:'',status:"Active",  slots:["Sat 1:30pm"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:49, name:"Colin Smith",               org:"Pastor Colin Smith",                        email:'',ae:'',status:"Active",  slots:["Sat 2:30pm"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:50, name:"Chad Roberts",              org:"Awakened Grace",                            email:'',ae:'',status:"Active",  slots:["Sat 5:30pm","Sat 8:30pm"],                                                freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:51, name:"Discovery Mountain",        org:"Discovery Mountain",                        email:'',ae:'',status:"Active",  slots:["Sat 6:00pm","Sat 9:30pm"],                                                freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""},
  {id:52, name:"Christians Engaged",        org:"Christians Engaged",                        email:'',ae:'',status:"Active",  slots:["Sat 6:30pm"],                                                              freq:'Weekly',lastContent:'',          freshWeekly:false,churnDate:"",churnReason:"",schedFlag:'',notes:""}
];

const DEF_REQUESTS = [
  {id:10,  pid:2,  ae:"Priya M.",  type:"Schedule change", date:"2026-03-18", newSlot:"Mon/Fri 5am", status:"Open",     details:"Moving to early morning slot due to international travel.",                                                         followUp:"Yes"},
  {id:11,  pid:5,  ae:"Priya M.",  type:"Content hold",    date:"2026-03-05", newSlot:"",            status:"Open",     details:"Hold new content pending contract renegotiation.",                                                                 followUp:"Yes"},
  {id:12,  pid:3,  ae:"Chris L.",  type:"Cancellation",    date:"2026-02-20", newSlot:"",            status:"Resolved", details:"Marked churned after 3 follow-ups with no response.",                                                             followUp:"No"},
  {id:129, pid:52, ae:"Aaron M",   type:"Schedule change", date:"2026-03-25", newSlot:"Sat 6:30pm",  status:"Resolved", details:"Move Christians Engaged to 6:30pm slot Saturday only to accommodate Pastor Colin Smith at 2:30pm",               followUp:"No"}
];

// ── Data layer ────────────────────────────────────────────────
let pastors = [], requests = [];

function loadData() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      pastors   = d.pastors   || DEF_PASTORS;
      requests  = d.requests  || DEF_REQUESTS;
      nid       = d.nid       || 100;
      return;
    }
  } catch(e) {}
  pastors  = JSON.parse(JSON.stringify(DEF_PASTORS));
  requests = JSON.parse(JSON.stringify(DEF_REQUESTS));
}

function saveData() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ pastors, requests, nid }));
    toast('Saved');
  } catch(e) {
    toast('Save failed');
  }
}

function exportData() {
  const b = new Blob([JSON.stringify({ pastors, requests }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b);
  a.download = 'PrayRadio_CRM_export.json';
  a.click();
  toast('Exported');
}

// ── Utilities ─────────────────────────────────────────────────
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

function staleDays(d) {
  if (!d) return 9999;
  return Math.round((Date.now() - new Date(d + 'T12:00:00')) / 86400000);
}

function flag(p) {
  if (p.status === 'Churned') return 'Churned';
  if (!p.lastContent) return 'No Date';
  if (staleDays(p.lastContent) >= STALE) return 'Stale';
  if (p.freshWeekly) return 'Fresh weekly';
  return 'OK';
}

function fmtD(d) {
  if (!d) return '—';
  return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function ago(d) {
  const n = staleDays(d);
  if (n === 9999) return '';
  if (n === 0)    return 'Today';
  if (n === 1)    return '1d ago';
  return n + 'd ago';
}

function ini(n) {
  return n.split(' ')
    .filter(w => !/^(Rev\.|Pastor|Bishop|Dr\.)$/.test(w))
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase() || n.slice(0, 2).toUpperCase();
}

function bc(v) {
  return {
    Active:         'b-active',
    Churned:        'b-churned',
    'On Hold':      'b-hold',
    OK:             'b-ok',
    'Fresh weekly': 'b-fresh',
    Stale:          'b-stale',
    'No Date':      'b-nodate',
    Rescheduled:    'b-rescheduled',
    Open:           'b-open',
    'In Progress':  'b-inprog',
    Resolved:       'b-resolved',
    Yes:            'b-yes',
    No:             'b-no'
  }[v] || '';
}

// ── Slot helpers ──────────────────────────────────────────────
function slotCellHTML(slots) {
  if (!slots || !slots.length) return '<span style="color:var(--text3)">—</span>';
  if (slots.length === 1)      return `<span class="slot-count">${slots[0]}</span>`;
  return `<span class="slot-count">${slots.length} slots</span>`;
}

function slotPillsHTML(slots) {
  if (!slots || !slots.length)
    return '<span style="color:var(--text3);font-size:12px">No slots assigned</span>';
  return slots.map(s => `<span class="slot-pill">${s}</span>`).join('');
}

// ── Render: stats ─────────────────────────────────────────────
function renderStats() {
  const active  = pastors.filter(p => p.status === 'Active').length;
  const churned = pastors.filter(p => p.status === 'Churned').length;
  const stale   = pastors.filter(p => p.status !== 'Churned' && staleDays(p.lastContent) >= STALE).length;
  const multi   = pastors.filter(p => p.slots && p.slots.length > 1).length;
  const fresh   = pastors.filter(p => p.freshWeekly && p.status !== 'Churned').length;

  document.getElementById('stats').innerHTML = `
    <div class="stat-card"><div class="stat-label">Total pastors</div><div class="stat-val">${pastors.length}</div></div>
    <div class="stat-card"><div class="stat-label">Active</div><div class="stat-val g">${active}</div></div>
    <div class="stat-card"><div class="stat-label">Fresh weekly</div><div class="stat-val" style="color:#0F6E56">${fresh}</div></div>
    <div class="stat-card"><div class="stat-label">Stale content</div><div class="stat-val a">${stale}</div></div>
    <div class="stat-card"><div class="stat-label">Churned</div><div class="stat-val r">${churned}</div></div>`;
}

// ── Render: roster ────────────────────────────────────────────
function renderRoster() {
  const q  = document.getElementById('q').value.toLowerCase();
  const fs = document.getElementById('fStatus').value;
  const ff = document.getElementById('fFlag').value;

  let rows = pastors.filter(p =>
    (!q  || p.name.toLowerCase().includes(q) || p.org.toLowerCase().includes(q) || (p.slots || []).some(s => s.toLowerCase().includes(q))) &&
    (!fs || p.status === fs) &&
    (!ff || flag(p) === ff)
  );

  rows.sort((a, b) => sortDir * (a[sortCol] || '').localeCompare(b[sortCol] || ''));

  document.getElementById('rosterEmpty').style.display = rows.length ? 'none' : '';
  document.getElementById('rosterBody').innerHTML = rows.map(p => `
    <tr class="dr" onclick="openDetail(${p.id})">
      <td><div class="name-cell"><div class="avi">${ini(p.name)}</div><span style="overflow:hidden;text-overflow:ellipsis">${p.name}</span></div></td>
      <td style="color:var(--text2);overflow:hidden;text-overflow:ellipsis">${p.org || '—'}</td>
      <td><span class="badge ${bc(p.status)}">${p.status}</span></td>
      <td>${slotCellHTML(p.slots)}</td>
      <td style="font-size:12px;color:var(--text2)">${p.lastContent ? ago(p.lastContent) : '—'}</td>
      <td><span class="badge ${bc(flag(p))}">${flag(p)}</span></td>
      <td style="font-size:12px;color:var(--text2)">${fmtD(p.churnDate)}</td>
    </tr>`).join('');

  document.querySelectorAll('th[id^="th-"]').forEach(th => {
    const col = th.id.replace('th-', '');
    th.classList.toggle('active', col === sortCol);
    const a = th.querySelector('.sa');
    if (a) a.textContent = col === sortCol ? (sortDir === 1 ? '↓' : '↑') : '↕';
  });
}

function sort(col) {
  sortCol === col ? sortDir *= -1 : (sortCol = col, sortDir = 1);
  renderRoster();
}

// ── Render: form slots ────────────────────────────────────────
function renderFormSlots() {
  document.getElementById('formSlotPills').innerHTML = formSlots.length
    ? formSlots.map((s, i) => `<span class="slot-pill">${s}<button class="rm" onclick="removeFormSlot(${i})">×</button></span>`).join('')
    : '<span style="color:var(--text3);font-size:12px">No slots yet — add one below</span>';
}

function addFormSlot() {
  const inp = document.getElementById('newSlotInput');
  const val = inp.value.trim();
  if (!val) return;
  if (formSlots.includes(val)) { toast('Already added'); return; }
  formSlots.push(val);
  inp.value = '';
  renderFormSlots();
}

function removeFormSlot(i) {
  formSlots.splice(i, 1);
  renderFormSlots();
}

// ── Render: AE requests ───────────────────────────────────────
function renderRequests() {
  const el = document.getElementById('reqList');
  if (!requests.length) { el.innerHTML = '<div class="empty">No requests logged yet.</div>'; return; }

  el.innerHTML = [...requests].sort((a, b) => b.date.localeCompare(a.date)).map(r => {
    const p = pastors.find(x => x.id === r.pid);
    return `<div class="log-card">
      <div class="log-top">
        <div><span style="font-weight:500">${r.type}</span><span style="color:var(--text2);margin-left:8px;font-size:12px">via ${r.ae || '—'}</span></div>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="badge ${bc(r.status)}">${r.status}</span>
          <button onclick="openEditReq(${r.id})" style="background:none;border:0.5px solid var(--border2);color:var(--text2);font-size:11px;cursor:pointer;padding:2px 8px;border-radius:4px;font-family:inherit">Edit</button>
          <button onclick="deleteRequest(${r.id})" style="background:none;border:none;color:var(--text3);font-size:16px;cursor:pointer;line-height:1;padding:0 2px;font-family:inherit" title="Delete request">×</button>
        </div>
      </div>
      <div style="margin:4px 0">${p ? p.name + ' · <span style="color:var(--text2)">' + p.org + '</span>' : 'Unknown'}</div>
      <div style="color:var(--text2);font-size:12px">${r.details}</div>
      ${r.newSlot ? `<div style="font-size:12px;margin-top:4px">New slot: <strong>${r.newSlot}</strong></div>` : ''}
      <div class="log-meta">
        <span style="font-size:11px;color:var(--text3)">${fmtD(r.date)}</span>
        <span class="badge ${bc(r.followUp)}" style="font-size:11px">Follow-up: ${r.followUp}</span>
      </div>
    </div>`;
  }).join('');
}

// ── Render: content alerts ────────────────────────────────────
function renderAlerts() {
  const el = document.getElementById('alertList');
  const stale = pastors
    .filter(p => p.status !== 'Churned' && staleDays(p.lastContent) >= STALE)
    .sort((a, b) => staleDays(b.lastContent) - staleDays(a.lastContent));

  if (!stale.length) { el.innerHTML = '<div class="empty">All active pastors are current.</div>'; return; }

  el.innerHTML = stale.map(p => `
    <div class="alert-card" onclick="openDetail(${p.id})">
      <div style="display:flex;align-items:center;gap:10px">
        <div class="avi">${ini(p.name)}</div>
        <div>
          <div style="font-weight:500">${p.name}</div>
          <div style="color:var(--text2);font-size:12px;margin-bottom:5px">${p.org} · AE: ${p.ae || '—'}</div>
          <div class="slot-pills">${slotPillsHTML(p.slots)}</div>
        </div>
      </div>
      <div style="text-align:right;flex-shrink:0;margin-left:12px">
        <span class="badge b-stale">${staleDays(p.lastContent)}d since upload</span>
        <div style="font-size:11px;color:var(--text3);margin-top:4px">Last: ${fmtD(p.lastContent)}</div>
      </div>
    </div>`).join('');
}

// ── Navigation ────────────────────────────────────────────────
function nav(pane, btn) {
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  ['Roster', 'Requests', 'Alerts'].forEach(n => document.getElementById('pane' + n).style.display = 'none');
  document.getElementById('pane' + pane.charAt(0).toUpperCase() + pane.slice(1)).style.display = '';
  if (pane === 'requests') renderRequests();
  if (pane === 'alerts')   renderAlerts();
}

// ── Pastor form helpers ───────────────────────────────────────
function clearForm() {
  ['fn', 'fo', 'fe', 'fae', 'flc', 'fcd', 'fno', 'newSlotInput'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('fs').value   = 'Active';
  document.getElementById('fff').value  = 'Weekly';
  document.getElementById('fcr').value  = '';
  document.getElementById('fsf').value  = '';
  formSlots = [];
  renderFormSlots();
  setFreshSwitch(false);
}

function openAdd() {
  editing = null;
  clearForm();
  document.getElementById('addTitle').textContent   = 'Add pastor';
  document.getElementById('delBtn').style.display   = 'none';
  document.getElementById('overlayAdd').classList.add('open');
  setTimeout(() => document.getElementById('fn').focus(), 100);
}

function openEditFromDetail() {
  closeAll();
  const p = pastors.find(x => x.id === viewing);
  if (!p) return;

  editing = p.id;
  document.getElementById('addTitle').textContent = 'Edit pastor';
  document.getElementById('fn').value   = p.name;
  document.getElementById('fo').value   = p.org           || '';
  document.getElementById('fe').value   = p.email         || '';
  document.getElementById('fae').value  = p.ae            || '';
  document.getElementById('fs').value   = p.status;
  document.getElementById('fff').value  = p.freq          || 'Weekly';
  document.getElementById('flc').value  = p.lastContent   || '';
  document.getElementById('fcd').value  = p.churnDate     || '';
  document.getElementById('fcr').value  = p.churnReason   || '';
  document.getElementById('fsf').value  = p.schedFlag     || '';
  document.getElementById('fno').value  = p.notes         || '';
  formSlots = [...(p.slots || [])];
  renderFormSlots();
  setFreshSwitch(p.freshWeekly || false);
  document.getElementById('delBtn').style.display = '';
  document.getElementById('overlayAdd').classList.add('open');
}

function savePastor() {
  const name = document.getElementById('fn').value.trim();
  if (!name) { alert('Pastor name is required.'); return; }

  const d = {
    name,
    org:         document.getElementById('fo').value.trim(),
    email:       document.getElementById('fe').value.trim(),
    ae:          document.getElementById('fae').value.trim(),
    status:      document.getElementById('fs').value,
    slots:       [...formSlots],
    freq:        document.getElementById('fff').value,
    freshWeekly: formFresh,
    lastContent: document.getElementById('flc').value,
    churnDate:   document.getElementById('fcd').value,
    churnReason: document.getElementById('fcr').value,
    schedFlag:   document.getElementById('fsf').value,
    notes:       document.getElementById('fno').value.trim()
  };

  if (editing) {
    const i = pastors.findIndex(p => p.id === editing);
    pastors[i] = { ...pastors[i], ...d };
  } else {
    pastors.push({ id: nid++, ...d });
  }

  saveData(); closeAll(); renderStats(); renderRoster();
}

function deletePastor() {
  if (!editing || !confirm('Remove this pastor?')) return;
  pastors = pastors.filter(p => p.id !== editing);
  saveData(); closeAll(); renderStats(); renderRoster();
}

// ── Detail modal ──────────────────────────────────────────────
function openDetail(id) {
  viewing = id;
  const p  = pastors.find(x => x.id === id);
  const fl = flag(p);

  document.getElementById('detAvi').textContent  = ini(p.name);
  document.getElementById('detName').textContent = p.name;
  document.getElementById('detOrg').textContent  = p.org || '';

  document.getElementById('detBadges').innerHTML =
    `<span class="badge ${bc(p.status)}">${p.status}</span>` +
    `<span class="badge ${bc(fl)}">${fl}</span>` +
    ((p.slots && p.slots.length > 1) ? `<span class="badge b-multi">${p.slots.length} slots</span>` : '') +
    (p.schedFlag ? `<span class="badge ${bc(p.schedFlag)}">${p.schedFlag}</span>` : '') +
    (p.freshWeekly && p.status !== 'Churned' ? `<span class="badge b-fresh">Fresh weekly</span>` : '');

  const pReqs = requests.filter(r => r.pid === id);

  document.getElementById('detBody').innerHTML = `
    <div class="section-hd">Info</div>
    <div class="det-row"><span class="det-key">Email</span><span>${p.email || '—'}</span></div>
    <div class="det-row"><span class="det-key">AE contact</span><span>${p.ae || '—'}</span></div>
    <div class="det-row"><span class="det-key">Content frequency</span><span>${p.freq || '—'}</span></div>
    <div class="section-hd">Radio slots (${(p.slots || []).length})</div>
    <div style="margin-bottom:4px"><div class="slot-pills">${slotPillsHTML(p.slots)}</div></div>
    <div class="section-hd">Content & churn</div>
    <div class="det-row"><span class="det-key">Last content</span><span>${fmtD(p.lastContent)}${p.lastContent ? ' (' + ago(p.lastContent) + ')' : ''}</span></div>
    <div class="det-row"><span class="det-key">Days since upload</span><span>${p.lastContent ? staleDays(p.lastContent) + ' days' : '—'}</span></div>
    <div class="det-row"><span class="det-key">Churn date</span><span>${fmtD(p.churnDate)}</span></div>
    <div class="det-row"><span class="det-key">Churn reason</span><span>${p.churnReason || '—'}</span></div>
    ${p.notes ? `<div class="section-hd">Notes</div><div style="font-size:13px;color:var(--text2);line-height:1.6">${p.notes}</div>` : ''}
    ${pReqs.length ? `
      <div class="section-hd">AE requests (${pReqs.length})</div>
      ${pReqs.map(r => `
        <div class="log-card" style="margin-bottom:8px">
          <div class="log-top">
            <span style="font-weight:500;font-size:12px">${r.type}</span>
            <span class="badge ${bc(r.status)}">${r.status}</span>
          </div>
          <div style="font-size:12px;color:var(--text2);margin-top:3px">${r.details}</div>
          ${r.newSlot ? `<div style="font-size:12px;margin-top:3px">New slot: <strong>${r.newSlot}</strong></div>` : ''}
        </div>`).join('')}` : ''}`;

  document.getElementById('overlayDetail').classList.add('open');
}

// ── AE request form ───────────────────────────────────────────
function openReqModal() {
  editingReq = null;
  document.getElementById('reqTitle').textContent    = 'Log AE request';
  document.getElementById('reqSaveBtn').textContent  = 'Log request';
  document.getElementById('rp').innerHTML = pastors.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
  document.getElementById('rdate').value = new Date().toISOString().split('T')[0];
  ['rae', 'rslot', 'rdet'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('rtype').value   = 'Schedule change';
  document.getElementById('rstatus').value = 'Open';
  document.getElementById('rfu').value     = 'Yes';
  document.getElementById('overlayReq').classList.add('open');
}

function openEditReq(id) {
  const r = requests.find(x => x.id === id);
  if (!r) return;
  editingReq = id;
  document.getElementById('reqTitle').textContent   = 'Edit request';
  document.getElementById('reqSaveBtn').textContent = 'Save changes';
  document.getElementById('rp').innerHTML = pastors.map(p => `<option value="${p.id}"${p.id === r.pid ? ' selected' : ''}>${p.name}</option>`).join('');
  document.getElementById('rae').value     = r.ae       || '';
  document.getElementById('rtype').value   = r.type;
  document.getElementById('rdate').value   = r.date;
  document.getElementById('rslot').value   = r.newSlot  || '';
  document.getElementById('rstatus').value = r.status;
  document.getElementById('rdet').value    = r.details;
  document.getElementById('rfu').value     = r.followUp;
  document.getElementById('overlayReq').classList.add('open');
}

function saveRequest() {
  const date    = document.getElementById('rdate').value;
  const details = document.getElementById('rdet').value.trim();
  if (!date || !details) { alert('Date and details are required.'); return; }

  const d = {
    pid:      parseInt(document.getElementById('rp').value),
    ae:       document.getElementById('rae').value.trim(),
    type:     document.getElementById('rtype').value,
    date,
    newSlot:  document.getElementById('rslot').value.trim(),
    status:   document.getElementById('rstatus').value,
    details,
    followUp: document.getElementById('rfu').value
  };

  if (editingReq) {
    const i = requests.findIndex(r => r.id === editingReq);
    requests[i] = { ...requests[i], ...d };
  } else {
    requests.push({ id: nid++, ...d });
  }

  saveData(); closeAll(); renderRequests(); renderStats();
}

function deleteRequest(id) {
  if (!confirm('Delete this request?')) return;
  requests = requests.filter(r => r.id !== id);
  saveData(); renderRequests();
}

// ── Modal helpers ─────────────────────────────────────────────
function closeAll() {
  document.querySelectorAll('.overlay').forEach(o => o.classList.remove('open'));
}

// ── Bootstrap ─────────────────────────────────────────────────
document.querySelectorAll('.overlay').forEach(o => {
  o.addEventListener('click', e => { if (e.target === o) closeAll(); });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

loadData();
renderStats();
renderRoster();
