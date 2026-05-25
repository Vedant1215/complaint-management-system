const adminToken = localStorage.getItem('adminToken');
const logoutBtn = document.getElementById('logoutBtn');
const statTotal = document.getElementById('stat-total');
const statPending = document.getElementById('stat-pending');
const statResolved = document.getElementById('stat-resolved');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const complaintTableBody = document.getElementById('complaintTableBody');
const rowTemplate = document.getElementById('row-template');

if (!adminToken) {
  window.location.href = '/admin';
}

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('adminToken');
  window.location.href = '/admin';
});

const authHeaders = {
  'Content-Type': 'application/json',
  'x-admin-token': adminToken
};

async function loadDashboard() {
  const response = await fetch('/api/admin/stats', { headers: authHeaders });
  if (!response.ok) {
    localStorage.removeItem('adminToken');
    window.location.href = '/admin';
    return;
  }

  const result = await response.json();
  statTotal.textContent = result.stats.total;
  statPending.textContent = result.stats.pending;
  statResolved.textContent = result.stats.resolved;
}

function createBadge(status) {
  const badge = document.createElement('span');
  badge.className = 'status-badge';
  if (status === 'Pending') {
    badge.classList.add('badge-pending');
  } else if (status === 'In Progress') {
    badge.classList.add('badge-progress');
  } else {
    badge.classList.add('badge-resolved');
  }
  badge.textContent = status;
  return badge;
}

function formatPriority(priority) {
  const span = document.createElement('span');
  span.textContent = priority;
  span.className = `priority-${priority.toLowerCase()}`;
  return span;
}

async function fetchComplaints(query = '') {
  const response = await fetch('/api/complaints', { headers: authHeaders });
  if (!response.ok) return [];
  const result = await response.json();
  return result.data.filter((complaint) => {
    if (!query) return true;
    const text = `${complaint.id} ${complaint.name} ${complaint.email} ${complaint.category} ${complaint.status}`.toLowerCase();
    return text.includes(query.toLowerCase());
  });
}

function buildTableRows(complaints) {
  complaintTableBody.innerHTML = '';
  complaints.forEach((complaint) => {
    const row = document.importNode(rowTemplate.content, true);
    row.querySelector('.id-cell').textContent = complaint.id;
    row.querySelector('.name-cell').textContent = complaint.name;
    row.querySelector('.email-cell').textContent = complaint.email;
    row.querySelector('.category-cell').textContent = complaint.category;
    row.querySelector('.priority-cell').appendChild(formatPriority(complaint.priority));
    row.querySelector('.status-cell').appendChild(createBadge(complaint.status));
    row.querySelector('.time-cell').textContent = new Date(complaint.createdAt).toLocaleDateString();

    const actionsCell = row.querySelector('.actions-cell');
    const updateBtn = document.createElement('button');
    updateBtn.className = 'action-btn';
    updateBtn.textContent = 'Status';
    updateBtn.addEventListener('click', () => showStatusMenu(complaint.id, complaint.status));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'action-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => handleDelete(complaint.id));

    actionsCell.appendChild(updateBtn);
    actionsCell.appendChild(deleteBtn);
    complaintTableBody.appendChild(row);
  });
}

async function showStatusMenu(id, currentStatus) {
  const nextStatus = currentStatus === 'Pending' ? 'In Progress' : currentStatus === 'In Progress' ? 'Resolved' : 'Pending';
  if (!confirm(`Change status for ${id} to ${nextStatus}?`)) return;
  await updateStatus(id, nextStatus);
}

async function updateStatus(id, status) {
  const response = await fetch(`/api/complaints/${id}`, {
    method: 'PATCH',
    headers: authHeaders,
    body: JSON.stringify({ status })
  });
  if (response.ok) {
    refreshPage();
  } else {
    alert('Unable to update status.');
  }
}

async function handleDelete(id) {
  if (!confirm(`Delete complaint ${id}? This cannot be undone.`)) return;
  const response = await fetch(`/api/complaints/${id}`, {
    method: 'DELETE',
    headers: authHeaders
  });
  if (response.ok) {
    refreshPage();
  } else {
    alert('Unable to delete complaint.');
  }
}

async function refreshPage() {
  loadDashboard();
  const query = searchInput.value.trim();
  const data = await fetchComplaints(query);
  buildTableRows(data);
}

searchBtn.addEventListener('click', refreshPage);
refreshBtn.addEventListener('click', () => {
  searchInput.value = '';
  refreshPage();
});

loadDashboard();
refreshPage();
