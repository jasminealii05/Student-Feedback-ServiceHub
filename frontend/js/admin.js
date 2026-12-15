
const feedbackList = document.getElementById('feedbackList');
const statusFilter = document.getElementById('statusFilter');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const message = document.getElementById('message');
const logoutBtn = document.getElementById('logoutBtn');

let allFeedback = [];

// Load all feedback from the backend
async function loadFeedback() {
    try {
        const response = await fetch('/api/admin/feedback');
        const data = await response.json();

        if (!response.ok) {
            feedbackList.textContent = data.message || 'Could not load feedback.';
            return;
        }

        allFeedback = data.feedback;
        displayFeedback(allFeedback);

    } catch (error) {
        feedbackList.textContent = 'Could not connect to the server.';
    }
}

// Display feedback records
function displayFeedback(feedback) {
    feedbackList.replaceChildren();

    // Update admin dashboard statistics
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


    if (feedback.length === 0) {
        feedbackList.textContent = 'No feedback found.';
        return;
    }

    feedback.forEach(item => {
        const card = document.createElement('div');
        card.className = 'feedback-card';

        const title = document.createElement('h3');
        title.textContent = item.title;

        const student = document.createElement('p');
        student.textContent = `Student: ${item.student_name}`;

        const email = document.createElement('p');
        email.textContent = `Email: ${item.student_email}`;

        const category = document.createElement('p');
        category.textContent = `Category: ${item.category}`;

        const description = document.createElement('p');
        description.textContent = item.description;


const statusBadge = document.createElement('span');
statusBadge.className = 'status-badge';

if (item.status === 'Pending') {
    statusBadge.classList.add('status-pending');
} else if (item.status === 'In Progress') {
    statusBadge.classList.add('status-progress');
} else {
    statusBadge.classList.add('status-resolved');
}

statusBadge.textContent = item.status;


        const statusLabel = document.createElement('label');
        statusLabel.textContent = 'Update Status: ';

        const statusSelect = document.createElement('select');

        ['Pending', 'In Progress', 'Resolved'].forEach(status => {
            const option = document.createElement('option');
            option.value = status;
            option.textContent = status;
            statusSelect.appendChild(option);
        });

        statusSelect.value = item.status;
        statusSelect.setAttribute('aria-label', `Status for ${item.title}`);

        const updateButton = document.createElement('button');
        updateButton.textContent = 'Update Status';

        updateButton.addEventListener('click', () => {
            updateStatus(item.feedback_id, statusSelect.value);
        });
        const deleteButton = document.createElement('button');
deleteButton.textContent = 'Delete Feedback';

deleteButton.addEventListener('click', () => {
    deleteFeedback(item.feedback_id);
});

        statusLabel.appendChild(statusSelect);
  card.append(
    title,
    student,
    email,
    category,
    description,
    statusBadge,
    statusLabel,
    updateButton,
    deleteButton
);

        feedbackList.appendChild(card);
    });
}

// Update feedback status
async function updateStatus(id, status) {
    try {
        const response = await fetch(`/api/admin/feedback/${id}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status })
        });

        const data = await response.json();
        message.textContent = data.message;

        if (response.ok) {
            message.style.color = 'green';
            await loadFeedback();
        } else {
            message.style.color = 'red';
        }

    } catch (error) {
        message.textContent = 'Could not connect to the server.';
        message.style.color = 'red';
    }
}
// Delete feedback
async function deleteFeedback(id) {
    const confirmed = confirm(
        'Are you sure you want to delete this feedback?'
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`/api/admin/feedback/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();
        message.textContent = data.message;

        if (response.ok) {
            message.style.color = 'green';
            await loadFeedback();
        } else {
            message.style.color = 'red';
        }

    } catch (error) {
        message.textContent = 'Could not connect to the server.';
        message.style.color = 'red';
    }
}

// Filter and search feedback
function filterFeedback() {
    const selectedStatus = statusFilter.value;
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredFeedback = allFeedback.filter(item => {

        const matchesStatus =
            selectedStatus === 'all' ||
            item.status === selectedStatus;

        const matchesSearch =
            item.title.toLowerCase().includes(searchText) ||
            item.student_name.toLowerCase().includes(searchText) ||
            item.student_email.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText);

        return matchesStatus && matchesSearch;
    });

    displayFeedback(filteredFeedback);
}

statusFilter.addEventListener('change', filterFeedback);

searchInput.addEventListener('input', filterFeedback);
// Clear search
clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    statusFilter.value = 'all';
    filterFeedback();
});

// Logout
logoutBtn.addEventListener('click', async () => {
    const response = await fetch('/api/auth/logout', {
        method: 'POST'
    });

    if (response.ok) {
        window.location.href = 'login.html';
    }
});

// Load feedback when dashboard opens
loadFeedback();
