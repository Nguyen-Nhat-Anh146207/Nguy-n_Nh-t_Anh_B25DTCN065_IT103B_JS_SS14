const products = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    { id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 },
];

const productList = document.getElementById("product-list");

function renderProducts() {

    let html = "";

    for (let i = 0; i < products.length; i++) {
        html += `
            <li class="product-item">
                <span class="product-info">
                    <strong>${products[i].name}</strong> - 
                    <span class="price">
                        ${products[i].price.toLocaleString()} VND
                    </span>
                </span>

                <div>
                    <button class="edit-price-btn" data-id="${products[i].id}">
                        Sửa giá
                    </button>
                    <button class="delete-btn" data-id="${products[i].id}">
                        Xóa
                    </button>
                </div>
            </li>
        `;
    }

    productList.innerHTML = html;
}
productList.addEventListener("click", function (e) {

    if (e.target.classList.contains("edit-price-btn")) {

        const id = parseInt(e.target.getAttribute("data-id"));

        const newPrice = prompt("Nhập giá mới (VND):");

        if (newPrice === null) return; // Người dùng bấm Cancel

        const priceNumber = parseInt(newPrice);

        if (isNaN(priceNumber) || priceNumber <= 0) {
            alert("Giá không hợp lệ!");
            return;
        }

        const product = products.find(p => p.id === id);

        if (product) {
            product.price = priceNumber;
            renderProducts(); 
        }
    }

    if (e.target.classList.contains("delete-btn")) {

        const id = parseInt(e.target.getAttribute("data-id"));

        const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?");

        if (confirmDelete) {
            const index = products.findIndex(p => p.id === id);
            if (index !== -1) {
                products.splice(index, 1);
            }
            renderProducts();
        }
    }
});

const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function () {

    const keyword = searchInput.value.toLowerCase();

    const items = document.querySelectorAll(".product-item");

    items.forEach(function (item) {

        const productName = item.querySelector("strong")
                                .textContent
                                .toLowerCase();

        if (productName.includes(keyword)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }

    });

});