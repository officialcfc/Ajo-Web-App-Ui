const AUTH_URL = '../ajo-auth-ui/index.html#login';

if(localStorage.getItem('ajoLoggedIn') !== 'true'){
  window.location.href = AUTH_URL;
}

const sidebar = document.getElementById('sidebar');
const app = document.getElementById('app');
const toggleSidebar = document.getElementById('toggleSidebar');
const profileDropdownBtn = document.getElementById('profileDropdownBtn');
const profileMenu = document.getElementById('profileMenu');
const leaveModal = document.getElementById('leaveModal');
const leaveReason = document.getElementById('leaveReason');
const chartFilter = document.getElementById('chartFilter');
const chartTotal = document.getElementById('chartTotal');
const chartLabel = document.getElementById('chartLabel');
const fakeChart = document.getElementById('fakeChart');
const tooltip = document.getElementById('chartTooltip');
const chartDots = document.getElementById('chartDots');
const linePath = document.getElementById('linePath');
const areaPath = document.getElementById('areaPath');

function isMobile(){ return window.innerWidth <= 760; }

toggleSidebar.addEventListener('click', () => {
  if(isMobile()) sidebar.classList.toggle('mobile-open');
  else sidebar.classList.toggle('collapsed');
});

profileDropdownBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  profileMenu.classList.toggle('show');
});

document.addEventListener('click', () => {
  profileMenu.classList.remove('show');
  document.querySelectorAll('.group-popover').forEach(p => p.remove());
});

profileMenu.addEventListener('click', (e)=> e.stopPropagation());

const chartData = {
  'This Month': {
    total: '₦1,560,000.00', label: 'vs last month', amount: '₦1,560,000',
    points: '0,170 70,120 135,75 205,70 275,45 345,50 425,30 520,10',
    axis: ['1 Apr','8 Apr','15 Apr','22 Apr','29 Apr']
  },
  'This Year': {
    total: '₦8,940,000.00', label: 'Jan - Dec', amount: '₦8,940,000',
    points: '0,180 65,165 130,140 195,118 260,90 325,65 390,45 455,34 520,20',
    axis: ['Jan','Mar','May','Jul','Sep']
  },
  'All Time': {
    total: '₦22,450,000.00', label: 'since joining', amount: '₦22,450,000',
    points: '0,190 80,155 160,145 240,100 320,86 400,48 520,18',
    axis: ['2022','2023','2024','2025','2026']
  }
};

function renderDots(points){
  chartDots.innerHTML = '';
  points.split(' ').forEach(point => {
    const [cx, cy] = point.split(',');
    const c = document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx', cx);
    c.setAttribute('cy', cy);
    c.setAttribute('r', 5);
    c.setAttribute('fill', '#11a957');
    c.setAttribute('stroke', '#fff');
    c.setAttribute('stroke-width', 3);
    chartDots.appendChild(c);
  });
}

function setChart(value){
  const data = chartData[value];
  chartTotal.textContent = data.total;
  chartLabel.textContent = data.label;
  tooltip.textContent = data.amount;
  linePath.setAttribute('points', data.points);
  areaPath.setAttribute('points', `${data.points} 520,200 0,200`);
  document.querySelector('.x-axis').innerHTML = data.axis.map(x => `<span>${x}</span>`).join('');
  renderDots(data.points);
}

setChart('This Month');
chartFilter.addEventListener('change', (e)=> setChart(e.target.value));

fakeChart.addEventListener('mousemove', (e)=>{
  const rect = fakeChart.getBoundingClientRect();
  tooltip.style.left = `${Math.min(e.clientX - rect.left + 10, rect.width - 115)}px`;
  tooltip.style.top = `${Math.max(e.clientY - rect.top - 38, 0)}px`;
});

document.querySelectorAll('.dots-btn').forEach(button => {
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.group-popover').forEach(p => p.remove());
    const row = button.closest('.group-row');
    const popover = document.createElement('div');
    popover.className = 'group-popover';
    popover.innerHTML = '<button class="leave-group-btn"><i class="fa-solid fa-right-from-bracket"></i> Leave Group</button>';
    row.appendChild(popover);

    popover.querySelector('.leave-group-btn').addEventListener('click', (event) => {
      event.stopPropagation();
      leaveModal.classList.add('show');
      leaveReason.focus();
      popover.remove();
    });
  });
});

document.querySelectorAll('.group-row').forEach(row => {
  row.addEventListener('mouseenter', () => {
    if(document.querySelector('.group-popover')) return;
    const btn = row.querySelector('.dots-btn');
    btn.style.color = '#0eaf55';
  });
  row.addEventListener('mouseleave', () => {
    row.querySelector('.dots-btn').style.color = '';
  });
});

document.querySelector('.cancel-modal').addEventListener('click', () => {
  leaveModal.classList.remove('show');
});

document.querySelector('.okay-modal').addEventListener('click', () => {
  const reason = leaveReason.value.trim();
  if(!reason){
    alert('Please enter your reason before submitting.');
    return;
  }
  alert('Your leave request has been submitted.');
  leaveReason.value = '';
  leaveModal.classList.remove('show');
});

leaveModal.addEventListener('click', (e) => {
  if(e.target === leaveModal) leaveModal.classList.remove('show');
});

const clickables = document.querySelectorAll('button:not(.dots-btn):not(.leave-group-btn):not(.cancel-modal):not(.okay-modal), .invite-link i');
clickables.forEach(el => {
  el.addEventListener('click', (e) => {
    if(el.closest('.profile-menu')) return;
    const text = el.textContent.trim() || 'Action';
    if(!el.closest('.profile') && !el.closest('.panel-head')) console.log(`${text} clicked`);
  });
});

/* Latest requested interactions */
const toast = document.getElementById('toast');
const inviteUrl = document.getElementById('inviteUrl');
const copyInviteLink = document.getElementById('copyInviteLink');
const shareInviteBtn = document.getElementById('shareInviteBtn');
const inviteNowBtn = document.getElementById('inviteNowBtn');
const contactSupportBtn = document.getElementById('contactSupportBtn');
const inviteModal = document.getElementById('inviteModal');
const supportModal = document.getElementById('supportModal');
const modalCopyBtn = document.getElementById('modalCopyBtn');
const messagesDashboard = document.getElementById('messagesDashboard');
const dashboardGrid = document.querySelector('.content-grid');
const openMessagesBtn = document.getElementById('openMessagesBtn');
const backToDashboard = document.getElementById('backToDashboard');
const activeChatTitle = document.getElementById('activeChatTitle');
const activeChatSub = document.getElementById('activeChatSub');
const activeChatImg = document.getElementById('activeChatImg');
const chatBody = document.getElementById('chatBody');
const chatCompose = document.getElementById('chatCompose');
const chatInput = document.getElementById('chatInput');

function showToast(message = 'Link copied'){
  if(!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=> toast.classList.remove('show'), 1800);
}

async function copyLink(){
  const link = inviteUrl?.textContent?.trim() || 'https://ajo.com/join/7X8K9L';
  try{
    await navigator.clipboard.writeText(link);
  }catch(err){
    const temp = document.createElement('input');
    temp.value = link;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    temp.remove();
  }
  showToast('Link copied');
}

async function shareLink(){
  const link = inviteUrl?.textContent?.trim() || 'https://ajo.com/join/7X8K9L';
  const shareData = {
    title: 'Join my AJO group',
    text: 'Join my AJO group using this invite link:',
    url: link
  };
  if(navigator.share){
    try{
      await navigator.share(shareData);
      showToast('Invite shared');
    }catch(err){
      if(err.name !== 'AbortError') await copyLink();
    }
  }else{
    await copyLink();
    showToast('Share link copied');
  }
}

