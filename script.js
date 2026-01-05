// Datos completos de la tabla periódica
const elements = [
    { name: "Hidrógeno", symbol: "H", atomicNumber: 1, group: 1, period: 1, category: "no-metal" },
    { name: "Helio", symbol: "He", atomicNumber: 2, group: 18, period: 1, category: "noble-gas" },
    { name: "Litio", symbol: "Li", atomicNumber: 3, group: 1, period: 2, category: "alkali" },
    { name: "Berilio", symbol: "Be", atomicNumber: 4, group: 2, period: 2, category: "alkaline-earth" },
    { name: "Boro", symbol: "B", atomicNumber: 5, group: 13, period: 2, category: "metalloid" },
    { name: "Carbono", symbol: "C", atomicNumber: 6, group: 14, period: 2, category: "no-metal" },
    { name: "Nitrógeno", symbol: "N", atomicNumber: 7, group: 15, period: 2, category: "no-metal" },
    { name: "Oxígeno", symbol: "O", atomicNumber: 8, group: 16, period: 2, category: "no-metal" },
    { name: "Flúor", symbol: "F", atomicNumber: 9, group: 17, period: 2, category: "halogen" },
    { name: "Neón", symbol: "Ne", atomicNumber: 10, group: 18, period: 2, category: "noble-gas" },
    { name: "Sodio", symbol: "Na", atomicNumber: 11, group: 1, period: 3, category: "alkali" },
    { name: "Magnesio", symbol: "Mg", atomicNumber: 12, group: 2, period: 3, category: "alkaline-earth" },
    { name: "Aluminio", symbol: "Al", atomicNumber: 13, group: 13, period: 3, category: "post-transition" },
    { name: "Silicio", symbol: "Si", atomicNumber: 14, group: 14, period: 3, category: "metalloid" },
    { name: "Fósforo", symbol: "P", atomicNumber: 15, group: 15, period: 3, category: "no-metal" },
    { name: "Azufre", symbol: "S", atomicNumber: 16, group: 16, period: 3, category: "no-metal" },
    { name: "Cloro", symbol: "Cl", atomicNumber: 17, group: 17, period: 3, category: "halogen" },
    { name: "Argón", symbol: "Ar", atomicNumber: 18, group: 18, period: 3, category: "noble-gas" },
    { name: "Potasio", symbol: "K", atomicNumber: 19, group: 1, period: 4, category: "alkali" },
    { name: "Calcio", symbol: "Ca", atomicNumber: 20, group: 2, period: 4, category: "alkaline-earth" },
    { name: "Escandio", symbol: "Sc", atomicNumber: 21, group: 3, period: 4, category: "transition" },
    { name: "Titanio", symbol: "Ti", atomicNumber: 22, group: 4, period: 4, category: "transition" },
    { name: "Vanadio", symbol: "V", atomicNumber: 23, group: 5, period: 4, category: "transition" },
    { name: "Cromo", symbol: "Cr", atomicNumber: 24, group: 6, period: 4, category: "transition" },
    { name: "Manganeso", symbol: "Mn", atomicNumber: 25, group: 7, period: 4, category: "transition" },
    { name: "Hierro", symbol: "Fe", atomicNumber: 26, group: 8, period: 4, category: "transition" },
    { name: "Cobalto", symbol: "Co", atomicNumber: 27, group: 9, period: 4, category: "transition" },
    { name: "Níquel", symbol: "Ni", atomicNumber: 28, group: 10, period: 4, category: "transition" },
    { name: "Cobre", symbol: "Cu", atomicNumber: 29, group: 11, period: 4, category: "transition" },
    { name: "Zinc", symbol: "Zn", atomicNumber: 30, group: 12, period: 4, category: "transition" },
    { name: "Galio", symbol: "Ga", atomicNumber: 31, group: 13, period: 4, category: "post-transition" },
    { name: "Germanio", symbol: "Ge", atomicNumber: 32, group: 14, period: 4, category: "metalloid" },
    { name: "Arsénico", symbol: "As", atomicNumber: 33, group: 15, period: 4, category: "metalloid" },
    { name: "Selenio", symbol: "Se", atomicNumber: 34, group: 16, period: 4, category: "no-metal" },
    { name: "Bromo", symbol: "Br", atomicNumber: 35, group: 17, period: 4, category: "halogen" },
    { name: "Kriptón", symbol: "Kr", atomicNumber: 36, group: 18, period: 4, category: "noble-gas" },
    { name: "Rubidio", symbol: "Rb", atomicNumber: 37, group: 1, period: 5, category: "alkali" },
    { name: "Estroncio", symbol: "Sr", atomicNumber: 38, group: 2, period: 5, category: "alkaline-earth" },
    { name: "Itrio", symbol: "Y", atomicNumber: 39, group: 3, period: 5, category: "transition" },
    { name: "Circonio", symbol: "Zr", atomicNumber: 40, group: 4, period: 5, category: "transition" },
    { name: "Niobio", symbol: "Nb", atomicNumber: 41, group: 5, period: 5, category: "transition" },
    { name: "Molibdeno", symbol: "Mo", atomicNumber: 42, group: 6, period: 5, category: "transition" },
    { name: "Tecnecio", symbol: "Tc", atomicNumber: 43, group: 7, period: 5, category: "transition" },
    { name: "Rutenio", symbol: "Ru", atomicNumber: 44, group: 8, period: 5, category: "transition" },
    { name: "Rodio", symbol: "Rh", atomicNumber: 45, group: 9, period: 5, category: "transition" },
    { name: "Paladio", symbol: "Pd", atomicNumber: 46, group: 10, period: 5, category: "transition" },
    { name: "Plata", symbol: "Ag", atomicNumber: 47, group: 11, period: 5, category: "transition" },
    { name: "Cadmio", symbol: "Cd", atomicNumber: 48, group: 12, period: 5, category: "transition" },
    { name: "Indio", symbol: "In", atomicNumber: 49, group: 13, period: 5, category: "post-transition" },
    { name: "Estaño", symbol: "Sn", atomicNumber: 50, group: 14, period: 5, category: "post-transition" },
    { name: "Antimonio", symbol: "Sb", atomicNumber: 51, group: 15, period: 5, category: "metalloid" },
    { name: "Telurio", symbol: "Te", atomicNumber: 52, group: 16, period: 5, category: "metalloid" },
    { name: "Yodo", symbol: "I", atomicNumber: 53, group: 17, period: 5, category: "halogen" },
    { name: "Xenón", symbol: "Xe", atomicNumber: 54, group: 18, period: 5, category: "noble-gas" },
    { name: "Cesio", symbol: "Cs", atomicNumber: 55, group: 1, period: 6, category: "alkali" },
    { name: "Bario", symbol: "Ba", atomicNumber: 56, group: 2, period: 6, category: "alkaline-earth" },
    { name: "Lantano", symbol: "La", atomicNumber: 57, group: 0, period: 6, category: "lanthanide" },
    { name: "Cerio", symbol: "Ce", atomicNumber: 58, group: 0, period: 6, category: "lanthanide" },
    { name: "Praseodimio", symbol: "Pr", atomicNumber: 59, group: 0, period: 6, category: "lanthanide" },
    { name: "Neodimio", symbol: "Nd", atomicNumber: 60, group: 0, period: 6, category: "lanthanide" },
    { name: "Prometio", symbol: "Pm", atomicNumber: 61, group: 0, period: 6, category: "lanthanide" },
    { name: "Samario", symbol: "Sm", atomicNumber: 62, group: 0, period: 6, category: "lanthanide" },
    { name: "Europio", symbol: "Eu", atomicNumber: 63, group: 0, period: 6, category: "lanthanide" },
    { name: "Gadolinio", symbol: "Gd", atomicNumber: 64, group: 0, period: 6, category: "lanthanide" },
    { name: "Terbio", symbol: "Tb", atomicNumber: 65, group: 0, period: 6, category: "lanthanide" },
    { name: "Disprosio", symbol: "Dy", atomicNumber: 66, group: 0, period: 6, category: "lanthanide" },
    { name: "Holmio", symbol: "Ho", atomicNumber: 67, group: 0, period: 6, category: "lanthanide" },
    { name: "Erbio", symbol: "Er", atomicNumber: 68, group: 0, period: 6, category: "lanthanide" },
    { name: "Tulio", symbol: "Tm", atomicNumber: 69, group: 0, period: 6, category: "lanthanide" },
    { name: "Iterbio", symbol: "Yb", atomicNumber: 70, group: 0, period: 6, category: "lanthanide" },
    { name: "Lutecio", symbol: "Lu", atomicNumber: 71, group: 0, period: 6, category: "lanthanide" },
    { name: "Hafnio", symbol: "Hf", atomicNumber: 72, group: 4, period: 6, category: "transition" },
    { name: "Tantalio", symbol: "Ta", atomicNumber: 73, group: 5, period: 6, category: "transition" },
    { name: "Wolframio", symbol: "W", atomicNumber: 74, group: 6, period: 6, category: "transition" },
    { name: "Renio", symbol: "Re", atomicNumber: 75, group: 7, period: 6, category: "transition" },
    { name: "Osmio", symbol: "Os", atomicNumber: 76, group: 8, period: 6, category: "transition" },
    { name: "Iridio", symbol: "Ir", atomicNumber: 77, group: 9, period: 6, category: "transition" },
    { name: "Platino", symbol: "Pt", atomicNumber: 78, group: 10, period: 6, category: "transition" },
    { name: "Oro", symbol: "Au", atomicNumber: 79, group: 11, period: 6, category: "transition" },
    { name: "Mercurio", symbol: "Hg", atomicNumber: 80, group: 12, period: 6, category: "transition" },
    { name: "Talio", symbol: "Tl", atomicNumber: 81, group: 13, period: 6, category: "post-transition" },
    { name: "Plomo", symbol: "Pb", atomicNumber: 82, group: 14, period: 6, category: "post-transition" },
    { name: "Bismuto", symbol: "Bi", atomicNumber: 83, group: 15, period: 6, category: "post-transition" },
    { name: "Polonio", symbol: "Po", atomicNumber: 84, group: 16, period: 6, category: "post-transition" },
    { name: "Astato", symbol: "At", atomicNumber: 85, group: 17, period: 6, category: "halogen" },
    { name: "Radón", symbol: "Rn", atomicNumber: 86, group: 18, period: 6, category: "noble-gas" },
    { name: "Francio", symbol: "Fr", atomicNumber: 87, group: 1, period: 7, category: "alkali" },
    { name: "Radio", symbol: "Ra", atomicNumber: 88, group: 2, period: 7, category: "alkaline-earth" },
    { name: "Actinio", symbol: "Ac", atomicNumber: 89, group: 0, period: 7, category: "actinide" },
    { name: "Torio", symbol: "Th", atomicNumber: 90, group: 0, period: 7, category: "actinide" },
    { name: "Protactinio", symbol: "Pa", atomicNumber: 91, group: 0, period: 7, category: "actinide" },
    { name: "Uranio", symbol: "U", atomicNumber: 92, group: 0, period: 7, category: "actinide" },
    { name: "Neptunio", symbol: "Np", atomicNumber: 93, group: 0, period: 7, category: "actinide" },
    { name: "Plutonio", symbol: "Pu", atomicNumber: 94, group: 0, period: 7, category: "actinide" },
    { name: "Americio", symbol: "Am", atomicNumber: 95, group: 0, period: 7, category: "actinide" },
    { name: "Curio", symbol: "Cm", atomicNumber: 96, group: 0, period: 7, category: "actinide" },
    { name: "Berkelio", symbol: "Bk", atomicNumber: 97, group: 0, period: 7, category: "actinide" },
    { name: "Californio", symbol: "Cf", atomicNumber: 98, group: 0, period: 7, category: "actinide" },
    { name: "Einsteinio", symbol: "Es", atomicNumber: 99, group: 0, period: 7, category: "actinide" },
    { name: "Fermio", symbol: "Fm", atomicNumber: 100, group: 0, period: 7, category: "actinide" },
    { name: "Mendelevio", symbol: "Md", atomicNumber: 101, group: 0, period: 7, category: "actinide" },
    { name: "Nobelio", symbol: "No", atomicNumber: 102, group: 0, period: 7, category: "actinide" },
    { name: "Lawrencio", symbol: "Lr", atomicNumber: 103, group: 0, period: 7, category: "actinide" },
    { name: "Rutherfordio", symbol: "Rf", atomicNumber: 104, group: 4, period: 7, category: "transition" },
    { name: "Dubnio", symbol: "Db", atomicNumber: 105, group: 5, period: 7, category: "transition" },
    { name: "Seaborgio", symbol: "Sg", atomicNumber: 106, group: 6, period: 7, category: "transition" },
    { name: "Bohrio", symbol: "Bh", atomicNumber: 107, group: 7, period: 7, category: "transition" },
    { name: "Hassio", symbol: "Hs", atomicNumber: 108, group: 8, period: 7, category: "transition" },
    { name: "Meitnerio", symbol: "Mt", atomicNumber: 109, group: 9, period: 7, category: "transition" },
    { name: "Darmstadtio", symbol: "Ds", atomicNumber: 110, group: 10, period: 7, category: "transition" },
    { name: "Roentgenio", symbol: "Rg", atomicNumber: 111, group: 11, period: 7, category: "transition" },
    { name: "Copernicio", symbol: "Cn", atomicNumber: 112, group: 12, period: 7, category: "transition" },
    { name: "Nihonio", symbol: "Nh", atomicNumber: 113, group: 13, period: 7, category: "post-transition" },
    { name: "Flerovio", symbol: "Fl", atomicNumber: 114, group: 14, period: 7, category: "post-transition" },
    { name: "Moscovio", symbol: "Mc", atomicNumber: 115, group: 15, period: 7, category: "post-transition" },
    { name: "Livermorio", symbol: "Lv", atomicNumber: 116, group: 16, period: 7, category: "post-transition" },
    { name: "Tenesino", symbol: "Ts", atomicNumber: 117, group: 17, period: 7, category: "halogen" },
    { name: "Oganesón", symbol: "Og", atomicNumber: 118, group: 18, period: 7, category: "noble-gas" }
];

