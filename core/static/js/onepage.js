
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // HELPER FUNCTIONS
    // ==========================================

    function formatCurrency(amount) {
        return "₹" + Number(amount || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });
    }

    function getElement(id) {
        return document.getElementById(id);
    }

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    const menuToggle = getElement("menu-toggle");
    const navbarMenu = getElement("navbar-menu");

    function closeMobileMenu() {
        if (!menuToggle || !navbarMenu) return;

        navbarMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

    if (menuToggle && navbarMenu) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navbarMenu.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        navbarMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
            link.addEventListener("click", closeMobileMenu);
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 850) {
                closeMobileMenu();
            }
        });
    }

    // ==========================================
    // SMOOTH SCROLLING
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            closeMobileMenu();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.replaceState(null, "", targetId);
        });
    });

    // ==========================================
    // FOOTER YEAR
    // ==========================================

    const currentYear = getElement("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // ==========================================
    // PRODUCT QUICK-VIEW MODAL
    // ==========================================

    const productModal = getElement("product-modal");

    const modalImage = getElement("modal-product-image");
    const modalName = getElement("modal-product-name");
    const modalCategory = getElement("modal-product-category");
    const modalDescription = getElement("modal-product-description");
    const modalPrice = getElement("modal-product-price");
    const modalQuantity = getElement("modal-quantity");

    const modalQuantityMinus = getElement("modal-quantity-minus");
    const modalQuantityPlus = getElement("modal-quantity-plus");
    const modalAddToCart = getElement("modal-add-to-cart");

    let selectedProduct = null;
    let selectedQuantity = 1;

    const fallbackProductImage =
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85";

    function openProductModal(button) {

        if (
            !productModal ||
            !modalName ||
            !modalCategory ||
            !modalDescription ||
            !modalPrice ||
            !modalQuantity
        ) {
            return;
        }

        selectedProduct = {
            id: button.dataset.id,
            name: button.dataset.name || "Bakery Product",
            price: Number(button.dataset.price) || 0,
            description: button.dataset.description ||
                "A delicious handcrafted bakery creation.",
            category: button.dataset.category || "Bakery Special",
            image: button.dataset.image || ""
        };

        selectedQuantity = 1;

        // Update product information

        modalName.textContent = selectedProduct.name;
        modalCategory.textContent = selectedProduct.category;
        modalDescription.textContent = selectedProduct.description;
        modalPrice.textContent = formatCurrency(selectedProduct.price);
        modalQuantity.textContent = selectedQuantity;

        // Update selected product image

        if (modalImage) {

            modalImage.onerror = function () {
                this.onerror = null;
                this.src = fallbackProductImage;
            };

            modalImage.src = selectedProduct.image || fallbackProductImage;
            modalImage.alt = selectedProduct.name;
        }

        productModal.classList.add("show");
        productModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    function closeProductModal() {

        if (!productModal) return;

        productModal.classList.remove("show");
        productModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        selectedProduct = null;
        selectedQuantity = 1;
    }

    // Open product popup

    document.querySelectorAll(".quick-view-trigger").forEach(function (button) {

        button.addEventListener("click", function () {
            openProductModal(button);
        });
    });

    // Close popup buttons

    document.querySelectorAll("[data-close-modal]").forEach(function (button) {

        button.addEventListener("click", closeProductModal);
    });

    // Close popup by clicking outside

    if (productModal) {

        productModal.addEventListener("click", function (event) {

            if (event.target === productModal) {
                closeProductModal();
            }
        });
    }

    // Decrease modal quantity

    if (modalQuantityMinus) {

        modalQuantityMinus.addEventListener("click", function () {

            selectedQuantity = Math.max(1, selectedQuantity - 1);

            if (modalQuantity) {
                modalQuantity.textContent = selectedQuantity;
            }
        });
    }

    // Increase modal quantity

    if (modalQuantityPlus) {

        modalQuantityPlus.addEventListener("click", function () {

            selectedQuantity = Math.min(99, selectedQuantity + 1);

            if (modalQuantity) {
                modalQuantity.textContent = selectedQuantity;
            }
        });
    }

    // ==========================================
    // ORDER CART
    // ==========================================

    const cartBackdrop = getElement("cart-backdrop");
    const cartItemsContainer = getElement("cart-items");
    const cartCount = getElement("cart-count");
    const cartTotal = getElement("cart-total");
    const cartFeedback = getElement("cart-feedback");

    const cart = [];

    // Cart feedback message

    function showCartFeedback(message) {

        if (!cartFeedback) return;

        cartFeedback.textContent = message;

        window.setTimeout(function () {
            cartFeedback.textContent = "";
        }, 2500);
    }

    // Add product to cart

    function addToCart(product, quantity) {

        if (!product) return;

        const safeQuantity = Math.max(
            1,
            Math.min(99, Number(quantity) || 1)
        );

        const existing = cart.find(function (item) {
            return item.id === product.id;
        });

        if (existing) {

            existing.quantity = Math.min(
                99,
                existing.quantity + safeQuantity
            );

        } else {

            cart.push({
                id: product.id,
                name: product.name,
                price: Number(product.price) || 0,
                quantity: safeQuantity,
                note: product.note || ""
            });
        }

        renderCart();

        showCartFeedback(product.name + " added to your order.");
    }

    // Display cart products

    function renderCart() {

        if (!cartItemsContainer) return;

        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {

            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <p>Your order is empty.</p>
                    <span>Explore our collection and add something sweet!</span>
                </div>
            `;

        } else {

            cart.forEach(function (item) {

                const row = document.createElement("div");
                row.className = "cart-item";

                const details = document.createElement("div");

                const name = document.createElement("h4");
                name.textContent = item.name;

                const note = document.createElement("small");

                note.textContent = item.note ||
                    formatCurrency(item.price) + " each";

                const controls = document.createElement("div");
                controls.className = "cart-item-controls";

                // Minus button

                const minus = document.createElement("button");

                minus.type = "button";
                minus.textContent = "−";
                minus.setAttribute("aria-label", "Decrease " + item.name);

                minus.addEventListener("click", function () {
                    changeCartQuantity(item.id, -1);
                });

                // Quantity

                const quantity = document.createElement("span");
                quantity.textContent = item.quantity;

                // Plus button

                const plus = document.createElement("button");

                plus.type = "button";
                plus.textContent = "+";
                plus.setAttribute("aria-label", "Increase " + item.name);

                plus.addEventListener("click", function () {
                    changeCartQuantity(item.id, 1);
                });

                controls.append(minus, quantity, plus);

                details.append(name, note, controls);

                // Price section

                const right = document.createElement("div");
                right.className = "cart-item-price";

                const lineTotal = document.createElement("span");

                lineTotal.textContent = formatCurrency(
                    item.price * item.quantity
                );

                // Remove button

                const remove = document.createElement("button");

                remove.type = "button";
                remove.textContent = "Remove";

                remove.style.display = "block";
                remove.style.marginTop = "9px";
                remove.style.border = "0";
                remove.style.background = "transparent";
                remove.style.color = "#b56b78";
                remove.style.fontSize = "10px";
                remove.style.cursor = "pointer";

                remove.addEventListener("click", function () {
                    removeCartItem(item.id);
                });

                right.append(lineTotal, remove);

                row.append(details, right);

                cartItemsContainer.appendChild(row);
            });
        }

        // Calculate total quantity

        const totalQuantity = cart.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);

        // Calculate total price

        const totalPrice = cart.reduce(function (total, item) {
            return total + (item.price * item.quantity);
        }, 0);

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

        if (cartTotal) {
            cartTotal.textContent = formatCurrency(totalPrice);
        }
    }

    // Change cart quantity

    function changeCartQuantity(id, change) {

        const item = cart.find(function (entry) {
            return entry.id === id;
        });

        if (!item) return;

        item.quantity += change;

        if (item.quantity <= 0) {

            removeCartItem(id);

        } else {

            item.quantity = Math.min(99, item.quantity);

            renderCart();
        }
    }

    // Remove cart item

    function removeCartItem(id) {

        const index = cart.findIndex(function (item) {
            return item.id === id;
        });

        if (index !== -1) {
            cart.splice(index, 1);
        }

        renderCart();
    }

    // Open cart

    function openCart() {

        if (!cartBackdrop) return;

        cartBackdrop.classList.add("show");
        cartBackdrop.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    // Close cart

    function closeCart() {

        if (!cartBackdrop) return;

        cartBackdrop.classList.remove("show");
        cartBackdrop.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";
    }

    // Cart buttons

    const openCartButton = getElement("open-cart");
    const closeCartButton = getElement("close-cart");
    const continueShoppingButton = getElement("continue-shopping");
    const contactOrderButton = getElement("contact-order-button");

    if (openCartButton) {
        openCartButton.addEventListener("click", openCart);
    }

    if (closeCartButton) {
        closeCartButton.addEventListener("click", closeCart);
    }

    if (continueShoppingButton) {
        continueShoppingButton.addEventListener("click", closeCart);
    }

    if (contactOrderButton) {
        contactOrderButton.addEventListener("click", openCart);
    }

    // Close cart by clicking outside

    if (cartBackdrop) {

        cartBackdrop.addEventListener("click", function (event) {

            if (event.target === cartBackdrop) {
                closeCart();
            }
        });
    }

    // ==========================================
    // ADD PRODUCT FROM QUICK-VIEW MODAL
    // ==========================================

    if (modalAddToCart) {

        modalAddToCart.addEventListener("click", function () {

            if (!selectedProduct) return;

            addToCart(selectedProduct, selectedQuantity);

            closeProductModal();

            openCart();
        });
    }

    // ==========================================
    // QUICK ADD FROM PRODUCT CARDS
    // ==========================================

    document.querySelectorAll(".quick-add").forEach(function (button) {

        button.addEventListener("click", function () {

            const product = {
                id: button.dataset.id,
                name: button.dataset.name || "Bakery Product",
                price: Number(button.dataset.price) || 0
            };

            addToCart(product, 1);

            openCart();
        });
    });

    // ==========================================
    // COPY ORDER SUMMARY
    // ==========================================

    const copyOrderButton = getElement("copy-order");

    if (copyOrderButton) {

        copyOrderButton.addEventListener("click", async function () {

            if (cart.length === 0) {

                showCartFeedback("Please add a product first.");

                return;
            }

            const lines = cart.map(function (item) {

                const line = item.quantity + " x " + item.name +
                    " - " + formatCurrency(item.price * item.quantity);

                return item.note
                    ? line + "\n" + item.note
                    : line;
            });

            const total = cart.reduce(function (sum, item) {

                return sum + (item.price * item.quantity);

            }, 0);

            const summary = [
                "SWEET CRAVINGS BAKERY - ORDER ENQUIRY",
                "",
                ...lines,
                "",
                "Estimated total: " + formatCurrency(total),
                "",
                "Please confirm availability and final pricing."
            ].join("\n");

            try {

                await navigator.clipboard.writeText(summary);

                showCartFeedback(
                    "Order details copied. You can share them with the bakery."
                );

            } catch (error) {

                const textArea = document.createElement("textarea");

                textArea.value = summary;

                document.body.appendChild(textArea);

                textArea.select();

                const copied = document.execCommand("copy");

                textArea.remove();

                showCartFeedback(
                    copied
                        ? "Order details copied."
                        : "Copy was unavailable in this browser."
                );
            }
        });
    }

    // ==========================================
    // CATEGORY FILTERS
    // ==========================================

    const filterButtons = document.querySelectorAll(".filter-button");
    const productCards = document.querySelectorAll(".one-product-card");
    const visibleProductCount = getElement("visible-product-count");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedFilter = button.dataset.filter;

            let visibleCount = 0;

            filterButtons.forEach(function (filter) {

                filter.classList.toggle("active", filter === button);
            });

            productCards.forEach(function (card) {

                const matches =
                    selectedFilter === "all" ||
                    card.dataset.category === selectedFilter;

                card.hidden = !matches;

                if (matches) {
                    visibleCount++;
                }
            });

            if (visibleProductCount) {
                visibleProductCount.textContent = visibleCount;
            }
        });
    });

    // ==========================================
    // CUSTOM CAKE BUILDER
    // ==========================================

    const cakeFlavour = getElement("cake-flavour");
    const cakeSize = getElement("cake-size");
    const cakeShape = getElement("cake-shape");
    const cakeOccasion = getElement("cake-occasion");
    const cakeMessage = getElement("cake-message");
    const cakeSummary = getElement("cake-summary");

    function updateCakeSummary() {

        if (!cakeFlavour || !cakeSize || !cakeShape || !cakeSummary) {
            return;
        }

        cakeSummary.textContent =
            cakeSize.value + " " +
            cakeFlavour.value + " " +
            cakeShape.value + " Cake";
    }

    [
        cakeFlavour,
        cakeSize,
        cakeShape,
        cakeOccasion,
        cakeMessage
    ].forEach(function (field) {

        if (!field) return;

        field.addEventListener("input", updateCakeSummary);
        field.addEventListener("change", updateCakeSummary);
    });

    // Add custom cake request

    const addCustomCakeButton = getElement("add-custom-cake");

    if (addCustomCakeButton) {

        addCustomCakeButton.addEventListener("click", function () {

            if (!cakeFlavour || !cakeSize || !cakeShape || !cakeOccasion) {
                return;
            }

            const summary =
                cakeSize.value + " " +
                cakeFlavour.value + " " +
                cakeShape.value + " Cake";

            const message = cakeMessage
                ? cakeMessage.value.trim()
                : "";

            const note = [
                "Occasion: " + cakeOccasion.value,
                message ? "Cake message: " + message : ""
            ].filter(Boolean).join(" | ");

            addToCart({

                id: "custom-cake-" + Date.now(),

                name: "Custom Cake Request",

                price: 0,

                note: summary + " | " + note

            }, 1);

            openCart();
        });
    }

    // ==========================================
    // KEYBOARD SUPPORT
    // ==========================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeProductModal();

            closeCart();

            closeMobileMenu();
        }
    });

    // ==========================================
    // INITIAL DISPLAY
    // ==========================================

    renderCart();

    updateCakeSummary();

});
