/* ==========================================
   PERIODIC-TABLE.JS - Periodic Table Logic
   ========================================== */

let elementsData = [];

// Load elements data
async function loadElements() {
    if (location.protocol === 'file:') {
        elementsData = [{"number":1,"symbol":"H","name":"Hydrogen","nameVN":"Hidro","mass":1.008,"group":"nonmetal","period":1,"col":1},{"number":2,"symbol":"He","name":"Helium","nameVN":"Heli","mass":4.0026,"group":"noble-gas","period":1,"col":18},{"number":3,"symbol":"Li","name":"Lithium","nameVN":"Liti","mass":6.941,"group":"alkali-metal","period":2,"col":1},{"number":4,"symbol":"Be","name":"Beryllium","nameVN":"Beri","mass":9.0122,"group":"alkaline-earth","period":2,"col":2},{"number":5,"symbol":"B","name":"Boron","nameVN":"Bo","mass":10.811,"group":"semimetal","period":2,"col":13},{"number":6,"symbol":"C","name":"Carbon","nameVN":"Cacbon","mass":12.011,"group":"nonmetal","period":2,"col":14},{"number":7,"symbol":"N","name":"Nitrogen","nameVN":"Nito","mass":14.007,"group":"nonmetal","period":2,"col":15},{"number":8,"symbol":"O","name":"Oxygen","nameVN":"Oxi","mass":15.999,"group":"nonmetal","period":2,"col":16},{"number":9,"symbol":"F","name":"Fluorine","nameVN":"Flo","mass":18.998,"group":"halogen","period":2,"col":17},{"number":10,"symbol":"Ne","name":"Neon","nameVN":"Neon","mass":20.18,"group":"noble-gas","period":2,"col":18},{"number":11,"symbol":"Na","name":"Sodium","nameVN":"Natri","mass":22.99,"group":"alkali-metal","period":3,"col":1},{"number":12,"symbol":"Mg","name":"Magnesium","nameVN":"Magie","mass":24.305,"group":"alkaline-earth","period":3,"col":2},{"number":13,"symbol":"Al","name":"Aluminium","nameVN":"Nhôm","mass":26.982,"group":"post-transition-metal","period":3,"col":13},{"number":14,"symbol":"Si","name":"Silicon","nameVN":"Silic","mass":28.086,"group":"semimetal","period":3,"col":14},{"number":15,"symbol":"P","name":"Phosphorus","nameVN":"Photpho","mass":30.974,"group":"nonmetal","period":3,"col":15},{"number":16,"symbol":"S","name":"Sulfur","nameVN":"Lưu huỳnh","mass":32.06,"group":"nonmetal","period":3,"col":16},{"number":17,"symbol":"Cl","name":"Chlorine","nameVN":"Clo","mass":35.45,"group":"halogen","period":3,"col":17},{"number":18,"symbol":"Ar","name":"Argon","nameVN":"Argon","mass":39.948,"group":"noble-gas","period":3,"col":18},{"number":19,"symbol":"K","name":"Potassium","nameVN":"Kali","mass":39.098,"group":"alkali-metal","period":4,"col":1},{"number":20,"symbol":"Ca","name":"Calcium","nameVN":"Canxi","mass":40.078,"group":"alkaline-earth","period":4,"col":2},{"number":21,"symbol":"Sc","name":"Scandium","nameVN":"Scandi","mass":44.956,"group":"transition-metal","period":4,"col":3},{"number":22,"symbol":"Ti","name":"Titanium","nameVN":"Titan","mass":47.867,"group":"transition-metal","period":4,"col":4},{"number":23,"symbol":"V","name":"Vanadium","nameVN":"Vanadi","mass":50.942,"group":"transition-metal","period":4,"col":5},{"number":24,"symbol":"Cr","name":"Chromium","nameVN":"Crom","mass":51.996,"group":"transition-metal","period":4,"col":6},{"number":25,"symbol":"Mn","name":"Manganese","nameVN":"Mangan","mass":54.938,"group":"transition-metal","period":4,"col":7},{"number":26,"symbol":"Fe","name":"Iron","nameVN":"Sắt","mass":55.845,"group":"transition-metal","period":4,"col":8},{"number":27,"symbol":"Co","name":"Cobalt","nameVN":"Coban","mass":58.933,"group":"transition-metal","period":4,"col":9},{"number":28,"symbol":"Ni","name":"Nickel","nameVN":"Niken","mass":58.693,"group":"transition-metal","period":4,"col":10},{"number":29,"symbol":"Cu","name":"Copper","nameVN":"Đồng","mass":63.546,"group":"transition-metal","period":4,"col":11},{"number":30,"symbol":"Zn","name":"Zinc","nameVN":"Kẽm","mass":65.38,"group":"transition-metal","period":4,"col":12},{"number":31,"symbol":"Ga","name":"Gallium","nameVN":"Gali","mass":69.723,"group":"post-transition-metal","period":4,"col":13},{"number":32,"symbol":"Ge","name":"Germanium","nameVN":"Germani","mass":72.63,"group":"semimetal","period":4,"col":14},{"number":33,"symbol":"As","name":"Arsenic","nameVN":"Asen","mass":74.922,"group":"semimetal","period":4,"col":15},{"number":34,"symbol":"Se","name":"Selenium","nameVN":"Selen","mass":78.971,"group":"nonmetal","period":4,"col":16},{"number":35,"symbol":"Br","name":"Bromine","nameVN":"Brom","mass":79.904,"group":"halogen","period":4,"col":17},{"number":36,"symbol":"Kr","name":"Krypton","nameVN":"Kripton","mass":83.798,"group":"noble-gas","period":4,"col":18},{"number":37,"symbol":"Rb","name":"Rubidium","nameVN":"Rubiđi","mass":85.468,"group":"alkali-metal","period":5,"col":1},{"number":38,"symbol":"Sr","name":"Strontium","nameVN":"Stronti","mass":87.62,"group":"alkaline-earth","period":5,"col":2},{"number":39,"symbol":"Y","name":"Yttrium","nameVN":"Ytri","mass":88.906,"group":"transition-metal","period":5,"col":3},{"number":40,"symbol":"Zr","name":"Zirconium","nameVN":"Ziriconi","mass":91.224,"group":"transition-metal","period":5,"col":4},{"number":41,"symbol":"Nb","name":"Niobium","nameVN":"Niobi","mass":92.906,"group":"transition-metal","period":5,"col":5},{"number":42,"symbol":"Mo","name":"Molybdenum","nameVN":"Molipđen","mass":95.96,"group":"transition-metal","period":5,"col":6},{"number":43,"symbol":"Tc","name":"Technetium","nameVN":"Tecnexi","mass":98,"group":"transition-metal","period":5,"col":7},{"number":44,"symbol":"Ru","name":"Ruthenium","nameVN":"Ruteni","mass":101.07,"group":"transition-metal","period":5,"col":8},{"number":45,"symbol":"Rh","name":"Rhodium","nameVN":"Rodi","mass":102.906,"group":"transition-metal","period":5,"col":9},{"number":46,"symbol":"Pd","name":"Palladium","nameVN":"Paladi","mass":106.42,"group":"transition-metal","period":5,"col":10},{"number":47,"symbol":"Ag","name":"Silver","nameVN":"Bạc","mass":107.868,"group":"transition-metal","period":5,"col":11},{"number":48,"symbol":"Cd","name":"Cadmium","nameVN":"Cađimi","mass":112.411,"group":"transition-metal","period":5,"col":12},{"number":49,"symbol":"In","name":"Indium","nameVN":"Indi","mass":114.818,"group":"post-transition-metal","period":5,"col":13},{"number":50,"symbol":"Sn","name":"Tin","nameVN":"Thiếc","mass":118.71,"group":"post-transition-metal","period":5,"col":14},{"number":51,"symbol":"Sb","name":"Antimony","nameVN":"Antimon","mass":121.76,"group":"semimetal","period":5,"col":15},{"number":52,"symbol":"Te","name":"Tellurium","nameVN":"Telua","mass":127.6,"group":"semimetal","period":5,"col":16},{"number":53,"symbol":"I","name":"Iodine","nameVN":"Iot","mass":126.904,"group":"halogen","period":5,"col":17},{"number":54,"symbol":"Xe","name":"Xenon","nameVN":"Xenon","mass":131.293,"group":"noble-gas","period":5,"col":18},{"number":55,"symbol":"Cs","name":"Caesium","nameVN":"Xesi","mass":132.905,"group":"alkali-metal","period":6,"col":1},{"number":56,"symbol":"Ba","name":"Barium","nameVN":"Bari","mass":137.327,"group":"alkaline-earth","period":6,"col":2},{"number":57,"symbol":"La","name":"Lanthanum","nameVN":"Lantan","mass":138.905,"group":"lanthanide","period":6,"col":3},{"number":58,"symbol":"Ce","name":"Cerium","nameVN":"Xeri","mass":140.116,"group":"lanthanide","period":9,"col":4},{"number":59,"symbol":"Pr","name":"Praseodymium","nameVN":"Prazeođimi","mass":140.908,"group":"lanthanide","period":9,"col":5},{"number":60,"symbol":"Nd","name":"Neodymium","nameVN":"Neođimi","mass":144.242,"group":"lanthanide","period":9,"col":6},{"number":61,"symbol":"Pm","name":"Promethium","nameVN":"Promethi","mass":145,"group":"lanthanide","period":9,"col":7},{"number":62,"symbol":"Sm","name":"Samarium","nameVN":"Samari","mass":150.36,"group":"lanthanide","period":9,"col":8},{"number":63,"symbol":"Eu","name":"Europium","nameVN":"Europi","mass":151.964,"group":"lanthanide","period":9,"col":9},{"number":64,"symbol":"Gd","name":"Gadolinium","nameVN":"Gađolini","mass":157.25,"group":"lanthanide","period":9,"col":10},{"number":65,"symbol":"Tb","name":"Terbium","nameVN":"Tecbi","mass":158.925,"group":"lanthanide","period":9,"col":11},{"number":66,"symbol":"Dy","name":"Dysprosium","nameVN":"Dysprosi","mass":162.5,"group":"lanthanide","period":9,"col":12},{"number":67,"symbol":"Ho","name":"Holmium","nameVN":"Holmi","mass":164.93,"group":"lanthanide","period":9,"col":13},{"number":68,"symbol":"Er","name":"Erbium","nameVN":"Ecbi","mass":167.259,"group":"lanthanide","period":9,"col":14},{"number":69,"symbol":"Tm","name":"Thulium","nameVN":"Thuli","mass":168.934,"group":"lanthanide","period":9,"col":15},{"number":70,"symbol":"Yb","name":"Ytterbium","nameVN":"Ytebi","mass":173.054,"group":"lanthanide","period":9,"col":16},{"number":71,"symbol":"Lu","name":"Lutetium","nameVN":"Luteti","mass":174.967,"group":"lanthanide","period":9,"col":17},{"number":72,"symbol":"Hf","name":"Hafnium","nameVN":"Hafni","mass":178.49,"group":"transition-metal","period":6,"col":4},{"number":73,"symbol":"Ta","name":"Tantalum","nameVN":"Tantan","mass":180.948,"group":"transition-metal","period":6,"col":5},{"number":74,"symbol":"W","name":"Tungsten","nameVN":"Vonfram","mass":183.84,"group":"transition-metal","period":6,"col":6},{"number":75,"symbol":"Re","name":"Rhenium","nameVN":"Reni","mass":186.207,"group":"transition-metal","period":6,"col":7},{"number":76,"symbol":"Os","name":"Osmium","nameVN":"Osmi","mass":190.23,"group":"transition-metal","period":6,"col":8},{"number":77,"symbol":"Ir","name":"Iridium","nameVN":"Iridi","mass":192.217,"group":"transition-metal","period":6,"col":9},{"number":78,"symbol":"Pt","name":"Platinum","nameVN":"Platin","mass":195.084,"group":"transition-metal","period":6,"col":10},{"number":79,"symbol":"Au","name":"Gold","nameVN":"Vàng","mass":196.967,"group":"transition-metal","period":6,"col":11},{"number":80,"symbol":"Hg","name":"Mercury","nameVN":"Thủy ngân","mass":200.59,"group":"transition-metal","period":6,"col":12},{"number":81,"symbol":"Tl","name":"Thallium","nameVN":"Tali","mass":204.383,"group":"post-transition-metal","period":6,"col":13},{"number":82,"symbol":"Pb","name":"Lead","nameVN":"Chì","mass":207.2,"group":"post-transition-metal","period":6,"col":14},{"number":83,"symbol":"Bi","name":"Bismuth","nameVN":"Bitmut","mass":208.98,"group":"post-transition-metal","period":6,"col":15},{"number":84,"symbol":"Po","name":"Polonium","nameVN":"Poloni","mass":209,"group":"post-transition-metal","period":6,"col":16},{"number":85,"symbol":"At","name":"Astatine","nameVN":"Astatin","mass":210,"group":"halogen","period":6,"col":17},{"number":86,"symbol":"Rn","name":"Radon","nameVN":"Radon","mass":222,"group":"noble-gas","period":6,"col":18},{"number":87,"symbol":"Fr","name":"Francium","nameVN":"Franci","mass":223,"group":"alkali-metal","period":7,"col":1},{"number":88,"symbol":"Ra","name":"Radium","nameVN":"Radi","mass":226,"group":"alkaline-earth","period":7,"col":2},{"number":89,"symbol":"Ac","name":"Actinium","nameVN":"Actini","mass":227,"group":"actinide","period":7,"col":3},{"number":90,"symbol":"Th","name":"Thorium","nameVN":"Thori","mass":232.038,"group":"actinide","period":10,"col":4},{"number":91,"symbol":"Pa","name":"Protactinium","nameVN":"Protactini","mass":231.036,"group":"actinide","period":10,"col":5},{"number":92,"symbol":"U","name":"Uranium","nameVN":"Urani","mass":238.029,"group":"actinide","period":10,"col":6},{"number":93,"symbol":"Np","name":"Neptunium","nameVN":"Neptuni","mass":237,"group":"actinide","period":10,"col":7},{"number":94,"symbol":"Pu","name":"Plutonium","nameVN":"Plutoni","mass":244,"group":"actinide","period":10,"col":8},{"number":95,"symbol":"Am","name":"Americium","nameVN":"Americi","mass":243,"group":"actinide","period":10,"col":9},{"number":96,"symbol":"Cm","name":"Curium","nameVN":"Cuiri","mass":247,"group":"actinide","period":10,"col":10},{"number":97,"symbol":"Bk","name":"Berkelium","nameVN":"Beckeli","mass":247,"group":"actinide","period":10,"col":11},{"number":98,"symbol":"Cf","name":"Californium","nameVN":"Californi","mass":251,"group":"actinide","period":10,"col":12},{"number":99,"symbol":"Es","name":"Einsteinium","nameVN":"Einsteni","mass":252,"group":"actinide","period":10,"col":13},{"number":100,"symbol":"Fm","name":"Fermium","nameVN":"Fermi","mass":257,"group":"actinide","period":10,"col":14},{"number":101,"symbol":"Md","name":"Mendelevium","nameVN":"Mendelevi","mass":258,"group":"actinide","period":10,"col":15},{"number":102,"symbol":"No","name":"Nobelium","nameVN":"Nobeli","mass":259,"group":"actinide","period":10,"col":16},{"number":103,"symbol":"Lr","name":"Lawrencium","nameVN":"Lorentxi","mass":262,"group":"actinide","period":10,"col":17},{"number":104,"symbol":"Rf","name":"Rutherfordium","nameVN":"Rutherfordi","mass":265,"group":"transition-metal","period":7,"col":4},{"number":105,"symbol":"Db","name":"Dubnium","nameVN":"Đubni","mass":268,"group":"transition-metal","period":7,"col":5},{"number":106,"symbol":"Sg","name":"Seaborgium","nameVN":"Siborgi","mass":271,"group":"transition-metal","period":7,"col":6},{"number":107,"symbol":"Bh","name":"Bohrium","nameVN":"Bohri","mass":270,"group":"transition-metal","period":7,"col":7},{"number":108,"symbol":"Hs","name":"Hassium","nameVN":"Hassi","mass":277,"group":"transition-metal","period":7,"col":8},{"number":109,"symbol":"Mt","name":"Meitnerium","nameVN":"Maitneri","mass":276,"group":"transition-metal","period":7,"col":9},{"number":110,"symbol":"Ds","name":"Darmstadtium","nameVN":"Đamstatdi","mass":281,"group":"transition-metal","period":7,"col":10},{"number":111,"symbol":"Rg","name":"Roentgenium","nameVN":"Rơngeni","mass":280,"group":"transition-metal","period":7,"col":11},{"number":112,"symbol":"Cn","name":"Copernicium","nameVN":"Copernixium","mass":285,"group":"transition-metal","period":7,"col":12},{"number":113,"symbol":"Nh","name":"Nihonium","nameVN":"Nihoni","mass":284,"group":"post-transition-metal","period":7,"col":13},{"number":114,"symbol":"Fl","name":"Flerovium","nameVN":"Flerrovi","mass":289,"group":"post-transition-metal","period":7,"col":14},{"number":115,"symbol":"Mc","name":"Moscovium","nameVN":"Moskovi","mass":288,"group":"post-transition-metal","period":7,"col":15},{"number":116,"symbol":"Lv","name":"Livermorium","nameVN":"Livermorri","mass":293,"group":"post-transition-metal","period":7,"col":16},{"number":117,"symbol":"Ts","name":"Tennessine","nameVN":"Tennessin","mass":294,"group":"halogen","period":7,"col":17},{"number":118,"symbol":"Og","name":"Oganesson","nameVN":"Oganesson","mass":294,"group":"noble-gas","period":7,"col":18}];
        initializePeriodicTable();
        return;
    }
    try {
        const response = await fetch('elements.json');
        elementsData = await response.json();
        initializePeriodicTable();
    } catch (error) {
        console.error('Error loading elements:', error);
        // Fallback: If fetch fails, initialize with empty state
        initializePeriodicTable();
    }
}

