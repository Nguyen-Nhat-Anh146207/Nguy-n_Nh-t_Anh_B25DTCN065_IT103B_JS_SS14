const products = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    { id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 },
];

const productList = document.getElementById("product-list");

const sortAscBtn = document.getElementById("sort-asc");
const sortDescBtn = document.getElementById("sort-desc");

// Sắp xếp tăng dần
sortAscBtn.addEventListener("click", function () {
    products.sort(function (a, b) {
        return a.price - b.price;
    });

    renderProducts();
});

// Sắp xếp giảm dần
sortDescBtn.addEventListener("click", function () {
    products.sort(function (a, b) {
        return b.price - a.price;
    });

    renderProducts();
});