const analyzeBtn = document.getElementById('analyzeBtn');
const resultsDiv = document.getElementById('results');
const loadingDiv = document.getElementById('loading');

// Sample YouTube comments
const sampleComments = [
    "This video is absolutely amazing! I loved every second of it.",
    "Worst content I've ever seen. Completely disappointed.",
    "The quality is okay, nothing special.",
    "Great insights and very helpful! Thanks for sharing.",
    "This is just propaganda and misinformation.",
    "Interesting perspective, but I disagree with some points.",
    "Best video on this topic! Highly recommended.",
    "Boring and waste of time.",
    "Pretty good explanation, could be better though."
];

analyzeBtn.addEventListener('click', async () => {
    resultsDiv.innerHTML = '';
    loadingDiv.style.display = 'block';

    try {
        const response = await fetch('http://localhost:5000/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ comments: sampleComments })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        loadingDiv.style.display = 'none';
        displayResults(data);
    } catch (error) {
        loadingDiv.style.display = 'none';
        resultsDiv.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
});

function displayResults(data) {
    if (!data.predictions || data.predictions.length === 0) {
        resultsDiv.innerHTML = '<p>No results received.</p>';
        return;
    }

    const resultHTML = data.predictions
        .map((item, index) => {
            const sentiment = item.sentiment || 'neutral';
            const comment = sampleComments[index] || item.comment;
            return `
                <div class="sentiment-item ${sentiment}">
                    <div class="comment-text">"${comment}"</div>
                    <span class="sentiment-badge ${sentiment}">${sentiment.toUpperCase()}</span>
                </div>
            `;
        })
        .join('');

    resultsDiv.innerHTML = resultHTML;
}