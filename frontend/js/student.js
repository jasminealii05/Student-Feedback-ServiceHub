
const feedbackList = document.getElementById('feedbackList');
const statusFilter = document.getElementById('statusFilter');
const studentSearchInput = document.getElementById('studentSearchInput');
const logoutBtn = document.getElementById('logoutBtn');

let allFeedback = [];

// Load feedback from the database
async function loadFeedback() {
    try {
        const response = await fetch('/api/feedback');
        const data = await response.json();

        if (!response.ok) {
            feedbackList.textContent = data.message || 'Could not load feedback.';
            return;
        }

        allFeedback = data.feedback;
        console.log('Feedback API response:', data);
console.log('Loaded feedback:', allFeedback);
        displayFeedback(allFeedback);

    } catch (error) {
        feedbackList.textContent = 'Could not connect to the server.';
    }
}

// Display feedback on the dashboard

function displayFeedback(feedback) {
    feedbackList.replaceChildren();

    // Update dashboard statistics
    const totalCount = document.getElementById('totalCount');
    const pendingCount = document.getElementById('pendingCount');
    const resolvedCount = document.getElementById('resolvedCount');

    if (totalCount) {
        totalCount.textContent = allFeedback.length;
        pendingCount.textContent = allFeedback.filter(
            item => item.status === 'Pending'
        ).length;

        resolvedCount.textContent = allFeedback.filter(
            item => item.status === 'Resolved'
        ).length;
    }

    // Display feedback records
    if (feedback.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.textContent = 'No feedback found.';
        feedbackList.appendChild(emptyMessage);
        return;
    }

    feedback.forEach(item => {
        const card = document.createElement('div');
        card.className = 'feedback-card';

        const title = document.createElement('h3');
        title.textContent = item.title;

        const category = document.createElement('p');
        category.textContent = `Category: ${item.category}`;

        const description = document.createElement('p');
        description.textContent = item.description;

       const status = document.createElement('span');
status.className = 'status-badge';

if (item.status === 'Pending') {
    status.classList.add('status-pending');
} else if (item.status === 'In Progress') {
    status.classList.add('status-progress');
} else {
    status.classList.add('status-resolved');
}

status.textContent = item.status;

        card.append(title, category, description, status);
        feedbackList.appendChild(card);
    });
}


// Filter feedback by status
// Search and filter student feedback
function filterStudentFeedback() {
    const selectedStatus = statusFilter.value;
    const searchText = studentSearchInput.value.toLowerCase().trim();

    const filteredFeedback = allFeedback.filter(item => {
        const matchesStatus =
            selectedStatus === 'all' ||
            item.status === selectedStatus;

        const matchesSearch =
            item.title.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText);

        return matchesStatus && matchesSearch;
    });

    displayFeedback(filteredFeedback);
}

statusFilter.addEventListener('change', filterStudentFeedback);

studentSearchInput.addEventListener('input', filterStudentFeedback);

// Logout
logoutBtn.addEventListener('click', async () => {
    const response = await fetch('/api/auth/logout', {
        method: 'POST'
    });

    if (response.ok) {
        window.location.href = 'login.html';
    }
});

// Load feedback when the page opens
loadFeedback();
