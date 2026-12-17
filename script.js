window.addEventListener('click', function (event) {
    const button = event.target.closest('.counter-wrapper button');

    if (!button) {
        return;
    }

    const wrapper = button.closest('.counter-wrapper');
    const counter = wrapper.querySelector('[data-counter]');
    const count = Number(counter.textContent);

    if (button.dataset.action === 'plus') {
        counter.textContent = count + 1;
    } else if (button.dataset.action === 'minus' && count > 1) {
        counter.textContent = count - 1;
    }
});
