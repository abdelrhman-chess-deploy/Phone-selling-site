
document.addEventListener("DOMContentLoaded", function () {
    let totalPrice = 0;

    document.querySelectorAll(".btn-dark").forEach(button => {
        button.addEventListener("click", function () {
            let card = this.closest(".card");
            let productName = card.querySelector(".card-title").textContent;
            let productPrice = parseFloat(card.querySelector(".product-price").textContent.replace("$", ""));
            let productImg = card.querySelector(".card-img-top").src;

          
            this.disabled = true; 
            this.textContent = "Added to Cart";  

           
            let orderList = document.getElementById("orderList");
            let newOrder = document.createElement("div");
            newOrder.classList.add("order-item");
            newOrder.innerHTML = `
                <img src="${productImg}" alt="" class="img-thumbnail orders-img">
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
            let offcanvas = new bootstrap.Offcanvas(document.getElementById("offcanvasExample"));
            offcanvas.show();
        });
    });
    document.getElementById("orderList").addEventListener("click", function(e) {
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
`1`
            document.getElementById("totalPrice").textContent = `$${totalPrice}`;
        }
    });
    document.getElementById("confirmPurchase").addEventListener("click", function () {
        if (totalPrice > 0) {
            showCustomMessage(" Purchase Successful! Thank you for shopping with us.", "green");

      
            document.getElementById("orderList").innerHTML = "";

 
            totalPrice = 0;
            document.getElementById("totalPrice").textContent = "$0";
        } else {
            showCustomMessage(" The cart is empty! Please add products first.", "red");
        }
    });

  
    document.getElementById("cancelOrder").addEventListener("click", function () {
   
        let offcanvas = bootstrap.Offcanvas.getInstance(document.getElementById("offcanvasExample"));
        offcanvas.hide();

       
        document.getElementById("orderList").innerHTML = "";

        totalPrice = 0;
        document.getElementById("totalPrice").textContent = "$0";
        
        showCustomMessage("Order Cancelled", "red");
    });

   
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
});


const buttons = document.querySelectorAll('.filter-button-group button');
const items = document.querySelectorAll('.card');

function filterProducts(filterClass) {
    items.forEach(function(item) {
    
        if (filterClass === '*' || item.classList.contains(filterClass.substring(1))) {
            item.style.display = 'block'; 
        } else {
            item.style.display = 'none'; 
        }
    });
}


buttons.forEach(function(button) {
    button.addEventListener('click', function() {
        const filterClass = button.getAttribute('data-filter');
        filterProducts(filterClass);
    });
});