copyInviteLink?.addEventListener('click', (e)=>{ e.stopPropagation(); copyLink(); });
shareInviteBtn?.addEventListener('click', (e)=>{ e.stopPropagation(); shareLink(); });
modalCopyBtn?.addEventListener('click', (e)=>{ e.stopPropagation(); copyLink(); });

inviteNowBtn?.addEventListener('click', ()=> inviteModal?.classList.add('show'));
contactSupportBtn?.addEventListener('click', ()=> supportChatModal?.classList.add('show')); 
document.querySelector('.cancel-invite-modal')?.addEventListener('click', ()=> inviteModal?.classList.remove('show'));
document.querySelector('.okay-invite-modal')?.addEventListener('click', ()=> shareLink());
document.querySelector('.cancel-support-modal')?.addEventListener('click', ()=> supportModal?.classList.remove('show'));
inviteModal?.addEventListener('click', (e)=>{ if(e.target === inviteModal) inviteModal.classList.remove('show'); });
supportModal?.addEventListener('click', (e)=>{ if(e.target === supportModal) supportModal.classList.remove('show'); });

const chatInfo = {
  family: {
    title: 'Family Connect Ajo', sub: '12 members • Active',
    img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=80&q=80',
    messages: [
      ['incoming','Chinedu','Happy new month family! 👋','9:20 AM'],
      ['incoming','Amaka','Yes o! Let\'s keep it up 💪','9:21 AM'],
      ['incoming','Emeka','Payment done ✅','9:22 AM'],
      ['outgoing','','Payment confirmed ✅','9:24 AM']
    ]
  },
  friends: {
    title: 'Friends Forever', sub: '10 members • Active',
    img: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=80&q=80',
    messages: [
      ['incoming','Amaka','Payment confirmed ✅','8:45 AM'],
      ['incoming','Grace','I have also paid mine.','8:49 AM'],
      ['outgoing','','Nice, thank you everyone.','8:52 AM']
    ]
  },
  work: {
    title: 'Work Buddies', sub: '8 members • Active',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=80&q=80',
    messages: [
      ['incoming','Emeka','Thanks everyone 🙏','Yesterday'],
      ['incoming','Tunde','Please when is the next payout?','Yesterday'],
      ['outgoing','','The next payout is 25 April.','Yesterday']
    ]
  },
  support: {
    title: 'General Support', sub: 'AJO Support • Online',
    img: '',
    messages: [
      ['incoming','AJO Support','How can we help you today?','Yesterday'],
      ['outgoing','','I need help with my wallet transaction.','Yesterday']
    ]
  }
};

function openMessages(chatKey = 'family'){
  dashboardGrid?.classList.add('hidden');
  detailPage?.classList.remove('show');
  document.getElementById('app')?.classList.remove('detail-mode');
  messagesDashboard?.classList.add('show');
  setActiveChat(chatKey);
  window.scrollTo({top: 0, behavior: 'smooth'});
}

function setActiveChat(chatKey){
  const info = chatInfo[chatKey] || chatInfo.family;
  activeChatTitle.textContent = info.title;
  activeChatSub.textContent = info.sub;
  const avatarWrap = document.querySelector('.active-chat-avatar');
  if(info.img){
    avatarWrap.innerHTML = `<img id="activeChatImg" src="${info.img}">`;
  }else{
    avatarWrap.innerHTML = '<span class="support-avatar"><i class="fa-solid fa-users"></i></span>';
  }
  document.querySelectorAll('.message-chat').forEach(item => item.classList.toggle('active', item.dataset.chat === chatKey));
  chatBody.innerHTML = '<span class="today-pill">Today</span>' + info.messages.map(([type,name,msg,time]) => `
    <div class="bubble ${type}">${name ? `<strong>${name}</strong>` : ''}<p>${msg}</p><small>${time}</small></div>
  `).join('');
  chatBody.scrollTop = chatBody.scrollHeight;
}

openMessagesBtn?.addEventListener('click', ()=> openMessages('family'));
document.querySelectorAll('.chat-item').forEach(item => item.addEventListener('click', ()=> openMessages(item.dataset.chat)));
document.querySelectorAll('.message-chat').forEach(item => item.addEventListener('click', ()=> setActiveChat(item.dataset.chat)));
backToDashboard?.addEventListener('click', ()=>{
  messagesDashboard?.classList.remove('show');
  dashboardGrid?.classList.remove('hidden');
  window.scrollTo({top: 0, behavior: 'smooth'});
});

chatCompose?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const value = chatInput.value.trim();
  if(!value) return;
  const now = new Date();
  const time = now.toLocaleTimeString([], {hour:'numeric', minute:'2-digit'});
  chatBody.insertAdjacentHTML('beforeend', `<div class="bubble outgoing"><p>${value}</p><small>${time}</small></div>`);
  chatInput.value = '';
  chatBody.scrollTop = chatBody.scrollHeight;
});

// Make Messages sidebar item open the chat dashboard too
const messageNav = Array.from(document.querySelectorAll('.nav-link')).find(btn => btn.textContent.includes('Messages'));
messageNav?.addEventListener('click', ()=> openMessages('family'));

/* v6 actual requested functions */
const globalSearch = document.getElementById('globalSearch');
const fundWalletBtn = document.getElementById('fundWalletBtn');
const createGroupBtn = document.getElementById('createGroupBtn');
const fundModal = document.getElementById('fundModal');
const fundGroup = document.getElementById('fundGroup');
const copyWalletAccount = document.getElementById('copyWalletAccount');
const payModalBalance = document.getElementById('payModalBalance');
let ajoWalletBalance = 245680.50;
const createGroupModal = document.getElementById('createGroupModal');
const detailPage = document.getElementById('detailPage');
const detailContent = document.getElementById('detailContent');
const backDetail = document.getElementById('backDetail');
const membersModal = document.getElementById('membersModal');
const memberList = document.getElementById('memberList');
const membersTitle = document.getElementById('membersTitle');
const membersSub = document.getElementById('membersSub');
const chatProfileBtn = document.getElementById('chatProfileBtn');
const chatMoreBtn = document.getElementById('chatMoreBtn');
const chatMoreMenu = document.getElementById('chatMoreMenu');
const emojiBtn = document.getElementById('emojiBtn');
const emojiPicker = document.getElementById('emojiPicker');
const attachBtn = document.getElementById('attachBtn');
const fileInput = document.getElementById('fileInput');
const chatSearch = document.getElementById('chatSearch');
const viewAllChatsBtn = document.getElementById('viewAllChatsBtn');
const supportChatModal = document.getElementById('supportChatModal');
const supportChatBody = document.getElementById('supportChatBody');
const supportChatForm = document.getElementById('supportChatForm');
const supportChatInput = document.getElementById('supportChatInput');
const humanRepBtn = document.getElementById('humanRepBtn');
let currentChatKey = 'family';

const membersByChat = {
  family: [
    ['Chinedu Okafor','Main Admin','admin'], ['Amaka Nwosu','Admin','admin'], ['Emeka Obi','Member','member'], ['Grace Musa','Member','member'], ['Tunde Ade','Member','member'], ['Ifeoma Eze','Member','member']
  ],
  friends: [['Amaka Nwosu','Main Admin','admin'], ['Grace Musa','Admin','admin'], ['Chinedu Okafor','Member','member'], ['Emeka Obi','Member','member']],
  work: [['Emeka Obi','Main Admin','admin'], ['Tunde Ade','Admin','admin'], ['Chinedu Okafor','Member','member'], ['Ifeoma Eze','Member','member']],
  support: [['AJO Support','Admin','admin'], ['Chinedu Okafor','Member','member']]
};

