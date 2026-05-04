// --- FUNÇÃO 1: PokéAPI ---
function fetchPokemon() {
    const randomId = Math.floor(Math.random() * 151) + 1;
    fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('pokemon-container');
            container.innerHTML = `
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <h3>${data.name}</h3>
                <p>Peso: ${data.weight} | Altura: ${data.height}</p>
            `;
        })
        .catch(err => console.error("Erro na PokéAPI:", err));
}

// --- FUNÇÃO 2: Random User ---
function fetchRandomUser() {
    fetch('https://randomuser.me/api/')
        .then(response => response.json())
        .then(data => {
            const user = data.results[0];
            const container = document.getElementById('user-container');
            container.innerHTML = `
                <img src="${user.picture.large}" alt="Foto do usuário">
                <h3>${user.name.first} ${user.name.last}</h3>
                <p>${user.email}</p>
                <p>📍 ${user.location.city}, ${user.location.country}</p>
            `;
        })
        .catch(err => console.error("Erro na Random User:", err));
}

// --- FUNÇÃO 3: JSONPlaceholder ---
function fetchPost() {
    // Pegando um post aleatório entre 1 e 100
    const postId = Math.floor(Math.random() * 100) + 1;
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        .then(response => response.json())
        .then(post => {
            const container = document.getElementById('post-container');
            container.innerHTML = `
                <h4 style="color: #2980b9; margin-top: 15px;">${post.title}</h4>
                <p style="font-size: 0.9rem; margin-top: 10px;">${post.body.substring(0, 100)}...</p>
            `;
        })
        .catch(err => console.error("Erro na JSONPlaceholder:", err));
}

// Chamar as funções assim que a página carregar
window.onload = () => {
    fetchPokemon();
    fetchRandomUser();
    fetchPost();
};
