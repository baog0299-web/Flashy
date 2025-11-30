console.log("Script create.js đã bắt đầu chạy...");

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. KHAI BÁO CÁC ELEMENT ---
    const cardList = document.querySelector('.card-list');
    const btnAdd = document.querySelector('.btn-add-card');
    const btnCreateLarge = document.querySelector('.btn-create-large');
    const coverUpload = document.getElementById('cover-upload');
    
    // Biến lưu trữ ảnh bìa dạng chuỗi (Base64)
    let coverImageData = ""; 

    // ======================================================
    // 2. HÀM HỖ TRỢ (HELPER FUNCTIONS)
    // ======================================================

    // Hàm chuyển file ảnh sang Base64
    const convertBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    };

    // Hàm cập nhật lại số thứ tự thẻ (Thẻ 1, Thẻ 2...) sau khi xóa
    const updateCardIndices = () => {
        const cards = document.querySelectorAll('.card-item');
        cards.forEach((card, index) => {
            const numberSpan = card.querySelector('.card-number');
            if (numberSpan) numberSpan.innerText = `Thẻ ${index + 1}`;
        });
    };

    // ======================================================
    // 3. XỬ LÝ ẢNH BÌA
    // ======================================================
    if (coverUpload) {
        coverUpload.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            
            input.onchange = async (e) => {
                const file = e.target.files[0];
                if (file) {
                    // Kiểm tra dung lượng (Giới hạn 1MB để đảm bảo lưu được nhiều thẻ)
                    if (file.size > 1024 * 1024) {
                        alert("Ảnh quá lớn! Vui lòng chọn ảnh dưới 1MB.");
                        return;
                    }

                    try {
                        coverImageData = await convertBase64(file);
                        
                        // Hiển thị ảnh preview
                        coverUpload.innerHTML = `
                            <img src="${coverImageData}" style="width:100%; height:100%; object-fit:cover; border-radius:6px;">
                            <div style="position:absolute; top:5px; right:5px; background:rgba(0,0,0,0.6); color:white; border-radius:50%; width:24px; height:24px; display:flex; justify-content:center; align-items:center;">
                                <i class="fa-solid fa-xmark"></i>
                            </div>
                        `;
                        coverUpload.style.border = "2px solid #FFD93D"; // Viền vàng báo hiệu
                    } catch (err) {
                        console.error("Lỗi chuyển ảnh:", err);
                        alert("Không thể tải ảnh này.");
                    }
                }
            };
            input.click();
        });
    }

    // ======================================================
    // 4. THÊM THẺ MỚI
    // ======================================================
    if (btnAdd) {
        btnAdd.addEventListener('click', () => {
            const count = document.querySelectorAll('.card-item').length + 1;
            
            // HTML chuẩn (Input trước Label để làm hiệu ứng Floating Label)
            const html = `
            <div class="card-item">
                <div class="card-header">
                    <span class="card-number">Thẻ ${count}</span>
                    <button class="btn-trash"><i class="fa-solid fa-trash"></i></button>
                </div>
                <div class="card-body">
                    <div class="input-group">
                        <input type="text" placeholder=" " class="input-term">
                        <label>THUẬT NGỮ</label>
                    </div>
                    <div class="input-group">
                        <input type="text" placeholder=" " class="input-def">
                        <label>ĐỊNH NGHĨA</label>
                    </div>
                </div>
            </div>`; // <--- QUAN TRỌNG: Đã đóng thẻ div đầy đủ

            cardList.insertAdjacentHTML('beforeend', html);
            
            // Cuộn xuống dưới cùng
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        });
    }

    // ======================================================
    // 5. XÓA THẺ
    // ======================================================
    if (cardList) {
        cardList.addEventListener('click', (e) => {
            // Bắt sự kiện click vào nút thùng rác hoặc icon bên trong
            const trashBtn = e.target.closest('.btn-trash');
            if (trashBtn) {
                const cardItem = trashBtn.closest('.card-item');
                if (cardItem) {
                    cardItem.remove();
                    updateCardIndices(); // Đánh số lại
                }
            }
        });
    }

    // ======================================================
    // 6. LƯU DỮ LIỆU (QUAN TRỌNG NHẤT)
    // ======================================================
    if (btnCreateLarge) {
        btnCreateLarge.addEventListener('click', () => {
            console.log("Đã bấm nút Tạo!");

            // --- A. Thu thập dữ liệu ---
            const titleInput = document.querySelector('.deck-title');
            const descInput = document.querySelector('.deck-desc');
            
            if (!titleInput) {
                alert("Lỗi HTML: Không tìm thấy ô nhập tiêu đề (.deck-title)");
                return;
            }

            const title = titleInput.value.trim();
            const desc = descInput ? descInput.value.trim() : "";

            // Validate Tiêu đề
            if (!title) {
                alert("Vui lòng nhập tên cho bộ thẻ!");
                titleInput.focus();
                titleInput.style.borderColor = "#FF4757";
                return;
            }

            // Thu thập các thẻ con
            const cardsData = [];
            const cardItems = document.querySelectorAll('.card-item');

            cardItems.forEach(item => {
                const termInput = item.querySelector('.input-term');
                const defInput = item.querySelector('.input-def');
                
                // Fallback: Nếu không tìm thấy class input-term thì tìm theo tag input
                const term = termInput ? termInput.value.trim() : item.querySelectorAll('input')[0]?.value.trim();
                const def = defInput ? defInput.value.trim() : item.querySelectorAll('input')[1]?.value.trim();

                // Chỉ lưu thẻ nào có nội dung
                if (term || def) {
                    cardsData.push({ term: term || "", def: def || "" });
                }
            });

            // Validate số lượng thẻ
            if (cardsData.length === 0) {
                alert("Vui lòng nhập nội dung cho ít nhất 1 thẻ!");
                return;
            }

            // --- B. Tạo Object Dữ liệu ---
            const newDeck = {
                id: Date.now(), // ID duy nhất
                title: title,
                description: desc,
                coverImage: coverImageData, // Ảnh bìa từ biến toàn cục
                cards: cardsData,
                cardCount: cardsData.length,
                createdAt: new Date().toISOString()
            };

            console.log("Dữ liệu chuẩn bị lưu:", newDeck);

            // --- C. Gọi hàm lưu (Dùng window để chắc chắn gọi được) ---
            if (typeof window.saveDeckToStorage === 'function') {
                
                const isSaved = window.saveDeckToStorage(newDeck);
                
                if (isSaved) {
                    alert("Tạo bộ thẻ thành công!");
                    
                    // --- D. Chuyển trang ---
                    // Giả sử: create.html nằm ở /assets/page/create/
                    // Đích đến: /assets/page/list/list.html
                    window.location.href = "../list/list.html"; 
                    
                    // Nếu list.html nằm ở thư mục gốc (ngang hàng index.html), dùng:
                    // window.location.href = "../../../index.html";
                }
            } else {
                console.error("Lỗi: Không tìm thấy hàm window.saveDeckToStorage!");
                alert("Lỗi hệ thống: Trình duyệt chưa tải được file data.js. Vui lòng kiểm tra lại đường dẫn file script.");
            }
        });
    }
});