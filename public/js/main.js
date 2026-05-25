const complaintForm = document.getElementById('complaint-form');
const submitMessage = document.getElementById('submit-message');
const trackButton = document.getElementById('track-button');
const trackResult = document.getElementById('track-result');
const liveCount = document.getElementById('live-count');

async function refreshLiveCount() {
  try {
    const response = await fetch('/api/public/summary');
    const data = await response.json();
    if (response.ok) {
      liveCount.textContent = data.data.total;
    }
  } catch (error) {
    console.error('Live count error', error);
  }
}

complaintForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  submitMessage.textContent = '';

  const payload = {
    name: document.getElementById('fullName').value.trim(),
    email: document.getElementById('email').value.trim(),
    category: document.getElementById('category').value,
    priority: document.getElementById('priority').value,
    title: document.getElementById('title').value.trim(),
    description: document.getElementById('description').value.trim()
  };

  if (!payload.name || !payload.email || !payload.category || !payload.priority || !payload.title || !payload.description) {
    submitMessage.textContent = 'Please complete all fields before submitting.';
    submitMessage.style.color = '#ffb3b3';
    return;
  }

  const response = await fetch('/api/complaints', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  if (response.ok) {
    submitMessage.textContent = `Complaint submitted successfully! Your ID is ${result.data.id}`;
    submitMessage.style.color = '#a6ffb1';
    complaintForm.reset();
    refreshLiveCount();
  } else {
    submitMessage.textContent = result.message || 'Submission failed. Please try again.';
    submitMessage.style.color = '#ffb3b3';
  }
});

trackButton.addEventListener('click', async () => {
  const complaintId = document.getElementById('trackId').value.trim();
  trackResult.textContent = '';

  if (!complaintId) {
    trackResult.textContent = 'Enter a complaint ID to track the status.';
    return;
  }

  const response = await fetch(`/api/complaints/${complaintId}`);
  const result = await response.json();

  if (response.ok) {
    const complaint = result.data;
    trackResult.innerHTML = `
      <div><strong>ID:</strong> ${complaint.id}</div>
      <div><strong>Status:</strong> ${complaint.status}</div>
      <div><strong>Title:</strong> ${complaint.title}</div>
      <div><strong>Priority:</strong> ${complaint.priority}</div>
      <div><strong>Updated:</strong> ${new Date(complaint.updatedAt).toLocaleString()}</div>
      <div><strong>Message:</strong> ${complaint.description}</div>
    `;
  } else {
    trackResult.textContent = result.message || 'Complaint not found. Please verify the ID.';
  }
});

refreshLiveCount();
