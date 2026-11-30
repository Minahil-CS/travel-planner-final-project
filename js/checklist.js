
/* ==========================================
   WANDERLY - TRAVEL CHECKLIST
   Interactive functionality + localStorage
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Category definitions and default items
    const categories = {
        Documents: {
            icon: "fa-file-lines",
            items: [
                "Passport / ID Card",
                "Travel Tickets",
                "Hotel Booking Confirmation",
                "Travel Insurance",
                "Visa Documents"
            ]
        },
        Clothing: {
            icon: "fa-shirt",
            items: [
                "T-Shirts",
                "Jeans / Trousers",
                "Underwear",
                "Socks",
                "Comfortable Shoes",
                "Sleepwear"
            ]
        },
        Toiletries: {
            icon: "fa-bath",
            items: [
                "Toothbrush & Toothpaste",
                "Shampoo",
                "Soap / Body Wash",
                "Sunscreen",
                "Hairbrush",
                "Deodorant"
            ]
        },
        Electronics: {
            icon: "fa-plug",
            items: [
                "Phone Charger",
                "Power Bank",
                "Headphones",
                "Camera",
                "Charging Cables"
            ]
        },
        Medicines: {
            icon: "fa-kit-medical",
            items: [
                "First Aid Kit",
                "Personal Medicines",
                "Pain Relief Medicine",
                "Motion Sickness Medicine",
                "Bandages"
            ]
        },
        Money: {
            icon: "fa-wallet",
            items: [
                "Cash",
                "Debit / Credit Cards",
                "Emergency Money",
                "Travel Wallet"
            ]
        },
        Misc: {
            icon: "fa-box-open",
            items: [
                "Water Bottle",
                "Travel Pillow",
                "Sunglasses",
                "Umbrella",
                "Snacks",
                "Notebook & Pen"
            ]
        }
    };

    // Trip-specific templates
    const templates = {
        Beach: {
            Documents: [
                "Passport / ID Card",
                "Travel Tickets",
                "Hotel Booking Confirmation"
            ],
            Clothing: [
                "Swimsuits",
                "Beach Cover-Up",
                "Light T-Shirts",
                "Shorts",
                "Sandals",
                "Sunglasses"
            ],
            Toiletries: [
                "Sunscreen",
                "After-Sun Lotion",
                "Toothbrush & Toothpaste",
                "Shampoo",
                "Deodorant"
            ],
            Electronics: [
                "Phone Charger",
                "Power Bank",
                "Camera",
                "Waterproof Phone Case"
            ],
            Medicines: [
                "First Aid Kit",
                "Personal Medicines",
                "Pain Relief Medicine"
            ],
            Money: [
                "Cash",
                "Debit / Credit Cards",
                "Emergency Money"
            ],
            Misc: [
                "Beach Towel",
                "Water Bottle",
                "Beach Bag",
                "Flip-Flops",
                "Snacks"
            ]
        },

        Mountain: {
            Documents: [
                "Passport / ID Card",
                "Travel Tickets",
                "Hotel Booking Confirmation",
                "Emergency Contacts"
            ],
            Clothing: [
                "Warm Jackets",
                "Thermal Wear",
                "Trekking Pants",
                "Warm Socks",
                "Gloves",
                "Comfortable Hiking Shoes"
            ],
            Toiletries: [
                "Sunscreen",
                "Lip Balm",
                "Toothbrush & Toothpaste",
                "Deodorant"
            ],
            Electronics: [
                "Phone Charger",
                "Power Bank",
                "Flashlight",
                "Camera"
            ],
            Medicines: [
                "First Aid Kit",
                "Personal Medicines",
                "Pain Relief Medicine",
                "Bandages"
            ],
            Money: [
                "Cash",
                "Debit / Credit Cards",
                "Emergency Money"
            ],
            Misc: [
                "Water Bottle",
                "Backpack",
                "Trekking Poles",
                "Energy Snacks",
                "Raincoat"
            ]
        },

        City: {
            Documents: [
                "Passport / ID Card",
                "Travel Tickets",
                "Hotel Booking Confirmation",
                "City Tour Bookings"
            ],
            Clothing: [
                "Casual Outfits",
                "Comfortable Walking Shoes",
                "Jacket",
                "Extra Socks",
                "Sleepwear"
            ],
            Toiletries: [
                "Toothbrush & Toothpaste",
                "Sunscreen",
                "Shampoo",
                "Deodorant",
                "Hairbrush"
            ],
            Electronics: [
                "Phone Charger",
                "Power Bank",
                "Headphones",
                "Camera"
            ],
            Medicines: [
                "First Aid Kit",
                "Personal Medicines",
                "Pain Relief Medicine"
            ],
            Money: [
                "Cash",
                "Debit / Credit Cards",
                "Travel Wallet"
            ],
            Misc: [
                "Water Bottle",
                "City Map",
                "Sunglasses",
                "Shopping Bag",
                "Snacks"
            ]
        },

        Business: {
            Documents: [
                "Passport / ID Card",
                "Flight Tickets",
                "Hotel Booking Confirmation",
                "Meeting Documents",
                "Business Cards"
            ],
            Clothing: [
                "Formal Shirts",
                "Formal Trousers",
                "Business Suit",
                "Formal Shoes",
                "Sleepwear"
            ],
            Toiletries: [
                "Toothbrush & Toothpaste",
                "Deodorant",
                "Shampoo",
                "Hairbrush"
            ],
            Electronics: [
                "Laptop",
                "Laptop Charger",
                "Phone Charger",
                "Power Bank",
                "Headphones"
            ],
            Medicines: [
                "First Aid Kit",
                "Personal Medicines",
                "Pain Relief Medicine"
            ],
            Money: [
                "Cash",
                "Debit / Credit Cards",
                "Company Expense Card"
            ],
            Misc: [
                "Notebook",
                "Pens",
                "Travel Mug",
                "Laptop Bag",
                "Business Documents Folder"
            ]
        },

        International: {
            Documents: [
                "Passport",
                "Visa",
                "Flight Tickets",
                "Travel Insurance",
                "Hotel Booking Confirmation",
                "International Driving Permit"
            ],
            Clothing: [
                "T-Shirts",
                "Jeans / Trousers",
                "Underwear",
                "Socks",
                "Comfortable Shoes",
                "Jacket"
            ],
            Toiletries: [
                "Toothbrush & Toothpaste",
                "Shampoo",
                "Sunscreen",
                "Deodorant",
                "Hairbrush"
            ],
            Electronics: [
                "Phone Charger",
                "Power Bank",
                "Universal Travel Adapter",
                "Headphones",
                "Camera"
            ],
            Medicines: [
                "First Aid Kit",
                "Personal Medicines",
                "Pain Relief Medicine",
                "Prescription Copies"
            ],
            Money: [
                "Foreign Currency",
                "Debit / Credit Cards",
                "Emergency Money",
                "Travel Wallet"
            ],
            Misc: [
                "Water Bottle",
                "Travel Pillow",
                "Sunglasses",
                "Luggage Tags",
                "Snacks",
                "Travel Locks"
            ]
        }
    };

    // Storage key
    const STORAGE_KEY = "checklist_items";

    // Elements
    const categoriesContainer =
        document.getElementById("checklistCategories");

    const progressCircle =
        document.getElementById("checklistProgressCircle");

    const percentageElement =
        document.getElementById("checklistPercentage");

    const packedCountElement =
        document.getElementById("checklistPackedCount");

    const progressMessage =
        document.getElementById("checklistProgressMessage");

    const searchInput =
        document.getElementById("checklistSearch");

    const templateSelect =
        document.getElementById("checklistTemplate");

    const addForm =
        document.getElementById("checklistAddForm");

    const newItemInput =
        document.getElementById("checklistNewItem");

    const newCategorySelect =
        document.getElementById("checklistNewCategory");

    const filterButtons =
        document.querySelectorAll(".checklist-filter-btn");

    // Current filter
    let currentFilter = "all";

    // Load saved data or create default data
    function createDefaultData() {
        const data = {};

        Object.keys(categories).forEach(category => {
            data[category] = categories[category].items.map(
                (name, index) => ({
                    id: `${category}-${index}-${Date.now()}`,
                    name: name,
                    packed: false
                })
            );
        });

        return data;
    }

    function loadData() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) {
                return createDefaultData();
            }

            const parsed = JSON.parse(saved);

            if (!parsed || typeof parsed !== "object") {
                return createDefaultData();
            }

            // Ensure every category exists
            Object.keys(categories).forEach(category => {
                if (!Array.isArray(parsed[category])) {
                    parsed[category] = categories[category].items.map(
                        (name, index) => ({
                            id: `${category}-${index}-${Date.now()}`,
                            name: name,
                            packed: false
                        })
                    );
                }
            });

            return parsed;

        } catch (error) {
            console.error("Checklist loading error:", error);
            return createDefaultData();
        }
    }

    let checklistData = loadData();

    // Save checklist data
    function saveData() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(checklistData)
            );
        } catch (error) {
            console.error("Checklist saving error:", error);
        }
    }

    // Escape user input before inserting HTML
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];
        });
    }

    // Filter items according to search and filter buttons
    function itemMatches(item) {
        const searchTerm = searchInput.value.trim().toLowerCase();

        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm);

        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "packed" && item.packed) ||
            (currentFilter === "unpacked" && !item.packed);

        return matchesSearch && matchesFilter;
    }

    // Render categories
    function renderCategories() {
        categoriesContainer.innerHTML = "";

        Object.keys(categories).forEach(category => {

            const allItems = checklistData[category] || [];

            const packedItems = allItems.filter(item => item.packed);

            const visibleItems = allItems.filter(item => itemMatches(item));

            const categoryCard = document.createElement("article");

            categoryCard.className = "checklist-category";

            categoryCard.dataset.category = category;

            const isInitiallyOpen = category === "Documents";

            categoryCard.classList.toggle("open", isInitiallyOpen);

            categoryCard.innerHTML = `
                <button type="button"
                    class="checklist-category-header"
                    aria-expanded="${isInitiallyOpen}">

                    <div class="checklist-category-title">

                        <div class="checklist-category-icon">
                            <i class="fa-solid ${categories[category].icon}"></i>
                        </div>

                        <div>
                            <h3>${escapeHTML(category)}</h3>
                            <p>${allItems.length} items</p>
                        </div>

                    </div>

                    <div class="checklist-category-right">

                        <span class="checklist-category-progress">
                            ${packedItems.length}/${allItems.length} packed
                        </span>

                        <i class="fa-solid fa-chevron-down checklist-chevron"></i>

                    </div>
                </button>

                <div class="checklist-category-body">

                    <div class="checklist-items-list">

                        ${
                            visibleItems.length
                            ? visibleItems.map(item => `
                                <div class="checklist-item
                                    ${item.packed ? "checklist-item-packed" : ""}"
                                    data-item-id="${escapeHTML(item.id)}">

                                    <input type="checkbox"
                                        class="checklist-item-checkbox"
                                        ${item.packed ? "checked" : ""}
                                        aria-label="Mark ${escapeHTML(item.name)} as packed">

                                    <span class="checklist-item-text">
                                        ${escapeHTML(item.name)}
                                    </span>

                                    <div class="checklist-item-actions">

                                        <button type="button"
                                            class="checklist-item-edit"
                                            title="Edit item"
                                            aria-label="Edit ${escapeHTML(item.name)}">

                                            <i class="fa-solid fa-pen"></i>
                                        </button>

                                        <button type="button"
                                            class="checklist-item-delete"
                                            title="Delete item"
                                            aria-label="Delete ${escapeHTML(item.name)}">

                                            <i class="fa-solid fa-trash"></i>
                                        </button>

                                    </div>

                                </div>
                            `).join("")
                            : `
                                <p class="checklist-empty">
                                    ${
                                        allItems.length === 0
                                        ? "No items in this category yet."
                                        : "No items match your search or filter."
                                    }
                                </p>
                            `
                        }

                    </div>

                </div>
            `;

            categoriesContainer.appendChild(categoryCard);

        });

        updateProgress();
    }

    // Overall progress
    function updateProgress() {
        let totalItems = 0;
        let totalPacked = 0;

        Object.values(checklistData).forEach(items => {
            totalItems += items.length;

            totalPacked += items.filter(item => item.packed).length;
        });

        const percentage = totalItems
            ? Math.round((totalPacked / totalItems) * 100)
            : 0;

        percentageElement.textContent = `${percentage}%`;

        packedCountElement.textContent =
            `${totalPacked}/${totalItems}`;

        const circumference = 2 * Math.PI * 58;

        progressCircle.style.strokeDasharray = circumference;

        progressCircle.style.strokeDashoffset =
            circumference - (percentage / 100) * circumference;

        // Motivational messages
        if (totalItems === 0) {
            progressMessage.textContent =
                "Add items to begin your packing journey!";
        } else if (percentage === 0) {
            progressMessage.textContent =
                "Let's get packing! Your adventure awaits.";
        } else if (percentage < 25) {
            progressMessage.textContent =
                "Great start! Keep packing those essentials.";
        } else if (percentage < 50) {
            progressMessage.textContent =
                "You're making progress! Keep it going.";
        } else if (percentage < 75) {
            progressMessage.textContent =
                "Halfway there! You're doing amazing.";
        } else if (percentage < 100) {
            progressMessage.textContent =
                "Almost ready! Just a few things left.";
        } else {
            progressMessage.textContent =
                "All packed - Happy travels!";
        }
    }

    // Toggle category open/closed
    categoriesContainer.addEventListener("click", event => {

        const header = event.target.closest(
            ".checklist-category-header"
        );

        if (header) {
            const categoryCard = header.closest(
                ".checklist-category"
            );

            categoryCard.classList.toggle("open");

            header.setAttribute(
                "aria-expanded",
                categoryCard.classList.contains("open")
            );

            return;
        }

        // Edit item
        const editButton = event.target.closest(
            ".checklist-item-edit"
        );

        if (editButton) {
            editItem(editButton);
            return;
        }

        // Delete item
        const deleteButton = event.target.closest(
            ".checklist-item-delete"
        );

        if (deleteButton) {
            deleteItem(deleteButton);
        }

    });

    // Toggle packed status
    categoriesContainer.addEventListener("change", event => {

        if (!event.target.matches(".checklist-item-checkbox")) {
            return;
        }

        const itemElement = event.target.closest(
            ".checklist-item"
        );

        const categoryCard = event.target.closest(
            ".checklist-category"
        );

        const category = categoryCard.dataset.category;

        const itemId = itemElement.dataset.itemId;

        const item = checklistData[category].find(
            entry => entry.id === itemId
        );

        if (item) {
            item.packed = event.target.checked;

            saveData();

            renderCategories();
        }

    });

    // Edit an item
    function editItem(button) {

        const itemElement = button.closest(".checklist-item");

        const categoryCard = button.closest(
            ".checklist-category"
        );

        const category = categoryCard.dataset.category;

        const itemId = itemElement.dataset.itemId;

        const item = checklistData[category].find(
            entry => entry.id === itemId
        );

        if (!item) return;

        const textElement = itemElement.querySelector(
            ".checklist-item-text"
        );

        const oldName = item.name;

        const input = document.createElement("input");

        input.type = "text";

        input.value = oldName;

        input.maxLength = 100;

        input.className = "checklist-item-edit-input";

        textElement.replaceWith(input);

        const actions = itemElement.querySelector(
            ".checklist-item-actions"
        );

        actions.innerHTML = `
            <button type="button"
                class="checklist-item-edit"
                title="Save"
                aria-label="Save item">

                <i class="fa-solid fa-check"></i>
            </button>

            <button type="button"
                class="checklist-item-delete"
                title="Cancel"
                aria-label="Cancel editing">

                <i class="fa-solid fa-xmark"></i>
            </button>
        `;

        input.focus();

        input.select();

        let finished = false;

        function finishEditing(save) {
            if (finished) return;

            finished = true;

            const newName = input.value.trim();

            if (save && newName) {
                item.name = newName;
            } else {
                item.name = oldName;
            }

            saveData();

            renderCategories();
        }

        input.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                finishEditing(true);
            }

            if (event.key === "Escape") {
                finishEditing(false);
            }
        });

        input.addEventListener("blur", () => {
            finishEditing(true);
        });

        actions.querySelector(".checklist-item-edit")
            .addEventListener("click", () => {
                finishEditing(true);
            });

        actions.querySelector(".checklist-item-delete")
            .addEventListener("click", () => {
                finishEditing(false);
            });
    }

    // Delete an item
    function deleteItem(button) {

        const itemElement = button.closest(".checklist-item");

        const categoryCard = button.closest(
            ".checklist-category"
        );

        const category = categoryCard.dataset.category;

        const itemId = itemElement.dataset.itemId;

        checklistData[category] =
            checklistData[category].filter(
                item => item.id !== itemId
            );

        saveData();

        renderCategories();
    }

    // Add new item
    addForm.addEventListener("submit", event => {

        event.preventDefault();

        const itemName = newItemInput.value.trim();

        const category = newCategorySelect.value;

        if (!itemName) {
            newItemInput.focus();
            return;
        }

        checklistData[category].push({
            id: `${category}-${Date.now()}-${Math.random()}`,
            name: itemName,
            packed: false
        });

        saveData();

        renderCategories();

        // Open the category where the item was added
        const categoryCard = categoriesContainer.querySelector(
            `[data-category="${category}"]`
        );

        if (categoryCard) {
            categoryCard.classList.add("open");

            categoryCard.querySelector(
                ".checklist-category-header"
            ).setAttribute("aria-expanded", "true");
        }

        newItemInput.value = "";

        newItemInput.focus();
    });

    // Search items
    searchInput.addEventListener("input", () => {
        renderCategories();
    });

    // Filter buttons
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            currentFilter = button.dataset.filter;

            renderCategories();
        });

    });

    // Check all
    document.getElementById("checklistCheckAll")
        .addEventListener("click", () => {

            Object.values(checklistData).forEach(items => {
                items.forEach(item => {
                    item.packed = true;
                });
            });

            saveData();

            renderCategories();
        });

    // Uncheck all
    document.getElementById("checklistUncheckAll")
        .addEventListener("click", () => {

            Object.values(checklistData).forEach(items => {
                items.forEach(item => {
                    item.packed = false;
                });
            });

            saveData();

            renderCategories();
        });

    // Reset to default items
    document.getElementById("checklistReset")
        .addEventListener("click", () => {

            const confirmed = confirm(
                "Reset your checklist to the default items? Your current checklist will be replaced."
            );

            if (!confirmed) return;

            checklistData = createDefaultData();

            templateSelect.value = "";

            currentFilter = "all";

            searchInput.value = "";

            filterButtons.forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.filter === "all"
                );
            });

            saveData();

            renderCategories();
        });

    // Print checklist
    document.getElementById("checklistPrint")
        .addEventListener("click", () => {

            // Expand every category for printing
            document.querySelectorAll(".checklist-category")
                .forEach(category => {
                    category.classList.add("open");
                });

            window.print();
        });

    // Load trip template
    templateSelect.addEventListener("change", () => {

        const selectedTemplate = templateSelect.value;

        if (!selectedTemplate) return;

        const confirmed = confirm(
            `Load the ${selectedTemplate} trip template? This will replace your current checklist.`
        );

        if (!confirmed) {
            templateSelect.value = "";
            return;
        }

        const template = templates[selectedTemplate];

        if (!template) return;

        checklistData = {};

        Object.keys(categories).forEach(category => {

            const templateItems = template[category] || [];

            checklistData[category] = templateItems.map(
                (name, index) => ({
                    id: `${category}-${selectedTemplate}-${index}-${Date.now()}`,
                    name: name,
                    packed: false
                })
            );

        });

        currentFilter = "all";

        searchInput.value = "";

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );
        });

        saveData();

        renderCategories();

        templateSelect.value = selectedTemplate;
    });

    // Mobile navigation
    const menuButton = document.getElementById(
        "checklistMenuBtn"
    );

    const navLinks = document.getElementById(
        "checklistNavLinks"
    );

    menuButton.addEventListener("click", () => {

        navLinks.classList.toggle("show");

        const expanded = navLinks.classList.contains("show");

        menuButton.setAttribute(
            "aria-expanded",
            expanded
        );
    });

    // Close menu after clicking a link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("show");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );
        });

    });

    // Initial render
    renderCategories();

});