const oldSetActiveChat = setActiveChat;
setActiveChat = function(chatKey){
  currentChatKey = chatKey || 'family';
  oldSetActiveChat(currentChatKey);
};

function openModal(modal){ modal?.classList.add('show'); }
function closeModal(modal){ modal?.classList.remove('show'); }

fundWalletBtn?.addEventListener('click', () => {
  const selectedDue = fundGroup?.selectedOptions?.[0]?.dataset?.due;
  const amountInput = document.getElementById('fundAmount');
  if(amountInput && selectedDue) amountInput.value = selectedDue;
  if(payModalBalance) payModalBalance.textContent = formatNaira(ajoWalletBalance);
  openModal(fundModal);
});
createGroupBtn?.addEventListener('click', () => openModal(createGroupModal));
document.querySelector('.close-fund')?.addEventListener('click', () => closeModal(fundModal));
document.querySelector('.close-create')?.addEventListener('click', () => closeModal(createGroupModal));
function formatNaira(amount){
  return '₦' + Number(amount).toLocaleString('en-NG', {minimumFractionDigits:2, maximumFractionDigits:2});
}
function refreshWalletUI(){
  const walletH2 = document.querySelector('.stat-card:first-child h2');
  if(walletH2) walletH2.textContent = formatNaira(ajoWalletBalance);
  if(payModalBalance) payModalBalance.textContent = formatNaira(ajoWalletBalance);
}
fundGroup?.addEventListener('change', () => {
  const amountInput = document.getElementById('fundAmount');
  const due = fundGroup.selectedOptions[0]?.dataset?.due;
  if(amountInput && due) amountInput.value = due;
});
copyWalletAccount?.addEventListener('click', () => {
  navigator.clipboard?.writeText('1029384756');
  showToast('Wallet account copied');
});
document.querySelector('.okay-fund')?.addEventListener('click', () => {
  const amountInput = document.getElementById('fundAmount');
  const amount = Number(amountInput?.value || 0);
  const group = fundGroup?.value || 'selected AJO';
  if(!amount || amount <= 0){ alert('Please enter a valid amount.'); return; }
  if(amount > ajoWalletBalance){ alert('Insufficient wallet balance. Please transfer money to your AJO wallet account first.'); return; }
  ajoWalletBalance -= amount;
  refreshWalletUI();
  closeModal(fundModal);
  showToast(`${formatNaira(amount)} paid to ${group}`);
  const txList = document.querySelector('.tx-list');
  if(txList){
    txList.insertAdjacentHTML('afterbegin', `<div class="tx-item"><span class="circle orange"><i class="fa-solid fa-arrow-up"></i></span><div class="tx-text"><strong>AJO Payment Made</strong><small>${group}</small></div><div class="tx-amount minus">- ${formatNaira(amount)}<small>Just now</small></div></div>`);
  }
  if(amountInput) amountInput.value = '';
});
document.querySelector('.okay-create')?.addEventListener('click', () => {
  const name = document.getElementById('groupName').value.trim();
  if(!name){ alert('Please enter group name.'); return; }
  closeModal(createGroupModal); showToast('Group created successfully');
});
[fundModal, createGroupModal, membersModal, supportChatModal].forEach(m => m?.addEventListener('click', e => { if(e.target === m) closeModal(m); }));

document.querySelector('.close-members')?.addEventListener('click', () => closeModal(membersModal));

function showMembers(chatKey = currentChatKey){
  const info = chatInfo[chatKey] || chatInfo.family;
  membersTitle.textContent = info.title;
  membersSub.textContent = `${info.sub} • Admins are clearly marked`;
  memberList.innerHTML = (membersByChat[chatKey] || membersByChat.family).map((m, i) => `
    <div class="member-item">
      <span class="avatar-letter">${m[0].charAt(0)}</span>
      <div><strong>${m[0]}</strong><small>${m[1]}</small></div>
      <span class="member-role ${m[2] === 'admin' ? 'admin' : ''}">${m[2] === 'admin' ? 'Admin' : 'Member'}</span>
    </div>
  `).join('');
  openModal(membersModal);
}
chatProfileBtn?.addEventListener('click', () => showMembers(currentChatKey));
chatMoreBtn?.addEventListener('click', (e) => { e.stopPropagation(); chatMoreMenu?.classList.toggle('show'); });
chatMoreMenu?.addEventListener('click', (e) => {
  const btn = e.target.closest('button'); if(!btn) return;
  const action = btn.dataset.action;
  chatMoreMenu.classList.remove('show');
  if(action === 'members') showMembers(currentChatKey);
  if(action === 'search') { chatSearch?.focus(); showToast('Search chat messages'); }
  if(action === 'mute') showToast('Chat muted');
  if(action === 'leave') leaveModal.classList.add('show');
});
document.addEventListener('click', () => chatMoreMenu?.classList.remove('show'));
chatMoreMenu?.addEventListener('click', e => e.stopPropagation());

emojiBtn?.addEventListener('click', (e) => { e.stopPropagation(); emojiPicker?.classList.toggle('show'); });
emojiPicker?.addEventListener('click', (e) => {
  const emoji = e.target.textContent.trim().split(/\s+/)[0];
  if(!emoji) return;
  chatInput.value += emoji;
  chatInput.focus();
});
document.addEventListener('click', () => emojiPicker?.classList.remove('show'));
emojiPicker?.addEventListener('click', e => e.stopPropagation());

attachBtn?.addEventListener('click', () => fileInput?.click());
fileInput?.addEventListener('change', () => {
  const file = fileInput.files[0];
  if(!file) return;
  const now = new Date().toLocaleTimeString([], {hour:'numeric', minute:'2-digit'});
  chatBody.insertAdjacentHTML('beforeend', `<div class="bubble outgoing"><p><i class="fa-solid fa-paperclip"></i> ${file.name}</p><small>${now}</small></div>`);
  chatBody.scrollTop = chatBody.scrollHeight;
  showToast('File attached');
  fileInput.value = '';
});

chatSearch?.addEventListener('input', () => {
  const term = chatSearch.value.toLowerCase().trim();
  document.querySelectorAll('.message-chat').forEach(item => {
    item.classList.toggle('hidden-by-search', term && !item.textContent.toLowerCase().includes(term));
  });
});

globalSearch?.addEventListener('input', () => {
  const term = globalSearch.value.toLowerCase().trim();
  const items = document.querySelectorAll('.stat-card,.group-row,.tx-item,.activity-list>div,.chat-list>div,.invite-panel');
  items.forEach(item => item.classList.toggle('search-dim', term && !item.textContent.toLowerCase().includes(term)));
});

viewAllChatsBtn?.addEventListener('click', () => openMessages('family'));


