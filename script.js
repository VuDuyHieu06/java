// Mảng chứa các đường dẫn ảnh cho hiển thị thường
const images = [
    'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=400&fit=crop'
];

// Mảng chứa các đường dẫn ảnh cho lightbox (độ phân giải cao hơn)
const largeImages = [
    'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1920&q=80',
    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1920&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&q=80',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1920&q=80',
    'https://images.unsplash.com/photo-1542362567-b07e54358753?w=1920&q=80'
];

// Lấy tất cả các thumbnail
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImg = document.getElementById('mainImg');

// Biến lưu index ảnh hiện tại
let currentIndex = 0;

// Thêm sự kiện hover cho mỗi thumbnail
thumbnails.forEach((thumb, index) => {
    thumb.addEventListener('mouseenter', function() {
        // Cập nhật index hiện tại
        currentIndex = index;
        
        // Thay đổi ảnh chính
        mainImg.src = images[index];
        
        // Xóa class active khỏi tất cả thumbnail
        thumbnails.forEach(t => t.classList.remove('active'));
        
        // Thêm class active vào thumbnail hiện tại
        this.classList.add('active');
    });
});

// Tạo lightbox khi click vào ảnh chính
mainImg.addEventListener('click', function() {
    // Tạo nền đen trong suốt
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        cursor: pointer;
        animation: fadeIn 0.3s ease;
    `;
    
    // Tạo ảnh phóng to
    const enlargedImg = document.createElement('img');
    enlargedImg.src = largeImages[currentIndex]; // Sử dụng ảnh độ phân giải cao
    enlargedImg.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        object-fit: contain;
        border-radius: 8px;
        box-shadow: 0 0 30px rgba(255, 255, 255, 0.3);
        animation: zoomIn 0.3s ease;
        cursor: default;
    `;
    
    // Thêm ảnh vào lightbox
    lightbox.appendChild(enlargedImg);
    document.body.appendChild(lightbox);
    
    // Ngăn body scroll khi lightbox mở
    document.body.style.overflow = 'hidden';
    
    // Click vào nền đen để đóng
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(lightbox);
                document.body.style.overflow = 'auto';
            }, 300);
        }
    });
    
    // Ngăn click vào ảnh làm đóng lightbox
    enlargedImg.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // Thêm phím ESC để đóng
    document.addEventListener('keydown', function closeOnEsc(e) {
        if (e.key === 'Escape') {
            lightbox.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(lightbox)) {
                    document.body.removeChild(lightbox);
                    document.body.style.overflow = 'auto';
                }
            }, 300);
            document.removeEventListener('keydown', closeOnEsc);
        }
    });
});