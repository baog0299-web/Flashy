// js/common.js

function loadHeader() {
    // ... (Code HTML Header cũ của bạn giữ nguyên) ...
    // Sửa đoạn input search trong HTML thành:
    // <div class="header-search-bar">
    //     <form onsubmit="return false;">
    //         <i class="fa-solid fa-magnifying-glass"></i>
    //         <input type="text" id="search-input" placeholder="Tìm kiếm nhanh...">
    //         //         <div id="search-dropdown" class="search-results"></div>
    //     </form>
    // </div>

    // ... (Sau khi gán innerHTML xong) ...
    setupSearch(); 
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const dropdown = document.getElementById('search-dropdown');
    
    // Lấy dữ liệu (giả sử file data.js đã được nhúng)
    // Nếu chưa nhúng data.js vào common.js, bạn cần copy hàm getDecks() vào đây hoặc load file data.js ở mọi trang
    const decks = JSON.parse(localStorage.getItem('flashy_decks')) || [];

    searchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase();
        dropdown.innerHTML = ''; // Xóa kết quả cũ

        if (keyword.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        // Lọc kết quả
        const filtered = decks.filter(deck => deck.title.toLowerCase().includes(keyword));

        if (filtered.length > 0) {
            dropdown.style.display = 'block';
            filtered.forEach(deck => {
                const div = document.createElement('div');
                div.className = 'search-item';
                div.innerHTML = `
                    <span>${deck.title}</span>
                    <small>${deck.cards.length} thẻ</small>
                `;
                // Click vào kết quả thì chuyển trang
                div.onclick = () => {
                    // Logic đường dẫn tuỳ vào đang ở trang con hay trang chủ (đã xử lý ở câu trước)
                    // Ở đây viết đơn giản:
                    window.location.href = `/study.html?id=${deck.id}`; 
                };
                dropdown.appendChild(div);
            });
        } else {
            dropdown.style.display = 'block';
            dropdown.innerHTML = '<div class="search-item" style="cursor:default">Không tìm thấy</div>';
        }
    });

    // Ẩn dropdown khi click ra ngoài
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}