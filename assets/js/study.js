document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. LẤY ID BỘ THẺ TỪ URL ---
    // Ví dụ URL: .../study.html?id=170999888
    const urlParams = new URLSearchParams(window.location.search);
    const deckId = urlParams.get('id');

    // --- 2. KHAI BÁO CÁC PHẦN TỬ HTML ---
    const flashcard = document.querySelector('.flashcard');
    const frontContent = document.querySelector('.card-front .card-content');
    const backContent = document.querySelector('.card-back .card-content');
    const progressEl = document.querySelector('.card-progress'); // Chỗ hiện 1/10
    const btnNext = document.querySelector('.btn-next');
    const btnPrev = document.querySelector('.btn-prev');
    const btnFavorite = document.querySelector('.save-favorite');

    // Biến lưu trạng thái hiện tại
    let currentDeck = null;
    let currentIndex = 0; // Đang học thẻ thứ mấy (bắt đầu từ 0)

    // --- 3. HÀM TẢI DỮ LIỆU ---
    function loadDeckData() {
        // Lấy dữ liệu từ LocalStorage (thông qua hàm getDecks trong data.js hoặc tự lấy)
        const decks = (typeof window.getDecks === 'function') 
                      ? window.getDecks() 
                      : JSON.parse(localStorage.getItem('flashy_decks') || '[]');

        // Tìm bộ thẻ có ID khớp với URL
        // Lưu ý: deck.id là số, deckId từ URL là chuỗi nên dùng == để so sánh
        currentDeck = decks.find(d => d.id == deckId);

        if (!currentDeck) {
            alert("Không tìm thấy bộ thẻ! Quay về trang chủ...");
            // Chỉnh đường dẫn quay về tùy cấu trúc thư mục của bạn
            window.location.href = "../../../index.html"; 
            return;
        }

        // Cập nhật tiêu đề trang web
        document.title = `Đang học: ${currentDeck.title}`;
        
        // Render thẻ đầu tiên
        renderCard();
    }

    // --- 4. HÀM HIỂN THỊ THẺ (RENDER) ---
    function renderCard() {
        if (!currentDeck || !currentDeck.cards || currentDeck.cards.length === 0) {
            frontContent.innerHTML = "<h1>Bộ thẻ này chưa có từ vựng nào.</h1>";
            return;
        }

        const cardData = currentDeck.cards[currentIndex];

        // Reset trạng thái lật về mặt trước trước khi đổi nội dung
        flashcard.classList.remove('flipped');

        // Đợi 200ms cho thẻ bắt đầu lật về rồi mới đổi chữ (để mượt hơn)
        setTimeout(() => {
            // --- MẶT TRƯỚC ---
            frontContent.innerHTML = `<h1>${cardData.term}</h1>`;

            // --- MẶT SAU ---
            // Nếu có ảnh thì hiện ảnh, không thì chỉ hiện nghĩa
            if (cardData.image) {
                backContent.innerHTML = `
                    <div style="height:150px; margin-bottom:15px;">
                        <img src="${cardData.image}" style="width:100%; height:100%; object-fit:contain; border-radius:8px;">
                    </div>
                    <h1>${cardData.def}</h1>
                `;
            } else {
                backContent.innerHTML = `<h1>${cardData.def}</h1>`;
            }

            // --- CẬP NHẬT TIẾN ĐỘ ---
            if (progressEl) {
                progressEl.innerText = `${currentIndex + 1} / ${currentDeck.cards.length}`;
            }
            
            // --- CẬP NHẬT TRẠNG THÁI NÚT ---
            // Nếu đang ở thẻ đầu thì làm mờ nút Prev
            btnPrev.style.opacity = currentIndex === 0 ? "0.5" : "1";
            btnPrev.style.pointerEvents = currentIndex === 0 ? "none" : "auto";

            // Nếu đang ở thẻ cuối thì làm mờ nút Next
            const isLast = currentIndex === currentDeck.cards.length - 1;
            btnNext.style.opacity = isLast ? "0.5" : "1";
            
        }, 150);
    }

    // --- 5. SỰ KIỆN LẬT THẺ ---
    if (flashcard) {
        flashcard.addEventListener('click', () => {
            flashcard.classList.toggle('flipped');
        });
    }

    // --- 6. SỰ KIỆN CHUYỂN THẺ (NEXT/PREV) ---
    
    if (btnNext) {
        btnNext.addEventListener('click', () => {
            if (currentIndex < currentDeck.cards.length - 1) {
                currentIndex++;
                renderCard();
            } else {
                // Hiệu ứng khi hết thẻ (ví dụ rung nhẹ hoặc thông báo)
                alert("Chúc mừng! Bạn đã học hết bộ thẻ này.");
            }
        });
    }

    if (btnPrev) {
        btnPrev.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                renderCard();
            }
        });
    }

    // --- 7. NGĂN CHẶN NỔI BỌT CHO NÚT FAVORITE ---
    // Để khi bấm sao lưu thì không bị lật thẻ
    if (btnFavorite) {
        btnFavorite.addEventListener('click', (e) => {
            e.stopPropagation(); // Quan trọng
            
            // Logic đổi icon sao rỗng thành sao đặc (UI only)
            const icon = btnFavorite.querySelector('i');
            if (icon.classList.contains('fa-regular')) {
                icon.classList.replace('fa-regular', 'fa-solid'); // Sao đặc
                icon.style.color = "#FFD93D";
            } else {
                icon.classList.replace('fa-solid', 'fa-regular'); // Sao rỗng
            }
        });
    }

    // --- 8. PHÍM TẮT (BÀN PHÍM) ---
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault(); // Chặn cuộn trang
            flashcard.click();  // Giả lập click để lật
        } else if (e.code === 'ArrowRight') {
            btnNext.click();
        } else if (e.code === 'ArrowLeft') {
            btnPrev.click();
        }
    });

    // Bắt đầu chạy logic
    loadDeckData();
});