document.addEventListener("DOMContentLoaded", () => {
    var path = window.location.pathname;
    var page = path.split("/").pop().split(".").shift();

    fetch('/data/products.json')
        .then(response => response.json())
        .then(products => {

            var productsFilters = [];

            if (page == "index") {
                laptops = products.filter(product => product.type == "laptops")
                smartphones = products.filter(product => product.type == "smartphones")
                accesorios = products.filter(product => product.type == "accesorios")

                productsFilters.push(laptops.shift())
                productsFilters.push(smartphones.shift())
                productsFilters.push(accesorios.shift())
            } else {
                productsFilters = products.filter(product => product.type == page)
            }
            
            const productsSection = document.getElementById('products-section');
            const template = document.getElementById('product-card-template');
            productsSection.innerHTML = '';
            
            productsFilters.forEach(product => {
                const productCard = document.importNode(template.content, true);
                productCard.querySelector('.product-name').textContent = product.name;
                productCard.querySelector('.product-description').textContent = product.description;
                productCard.querySelector('.product-price').textContent = product.price;
                productCard.querySelector('.product-image').src = product.image;
                productsSection.appendChild(productCard);
            });
        })
        .catch(error => console.error('Error al cargar los productos:', error));
});
