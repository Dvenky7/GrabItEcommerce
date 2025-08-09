document.addEventListener('DOMContentLoaded', () => {
    // Sample product data (in a real scenario, this would come from a database)
    const products = [
        {
            name: "Wireless Headphones",
            price: "₹1,499",
            oldPrice: "₹2,999",
            image: ".   ./images/bose-speaker.jpeg" // Ensure this path is correct
        },
        {
            name: "Smart Watch",
            price: "₹2,299",
            oldPrice: "₹3,999",
            image: "images/product-2.jpg"
        },
        {
            name: "Bluetooth Speaker",
            price: "₹899",
            oldPrice: "₹1,999",
            image: "images/bose-speaker.jpeg" // Make sure this matches your actual file name
        },
        {
            name: "DSLR Camera",
            price: "₹29,999",
            oldPrice: "₹34,999",
            image: "images/product-4.jpg"
        },
        {
            name: "Laptop",
            price: "₹49,999",
            oldPrice: "₹59,999",
            image: "images/product-5.jpg"
        }
    ];

    // Populate products on the homepage
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <div>
                    <span class="price">${product.price}</span>
                    <span class="old-price">${product.oldPrice}</span>
                </div>
                <button>Add to Cart</button>
            `;
            productGrid.appendChild(productCard);
        });
    }

    // Handle product details page
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        const product = products.find(p => p.id == productId);
        if (product) {
            document.getElementById('main-product-image').src = product.image;
            document.getElementById('product-name').textContent = product.name;
            document.getElementById('product-price').textContent = `${product.price}`;
            // Add to cart functionality for the specific product would go here
        }
    }

    // A very simple cart implementation (data is lost on page refresh without local storage)
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    let cart = [];

    // This is a placeholder for adding items to the cart
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Added to cart! (This is a static demonstration)');
        });
    });

});