// Initialize the periodic table
function initializePeriodicTable() {
    renderPeriodicTable();
    setupSearchFunctionality();
    setupModalFunctionality();
}

// Render periodic table
function renderPeriodicTable() {
    const periodicTable = document.getElementById('periodicTable');
    
    if (!periodicTable) return;
    
    periodicTable.innerHTML = '';
    
    // Sort elements by their position
    const sortedElements = elementsData.sort((a, b) => a.number - b.number);
    
    // Create a grid with proper positioning
    const gridContainer = document.createElement('div');
    gridContainer.style.display = 'grid';
    gridContainer.style.gridTemplateColumns = 'repeat(18, 1fr)';
    gridContainer.style.gap = '0.5rem';
    gridContainer.style.padding = '1rem';
    
    sortedElements.forEach(element => {
        const elementDiv = createElementBox(element);
        gridContainer.appendChild(elementDiv);
    });
    
    periodicTable.appendChild(gridContainer);
}

// Create element box
function createElementBox(element) {
    const box = document.createElement('div');
    box.className = `element ${element.group}`;
    
    // Calculate grid position based on period and group
    let col = element.col;
    let row = element.period;
    
    // Handle Lanthanides (period 9 - displayed as row 9)
    // Handle Actinides (period 10 - displayed as row 10)
    if (element.period === 9) {
        row = 9;
    } else if (element.period === 10) {
        row = 10;
    }
    
    box.style.gridColumn = col;
    box.style.gridRow = row;
    
    // Create content
    box.innerHTML = `
        <div class="element-atomic-number">${element.number}</div>
        <div class="element-symbol">${element.symbol}</div>
        <div class="element-name">${element.name}</div>
        <div class="element-mass">${element.mass.toFixed(3)}</div>
    `;
    
    // Add click event
    box.addEventListener('click', function() {
        showElementDetails(element);
    });
    
    // Add hover effect
    box.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.zIndex = '10';
    });
    
    box.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.zIndex = '1';
    });
    
    return box;
}

