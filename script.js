const modal = document.getElementById("photoModal");
const modalImg = document.getElementById("imgFull");
const closeModal = document.querySelector(".close-modal");
const thumbsContainer = document.getElementById("modalThumbs");

const filterCategory = document.getElementById('filterCategory');
const filterCondition = document.getElementById('filterCondition');
const sortPrice = document.getElementById('sortPrice');
const productsContainer = document.getElementById('catalog');

function displayProducts(productsList) {
    productsContainer.innerHTML = ""; 

    productsList.forEach(product => {
        const cardHtml = `
            <div class="product-card" data-category="${product.category}" data-condition="${product.condition}" data-price="${product.price}">
                <span class="badge ${product.condition}">${product.conditionText}</span>
                <img src="${product.mainImage}" 
                     alt="${product.title}" 
                     class="product-img" 
                     data-images="${product.allImages}">
                
                <div class="product-info">
                    <h3>${product.title}</h3>
                    <p class="size">ზომა: ${product.size}</p>
                    <p class="price">${product.price} ₾</p>
                    <a href="https://wa.me/995599021603?text=გამარჯობა, მინდა შევუკვეთო: ${product.title} (ზომა ${product.size})" target="_blank" class="buy-btn">
                        ყიდვა WhatsApp-ით
                    </a>
                    <a href="https://m.me/profile.php?id=100020912049903" target="_blank" class="buy-btn fb-btn">
                        Messenger-ით მიწერა
                    </a>
                </div>
            </div>
        `;
        productsContainer.innerHTML += cardHtml;
    });
}

displayProducts(products);


productsContainer.addEventListener('click', function(e) {
    if (e.target.classList.contains('product-img')) {
        const clickedImg = e.target;
        modal.style.display = "block";
        modalImg.src = clickedImg.src;
        
        thumbsContainer.innerHTML = "";
        
        const imagesData = clickedImg.getAttribute('data-images');
        
        if (imagesData) {
            const imagesArray = imagesData.split(',');
            
            imagesArray.forEach((imgUrl, index) => {
                const thumb = document.createElement('img');
                thumb.src = imgUrl.trim();
                thumb.classList.add('thumb-img');
                
                if (imgUrl.trim() === modalImg.src || index === 0) {
                    thumb.classList.add('active');
                }
                
                thumb.addEventListener('click', function() {
                    modalImg.src = this.src;
                    document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                });
                
                thumbsContainer.appendChild(thumb);
            });
        }
    }
});

closeModal.addEventListener('click', () => {
    modal.style.display = "none";
});

modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target === document.querySelector('.modal-container')) {
        modal.style.display = "none";
    }
});


function filterAndSortProducts() {
    const selectedCategory = filterCategory.value;
    const selectedCondition = filterCondition.value;
    const selectedSort = sortPrice.value;
    
    const productCards = Array.from(document.querySelectorAll('.product-card'));
    
    productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const cardCondition = card.getAttribute('data-condition');

        const matchCategory = (selectedCategory === 'all' || cardCategory === selectedCategory);
        const matchCondition = (selectedCondition === 'all' || cardCondition === selectedCondition);

        if (matchCategory && matchCondition) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

    if (selectedSort !== 'default') {
        productCards.sort((a, b) => {
            const priceA = parseFloat(a.getAttribute('data-price'));
            const priceB = parseFloat(b.getAttribute('data-price'));

            if (selectedSort === 'asc') {
                return priceA - priceB;
            } else if (selectedSort === 'desc') {
                return priceB - priceA;
            }
            return 0;
        });

        productCards.forEach(card => {
            productsContainer.appendChild(card);
        });
    }
}

filterCategory.addEventListener('change', filterAndSortProducts);
filterCondition.addEventListener('change', filterAndSortProducts);
sortPrice.addEventListener('change', filterAndSortProducts);