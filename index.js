document.addEventListener('DOMContentLoaded', () => {
    renderRandomDecks();
});

function renderRandomDecks() {
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    
    if (!carouselWrapper) return;

    // 1. Lấy dữ liệu
    // (Đảm bảo file assets/js/data.js đã được nhúng trong index.html trước file này)
    const decks = typeof window.getDecks === 'function' 
                  ? window.getDecks() 
                  : JSON.parse(localStorage.getItem('flashy_decks') || '[]');

    // 2. Nếu không có dữ liệu -> Hiện thông báo và link sang trang tạo
    if (decks.length === 0) {
        carouselWrapper.innerHTML = `
            <div style="color:#A0AEC0; padding:40px; text-align:center; width:100%;">
                <i class="fa-regular fa-folder-open" style="font-size: 32px; margin-bottom: 10px; display:block;"></i>
                Chưa có bộ thẻ nào. 
                <a href="assets/page/create/create.html" style="color:#FFD93D; font-weight:bold; margin-left:5px;">Tạo ngay!</a>
            </div>`;
        return;
    }

    // 3. Logic Random (Trộn thẻ)
    let randomDecks = [...decks]; 
    randomDecks.sort(() => 0.5 - Math.random());
    randomDecks = randomDecks.slice(0, 4); // Lấy 4 thẻ

    // 4. Render HTML
    carouselWrapper.innerHTML = ''; 

    randomDecks.forEach(deck => {
        // Xử lý ảnh bìa
        let coverImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(deck.title)}&background=random&size=400&color=fff`;
        
        if (deck.coverImage && deck.coverImage !== "") {
            coverImage = deck.coverImage;
        } else if (deck.cards && deck.cards.length > 0 && deck.cards[0].image) {
            coverImage = deck.cards[0].image;
        }

        // --- ĐƯỜNG DẪN CHUYỂN TRANG (QUAN TRỌNG) ---
        // Từ Root (index.html) -> assets -> page -> study -> study.html
        const studyLink = `assets/page/study/study.html?id=${deck.id}`;

        const html = `
        <div class="card" onclick="window.location.href='${studyLink}'">
            <div class="card-image">
                <img src="${coverImage}" alt="${deck.title}">
                <span class="badge">${deck.cardCount || deck.cards.length} thẻ</span>
                
                <button class="btn-delete-card" onclick="handleDeleteDeckIndex(event, ${deck.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
            
            <div class="card-content">
                <div class="card-info">
                    <h2>${deck.title}</h2>
                    <p>${deck.description || 'Học cùng Flashy'}</p>
                </div>
                <div class="card-button">
                    <button class="btn-start">
                        Học tiếp <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </div>
        `;
        carouselWrapper.insertAdjacentHTML('beforeend', html);
    });
}

// --- HÀM XÓA ---
window.handleDeleteDeckIndex = function(event, deckId) {
    event.stopPropagation();
    event.preventDefault();

    if (!confirm("Bạn có chắc chắn muốn xóa bộ thẻ này không?")) return;

    // Lấy và lọc dữ liệu
    let decks = typeof window.getDecks === 'function' ? window.getDecks() : JSON.parse(localStorage.getItem('flashy_decks') || '[]');
    const newDecks = decks.filter(d => d.id != deckId);
    
    // Lưu lại
    localStorage.setItem('flashy_decks', JSON.stringify(newDecks));
    
    // Xóa giao diện
    const cardEl = event.target.closest('.card');
    if (cardEl) {
        cardEl.style.transition = 'all 0.3s ease';
        cardEl.style.opacity = '0';
        cardEl.style.transform = 'scale(0.8)';
        setTimeout(() => {
            cardEl.remove();
            if (newDecks.length === 0) renderRandomDecks();
        }, 300);
    }
};