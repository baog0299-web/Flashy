document.addEventListener("DOMContentLoaded", () => {
    loadHeader();
});

function loadHeader() {
    const placeholder = document.getElementById('header-placeholder');
    if (!placeholder) return;

    // 1. TÍNH ĐƯỜNG DẪN (Để link logo/menu không bị lỗi ở trang con)
    const isDeepPage = window.location.pathname.includes("/assets/page/");
    const rootPath = isDeepPage ? "../../../" : "/"; 

    // 2. HTML HEADER (GIỮ NGUYÊN CẤU TRÚC GỐC CỦA BẠN)
    const headerHTML = `
    <header class="header-container">
        <a href="${rootPath}index.html" class="logo">
            <h1 class="header-1">Flashy</h1>
            <span>Learning new languages with style!</span>
        </a>

        <div class="header-search-bar">
            <form onsubmit="return false;">
                <i class="fa-solid fa-magnifying-glass"></i>
                
                <input type="text" id="search-input" placeholder="Tìm kiếm bộ thẻ..." autocomplete="off">
                
                <div id="search-dropdown" class="search-dropdown"></div>
            </form>
        </div>

        <nav class="nav-links">
            <a href="${rootPath}assets/page/list/list.html">Danh sách</a>
            <a href="${rootPath}assets/page/create/create.html">Tạo mới</a>
            <div style="width: 35px; height: 35px; background: #FFD93D; border-radius: 50%; display: flex; justify-content: center; align-items: center; color: #16213E; font-weight: bold; cursor: pointer;">
                U
            </div>
        </nav>
    </header>
    `;

    // Chèn vào trang
    placeholder.innerHTML = headerHTML;

    // Kích hoạt logic
    highlightActiveMenu();
    setupSearch(rootPath);
}

// --- HÀM TÔ MÀU MENU ---
function highlightActiveMenu() {
    const currentPath = window.location.pathname;
    const links = document.querySelectorAll('.nav-links a');

    links.forEach(link => {
        const href = link.getAttribute('href');
        // Logic so sánh tên file để highlight
        if (href && currentPath.includes(href.split('/').pop())) {
            link.style.color = '#FFD93D';
        }
    });
}

// --- HÀM XỬ LÝ TÌM KIẾM ---
function setupSearch(rootPath) {
    const searchInput = document.getElementById('search-input');
    const dropdown = document.getElementById('search-dropdown');

    if (!searchInput || !dropdown) return;

    // Lấy dữ liệu
    const getLocalDecks = () => {
        try {
            // Ưu tiên lấy từ window.getDecks nếu có
            if (typeof window.getDecks === 'function') return window.getDecks();
            return JSON.parse(localStorage.getItem('flashy_decks') || '[]');
        } catch { return []; }
    };

    // Sự kiện gõ phím
    searchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.trim().toLowerCase();
        
        if (keyword.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        const decks = getLocalDecks();
        const results = decks.filter(deck => deck.title.toLowerCase().includes(keyword));

        dropdown.innerHTML = '';
        dropdown.style.display = 'block';

        if (results.length > 0) {
            results.forEach(deck => {
                const item = document.createElement('div');
                item.className = 'search-item'; // Class khớp với CSS bạn gửi
                
                // HTML cho từng dòng kết quả
                item.innerHTML = `
                    <span class="deck-name">${deck.title}</span>
                    <span class="deck-count">${deck.cardCount || deck.cards.length} thẻ</span>
                `;
                
                // Click chuyển trang
                item.onclick = () => {
                    // Logic đường dẫn Study
                    const studyPath = (rootPath === "/") ? "assets/page/study/study.html" : "../../../assets/page/study/study.html";
                    window.location.href = `${studyPath}?id=${deck.id}`;
                };
                
                dropdown.appendChild(item);
            });
        } else {
            dropdown.innerHTML = `<div class="search-no-result">Không tìm thấy "${keyword}"</div>`;
        }
    });

    // Ẩn khi click ra ngoài
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
    
    // Hiện lại khi focus
    searchInput.addEventListener('focus', () => {
        if (searchInput.value.trim().length > 0) dropdown.style.display = 'block';
    });
}