// Estado de la aplicación
let currentMode = 'name-to-symbol';
let currentElement = null;
let stats = {
    correct: 0,
    incorrect: 0,
    total: 0
};
let usedElements = [];

// Elementos del DOM
const questionEl = document.getElementById('question');
const answerInput = document.getElementById('answer');
const submitBtn = document.getElementById('submitBtn');
const skipBtn = document.getElementById('skipBtn');
const resetBtn = document.getElementById('resetBtn');
const feedbackEl = document.getElementById('feedback');
const correctEl = document.getElementById('correct');
const incorrectEl = document.getElementById('incorrect');
const totalEl = document.getElementById('total');
const modeBtns = document.querySelectorAll('.mode-btn');
const container = document.querySelector('.container');

// Table view elements
const quizArea = document.querySelector('.quiz-area');
const statsEl = document.querySelector('.stats');
const tableView = document.getElementById('tableView');
const periodicTableEl = document.getElementById('periodicTable');
const searchInput = document.getElementById('searchInput');
const elementDetail = document.getElementById('elementDetail');
const detailName = document.getElementById('detailName');
const detailSymbol = document.getElementById('detailSymbol');
const detailNumber = document.getElementById('detailNumber');
const groupsView = document.getElementById('groupsView');
const groupsContainer = document.getElementById('groupsContainer');
const graphicalTableView = document.getElementById('graphicalTableView');
const graphicalPeriodicTable = document.getElementById('graphicalPeriodicTable');
const filterBtns = document.querySelectorAll('.filter-btn');