// Setup search functionality
function setupSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase().trim();
        
        const elementBoxes = document.querySelectorAll('.element');
        
        elementBoxes.forEach(box => {
            const symbol = box.querySelector('.element-symbol').textContent.toLowerCase();
            const name = box.querySelector('.element-name').textContent.toLowerCase();
            
            if (query === '' || symbol.includes(query) || name.includes(query)) {
                box.classList.remove('hidden');
            } else {
                box.classList.add('hidden');
            }
        });
    });
}

// Show element details in modal
function showElementDetails(element) {
    const modal = document.getElementById('elementModal');
    const elementHeader = document.getElementById('elementHeader');
    const elementInfo = document.getElementById('elementInfo');
    
    if (!modal || !elementHeader || !elementInfo) return;
    
    // Set header background color based on group
    const groupColor = getGroupColor(element.group);
    
    elementHeader.style.backgroundColor = groupColor;
    elementHeader.innerHTML = `
        <div style="font-size: 0.9rem; color: rgba(255,255,255,0.9); margin-bottom: 0.5rem;">
            ${element.group.replace('-', ' ').toUpperCase()}
        </div>
        <div style="font-size: 2rem; font-weight: 700; margin: 0.5rem 0;">
            ${element.symbol}
        </div>
        <div style="font-size: 1.3rem; color: rgba(255,255,255,0.95);">
            ${element.name}
        </div>
    `;
    
    // Set info content
    elementInfo.innerHTML = `
        <div class="info-item">
            <div class="info-label">Số hiệu nguyên tử</div>
            <div class="info-value">${element.number}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Khối lượng nguyên tử</div>
            <div class="info-value">${element.mass.toFixed(3)}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Nhóm</div>
            <div class="info-value">${element.col}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Chu kỳ</div>
            <div class="info-value">${element.period}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Danh mục</div>
            <div class="info-value">${formatGroupName(element.group)}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Tên Việt Nam</div>
            <div class="info-value">${element.nameVN}</div>
        </div>
    `;
    
    // Show modal
    modal.classList.add('active');
}

