const products = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    { id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 },
];

const productList = document.getElementById("product-list");
const form = document.getElementById("product-form");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");


function renderProducts() {

    let html = "";

    for (let i = 0; i < products.length; i++) {
        html += `
            <li class="product-item">
                <strong>${products[i].name}</strong> - 
                ${products[i].price.toLocaleString()} VND
            </li>
        `;
    }

    productList.innerHTML = html;
}

renderProducts();


form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = nameInput.value.trim();
    const price = parseInt(priceInput.value);

    if (name === "" || isNaN(price) || price <= 0) {
        alert("Vui lòng nhập đầy đủ và hợp lệ!");
        return;
    }

    const newProduct = {
        id: products.length + 1,
        name: name,
        price: price
    };

    products.push(newProduct);

    renderProducts();

    nameInput.value = "";
    priceInput.value = "";
});