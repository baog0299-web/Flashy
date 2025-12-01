document.addEventListener("DOMContentLoaded", () => {
    // 1. Tính toán đường dẫn gốc (Root Path)
    // Nếu đang ở trong thư mục assets/page/... thì lùi ra 3 cấp, ngược lại là ở root (/)
    const isDeepPage = window.location.pathname.includes("/assets/page/");
    const rootPath = isDeepPage ? "../../../" : "/"; 

    // 2. Gọi các hàm load
    loadHeader(rootPath);
    loadFooter(rootPath);
});

// ======================================================
// 1. HÀM LOAD HEADER
// ======================================================
function loadHeader(rootPath) {
    const placeholder = document.getElementById('header-placeholder');
    if (!placeholder) return;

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

    placeholder.innerHTML = headerHTML;

    // Kích hoạt logic đi kèm Header
    highlightActiveMenu();
    setupSearch(rootPath);
}

// ======================================================
// 2. HÀM LOAD FOOTER (CLEAN HTML)
// ======================================================
function loadFooter(rootPath) {
    const placeholder = document.getElementById('footer-placeholder');
    if (!placeholder) return;

    // HTML Footer gọn gàng, sử dụng class để CSS lo phần hiển thị
    const footerHTML = `
    <footer class="footer">
        <div class="footer-container">
            
            <div class="footer-col brand-col">
                <a href="#" class="footer-logo">Flashy</a>
                <p>Học tập thông minh, ghi nhớ dài lâu.</p>
            </div>

            <div class="footer-col">
                <h4>Khám phá</h4>
                <ul>
                    <li><a href="${rootPath}index.html">Trang chủ</a></li>
                    <li><a href="${rootPath}assets/page/list/list.html">Kho thẻ</a></li>
                    <li><a href="${rootPath}assets/page/create/create.html">Tạo mới</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4>Hỗ trợ</h4>
                <ul>
                    <li><a href="#">Giới thiệu</a></li>
                    <li><a href="#">Bảo mật</a></li>
                    <li><a href="#">Điều khoản</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4>Kết nối</h4>
                <div class="social-links">
                    <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
                    <a href="#"><i class="fa-brands fa-github"></i></a>
                </div>
            </div>
        </div>

        <div class="footer-bottom">
            &copy; 2025 Flashy Project. All rights reserved.
        </div>
    </footer>
    `;

    placeholder.innerHTML = footerHTML;
}

// ======================================================
// 3. LOGIC HIGHLIGHT MENU (Tô màu link đang chọn)
// ======================================================
function highlightActiveMenu() {
    const currentPath = window.location.pathname;
    const links = document.querySelectorAll('.nav-links a');

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.includes(href.split('/').pop())) {
            link.style.color = '#FFD93D';
        }
    });
}

// ======================================================
// 4. LOGIC TÌM KIẾM (SEARCH)
// ======================================================
function setupSearch(rootPath) {
    const searchInput = document.getElementById('search-input');
    const dropdown = document.getElementById('search-dropdown');

    if (!searchInput || !dropdown) return;

    // Lấy dữ liệu an toàn từ LocalStorage
    const getLocalDecks = () => {
        try {
            if (typeof window.getDecks === 'function') return window.getDecks();
            return JSON.parse(localStorage.getItem('flashy_decks') || '[]');
        } catch { return []; }
    };

    // Sự kiện khi gõ phím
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
                item.className = 'search-item';
                
                // HTML hiển thị từng dòng kết quả
                item.innerHTML = `
                    <span class="deck-name">${deck.title}</span>
                    <span class="deck-count">${deck.cardCount || 0} thẻ</span>
                `;
                
                // CSS Inline nhẹ cho item (để đảm bảo hiện đẹp nếu chưa kịp load CSS ngoài)
                item.style.padding = "10px";
                item.style.borderBottom = "1px solid rgba(255,255,255,0.1)";
                item.style.cursor = "pointer";
                item.style.display = "flex";
                item.style.justifyContent = "space-between";
                item.style.color = "#fff";

                // Hover effect bằng JS
                item.onmouseover = () => { item.style.backgroundColor = "#2E3A59"; };
                item.onmouseout = () => { item.style.backgroundColor = "transparent"; };

                // Click chuyển trang
                item.onclick = () => {
                    // Logic đường dẫn Study chuẩn xác
                    let studyLink = "assets/page/study/study.html"; // Mặc định
                    if (rootPath === "../../../") {
                        studyLink = "../../../assets/page/study/study.html";
                    } else if (rootPath === "/") {
                        studyLink = "/assets/page/study/study.html";
                    }
                    window.location.href = `${studyLink}?id=${deck.id}`;
                };
                
                dropdown.appendChild(item);
            });
        } else {
            dropdown.innerHTML = `<div style="padding:10px; color:#888; text-align:center;">Không tìm thấy "${keyword}"</div>`;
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