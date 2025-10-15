// Fetch all cigarettes data when page loads
window.addEventListener('DOMContentLoaded', () => {
    fetch('/cigarettes')
        .then(response => response.json())
        .then(data => {
            displayCigarettes(data.data);
        })
        .catch(error => console.error('Error fetching data:', error));
});

function displayCigarettes(cigarettes) {
    const container = document.getElementById('cigarette-list');
    
    cigarettes.forEach(cig => {
        const div = document.createElement('div');
        div.className = 'cigarette-item';
        div.innerHTML = `
            <h3>${cig.name}</h3>
            <p>${cig.info}</p>
        `;
        container.appendChild(div);
    });
}