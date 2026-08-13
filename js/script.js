// ===========================
// Product Modal
// ===========================

const modal = document.querySelector(".product-modal");

const openButtons = document.querySelectorAll(".open-modal");

const closeButton = document.querySelector(".modal-close");

const modalImage = document.querySelector(".modal-image");

const modalTitle = document.querySelector(".modal-title");

const modalPrice = document.querySelector(".modal-price");

const modalDescription = document.querySelector(".modal-description");


openButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        modalImage.src = button.dataset.image;

        modalImage.alt = button.dataset.title;

        modalTitle.textContent = button.dataset.title;

        modalPrice.textContent = button.dataset.price;

        modalDescription.textContent = button.dataset.description;

        modal.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


closeButton.addEventListener("click", function () {

    modal.classList.remove("show");

    document.body.style.overflow = "auto";

});


modal.addEventListener("click", function (event) {

    if (event.target === modal) {

        modal.classList.remove("show");

        document.body.style.overflow = "auto";

    }

});


// ===========================
// Product Filters
// ===========================

const filterButtons =
    document.querySelectorAll(".product-categories a");

const productCards =
    document.querySelectorAll(".product-card");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();


        // حذف active از همه فیلترها
        filterButtons.forEach(function (item) {

            item.classList.remove("active");

        });


        // active کردن فیلتر انتخاب شده
        button.classList.add("active");


        const selectedFilter = button.dataset.filter;


        productCards.forEach(function (card) {

            const productCategory =
                card.dataset.category;


            if (
                selectedFilter === "all" ||
                selectedFilter === productCategory
            ) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

});