const detailTemplates = {
  wallet: {
    icon:'fa-solid fa-wallet',
    title:'Wallet Details',
    sub:'Manage your AJO wallet, dedicated account number, wallet credits, AJO payments and withdrawals.',
    cards:[['Available Balance','₦245,680.50','Money currently available'],['Wallet Credits','₦3,450,000','Total money funded'],['Wallet Debits','₦1,250,100','Payments and withdrawals'],['Service Charges','₦4,200','Total charges paid']],
    banner:true,
    filter:['All','Credit','Debit'],
    headers:['Date','Type','Description','Amount','Status'],
    rows:[['Today','Credit','Bank transfer to AJO wallet','₦50,000','Successful'],['Just now','Debit','AJO payment from wallet','₦50,000','Successful'],['Yesterday','Debit','Withdrawal to Access Bank **** 1234','₦100,000','Successful'],['22 Apr','Debit','Service charge','₦100','Successful']],
    sideTitle:'Wallet Actions',
    actions:[['Pay Your AJO','fa-solid fa-money-bill-transfer','pay'],['Copy Wallet Account','fa-regular fa-copy','copyAccount'],['View Transactions','fa-solid fa-receipt','transactions']]
  },
  contributions: {
    icon:'fa-solid fa-chart-line',
    title:'Contribution Details',
    sub:'Track your AJO contributions by month, year, group and payment status.',
    cards:[['This Month','₦1,560,000','Current month total'],['This Year','₦8,940,000','January to December'],['All Time','₦22,450,000','Since joining AJO'],['Paid Groups','3','Groups contributed to']],
    filter:['This Month','This Year','All Time'],
    headers:['Group','Frequency','Amount','Date','Status'],
    rows:[['Family Connect Ajo','Monthly','₦50,000','Today','Paid'],['Friends Forever','Weekly','₦20,000','22 Apr','Paid'],['Work Buddies','Monthly','₦10,000','20 Apr','Paid'],['Family Connect Ajo','Monthly','₦50,000','15 Apr','Paid']],
    sideTitle:'Contribution Summary',
    actions:[['Pay Your AJO','fa-solid fa-money-bill-transfer','pay'],['Download Report','fa-solid fa-download','downloadReport'],['View Rotation','fa-solid fa-arrows-rotate','rotation']]
  },
  groups: {
    icon:'fa-solid fa-users',
    title:'All AJO Groups',
    sub:'View active, pending and completed contribution groups with their payout progress.',
    cards:[['Active Groups','3','Currently running'],['Pending Groups','1','Waiting for members'],['Completed Groups','7','Finished cycles'],['Total Members','30','Across your groups']],
    filter:['All Groups','Active','Pending','Completed'],
    headers:['Group','Members','Amount','Next Payout','Your Position','Status'],
    rows:[['Family Connect Ajo','12/12','₦50,000','15 May 2024','3rd','Active'],['Friends Forever','10/10','₦20,000','2 May 2024','5th','Active'],['Work Buddies','8/10','₦10,000','25 Apr 2024','2nd','Pending'],['Market Women Ajo','15/15','₦30,000','Completed','Completed','Completed']],
    sideTitle:'Group Actions',
    actions:[['Create Group','fa-regular fa-square-plus','create'],['Invite Members','fa-solid fa-user-plus','invite'],['Open Group Chats','fa-regular fa-message','messages']]
  },
  rotation: {
    icon:'fa-solid fa-arrows-rotate',
    title:'Rotation Schedule',
    sub:'See payout order, upcoming beneficiaries and completed payout positions.',
    cards:[['Next Recipient','Chinedu','Family Connect Ajo'],['Next Date','15 May 2024','5 days to go'],['Your Position','3rd','In rotation'],['Cycle Progress','7/12 Paid','58% complete']],
    rotation:true,
    filter:['Family Connect Ajo','Friends Forever','Work Buddies'],
    headers:['Position','Member','Group','Payout Date','Status'],
    rows:[['1st','Amaka','Family Connect Ajo','15 Mar','Paid'],['2nd','Emeka','Family Connect Ajo','15 Apr','Paid'],['3rd','Chinedu','Family Connect Ajo','15 May','Upcoming'],['4th','Grace','Family Connect Ajo','15 Jun','Upcoming'],['5th','Tunde','Family Connect Ajo','15 Jul','Upcoming'],['1st','Amaka','Friends Forever','15 Mar','Paid'],['2nd','Emeka','Friends Forever','15 Apr','Paid'],['3rd','You / Chinedu','Friends Forever','15 May','Upcoming'],['4th','Grace','Friends Forever','15 Jun','Upcoming'],['5th','Tunde','Friends Forever','15 Jul','Upcoming'],['1st','Ada','Work Buddies','25 Mar','Paid'],['2nd','You / Chinedu','Work Buddies','25 Apr','Upcoming'],['3rd','Samuel','Work Buddies','25 May','Upcoming'],['4th','Ngozi','Work Buddies','25 Jun','Upcoming']],
    sideTitle:'Rotation Actions',
    actions:[['View Group','fa-solid fa-users','groups'],['Open Group Chat','fa-regular fa-message','messages'],['Download Schedule','fa-solid fa-download','downloadSchedule']]
  },
  transactions: {
    icon:'fa-solid fa-receipt',
    title:'All Transactions',
    sub:'Complete record of wallet credits, debits, charges, AJO payments and payouts.',
    cards:[['Total Credits','₦3,450,000','Incoming money'],['Total Debits','₦1,250,100','Outgoing money'],['Payouts Received','₦2,200,000','AJO benefits'],['Charges','₦4,200','Service fees']],
    filter:['All','Credits','Debits','Charges'],
    headers:['Transaction','Group/Bank','Amount','Date','Status'],
    rows:[['Contribution Paid','Family Connect Ajo','₦50,000','Today','Successful'],['Withdrawal','Access Bank ****1234','₦100,000','Yesterday','Successful'],['Payout Received','Friends Forever','₦200,000','22 Apr','Successful'],['Service Charge','Withdrawal fee','₦100','22 Apr','Successful']],
    sideTitle:'Transaction Actions',
    actions:[['Download Statement','fa-solid fa-download','downloadStatement'],['View Wallet','fa-solid fa-wallet','wallet'],['Contact Support','fa-solid fa-headset','support']]
  },
  activity: {
    icon:'fa-solid fa-bell',
    title:'Recent Activity',
    sub:'All group updates, requests, payment confirmations and payout notifications.',
    cards:[['New Members','12','This month'],['Payments Today','8','Confirmed payments'],['Exit Requests','1','Awaiting approval'],['Unread Chats','5','Group messages']],
    filter:['All','Payments','Members','Requests'],
    headers:['Activity','Group','Member','Time','Status'],
    rows:[['Joined group','Family Connect Ajo','Amaka','2m ago','Done'],['Payment made','Friends Forever','Emeka','10m ago','Done'],['Payout received','Work Buddies','Grace','1h ago','Done'],['Requested to leave','Family Connect Ajo','Tunde','2h ago','Pending']],
    sideTitle:'Activity Actions',
    actions:[['Open Messages','fa-regular fa-message','messages'],['View Groups','fa-solid fa-users','groups'],['Contact Support','fa-solid fa-headset','support']]
  }
};

function statusClass(value){
  const v = String(value).toLowerCase();
  if(v.includes('pending') || v.includes('upcoming')) return 'pending';
  if(v.includes('debit') || v.includes('charge')) return 'debit';
  if(v.includes('credit') || v.includes('paid') || v.includes('active') || v.includes('success') || v.includes('done')) return 'credit';
  return '';
}

function buildRows(data){
  return data.rows.map(r => `<tr>${r.map((x, idx) => {
    const isStatus = idx === r.length - 1;
    const isType = data.headers[idx] && data.headers[idx].toLowerCase() === 'type';
    if(isStatus) return `<td><span class="status-pill ${statusClass(x)}">${x}</span></td>`;
    if(isType) return `<td><span class="status-pill ${statusClass(x)}">${x}</span></td>`;
    return `<td>${x}</td>`;
  }).join('')}</tr>`).join('');
}