// Get group color
function getGroupColor(group) {
    const colors = {
        'alkali-metal': '#FF6B6B',
        'alkaline-earth': '#FFA500',
        'transition-metal': '#4A90E2',
        'post-transition-metal': '#A6C0FE',
        'semimetal': '#C9DAEF',
        'nonmetal': '#A6E8A6',
        'halogen': '#FFD4D4',
        'noble-gas': '#FFE5B4',
        'lanthanide': '#FFBFFF',
        'actinide': '#FFB4B4'
    };
    
    return colors[group] || '#E0E0E0';
}

// Format group name for display
function formatGroupName(group) {
    const names = {
        'alkali-metal': 'Kim loại kiềm',
        'alkaline-earth': 'Kim loại kiềm thổ',
        'transition-metal': 'Kim loại chuyển tiếp',
        'post-transition-metal': 'Kim loại hậu chuyển tiếp',
        'semimetal': 'Á kim',
        'nonmetal': 'Phi kim',
        'halogen': 'Halogen',
        'noble-gas': 'Khí hiếm',
        'lanthanide': 'Lanthanide',
        'actinide': 'Actinide'
    };
    
    return names[group] || group;
}

// Setup modal functionality
function setupModalFunctionality() {
    const modal = document.getElementById('elementModal');
    const closeModalBtn = document.getElementById('closeModal');
    
    if (!modal || !closeModalBtn) return;
    
    // Close button
    closeModalBtn.addEventListener('click', function() {
        modal.classList.remove('active');
    });
    
    // Click outside modal to close
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modal.classList.remove('active');
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadElements();
});