// Modal elements
const elementModal = document.getElementById('elementModal');
const modalElementName = document.getElementById('modalElementName');
const modalElementSymbol = document.getElementById('modalElementSymbol');
const modalElementNumber = document.getElementById('modalElementNumber');
const modalClose = document.getElementById('modalClose');

// Función para normalizar texto (eliminar tildes y convertir a minúsculas)
function normalizeText(text) {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
}

// Función para obtener un elemento aleatorio
function getRandomElement() {
    // Si todos los elementos han sido usados, reiniciar la lista
    if (usedElements.length === elements.length) {
        usedElements = [];
    }
    
    // Filtrar elementos no usados
    const availableElements = elements.filter(
        el => !usedElements.includes(el)
    );
    
    // Seleccionar uno aleatorio
    const randomIndex = Math.floor(Math.random() * availableElements.length);
    const element = availableElements[randomIndex];
    
    // Añadir a la lista de usados
    usedElements.push(element);
    
    return element;
}

// Función para mostrar una nueva pregunta
function showNewQuestion() {
    currentElement = getRandomElement();
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    answerInput.value = '';
    answerInput.focus();
    
    if (currentMode === 'name-to-symbol') {
        questionEl.textContent = currentElement.name;
    } else {
        questionEl.textContent = currentElement.symbol;
    }
}

