function loadHeader() {
    // Dùng lệnh fetch để đi lấy file header.html
    // Lưu ý: Đường dẫn phải chính xác từ vị trí file index.html gọi vào
    fetch('/assets/header/header.html')
        .then(response => {
            return response.text(); // Chuyển nội dung file thành văn bản
        })
        .then(data => {
            // Nhét văn bản (code HTML) vừa lấy được vào thẻ giữ chỗ
            document.getElementById('header-placeholder').innerHTML = data;
            
            // Sau khi HTML hiện ra rồi thì mới chạy hàm highlight menu
            highlightActiveMenu();
        })
        .catch(error => {
            console.error('Lỗi không tải được header:', error);
        });
}

function highlightActiveMenu() {
    const currentPath = window.location.pathname;
    // ... (Giữ nguyên code highlight cũ) ...
}

loadHeader();