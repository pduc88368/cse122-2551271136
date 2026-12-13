/* ==========================================
   PERIODIC-TABLE.JS - Periodic Table Logic
   ========================================== */

let elementsData = [];

// Load elements data
async function loadElements() {
    try {
        const response = await fetch('DATA/elements.json');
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