// Función para comprobar la respuesta
function checkAnswer() {
    const userAnswer = answerInput.value.trim();
    
    if (!userAnswer) {
        return;
    }
    
    let correctAnswer;
    if (currentMode === 'name-to-symbol') {
        correctAnswer = currentElement.symbol;
    } else {
        correctAnswer = currentElement.name;
    }
    
    // Normalizar ambas respuestas para comparación
    const normalizedUserAnswer = normalizeText(userAnswer);
    const normalizedCorrectAnswer = normalizeText(correctAnswer);
    
    stats.total++;
    
    if (normalizedUserAnswer === normalizedCorrectAnswer) {
        stats.correct++;
        feedbackEl.textContent = '¡Correcto! ✓';
        feedbackEl.className = 'feedback correct';
        
        // Mostrar nueva pregunta después de un breve delay
        setTimeout(() => {
            showNewQuestion();
        }, 1500);
    } else {
        stats.incorrect++;
        feedbackEl.textContent = `Incorrecto. La respuesta correcta es: ${correctAnswer}`;
        feedbackEl.className = 'feedback incorrect';
        
        // Mostrar nueva pregunta después de un delay más largo
        setTimeout(() => {
            showNewQuestion();
        }, 3000);
    }
    
    updateStats();
}

// Función para actualizar las estadísticas
function updateStats() {
    correctEl.textContent = stats.correct;
    incorrectEl.textContent = stats.incorrect;
    totalEl.textContent = stats.total;
}

