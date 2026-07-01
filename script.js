// Screen Management
const splashScreen = document.getElementById('splashScreen');
const mainScreen = document.getElementById('mainScreen');
const gearFormScreen = document.getElementById('gearFormScreen');
const addGearBtn = document.getElementById('addGearBtn');
const darkModeToggle = document.getElementById('darkModeToggle');
const gearForm = document.getElementById('gearForm');
const backBtn = document.querySelector('.btn-back');

// Initialize
let gearItems = [
    { id: 1, category: 'Shelter', quantity: 1, description: '4-person waterproof' },
    { id: 2, category: 'Food', quantity: 5, description: 'For S\'mores (Mega size)' },
    { id: 3, category: 'Safety', quantity: 2, description: 'Check batteries (AA)' }
];

let nextId = 4;
let darkMode = localStorage.getItem('darkMode') === 'true';
let editingId = null;

// Initialize dark mode
if (darkMode) {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
}

// Splash screen timer - shows for 3 seconds
setTimeout(() => {
    splashScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');
}, 3000);

// Dark mode toggle
darkModeToggle.addEventListener('click', () => {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode');
    darkModeToggle.textContent = darkMode ? '☀️' : '🌙';
    localStorage.setItem('darkMode', darkMode);
});

// Add gear button
addGearBtn.addEventListener('click', () => {
    editingId = null;
    gearForm.reset();
    mainScreen.classList.add('hidden');
    gearFormScreen.classList.remove('hidden');
    document.querySelector('header h1').textContent = 'Add Gear Item';
});

// Back button
backBtn.addEventListener('click', () => {
    gearFormScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');
    document.querySelector('header h1').textContent = 'Campfire Commander';
});

// Form submission
gearForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const itemName = document.getElementById('itemName').value;
    const category = document.getElementById('category').value;
    const quantity = parseInt(document.getElementById('quantity').value);
    const description = document.getElementById('description').value;
    
    if (editingId) {
        // Update existing item
        const item = gearItems.find(i => i.id === editingId);
        if (item) {
            item.category = category;
            item.quantity = quantity;
            item.description = description;
        }
    } else {
        // Add new item
        gearItems.push({
            id: nextId++,
            category: category,
            quantity: quantity,
            description: description
        });
    }
    
    renderGearList();
    gearFormScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');
    document.querySelector('header h1').textContent = 'Campfire Commander';
});

// Render gear list
function renderGearList() {
    const gearList = document.querySelector('.gear-list');
    gearList.innerHTML = '';
    
    gearItems.forEach(item => {
        const gearItem = document.createElement('div');
        gearItem.className = 'gear-item';
        gearItem.innerHTML = `
            <div class="item-header">
                <span class="category">${item.category}</span>
                <span class="quantity">${item.quantity}</span>
            </div>
            <p class="description">${item.description}</p>
            <div class="actions">
                <button class="btn-edit" data-id="${item.id}">Edit</button>
                <button class="btn-delete" data-id="${item.id}">Delete</button>
            </div>
        `;
        gearList.appendChild(gearItem);
    });
    
    // Add event listeners to buttons
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            editGearItem(id);
        });
    });
    
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            deleteGearItem(id);
        });
    });
}

// Edit gear item
function editGearItem(id) {
    const item = gearItems.find(i => i.id === id);
    if (item) {
        editingId = id;
        document.getElementById('itemName').value = item.category;
        document.getElementById('category').value = item.category;
        document.getElementById('quantity').value = item.quantity;
        document.getElementById('description').value = item.description;
        
        mainScreen.classList.add('hidden');
        gearFormScreen.classList.remove('hidden');
        document.querySelector('header h1').textContent = 'Edit Gear Item';
    }
}

// Delete gear item
function deleteGearItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        gearItems = gearItems.filter(item => item.id !== id);
        renderGearList();
    }
}

// Initial render
renderGearList();