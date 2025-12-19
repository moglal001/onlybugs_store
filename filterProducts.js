const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");

const products = document.querySelectorAll(".product-card");

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedPrice = priceFilter.value;

    products.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const category = card.getAttribute("data-category");
        const price = parseFloat(card.getAttribute("data-price"));

        let matchesSearch = name.includes(searchText);
        let matchesCategory = (selectedCategory === "all" || selectedCategory === category);
        let matchesPrice = true;

        if (selectedPrice === "low") matchesPrice = price < 400;
        else if (selectedPrice === "mid") matchesPrice = (price >= 400 && price <= 900);
        else if (selectedPrice === "high") matchesPrice = price > 900;

        if (matchesSearch && matchesCategory && matchesPrice) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
priceFilter.addEventListener("change", filterProducts);