// Función para saltar pregunta
function skipQuestion() {
    showNewQuestion();
}

// Función para reiniciar el juego
function resetGame() {
    stats = {
        correct: 0,
        incorrect: 0,
        total: 0
    };
    usedElements = [];
    updateStats();
    showNewQuestion();
}

// Función para cambiar el modo de juego
function changeMode(mode) {
    currentMode = mode;
    
    // Actualizar botones activos
    modeBtns.forEach(btn => {
        if (btn.dataset.mode === mode) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Mostrar/ocultar secciones según el modo
    if (mode === 'view-table') {
        quizArea.style.display = 'none';
        tableView.style.display = 'block';
        groupsView.style.display = 'none';
        graphicalTableView.style.display = 'none';
        statsEl.style.display = 'none';
        container.classList.remove('wide-view');
        generatePeriodicTable();
    } else if (mode === 'view-by-groups') {
        quizArea.style.display = 'none';
        tableView.style.display = 'none';
        groupsView.style.display = 'block';
        graphicalTableView.style.display = 'none';
        statsEl.style.display = 'none';
        container.classList.remove('wide-view');
        generateGroupedView();
    } else if (mode === 'view-graphical-table') {
        quizArea.style.display = 'none';
        tableView.style.display = 'none';
        groupsView.style.display = 'none';
        graphicalTableView.style.display = 'block';
        statsEl.style.display = 'none';
        container.classList.add('wide-view');
        generateGraphicalTable();
    } else {
        quizArea.style.display = 'block';
        tableView.style.display = 'none';
        groupsView.style.display = 'none';
        graphicalTableView.style.display = 'none';
        statsEl.style.display = 'grid';
        container.classList.remove('wide-view');
        // Reiniciar el juego con el nuevo modo
        resetGame();
    }
}

// Función para generar la tabla periódica
function generatePeriodicTable() {
    // Limpiar la tabla existente
    periodicTableEl.innerHTML = '';
    
    // Crear tarjetas para cada elemento
    elements.forEach((element) => {
        const card = document.createElement('div');
        card.className = 'element-card';
        card.dataset.name = element.name;
        card.dataset.symbol = element.symbol;
        card.dataset.number = element.atomicNumber;
        
        card.innerHTML = `
            <span class="element-number">${element.atomicNumber}</span>
            <span class="element-symbol">${element.symbol}</span>
            <span class="element-name">${element.name}</span>
        `;
        
        card.addEventListener('click', () => showElementDetail(element, element.atomicNumber));
        
        periodicTableEl.appendChild(card);
    });
}

// Función para generar la vista por grupos
function generateGroupedView() {
    // Limpiar el contenedor existente
    groupsContainer.innerHTML = '';
    
    // Nombres de los grupos
    const groupNames = {
        1: 'Grupo 1 - Metales Alcalinos',
        2: 'Grupo 2 - Metales Alcalinotérreos',
        3: 'Grupo 3',
        4: 'Grupo 4',
        5: 'Grupo 5',
        6: 'Grupo 6',
        7: 'Grupo 7',
        8: 'Grupo 8',
        9: 'Grupo 9',
        10: 'Grupo 10',
        11: 'Grupo 11',
        12: 'Grupo 12',
        13: 'Grupo 13 - Térreos',
        14: 'Grupo 14 - Carbonoideos',
        15: 'Grupo 15 - Nitrogenoideos',
        16: 'Grupo 16 - Calcógenos',
        17: 'Grupo 17 - Halógenos',
        18: 'Grupo 18 - Gases Nobles',
        0: 'Lantánidos y Actínidos'
    };
    
    // Agrupar elementos por grupo
    const groupedElements = {};
    elements.forEach((element, index) => {
        const group = element.group;
        if (!groupedElements[group]) {
            groupedElements[group] = [];
        }
        groupedElements[group].push({ ...element, atomicNumber: index + 1 });
    });
    
    // Ordenar grupos: primero del 1 al 18, luego el 0 (lantánidos y actínidos)
    const sortedGroups = Object.keys(groupedElements)
        .map(Number)
        .sort((a, b) => {
            if (a === 0) return 1;
            if (b === 0) return -1;
            return a - b;
        });
    
    // Crear secciones para cada grupo
    sortedGroups.forEach(groupNumber => {
        const groupSection = document.createElement('div');
        groupSection.className = 'group-section';
        
        const groupHeader = document.createElement('h3');
        groupHeader.className = 'group-header';
        groupHeader.textContent = groupNames[groupNumber] || `Grupo ${groupNumber}`;
        
        const groupElementsDiv = document.createElement('div');
        groupElementsDiv.className = 'group-elements';
        
        // Añadir elementos del grupo
        groupedElements[groupNumber].forEach(element => {
            const card = document.createElement('div');
            card.className = 'element-card';
            card.dataset.name = element.name;
            card.dataset.symbol = element.symbol;
            card.dataset.number = element.atomicNumber;
            
            card.innerHTML = `
                <span class="element-number">${element.atomicNumber}</span>
                <span class="element-symbol">${element.symbol}</span>
                <span class="element-name">${element.name}</span>
            `;
            
            card.addEventListener('click', () => showElementDetail(element, element.atomicNumber));
            
            groupElementsDiv.appendChild(card);
        });
        
        groupSection.appendChild(groupHeader);
        groupSection.appendChild(groupElementsDiv);
        groupsContainer.appendChild(groupSection);
    });
}

// Función para mostrar detalles de un elemento
function showElementDetail(element, number) {
    detailName.textContent = element.name;
    detailSymbol.textContent = element.symbol;
    detailNumber.textContent = number;
    elementDetail.style.display = 'block';
    
    // Scroll suave al detalle
    elementDetail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Función para ocultar detalles de un elemento
function hideElementDetail() {
    elementDetail.style.display = 'none';
}

// Función para mostrar el modal con la información del elemento
function showElementModal(element) {
    modalElementName.textContent = element.name;
    modalElementSymbol.textContent = element.symbol;
    modalElementNumber.textContent = element.atomicNumber;
    elementModal.style.display = 'flex';
}

// Función para ocultar el modal
function hideElementModal() {
    elementModal.style.display = 'none';
}

// Función para buscar elementos
function searchElements(query) {
    const normalizedQuery = normalizeText(query);
    const cards = periodicTableEl.querySelectorAll('.element-card');
    
    cards.forEach(card => {
        const name = normalizeText(card.dataset.name);
        const symbol = normalizeText(card.dataset.symbol);
        
        if (name.includes(normalizedQuery) || symbol.includes(normalizedQuery)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
    
    // Ocultar detalle si está visible durante búsqueda
    if (query) {
        hideElementDetail();
    }
}

// Función para generar la tabla periódica gráfica
function generateGraphicalTable() {
    // Limpiar la tabla existente
    graphicalPeriodicTable.innerHTML = '';
    
    // Crear un grid de 7 períodos x 18 grupos
    // Añadimos 2 filas extra para lantánidos y actínidos
    const table = document.createElement('div');
    table.className = 'pt-grid';
    
    // Crear las celdas para cada posición
    for (let period = 1; period <= 7; period++) {
        for (let group = 1; group <= 18; group++) {
            // Encontrar el elemento que pertenece a esta posición
            const element = elements.find(el => el.period === period && el.group === group);
            
            const cell = document.createElement('div');
            cell.className = 'pt-cell';
            cell.dataset.period = period;
            cell.dataset.group = group;
            
            if (element) {
                cell.classList.add('pt-element', `category-${element.category}`);
                cell.dataset.category = element.category;
                cell.dataset.atomicNumber = element.atomicNumber;
                
                cell.innerHTML = `
                    <span class="pt-number">${element.atomicNumber}</span>
                    <span class="pt-symbol">${element.symbol}</span>
                    <span class="pt-name">${element.name}</span>
                `;
                
                cell.addEventListener('click', () => showElementModal(element));
            } else {
                cell.classList.add('pt-empty');
                
                // Añadir indicadores para lantánidos y actínidos
                if (period === 6 && group === 3) {
                    cell.innerHTML = '<span class="pt-indicator">57-71</span>';
                    cell.classList.add('pt-lanthanide-indicator');
                } else if (period === 7 && group === 3) {
                    cell.innerHTML = '<span class="pt-indicator">89-103</span>';
                    cell.classList.add('pt-actinide-indicator');
                }
            }
            
            table.appendChild(cell);
        }
    }
    
    // Añadir separador
    const separator = document.createElement('div');
    separator.className = 'pt-separator';
    graphicalPeriodicTable.appendChild(separator);
    
    // Crear filas para lantánidos y actínidos
    const lanthanides = elements.filter(el => el.category === 'lanthanide');
    const actinides = elements.filter(el => el.category === 'actinide');
    
    const fBlock = document.createElement('div');
    fBlock.className = 'pt-f-block';
    
    // Lantánidos
    const lanthanideRow = document.createElement('div');
    lanthanideRow.className = 'pt-f-row';
    lanthanides.forEach(element => {
        const cell = document.createElement('div');
        cell.className = 'pt-cell pt-element category-lanthanide';
        cell.dataset.category = element.category;
        cell.dataset.atomicNumber = element.atomicNumber;
        
        cell.innerHTML = `
            <span class="pt-number">${element.atomicNumber}</span>
            <span class="pt-symbol">${element.symbol}</span>
            <span class="pt-name">${element.name}</span>
        `;
        
        cell.addEventListener('click', () => showElementModal(element));
        lanthanideRow.appendChild(cell);
    });
    
    // Actínidos
    const actinideRow = document.createElement('div');
    actinideRow.className = 'pt-f-row';
    actinides.forEach(element => {
        const cell = document.createElement('div');
        cell.className = 'pt-cell pt-element category-actinide';
        cell.dataset.category = element.category;
        cell.dataset.atomicNumber = element.atomicNumber;
        
        cell.innerHTML = `
            <span class="pt-number">${element.atomicNumber}</span>
            <span class="pt-symbol">${element.symbol}</span>
            <span class="pt-name">${element.name}</span>
        `;
        
        cell.addEventListener('click', () => showElementModal(element));
        actinideRow.appendChild(cell);
    });
    
    fBlock.appendChild(lanthanideRow);
    fBlock.appendChild(actinideRow);
    
    graphicalPeriodicTable.appendChild(table);
    graphicalPeriodicTable.appendChild(fBlock);
}

// Función para filtrar elementos por categoría
function filterByCategory(category) {
    const allElements = graphicalPeriodicTable.querySelectorAll('.pt-element');
    const indicators = graphicalPeriodicTable.querySelectorAll('.pt-lanthanide-indicator, .pt-actinide-indicator');
    
    if (category === 'all') {
        // Mostrar todos los elementos
        allElements.forEach(el => {
            el.classList.remove('pt-hidden');
        });
        indicators.forEach(ind => {
            ind.classList.remove('pt-hidden');
        });
    } else {
        // Filtrar por categoría
        allElements.forEach(el => {
            if (el.dataset.category === category) {
                el.classList.remove('pt-hidden');
            } else {
                el.classList.add('pt-hidden');
            }
        });
        
        // Ocultar/mostrar indicadores según el filtro
        if (category === 'lanthanide') {
            indicators.forEach(ind => {
                if (ind.classList.contains('pt-lanthanide-indicator')) {
                    ind.classList.remove('pt-hidden');
                } else {
                    ind.classList.add('pt-hidden');
                }
            });
        } else if (category === 'actinide') {
            indicators.forEach(ind => {
                if (ind.classList.contains('pt-actinide-indicator')) {
                    ind.classList.remove('pt-hidden');
                } else {
                    ind.classList.add('pt-hidden');
                }
            });
        } else {
            indicators.forEach(ind => {
                ind.classList.add('pt-hidden');
            });
        }
    }
}

// Event Listeners
submitBtn.addEventListener('click', checkAnswer);

answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

skipBtn.addEventListener('click', skipQuestion);
resetBtn.addEventListener('click', resetGame);

modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        changeMode(btn.dataset.mode);
    });
});

// Event listener para búsqueda en tabla periódica
searchInput.addEventListener('input', (e) => {
    searchElements(e.target.value);
});

// Event listeners para filtros de categoría
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Actualizar botón activo
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filtrar elementos
        filterByCategory(btn.dataset.category);
    });
});

// Event listeners para el modal
modalClose.addEventListener('click', hideElementModal);

// Cerrar modal al hacer clic en el overlay (fuera del contenido)
elementModal.addEventListener('click', (e) => {
    if (e.target === elementModal) {
        hideElementModal();
    }
});

// Cerrar modal con la tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && elementModal.style.display === 'flex') {
        hideElementModal();
    }
});

// Inicializar la aplicación
showNewQuestion();
