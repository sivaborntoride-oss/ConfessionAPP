// Store confessions in localStorage
function saveConfession(confession) {
    let confessions = JSON.parse(localStorage.getItem('confessions') || '[]');
    confessions.push(confession);
    localStorage.setItem('confessions', JSON.stringify(confessions));
}

document.getElementById('confessionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const category = document.getElementById('category').value;
    const story = document.getElementById('story').value;
    const fileInput = document.getElementById('file');
    let fileName = '';
    if (fileInput.files.length > 0) {
        fileName = fileInput.files[0].name;
    }
    const confession = {
        category,
        story,
        fileName,
        date: new Date().toISOString()
    };
    saveConfession(confession);
    document.getElementById('confessionForm').reset();
    document.getElementById('successMsg').classList.remove('hidden');
    setTimeout(() => {
        document.getElementById('successMsg').classList.add('hidden');
    }, 2000);
});
