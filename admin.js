// Display confessions from localStorage
function renderConfessions() {
    const confessions = JSON.parse(localStorage.getItem('confessions') || '[]');
    const list = document.getElementById('confessionsList');
    if (confessions.length === 0) {
        list.innerHTML = '<p>No confessions submitted yet.</p>';
        return;
    }
    list.innerHTML = '';
    confessions.forEach(conf => {
        const div = document.createElement('div');
        div.className = 'confession';
        div.innerHTML = `
            <div class="category">Category: ${conf.category}</div>
            <div class="date">${new Date(conf.date).toLocaleString()}</div>
            <div class="story">${conf.story.replace(/</g, '&lt;')}</div>
            ${conf.fileName ? `<div class="file-link">File: ${conf.fileName}</div>` : ''}
        `;
        list.appendChild(div);
    });
}

document.addEventListener('DOMContentLoaded', renderConfessions);
