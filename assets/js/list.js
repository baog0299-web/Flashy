// assets/js/list.js

document.addEventListener('DOMContentLoaded', () => {
    renderList();
});

// --- HÀM RENDER DANH SÁCH ---
function renderList() {
    const container = document.querySelector('.list-grid');
    
    // Kiểm tra nếu không có container thì dừng (tránh lỗi)
    if (!container) return;

    // 1. Lấy dữ liệu từ LocalStorage
    // Sử dụng window.getDecks từ data.js hoặc tự lấy trực tiếp
    const decks = typeof window.getDecks === 'function' 
                  ? window.getDecks() 
                  : JSON.parse(localStorage.getItem('flashy_decks') || '[]');

    // 2. Xóa nội dung cũ
    container.innerHTML = '';

    // 3. Xử lý trường hợp chưa có dữ liệu
    if (decks.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; color: #A0AEC0; padding: 60px;">
                <i class="fa-regular fa-folder-open" style="font-size: 48px; margin-bottom: 20px; display:block;"></i>
                <p style="margin-bottom: 20px;">Bạn chưa có bộ thẻ nào.</p>
                <a href="../create/create.html" style="background: #FFD93D; color: #16213E; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 700;">
                    + Tạo bộ thẻ mới
                </a>
            </div>
        `;
        return;
    }

    // 4. Render thẻ (Đảo ngược để thẻ mới nhất lên đầu)
    decks.reverse().forEach(deck => {
        
        // --- Logic Ảnh bìa ---
        let coverImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(deck.title)}&background=random&size=400&color=fff`;
        
        // Ưu tiên 1: Ảnh bìa upload
        if (deck.coverImage && deck.coverImage !== "") {
            coverImage = deck.coverImage;
        } 
        // Ưu tiên 2: Ảnh của thẻ đầu tiên (nếu có)
        else if (deck.cards && deck.cards.length > 0 && deck.cards[0].image) {
            coverImage = deck.cards[0].image;
        }

        // --- ĐƯỜNG DẪN CHUYỂN TRANG (QUAN TRỌNG) ---
        // Từ: assets/page/list/list.html
        // Đến: assets/page/study/study.html
        // => ../study/study.html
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

// --- HÀM XÓA (GẮN VÀO WINDOW) ---
window.handleDeleteDeckInList = function(event, deckId) {
    // 1. Chặn click lan ra ngoài (để không bị chuyển trang)
    event.stopPropagation();
    event.preventDefault();

    if (!confirm("Bạn có chắc chắn muốn xóa bộ thẻ này không?")) return;

    // 2. Lấy dữ liệu cũ
    let decks = JSON.parse(localStorage.getItem('flashy_decks') || '[]');
    
    // 3. Lọc bỏ
    // Lưu ý: So sánh != thay vì !== vì deckId từ HTML đôi khi là number, id trong json có thể là string
    const newDecks = decks.filter(d => d.id != deckId);
    
    // 4. Lưu lại
    localStorage.setItem('flashy_decks', JSON.stringify(newDecks));
    
    // 5. Hiệu ứng xóa trên giao diện
    const cardEl = event.target.closest('.card');
    if (cardEl) {
        cardEl.style.transition = 'all 0.3s ease';
        cardEl.style.opacity = '0';
        cardEl.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            cardEl.remove();
            
            // Nếu xóa hết sạch thì render lại để hiện thông báo "Chưa có thẻ"
            if (newDecks.length === 0) {
                renderList();
            }
        }, 300);
    }
};