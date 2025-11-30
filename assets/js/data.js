// assets/js/data.js

// Gắn các hằng số và hàm vào window để dùng toàn cục
window.STORAGE_KEY = 'flashy_decks';

// 1. Hàm lấy dữ liệu
window.getDecks = function() {
    try {
        const decks = localStorage.getItem(window.STORAGE_KEY);
        return decks ? JSON.parse(decks) : [];
    } catch (e) {
        console.error("Lỗi đọc dữ liệu:", e);
        return [];
    }
};

// 2. Hàm lưu dữ liệu
window.saveDeckToStorage = function(newDeck) {
    try {
        console.log("Đang bắt đầu lưu...", newDeck); // Log để kiểm tra
        
        const decks = window.getDecks();
        decks.push(newDeck);
        
        localStorage.setItem(window.STORAGE_KEY, JSON.stringify(decks));
        
        console.log("Lưu thành công vào LocalStorage!");
        return true;
    } catch (e) {
        console.error("Lỗi lưu dữ liệu (Quota exceeded?):", e);
        alert("Lỗi: Bộ nhớ đầy hoặc ảnh quá lớn không thể lưu.");
        return false;
    }
};

console.log("File data.js đã được tải xong!");