function buildTimeline(groupName = 'Family Connect Ajo'){
  const data = currentDetailData || detailTemplates.rotation;
  const rows = (data.rows || []).filter(row => String(row[2]).toLowerCase() === String(groupName).toLowerCase());
  const fallback = (data.rows || []).filter(row => String(row[2]).toLowerCase().includes('family connect'));
  const items = (rows.length ? rows : fallback).slice(0, 5).map((row, idx) => {
    const positionNumber = String(row[0]).replace(/[^0-9]/g, '') || String(idx + 1);
    const isCurrentUser = String(row[1]).toLowerCase().includes('chinedu') || String(row[1]).toLowerCase().includes('you');
    const subtitle = row[4].toLowerCase().includes('paid') ? `Received on ${row[3]}, 2024 • ${row[2]}` : `${isCurrentUser ? 'Next in line • ' : ''}${row[3]}, 2024 • ${row[2]}`;
    return [positionNumber, row[1], subtitle, row[4], isCurrentUser];
  });
  return `<div class="rotation-timeline">${items.map((i)=>`<div class="rotation-item ${i[4]?'current':''}"><span class="rotation-num">${i[0]}</span><div><strong>${i[1]}</strong><small>${i[2]}</small></div><span class="status-pill ${statusClass(i[3])}">${i[3]}</span></div>`).join('')}</div>`;
}


let currentDetailPage = null;
let currentDetailData = null;

function nairaToNumber(value){
  return Number(String(value).replace(/[^0-9.-]/g,'')) || 0;
}

function dateRank(value){
  const v = String(value).toLowerCase();
  if(v.includes('just now')) return 999999;
  if(v.includes('today')) return 999998;
  if(v.includes('yesterday')) return 999997;
  const match = v.match(/(\d{1,2})\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i);
  const months = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
  if(match) return (months[match[2].slice(0,3).toLowerCase()] * 100) + Number(match[1]);
  return 0;
}

function getFilteredRows(data, selected){
  let rows = [...data.rows];
  const value = String(selected || '').toLowerCase();
  if(value && !['all','all groups'].includes(value)){
    rows = rows.filter(row => row.some(cell => String(cell).toLowerCase().includes(value)));
    if(!rows.length){
      // Some dashboard filters are time-period summaries. Keep all demo rows, but sort them so the UI visibly responds.
      rows = [...data.rows];
    }
  }
  if(value.includes('credit')) rows = rows.filter(row => row.some(cell => String(cell).toLowerCase().includes('credit')) || row.some(cell => String(cell).startsWith('+')));
  if(value.includes('debit')) rows = rows.filter(row => row.some(cell => String(cell).toLowerCase().includes('debit')) || row.some(cell => String(cell).startsWith('-')));
  if(value.includes('charge')) rows = rows.filter(row => row.some(cell => String(cell).toLowerCase().includes('charge')));
  if(value.includes('active')) rows = rows.filter(row => row.some(cell => String(cell).toLowerCase().includes('active')));
  if(value.includes('pending')) rows = rows.filter(row => row.some(cell => String(cell).toLowerCase().includes('pending')) || row.some(cell => String(cell).toLowerCase().includes('upcoming')));
  if(value.includes('completed')) rows = rows.filter(row => row.some(cell => String(cell).toLowerCase().includes('completed')));
  if(value.includes('year')) rows.sort((a,b)=> dateRank(b.join(' ')) - dateRank(a.join(' ')));
  if(value.includes('month')) rows.sort((a,b)=> nairaToNumber(b.join(' ')) - nairaToNumber(a.join(' ')));
  if(value.includes('time')) rows.sort((a,b)=> nairaToNumber(b.join(' ')) - nairaToNumber(a.join(' ')));
  return rows;
}

function updateDetailRecords(selected){
  if(!currentDetailData) return;
  const rows = getFilteredRows(currentDetailData, selected);
  const tbody = detailContent.querySelector('.detail-table tbody');
  if(tbody) tbody.innerHTML = buildRows({...currentDetailData, rows});

  if(currentDetailPage === 'rotation'){
    const timeline = detailContent.querySelector('.rotation-timeline');
    if(timeline) timeline.outerHTML = buildTimeline(selected || 'Family Connect Ajo');

    const groupRows = rows.length ? rows : getFilteredRows(currentDetailData, selected || 'Family Connect Ajo');
    const nextRow = groupRows.find(row => String(row[row.length - 1]).toLowerCase().includes('upcoming')) || groupRows[0];
    const cards = detailContent.querySelectorAll('.detail-card');
    if(nextRow && cards.length >= 4){
      cards[0].querySelector('strong').textContent = nextRow[1];
      cards[0].querySelector('small').textContent = selected || nextRow[2];
      cards[1].querySelector('strong').textContent = nextRow[3] + ', 2024';
      cards[2].querySelector('strong').textContent = nextRow[0];
      cards[3].querySelector('strong').textContent = `${groupRows.filter(row => String(row[4]).toLowerCase().includes('paid')).length}/${groupRows.length} Paid`;
    }
  }
  showToast(`${selected || 'Records'} displayed`);
}

