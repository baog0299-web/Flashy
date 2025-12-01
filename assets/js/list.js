document.addEventListener('DOMContentLoaded', () => {
    // Mặc định khi vào trang sẽ hiện "Tất cả" (hoặc 'recent' nếu bạn muốn)
    renderList('all');
    setupFilters();
});

// --- 1. XỬ LÝ SỰ KIỆN CLICK BỘ LỌC ---
function setupFilters() {
    const btnRecent = document.querySelector('.filter-tab.recently');
    const btnAll = document.querySelector('.filter-tab.all');

    if (btnRecent && btnAll) {
        // Bấm nút Gần đây
        btnRecent.addEventListener('click', () => {
            // Đổi màu nút
            btnRecent.classList.add('active');
            btnAll.classList.remove('active');
            
            // Gọi hàm render với chế độ 'recent'
            renderList('recent');
        });

        // Bấm nút Tất cả
        btnAll.addEventListener('click', () => {
            // Đổi màu nút
            btnAll.classList.add('active');
            btnRecent.classList.remove('active');
            
            // Gọi hàm render với chế độ 'all'
            renderList('all');
        });
    }
}

// --- 2. HÀM RENDER DANH SÁCH (CÓ THAM SỐ FILTER) ---
function renderList(filterMode = 'all') { // Mặc định là 'all'
    const container = document.querySelector('.list-grid');
    if (!container) return;

    // Lấy dữ liệu
    const allDecks = typeof window.getDecks === 'function' 
                     ? window.getDecks() 
                     : JSON.parse(localStorage.getItem('flashy_decks') || '[]');

    container.innerHTML = '';

    if (allDecks.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; color: #A0AEC0; padding: 60px;">
                <i class="fa-regular fa-folder-open" style="font-size: 48px; margin-bottom: 20px; display:block;"></i>
                <p>Bạn chưa có bộ thẻ nào.</p>
                <a href="../create/create.html" style="color: #FFD93D; font-weight: bold;">+ Tạo ngay</a>
            </div>`;
        return;
    }

    // --- LOGIC LỌC DỮ LIỆU ---
    // 1. Luôn đảo ngược để cái mới nhất lên đầu
    let displayDecks = [...allDecks].reverse(); // Dùng [...array] để copy mảng, tránh sửa mảng gốc

    // 2. Nếu chế độ là 'recent' -> Chỉ lấy 3 cái đầu
    if (filterMode === 'recent') {
        displayDecks = displayDecks.slice(0, 3);
    }

    // 3. Vẽ ra màn hình
    displayDecks.forEach(deck => {
        let coverImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(deck.title)}&background=random&size=400&color=fff`;
        
        if (deck.coverImage && deck.coverImage !== "") {
            coverImage = deck.coverImage;
        } else if (deck.cards && deck.cards.length > 0 && deck.cards[0].image) {
            coverImage = deck.cards[0].image;
        }

        const studyLink = `../study/study.html?id=${deck.id}`;

        const cardHTML = `
        <div class="card" onclick="window.location.href='${studyLink}'">
            <div class="card-image">
                <img src="${coverImage}" alt="${deck.title}">
                <span class="badge">${deck.cardCount || deck.cards.length} thẻ</span>
                <button class="btn-delete-card" onclick="handleDeleteDeckInList(event, ${deck.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
            
            <div class="card-content">
                <div class="card-info">
                    <h2>${deck.title}</h2>
                    <p>${deck.description || 'Bộ từ vựng'}</p>
                </div>
                <div class="card-button">
                    <button class="btn-start">
                        Học tiếp <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </div>
        `;
        
        container.insertAdjacentHTML('beforeend', cardHTML);
    });
}

// --- GIỮ NGUYÊN HÀM XÓA ---
window.handleDeleteDeckInList = function(event, deckId) {
    event.stopPropagation();
    if (!confirm("Xóa bộ thẻ này?")) return;

    let decks = typeof window.getDecks === 'function' ? window.getDecks() : JSON.parse(localStorage.getItem('flashy_decks') || '[]');
    const newDecks = decks.filter(d => d.id != deckId);
    
    localStorage.setItem('flashy_decks', JSON.stringify(newDecks));
    
    const cardEl = event.target.closest('.card');
    if (cardEl) {
        cardEl.style.transition = 'all 0.3s ease';
        cardEl.style.opacity = '0';
        cardEl.style.transform = 'scale(0.9)';
        setTimeout(() => {
            // Sau khi xóa xong, gọi lại renderList để cập nhật lại danh sách (đặc biệt là nếu đang ở chế độ Recent)
            // Lấy chế độ đang active để render lại cho đúng
            const isRecentActive = document.querySelector('.filter-tab.recently').classList.contains('active');
            renderList(isRecentActive ? 'recent' : 'all');
        }, 300);
    }
};