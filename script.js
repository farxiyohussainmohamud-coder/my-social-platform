// --- BOGGA LOGIN ---
const authForm = document.getElementById('auth-form');
if (authForm) {
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        
        if (user.length >= 3) {
            localStorage.setItem('currentUser', user);
            window.location.href = 'home.html';
        } else {
            document.getElementById('error-msg').style.display = 'block';
        }
    });
}

// --- BOGGA HOME ---
const postBtn = document.getElementById('post-btn');
const userDisplay = document.getElementById('user-display');

// Soo saar magaca isticmaalaha haddii uu joogo Home
if (userDisplay) {
    const savedUser = localStorage.getItem('currentUser') || "Guest";
    userDisplay.innerText = `👤 ${savedUser}`;
}

if (postBtn) {
    postBtn.addEventListener('click', () => {
        const content = document.getElementById('post-content');
        const feed = document.getElementById('feed-container');

        if (content.value.trim() !== "") {
            // DOM Creation
            const div = document.createElement('div');
            div.className = 'post-card';
            div.innerHTML = `
                <strong>${localStorage.getItem('currentUser')}</strong>
                <p>${content.value}</p>
                <small style="color: gray;">Hadda • Public</small>
            `;
            
            feed.prepend(div); // Ku dar qoraalka ugu sareeya
            content.value = ""; // Nadiifi meesha
        } else {
            alert("Fadlan wax qor!");
        }
    });
}