function downloadCSV(filename, data){
  const csvRows = [data.headers, ...data.rows].map(row => row.map(cell => `"${String(cell).replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csvRows], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast('Download started');
}

function downloadCurrentDetail(type){
  const data = currentDetailData || detailTemplates.transactions;
  const page = currentDetailPage || 'records';
  const label = type || page;
  downloadCSV(`ajo-${label}-${new Date().toISOString().slice(0,10)}.csv`, data);
}

function handleDetailAction(action){
  if(action === 'pay') return openModal(fundModal);
  if(action === 'create') return openModal(createGroupModal);
  if(action === 'invite') return openModal(inviteModal);
  if(action === 'messages') return openMessages('family');
  if(action === 'support') return openModal(supportChatModal);
  if(action === 'copyAccount') { navigator.clipboard?.writeText('1029384756'); return showToast('Wallet account copied'); }
  if(action === 'downloadSchedule') return downloadCurrentDetail('rotation-schedule');
  if(action === 'downloadStatement') return downloadCurrentDetail('wallet-statement');
  if(action === 'downloadReport') return downloadCurrentDetail('contribution-report');
  if(detailTemplates[action]) return openDetail(action);
  return showToast('Action completed');
}

function openDetail(page){
  const data = detailTemplates[page] || detailTemplates.wallet;
  currentDetailPage = page;
  currentDetailData = data;
  detailContent.innerHTML = `
    <div class="detail-top">
      <div class="detail-title-wrap">
        <div class="detail-icon"><i class="${data.icon}"></i></div>
        <div class="detail-hero"><h2>${data.title}</h2><p>${data.sub}</p></div>
      </div>
      <button class="back-detail" id="backDetailInline"><i class="fa-solid fa-arrow-left"></i> Back to Dashboard</button>
    </div>
    ${data.banner ? `<div class="wallet-account-banner"><div><small>Your AJO Wallet Account Number</small><strong>1029384756</strong><span>Providus Bank • AJO Technologies</span></div><button type="button" class="detail-action-btn" data-action="copyAccount">Copy Account</button></div>` : ''}
    <div class="detail-cards">${data.cards.map(c => `<div class="detail-card"><h3>${c[0]}</h3><strong>${c[1]}</strong>${c[2] ? `<small>${c[2]}</small>` : ''}</div>`).join('')}</div>
    <div class="detail-layout">
      <section class="detail-main-panel">
        <div class="detail-panel-head"><div><h3>${data.rotation ? 'Payout Rotation Order' : 'Detailed Records'}</h3><p>${data.rotation ? 'Automatically generated to ensure fairness.' : 'Recent activity and records for this section.'}</p></div>${data.filter ? `<select class="detail-filter">${data.filter.map(f=>`<option>${f}</option>`).join('')}</select>` : ''}</div>
        ${data.rotation ? buildTimeline() : ''}
        <div class="detail-table-wrap"><table class="detail-table"><thead><tr>${data.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${buildRows(data)}</tbody></table></div>
      </section>
      <aside class="detail-side-panel">
        <h3>${data.sideTitle || 'Quick Actions'}</h3>
        <div class="detail-action-list">${(data.actions||[]).map(a=>`<button class="detail-action-btn" data-action="${a[2]}"><i class="${a[1]}"></i> ${a[0]}</button>`).join('')}</div>
        <div class="mini-summary"><div><span>Last Updated</span><strong>Today, 9:20 AM</strong></div><div><span>Current Status</span><strong>Active</strong></div></div>
      </aside>
    </div>`;
  dashboardGrid?.classList.add('hidden');
  messagesDashboard?.classList.remove('show');
  detailPage?.classList.add('show');
  document.getElementById('app')?.classList.add('detail-mode');
  window.scrollTo(0, 0);
  setTimeout(()=> window.scrollTo(0,0), 30);
  detailContent.querySelectorAll('.detail-action-btn').forEach(btn => btn.addEventListener('click', () => handleDetailAction(btn.dataset.action)));
  detailContent.querySelector('.detail-filter')?.addEventListener('change', (e) => updateDetailRecords(e.target.value));
  detailContent.querySelector('#backDetailInline')?.addEventListener('click', closeDetailPage);
}
function closeDetailPage(){
  detailPage.classList.remove('show');
  dashboardGrid?.classList.remove('hidden');
  document.getElementById('app')?.classList.remove('detail-mode');
  window.scrollTo(0,0);
}
document.querySelectorAll('.detail-btn').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); openDetail(btn.dataset.page); }));
backDetail?.addEventListener('click', closeDetailPage);

// Support modal buttons now open AI chatbot first
supportModal?.querySelectorAll('.support-options button')?.forEach((btn, idx) => {
  btn.addEventListener('click', () => { supportModal.classList.remove('show'); supportChatModal.classList.add('show'); });
});
document.querySelector('.close-support-chat')?.addEventListener('click', () => closeModal(supportChatModal));
supportChatForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = supportChatInput.value.trim(); if(!msg) return;
  supportChatBody.insertAdjacentHTML('beforeend', `<div class="user-msg">${msg}</div>`);
  supportChatInput.value = '';
  setTimeout(() => {
    supportChatBody.insertAdjacentHTML('beforeend', `<div class="bot-msg">I understand. Please confirm: is this about wallet funding, withdrawal, group payment, or payout rotation? If I can’t resolve it, I’ll direct you to a human customer care representative.</div>`);
    supportChatBody.scrollTop = supportChatBody.scrollHeight;
  }, 500);
  supportChatBody.scrollTop = supportChatBody.scrollHeight;
});
humanRepBtn?.addEventListener('click', () => {
  supportChatBody.insertAdjacentHTML('beforeend', `<div class="bot-msg">Okay, I’m connecting you to a human customer care representative. Please wait while your complaint is escalated.</div>`);
  supportChatBody.scrollTop = supportChatBody.scrollHeight;
  showToast('Escalated to human support');
});

// Sidebar nav shortcuts
Array.from(document.querySelectorAll('.nav-link')).forEach(btn => {
  const text = btn.textContent.toLowerCase();
  if(text.includes('wallet')) btn.addEventListener('click', () => openDetail('wallet'));
  if(text.includes('groups') && !text.includes('messages')) btn.addEventListener('click', () => openDetail('groups'));
  if(text.includes('transactions')) btn.addEventListener('click', () => openDetail('transactions'));
  if(text.includes('invite')) btn.addEventListener('click', () => openModal(inviteModal));
  if(text.includes('support')) btn.addEventListener('click', () => openModal(supportChatModal));
});

/* v12.1 profile menu, notifications and top message functions */
(function(){
  function ensureToast(msg){
    if (typeof showToast === 'function') return showToast(msg);
    alert(msg);
  }
  function ensureModal(id, title, bodyHtml, sizeClass='profile-action-modal'){
    let modal = document.getElementById(id);
    if(!modal){
      modal = document.createElement('div');
      modal.className = 'modal-backdrop profile-modal-backdrop';
      modal.id = id;
      modal.innerHTML = `
        <div class="modal ${sizeClass}">
          <div class="profile-modal-head">
            <h3>${title}</h3>
            <button type="button" class="profile-close-btn" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="profile-modal-body">${bodyHtml}</div>
        </div>`;
      document.body.appendChild(modal);
      modal.querySelector('.profile-close-btn').addEventListener('click', ()=> modal.classList.remove('show'));
      modal.addEventListener('click', (e)=>{ if(e.target === modal) modal.classList.remove('show'); });
    }
    return modal;
  }
  function showModal(id){ document.getElementById(id)?.classList.add('show'); }
  function bindOnce(el, event, fn){
    if(!el || el.dataset.bound === 'true') return;
    el.dataset.bound = 'true';
    el.addEventListener(event, fn);
  }
  function getProfileModals(){
    ensureModal('myProfileModal','My Profile', `
      <div class="profile-summary-card">
        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80" alt="profile">
        <div><h2>Chinedu</h2><p>chinedu@gmail.com</p><span>Verified AJO Member</span></div>
      </div>
      <div class="profile-grid">
        <div class="profile-info-card"><small>Full Name</small><strong id="profileFullName">Chinedu Okafor</strong><button data-profile-action="editName">Edit Name</button></div>
        <div class="profile-info-card"><small>Email Address</small><strong id="profileEmail">chinedu@gmail.com</strong><button data-profile-action="editEmail">Change Email</button></div>
        <div class="profile-info-card"><small>Phone Number</small><strong id="profilePhone">+234 801 234 5678</strong><button data-profile-action="editPhone">Update Phone</button></div>
        <div class="profile-info-card"><small>Linked Bank</small><strong id="profileBank">Access Bank •••• 1234</strong><button data-profile-action="manageBank">Manage Bank</button></div>
      </div>
      <button class="profile-primary-btn" data-profile-action="saveProfile">Save Profile Changes</button>
    `, 'profile-wide-modal');
    ensureModal('walletSettingsModal','Wallet Settings', `
      <div class="profile-grid wallet-settings-grid">
        <div class="profile-info-card"><small>AJO Wallet Account</small><strong>1029384756</strong><button data-wallet-action="copy">Copy Account</button></div>
        <div class="profile-info-card"><small>Bank / Account Name</small><strong>Providus Bank • AJO Technologies</strong><button data-wallet-action="details">View Details</button></div>
        <div class="profile-info-card"><small>Withdrawal Bank</small><strong id="withdrawalBankText">Access Bank •••• 1234</strong><button data-wallet-action="changeBank">Change Bank</button></div>
        <div class="profile-info-card"><small>Transaction PIN</small><strong id="pinStatusText">Enabled</strong><button data-wallet-action="changePin">Change PIN</button></div>
        <div class="profile-info-card"><small>Auto Wallet Credit</small><strong id="autoCreditText">Active</strong><button data-wallet-action="autoCredit">Manage</button></div>
        <div class="profile-info-card"><small>Withdrawal Limit</small><strong id="withdrawalLimitText">₦500,000 daily</strong><button data-wallet-action="limit">Adjust Limit</button></div>
      </div>
    `, 'profile-wide-modal');
    ensureModal('securityModal','Security', `
      <div class="security-list">
        <div class="security-item"><span><i class="fa-solid fa-lock"></i></span><div><strong>Password</strong><small>Last changed 2 months ago</small></div><button data-security-action="password">Change</button></div>
        <div class="security-item"><span><i class="fa-solid fa-key"></i></span><div><strong>Transaction PIN</strong><small>Required before withdrawals and AJO payments</small></div><button data-security-action="pin">Update</button></div>
        <div class="security-item"><span><i class="fa-solid fa-shield-halved"></i></span><div><strong>Two-Factor Authentication</strong><small>Extra protection for your account</small></div><button data-security-action="2fa">Enable</button></div>
        <div class="security-item"><span><i class="fa-solid fa-mobile-screen"></i></span><div><strong>Login Devices</strong><small>Chrome on Windows • Active now</small></div><button data-security-action="devices">Review</button></div>
        <div class="security-item"><span><i class="fa-solid fa-fingerprint"></i></span><div><strong>Biometric Login</strong><small>Use fingerprint or face unlock on mobile</small></div><button data-security-action="biometric">Setup</button></div>
      </div>
    `, 'profile-wide-modal');
    ensureModal('logoutModal','Logout', `
      <p class="logout-text">Are you sure you want to logout of your AJO account?</p>
      <div class="profile-modal-actions"><button class="profile-secondary-btn" data-logout-action="cancel">Cancel</button><button class="profile-danger-btn" data-logout-action="logout">Logout</button></div>
    `);
    ensureModal('notificationsModal','Notifications', `
      <div class="notify-list">
        <div class="notify-item"><span class="notify-icon green"><i class="fa-solid fa-check"></i></span><div><strong>Payment Confirmed</strong><small>Your ₦50,000 payment for Family Connect Ajo was successful.</small></div><time>2m ago</time></div>
        <div class="notify-item"><span class="notify-icon orange"><i class="fa-solid fa-calendar"></i></span><div><strong>Next Payout Reminder</strong><small>Your next payout is scheduled for 15 May, 2024.</small></div><time>1h ago</time></div>
        <div class="notify-item"><span class="notify-icon purple"><i class="fa-solid fa-user-plus"></i></span><div><strong>New Member Joined</strong><small>Amaka joined Family Connect Ajo.</small></div><time>Today</time></div>
      </div>
    `, 'profile-wide-modal');
  }

  getProfileModals();

  function openCustomInputModal({title, label, value='', type='text', onSave}){
    let modal = document.getElementById('customInputModal');
    if(!modal){
      modal = document.createElement('div');
      modal.className = 'modal-backdrop profile-modal-backdrop';
      modal.id = 'customInputModal';
      modal.innerHTML = `
        <div class="modal profile-action-modal custom-input-modal">
          <div class="profile-modal-head">
            <h3 id="customInputTitle">Update Details</h3>
            <button type="button" class="profile-close-btn" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <form id="customInputForm" class="custom-input-form">
            <label id="customInputLabel">Enter value</label>
            <input id="customInputField" autocomplete="off" />
            <div class="profile-modal-actions">
              <button type="button" class="profile-secondary-btn" id="customInputCancel">Cancel</button>
              <button type="submit" class="profile-primary-btn">Save</button>
            </div>
          </form>
        </div>`;
      document.body.appendChild(modal);
      modal.querySelector('.profile-close-btn').addEventListener('click', ()=> modal.classList.remove('show'));
      modal.querySelector('#customInputCancel').addEventListener('click', ()=> modal.classList.remove('show'));
      modal.addEventListener('click', (e)=>{ if(e.target === modal) modal.classList.remove('show'); });
    }

    const titleEl = modal.querySelector('#customInputTitle');
    const labelEl = modal.querySelector('#customInputLabel');
    const inputEl = modal.querySelector('#customInputField');
    const form = modal.querySelector('#customInputForm');

    titleEl.textContent = title;
    labelEl.textContent = label;
    inputEl.type = type;
    inputEl.value = value || '';

    form.onsubmit = (e) => {
      e.preventDefault();
      const newValue = inputEl.value.trim();
      if(!newValue){
        ensureToast('Please enter a value');
        return;
      }
      if(typeof onSave === 'function') onSave(newValue);
      modal.classList.remove('show');
    };

    modal.classList.add('show');
    setTimeout(()=> inputEl.focus(), 80);
  }



  // Profile dropdown menu items
  const menuButtons = Array.from(document.querySelectorAll('#profileMenu button'));
  menuButtons.forEach(btn => {
    const label = btn.textContent.trim().toLowerCase();
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      document.getElementById('profileMenu')?.classList.remove('show');
      if(label.includes('my profile')) return showModal('myProfileModal');
      if(label.includes('wallet')) return showModal('walletSettingsModal');
      if(label.includes('security')) return showModal('securityModal');
      if(label.includes('logout')) return showModal('logoutModal');
    });
  });

  // Topbar bell and message buttons
  const topIcons = Array.from(document.querySelectorAll('.topbar-actions > .icon-btn'));
  topIcons[0]?.addEventListener('click', (e)=>{ e.stopPropagation(); showModal('notificationsModal'); });
  topIcons[1]?.addEventListener('click', (e)=>{ e.stopPropagation(); if(typeof openMessages === 'function') openMessages('family'); });

  // My profile inner buttons
  document.addEventListener('click', (e)=>{
    const profileAction = e.target.closest('[data-profile-action]')?.dataset.profileAction;
    const walletAction = e.target.closest('[data-wallet-action]')?.dataset.walletAction;
    const securityAction = e.target.closest('[data-security-action]')?.dataset.securityAction;
    const logoutAction = e.target.closest('[data-logout-action]')?.dataset.logoutAction;
    const removeDevice = e.target.closest('[data-remove-device]');
    if(removeDevice){
      const row = removeDevice.closest('.security-detail-item');
      if(row) row.remove();
      ensureToast('Device removed');
      return;
    }

    if(profileAction){
      if(profileAction === 'editName'){
        openCustomInputModal({
          title: 'Edit Name',
          label: 'Full name',
          value: document.getElementById('profileFullName')?.textContent || 'Chinedu Okafor',
          onSave: (val) => {
            document.getElementById('profileFullName').textContent = val;
            const nameText = val.split(' ')[0] || val;
            document.querySelector('.profile h4') && (document.querySelector('.profile h4').textContent = nameText);
            ensureToast('Name updated');
          }
        });
      }
      if(profileAction === 'editEmail'){
        openCustomInputModal({
          title: 'Change Email',
          label: 'Email address',
          type: 'email',
          value: document.getElementById('profileEmail')?.textContent || 'chinedu@gmail.com',
          onSave: (val) => {
            document.getElementById('profileEmail').textContent = val;
            document.querySelector('.profile p') && (document.querySelector('.profile p').textContent = val);
            ensureToast('Email updated');
          }
        });
      }
      if(profileAction === 'editPhone'){
        openCustomInputModal({
          title: 'Update Phone Number',
          label: 'Phone number',
          type: 'tel',
          value: document.getElementById('profilePhone')?.textContent || '+234 801 234 5678',
          onSave: (val) => {
            document.getElementById('profilePhone').textContent = val;
            ensureToast('Phone number updated');
          }
        });
      }
      if(profileAction === 'manageBank'){
        document.getElementById('myProfileModal')?.classList.remove('show');
        showModal('walletSettingsModal');
      }
      if(profileAction === 'saveProfile') ensureToast('Profile changes saved');
    }

    if(walletAction){
      if(walletAction === 'copy'){
        navigator.clipboard?.writeText('1029384756');
        ensureToast('Wallet account copied');
      }
      if(walletAction === 'details'){
        document.getElementById('walletSettingsModal')?.classList.remove('show');
        if(typeof openDetail === 'function') openDetail('wallet'); else ensureToast('Wallet details opened');
      }
      if(walletAction === 'changeBank'){
        openCustomInputModal({
          title: 'Change Withdrawal Bank',
          label: 'Bank details',
          value: document.getElementById('withdrawalBankText')?.textContent || 'Access Bank •••• 1234',
          onSave: (val) => {
            document.getElementById('withdrawalBankText').textContent = val;
            document.getElementById('profileBank') && (document.getElementById('profileBank').textContent = val);
            ensureToast('Withdrawal bank updated');
          }
        });
      }
      if(walletAction === 'changePin') ensureToast('Transaction PIN update started');
      if(walletAction === 'autoCredit'){
        const el = document.getElementById('autoCreditText');
        el.textContent = el.textContent === 'Active' ? 'Paused' : 'Active';
        ensureToast('Auto wallet credit updated');
      }
      if(walletAction === 'limit'){
        openCustomInputModal({
          title: 'Adjust Withdrawal Limit',
          label: 'Daily withdrawal limit',
          value: document.getElementById('withdrawalLimitText')?.textContent || '₦500,000 daily',
          onSave: (val) => {
            document.getElementById('withdrawalLimitText').textContent = val;
            ensureToast('Withdrawal limit updated');
          }
        });
      }
    }

    if(securityAction){
      if(securityAction === 'password'){
        openCustomInputModal({
          title: 'Change Password',
          label: 'New password',
          type: 'password',
          value: '',
          onSave: () => {
            ensureToast('Password updated successfully');
          }
        });
      }

      if(securityAction === 'pin'){
        openCustomInputModal({
          title: 'Update Transaction PIN',
          label: 'Enter new 4-digit PIN',
          type: 'password',
          value: '',
          onSave: () => {
            const pinText = document.getElementById('pinStatusText');
            if(pinText) pinText.textContent = 'Enabled';
            ensureToast('Transaction PIN updated');
          }
        });
      }

      if(securityAction === '2fa'){
        const btn = e.target.closest('[data-security-action]');
        const isEnabled = btn.classList.contains('is-enabled');
        if(isEnabled){
          btn.textContent = 'Enable';
          btn.classList.remove('is-enabled');
          ensureToast('Two-factor authentication disabled');
        } else {
          btn.textContent = 'Enabled';
          btn.classList.add('is-enabled');
          ensureToast('Two-factor authentication enabled');
        }
      }

      if(securityAction === 'devices'){
        ensureModal('devicesModal','Login Devices', `
          <div class="security-detail-list">
            <div class="security-detail-item">
              <span><i class="fa-brands fa-chrome"></i></span>
              <div>
                <strong>Chrome on Windows</strong>
                <small>Current device • Active now • Abuja, Nigeria</small>
              </div>
              <button type="button" class="profile-secondary-btn">Current</button>
            </div>
            <div class="security-detail-item">
              <span><i class="fa-solid fa-mobile-screen"></i></span>
              <div>
                <strong>Mobile Browser</strong>
                <small>Last active 2 days ago</small>
              </div>
              <button type="button" class="profile-danger-btn mini-danger" data-remove-device>Remove</button>
            </div>
          </div>
        `, 'profile-wide-modal');
        showModal('devicesModal');
      }

      if(securityAction === 'biometric'){
        const btn = e.target.closest('[data-security-action]');
        const isEnabled = btn.classList.contains('is-enabled');
        if(isEnabled){
          btn.textContent = 'Setup';
          btn.classList.remove('is-enabled');
          ensureToast('Biometric login disabled');
        } else {
          btn.textContent = 'Enabled';
          btn.classList.add('is-enabled');
          ensureToast('Biometric login enabled');
        }
      }
    }

    if(logoutAction){
      if(logoutAction === 'cancel') document.getElementById('logoutModal')?.classList.remove('show');
      if(logoutAction === 'logout'){
        document.getElementById('logoutModal')?.classList.remove('show');
        localStorage.removeItem('ajoLoggedIn');
        ensureToast('Logged out successfully');
        setTimeout(() => {
          window.location.href = AUTH_URL;
        }, 700);
      }
    }
  });
})();

/* Sidebar navigation fix: active states + dashboard/settings routing */
(function(){
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function navName(btn){
    return (btn?.querySelector('span')?.textContent || btn?.textContent || '').trim().toLowerCase();
  }

  function setActiveNav(name){
    navLinks.forEach(btn => {
      const match = navName(btn).includes(name);
      btn.classList.toggle('active', match);
    });
  }

  function showDashboard(){
    if(typeof closeDetailPage === 'function') closeDetailPage();
    document.getElementById('messagesDashboard')?.classList.remove('show');
    document.querySelector('.content-grid')?.classList.remove('hidden');
    document.getElementById('app')?.classList.remove('detail-mode');
    setActiveNav('dashboard');
    window.scrollTo(0, 0);
  }

  function ensureSettingsModal(){
    let modal = document.getElementById('ajoSettingsModal');
    if(modal) return modal;

    modal = document.createElement('div');
    modal.className = 'modal-backdrop profile-modal-backdrop';
    modal.id = 'ajoSettingsModal';
    modal.innerHTML = `
      <div class="modal profile-wide-modal">
        <div class="profile-modal-head">
          <h3>Settings</h3>
          <button type="button" class="profile-close-btn" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="profile-grid">
          <div class="profile-info-card"><small>Profile</small><strong>Manage your account details</strong><button type="button" data-open-profile-modal="myProfileModal">Open Profile</button></div>
          <div class="profile-info-card"><small>Wallet</small><strong>Account, withdrawals and PIN</strong><button type="button" data-open-profile-modal="walletSettingsModal">Wallet Settings</button></div>
          <div class="profile-info-card"><small>Security</small><strong>Password, PIN and devices</strong><button type="button" data-open-profile-modal="securityModal">Security Settings</button></div>
          <div class="profile-info-card"><small>Notifications</small><strong>Payment and group alerts</strong><button type="button" data-open-profile-modal="notificationsModal">Notification Settings</button></div>
        </div>
      </div>`;
    document.body.appendChild(modal);

    modal.querySelector('.profile-close-btn')?.addEventListener('click', () => modal.classList.remove('show'));
    modal.addEventListener('click', e => {
      if(e.target === modal) modal.classList.remove('show');
      const targetModalId = e.target.closest('[data-open-profile-modal]')?.dataset.openProfileModal;
      if(targetModalId){
        modal.classList.remove('show');
        document.getElementById(targetModalId)?.classList.add('show');
      }
    });
    return modal;
  }

  function openSettings(){
    document.getElementById('messagesDashboard')?.classList.remove('show');
    setActiveNav('settings');
    ensureSettingsModal().classList.add('show');
  }

  navLinks.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = navName(btn);
      if(text.includes('dashboard')) return showDashboard();
      if(text.includes('wallet')) { setActiveNav('wallet'); return; }
      if(text.includes('groups')) { setActiveNav('groups'); return; }
      if(text.includes('transactions')) { setActiveNav('transactions'); return; }
      if(text.includes('messages')) { setActiveNav('messages'); return; }
      if(text.includes('invite')) { setActiveNav('invite'); return; }
      if(text.includes('support')) { setActiveNav('support'); return; }
      if(text.includes('settings')) return openSettings();
    });
  });

  document.querySelectorAll('.detail-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = (btn.dataset.page || '').toLowerCase();
      if(page.includes('wallet')) setActiveNav('wallet');
      else if(page.includes('group')) setActiveNav('groups');
      else if(page.includes('transaction')) setActiveNav('transactions');
    });
  });

  document.getElementById('backToDashboard')?.addEventListener('click', showDashboard);
  document.addEventListener('click', e => {
    if(e.target.closest('#backDetailInline') || e.target.closest('#backDetail')){
      setTimeout(showDashboard, 0);
    }
  });
})();
