
const feedbackForm = document.getElementById('feedbackForm');
const message = document.getElementById('message');

feedbackForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const title = document.getElementById('title').value.trim();
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value.trim();
    const rating = document.getElementById('rating').value;

    try {
        const response = await fetch('/api/feedback', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title,
                category,
                description,
                rating
            })
        });

        const data = await response.json();

        message.textContent = data.message;

        if (data.success) {
            message.style.color = 'green';
            feedbackForm.reset();
        } else {
            message.style.color = 'red';
        }

    } catch (error) {
        message.textContent = 'Could not connect to the server.';
        message.style.color = 'red';
    }
});
