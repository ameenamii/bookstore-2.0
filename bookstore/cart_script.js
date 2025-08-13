document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const book = {
                id: button.dataset.id,
                title: button.dataset.title,
                author: button.dataset.author,
                price: parseFloat(button.dataset.price),
                image: button.dataset.image
            };

            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            cart.push(book);
            localStorage.setItem('cart', JSON.stringify(cart));

            alert(`${book.title} has been added to your cart!`);
        });
    });
});