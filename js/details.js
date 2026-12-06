document.addEventListener("DOMContentLoaded", function () {
    function showCustomMessage(message, color) {
        let msgBox = document.createElement("div");
        msgBox.textContent = message;
        msgBox.style.position = "fixed";
        msgBox.style.top = "50%";
        msgBox.style.left = "50%";
        msgBox.style.transform = "translate(-50%, -50%)";
        msgBox.style.backgroundColor = color;
        msgBox.style.color = "white";
        msgBox.style.padding = "20px 30px";
        msgBox.style.borderRadius = "10px";
        msgBox.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.2)";
        msgBox.style.fontSize = "18px";
        msgBox.style.fontWeight = "bold";
        msgBox.style.zIndex = "1000";
        msgBox.style.textAlign = "center";
        msgBox.style.transition = "opacity 0.5s ease-in-out";

        document.body.appendChild(msgBox);

        setTimeout(() => {
            msgBox.style.opacity = "0";
            setTimeout(() => {
                msgBox.remove();
            }, 500);
        }, 3000);
    }

    function getQueryParams() {
        const urlParams = new URLSearchParams(window.location.search);
        return {
            name: urlParams.get('name'),
            price: urlParams.get('price'),
            img: urlParams.get('img')
        };
    }

    function setProductDetails() {
        const { name, price, img } = getQueryParams();
        if (name && price && img) {
            document.getElementById('product-name').textContent = name;
            document.getElementById('product-price').textContent = `$${price}`;
            document.getElementById('product-image').src = img;
        } else {
            showCustomMessage(' Product details are missing!', "#dc3545");
        }
    }

    setProductDetails();

    let totalPrice = 0;
    let buyButton = document.querySelector(".aa");

    if (buyButton) {
        buyButton.addEventListener("click", function () {
            let productName = document.getElementById("product-name").textContent;
            let productPrice = parseFloat(document.getElementById("product-price").textContent.replace("$", ""));
            let productImg = document.getElementById("product-image").src;

            this.disabled = true;
            this.textContent = "Added to Cart";

            let orderList = document.getElementById("orderList");
            let newOrder = document.createElement("div");
            newOrder.classList.add("order-item");
            newOrder.innerHTML = `
                <img src="${productImg}" class="img-thumbnail orders-img" alt="Product">
                <p>${productName}</p>
                <p class="product-price" style="color: #ff5722; font-size: 22px;" data-price="${productPrice}">$${productPrice}</p>
                <div>
                    <button class="btn btn-sm btn-success plus">+</button>
                    <span class="quantity">1</span>
                    <button class="btn btn-sm btn-danger minus">-</button>
                </div>
                <hr>
            `;

            orderList.appendChild(newOrder);
            totalPrice += productPrice;
            document.getElementById("totalPrice").textContent = `$${totalPrice}`;

            showCustomMessage(" Product added to cart!", "#28a745");

            let offcanvas = new bootstrap.Offcanvas(document.getElementById("offcanvasExample"));
            offcanvas.show();
        });
    }

    document.getElementById("orderList").addEventListener("click", function (e) {
        if (e.target.classList.contains("plus") || e.target.classList.contains("minus")) {
            let item = e.target.closest(".order-item");
            let quantityElement = item.querySelector(".quantity");
            let productPrice = parseFloat(item.querySelector(".product-price").dataset.price);
            let currentQuantity = parseInt(quantityElement.textContent);

            if (e.target.classList.contains("plus")) {
                quantityElement.textContent = currentQuantity + 1;
                totalPrice += productPrice;
            } else if (e.target.classList.contains("minus") && currentQuantity > 1) {
                quantityElement.textContent = currentQuantity - 1;
                totalPrice -= productPrice;
            }

            document.getElementById("totalPrice").textContent = `$${totalPrice}`;
        }
    });

    document.getElementById("confirmPurchase").addEventListener("click", function () {
        if (totalPrice > 0) {
            showCustomMessage(" Purchase successful! Thank you!", "#007bff");
            document.getElementById("orderList").innerHTML = "";
            totalPrice = 0;
            document.getElementById("totalPrice").textContent = "$0";
        } else {
            showCustomMessage(" Your cart is empty! Please add products first.", "#dc3545");
        }
    });

    document.getElementById("cancelOrder").addEventListener("click", function () {
        document.getElementById("orderList").innerHTML = "";
        totalPrice = 0;
        document.getElementById("totalPrice").textContent = "$0";
        showCustomMessage(" Order canceled!", "#dc3545");
    });
});



