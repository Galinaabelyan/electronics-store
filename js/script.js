// ========== КОРЗИНА С LOCALSTORAGE ==========

let cart = [];

// Сохранение в LocalStorage
function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Загрузка из LocalStorage
function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
}

// Подсчёт суммы
const calculateTotal = () => {
    let total = 0;
    cart.forEach(item => {
        total += item.price;
    });
    return total;
};

// Отображение корзины
const renderCart = () => {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalP = document.getElementById('cart-total');
    
    if (!cartItemsDiv) return;
    
    cartItemsDiv.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="color: gray;">Корзина пуста</p>';
        cartTotalP.textContent = 'Итого: 0 ₽';
        return;
    }
    
    cart.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.innerHTML = `
            <span>${item.name} - ${item.price.toLocaleString()} ₽</span>
            <button class="remove-item" data-index="${index}">Удалить</button>
        `;
        cartItemsDiv.appendChild(itemDiv);
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            cart.splice(index, 1);
            saveCartToLocalStorage();
            renderCart();
        });
    });
    
    cartTotalP.textContent = `Итого: ${calculateTotal().toLocaleString()} ₽`;
};

// Добавление в корзину
const addToCartHandler = (productCard) => {
    const name = productCard.dataset.name;
    const price = Number(productCard.dataset.price);
    
    cart.push({ name, price });
    saveCartToLocalStorage();
    renderCart();
    
    alert(`✓ Товар "${name}" добавлен в корзину!`);
};

// Очистка корзины
const clearCart = () => {
    cart = [];
    saveCartToLocalStorage();
    renderCart();
};

// Фильтр товаров
const filterProducts = (category) => {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
};

// ========== ЗАГРУЗКА ПРИ ОТКРЫТИИ СТРАНИЦЫ ==========
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromLocalStorage();  // ← ЗАГРУЖАЕМ КОРЗИНУ
    
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            addToCartHandler(productCard);
        });
    });
    
    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('❌ Корзина пуста!');
            } else {
                alert(`✅ Оплачено: ${calculateTotal().toLocaleString()} ₽`);
                clearCart();
            }
        });
    }
    
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            filterProducts(e.target.value);
        });
    }
});