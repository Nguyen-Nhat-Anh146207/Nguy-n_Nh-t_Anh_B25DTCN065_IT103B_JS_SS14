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
                <strong>${products[i].name}</strong> - 
                ${products[i].price.toLocaleString()} VND
                <button class="delete-btn">Xóa</button>
            </li>
        `;
    }

    productList.innerHTML = html;
}
productList.addEventListener("click", function (e) {

    if (e.target.classList.contains("delete-btn")) {

        const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?");

        if (confirmDelete) {

            // Lấy thẻ <li> cha
            const li = e.target.parentElement;

            // Xóa khỏi DOM
            li.remove();
        }
    }
});