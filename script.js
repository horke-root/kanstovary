const cart = {};
const cartItems = document.querySelector('#cart-items');
const emptyCart = document.querySelector('#empty-cart');
const cartCount = document.querySelector('#cart-count');
const cartTotal = document.querySelector('#total');

window.addEventListener('click', function (event) {
    const button = event.target.closest('button[data-action]');

    if (!button) {
        return;
    }

    const action = button.dataset.action;

    if (action === 'plus' || action === 'minus') {
        const wrapper = button.closest('.counter-wrapper');
        const counter = wrapper.querySelector('[data-counter]');
        const count = Number(counter.textContent);

        if (action === 'plus') {
            counter.textContent = count + 1;
        } else if (count > 1) {
            counter.textContent = count - 1;
        }
    }

    if (action === 'add') {
        const product = button.closest('.product');
        const id = product.dataset.id;
        const count = Number(product.querySelector('[data-counter]').textContent);

        if (!cart[id]) {
            cart[id] = {
                name: product.querySelector('h3').textContent,
                price: Number(product.dataset.price),
                count: 0
            };
        }

        cart[id].count += count;
        showCart();
    }

    if (action === 'remove') {
        delete cart[button.dataset.id];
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
                <div>
                    <strong>${product.name}</strong>
                    <span>${product.count} шт. · ${sum} грн</span>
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
