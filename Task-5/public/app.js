const API_URL = 'http://localhost:3000/api/items';

const itemForm = document.getElementById('itemForm');
const itemsContainer = document.getElementById('itemsContainer');
const refreshBtn = document.getElementById('refreshBtn');
const toast = document.getElementById('toast');
const editIdInput = document.getElementById('editId');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');

// Fetch and Display Items
async function fetchItems() {
    try {
        itemsContainer.innerHTML = '<div class="loader"><i class="fa-solid fa-spinner fa-spin"></i> Loading...</div>';
        const response = await fetch(API_URL);
        const items = await response.json();
        renderItems(items);
    } catch (error) {
        console.error('Error fetching items:', error);
        itemsContainer.innerHTML = '<div class="loader" style="color: var(--danger)">Failed to load items. Is the server running?</div>';
    }
}

// Render Items to DOM
function renderItems(items) {
    itemsContainer.innerHTML = '';
    if (items.length === 0) {
        itemsContainer.innerHTML = '<div class="loader">No items found. Create one!</div>';
        return;
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
            <div class="item-meta">
                <span><i class="fa-regular fa-calendar"></i> ${item.date}</span>
                <div class="item-actions">
                    <button class="icon-btn edit" onclick="editItem(${item.id}, '${escapeHtml(item.title)}', '${escapeHtml(item.description)}')">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button class="icon-btn delete" onclick="deleteItem(${item.id})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        itemsContainer.appendChild(card);
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Handle Form Submit (Create/Update)
itemForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = editIdInput.value;
    const title = titleInput.value;
    const description = descriptionInput.value;

    const itemData = { title, description };

    try {
        let response;
        if (id) {
            // Update
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(itemData)
            });
            showToast('Item updated successfully!');
            resetForm();
        } else {
            // Create
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(itemData)
            });
            showToast('Item created successfully!');
            resetForm(); // Only reset on create (or update)
        }

        if (response.ok) {
            fetchItems();
        }
    } catch (error) {
        console.error('Error saving item:', error);
        showToast('Error saving item', true);
    }
});

// Edit Item - Populate Form
window.editItem = (id, title, description) => {
    editIdInput.value = id;
    titleInput.value = title;
    descriptionInput.value = description;

    // Change button text temporarily
    const btn = itemForm.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Update Item';

    // Scroll to form
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
};

// Delete Item
window.deleteItem = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        showToast('Item deleted successfully!');
        fetchItems();
    } catch (error) {
        console.error('Error deleting item:', error);
        showToast('Error deleting item', true);
    }
};

// Reset Form
function resetForm() {
    itemForm.reset();
    editIdInput.value = '';
    const btn = itemForm.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fa-solid fa-plus"></i> Add Item';
}

// Show Toast
function showToast(message, isError = false) {
    toast.textContent = message;
    toast.style.backgroundColor = isError ? 'var(--danger)' : 'var(--success)';
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initial Load
fetchItems();

// Refresh Button
refreshBtn.addEventListener('click', fetchItems);
