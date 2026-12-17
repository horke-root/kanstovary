const cart = {};
const cartItems = document.querySelector('#cart-items');
const emptyCart = document.querySelector('#empty-cart');
const cartCount = document.querySelector('#cart-count');
const cartTotal = document.querySelector('#total');

window.addEventListener('click', function (event) {
    const addButton = event.target.closest('button[data-cart]');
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
            <li>
                <div class="cart-product">
                    <img src="${product.image}" alt="">
                    <div>
                        <strong>${product.name}</strong>
                        <span>${product.count} шт. × ${product.price} грн</span>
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
