const cart = {};
const cartItems = document.querySelector('#cart-items');
const emptyCart = document.querySelector('#empty-cart');
const cartCount = document.querySelector('#cart-count');
const cartTotal = document.querySelector('#total');

window.addEventListener('click', function (event) {
    const addButton = event.target.closest('button[data-cart]');
    const counterButton = event.target.closest('button[data-cart-change]');
    const removeButton = event.target.closest('button[data-action="remove"]');

    if (addButton) {
        const card = addButton.closest('.product');
        const id = card.dataset.id;
        const product = {
            image: card.querySelector('img').getAttribute('src'),
            name: card.querySelector('h3').textContent,
            price: Number(card.dataset.price),
            count: Number(card.querySelector('[data-counter]').textContent)
        };

        if (cart[id]) {
            cart[id].count += product.count;
        } else {
            cart[id] = product;
        }

        showCart();
    }

    if (counterButton) {
        const id = counterButton.closest('li').dataset.id;
        const change = counterButton.dataset.cartChange;
        const product = cart[id];

        if (change === 'plus') {
            product.count++;
        } else {
            product.count--;
            if (product.count === 0) {
                delete cart[id];
            }
        }

        showCart();
        const button = cartItems.querySelector(`[data-id="${id}"] [data-cart-change="${change}"]`);
        if (button) {
            button.focus();
        }
    }

    if (removeButton) {
        delete cart[removeButton.dataset.id];
        showCart();
    }
});

function showCart() {
    let total = 0;
    let count = 0;
    let items = '';

    for (const id in cart) {
        const product = cart[id];
        const sum = product.price * product.count;
        total += sum;
        count += product.count;
        items += `
            <li data-id="${id}">
                <div class="cart-product">
                    <img src="${product.image}" alt="">
                    <div>
                        <strong>${product.name}</strong>
                        <span>${product.price} грн/шт.</span>
                        <div class="cart-counter" role="group" aria-label="Кількість: ${product.name}">
                            <button class="btn-flat" type="button" data-cart-change="minus" aria-label="Зменшити кількість: ${product.name}">−</button>
                            <span>${product.count}</span>
                            <button class="btn-flat" type="button" data-cart-change="plus" aria-label="Збільшити кількість: ${product.name}">+</button>
                        </div>
                        <span>${sum} грн</span>
                    </div>
                </div>
                <button class="btn-flat" type="button" data-action="remove" data-id="${id}" aria-label="Видалити: ${product.name}">×</button>
            </li>
        `;
    }

    cartItems.innerHTML = items;
    emptyCart.hidden = count > 0;
    cartCount.textContent = count;
    cartTotal.textContent = total + ' грн';
}
