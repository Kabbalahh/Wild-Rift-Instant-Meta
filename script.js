const searchInput = document.getElementById('search');
const resultsDiv = document.getElementById('results');
let championsData = [];

// Carrega os dados assim que o site abre
async function loadData() {
    try {
        const response = await fetch('data.json');
        championsData = await response.json();
        renderChampions(championsData); // Mostra tudo inicialmente
    } catch (error) {
        console.error("Erro ao carregar builds:", error);
    }
}

// Renderiza os cards na tela
function renderChampions(champions) {
    resultsDiv.innerHTML = ''; // Limpa resultados anteriores
    
    champions.forEach(champ => {
        const card = `
            <div class="card">
                <img src="${champ.img}" alt="${champ.name}">
                <div class="info">
                    <h2>${champ.name} <span class="tag">${champ.role}</span></h2>
                    <p><strong>Runas:</strong> ${champ.runes.join(', ')}</p>
                    <p><strong>Itens:</strong> ${champ.items.join(', ')}</p>
                </div>
            </div>
        `;
        resultsDiv.innerHTML += card;
    });
}

// Filtro de busca (Super rápido)
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = championsData.filter(champ => 
        champ.name.toLowerCase().includes(term) || 
        champ.role.toLowerCase().includes(term)
    );
    renderChampions(filtered);
});

loadData();