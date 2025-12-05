// utils/template.js

const renderCloudyBookOTP = (otpCode) => {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Mã OTP CloudyBook</title>
        <style>
            /* Nhúng font Roboto Serif Bold */
            @import url('https://fonts.googleapis.com/css2?family=Roboto+Serif:wght@700&display=swap');

            body {
                background-color: #f0f2f5;
                margin: 0;
                padding: 0;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            }
            .email-container {
                max-width: 600px;
                margin: 20px auto;
                background-color: #ffffff;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 4px 15px rgba(0,0,0,0.05);
                border: 1px solid #e1e4e8;
            }
            .header {
                background: linear-gradient(135deg, #0066FF 0%, #4facfe 100%);
                padding: 35px 20px;
                text-align: center;
                color: white;
            }
            .header h1 {
                margin: 0;
                font-size: 26px;
                font-family: 'Roboto Serif', serif; /* Ưu tiên dùng font này */
                font-weight: 700;
                letter-spacing: 1px;
                text-transform: uppercase;
            }
            .content {
                padding: 40px 30px;
                text-align: center;
                color: #333;
            }
            .content h2 {
                color: #0066FF;
                margin-top: 0;
                font-size: 22px;
            }
            .otp-box {
                background-color: #f0f8ff;
                color: #0066FF;
                font-size: 36px;
                font-family: 'Roboto Serif', serif;
                font-weight: 700;
                letter-spacing: 8px;
                padding: 20px 0;
                margin: 30px 0;
                border-radius: 8px;
                border: 2px dashed #0066FF;
                width: 80%; /* Giới hạn chiều rộng để đẹp hơn */
                margin-left: auto;
                margin-right: auto;
            }
            .note {
                font-size: 14px;
                color: #666;
                margin-top: 25px;
                line-height: 1.6;
            }
            .footer {
                background-color: #f8f9fa;
                padding: 20px;
                text-align: center;
                border-top: 1px solid #eeeeee;
                font-size: 13px;
                color: #888;
            }
            .slogan {
                color: #0066FF;
                font-style: italic;
                font-weight: 700;
                display: block;
                margin-bottom: 5px;
                font-family: 'Roboto Serif', serif;
            }
        </style>
    </head>
    <body>
        <div class="email-container">
            <div class="header">
                <h1>CLOUDY BOOKS</h1>
            </div>

            <div class="content">
                <h2>Xác thực tài khoản</h2>
                <p>Xin chào,</p>
                <p>Mã xác thực (OTP) của bạn để đăng nhập vào ứng dụng là:</p>
                
                <div class="otp-box">
                    ${otpCode}
                </div>

                <p class="note">
                    Mã có hiệu lực trong <strong>3 phút</strong>.<br>
                    Vì lý do bảo mật, vui lòng không chia sẻ mã này.
                </p>
            </div>

            <div class="footer">
                <span class="slogan">“Chạm vào mây, lật từng trang sách”</span>
                <p>&copy; 2024 CloudyBook App.</p>
            </div>
        </div>
    </body>
    </html>
    `;
};
const renderCloudyBookInvoice = (orderData) => {
    // orderData bao gồm: orderId, customerName, date, totalAmount, status, items (mảng sản phẩm)
    // Ví dụ items: [{ name: 'Tên sách', image: 'url', price: '150.000đ', quantity: 2 }]

    // Tạo HTML cho danh sách sản phẩm
    const productsHtml = orderData.items.map(item => `
        <div class="product-item">
            <img src="${item.image}" alt="Book Cover" class="product-img">
            <div class="product-info">
                <div class="product-name">${item.name}</div>
                <div class="product-meta">
                    <span class="product-qty">SL: x${item.quantity}</span>
                    <span class="product-price">${item.price}</span>
                </div>
            </div>
        </div>
    `).join('');

    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hóa đơn CloudyBook</title>
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Roboto+Serif:wght@700&display=swap');
            @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');

            body {
                background-color: #f0f2f5;
                margin: 0;
                padding: 0;
                font-family: 'Roboto', 'Segoe UI', Tahoma, sans-serif;
            }
            .email-container {
                max-width: 600px;
                margin: 20px auto;
                background-color: #ffffff;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 4px 15px rgba(0,0,0,0.05);
                border: 1px solid #e1e4e8;
            }
            /* --- HEADER (Giữ nguyên) --- */
            .header {
                background: linear-gradient(135deg, #0066FF 0%, #4facfe 100%);
                padding: 35px 20px;
                text-align: center;
                color: white;
            }
            .header h1 {
                margin: 0;
                font-size: 26px;
                font-family: 'Roboto Serif', serif;
                font-weight: 700;
                letter-spacing: 1px;
                text-transform: uppercase;
            }
            
            /* --- CONTENT (Sửa đổi cho hóa đơn) --- */
            .content {
                padding: 30px 20px;
                color: #333;
            }
            .greeting {
                text-align: center;
                margin-bottom: 25px;
            }
            .greeting h2 {
                color: #0066FF;
                margin: 0 0 10px;
                font-size: 22px;
            }

            /* Khung hóa đơn với viền gạch gạch */
            .invoice-ticket {
                background-color: #f8faff;
                border: 2px dashed #0066FF; /* Viền gạch gạch màu xanh chủ đạo */
                border-radius: 8px;
                padding: 20px;
                margin: 0 auto;
                max-width: 90%;
            }

            .info-row {
                display: flex;
                justify-content: space-between;
                margin-bottom: 12px;
                font-size: 14px;
                align-items: baseline;
            }
            .label { color: #666; }
            .value { font-weight: 600; color: #333; text-align: right; }
            .value.blue { color: #0066FF; }
            .value.red { color: #e53935; font-size: 16px; font-weight: 700; }
            .value.date { font-size: 12px; color: #888; font-weight: normal; }

            /* Badge trạng thái */
            .status-badge {
                display: inline-block;
                padding: 4px 12px;
                background-color: #e3f2fd;
                color: #0066FF;
                border: 1px solid #90caf9;
                border-radius: 50px;
                font-size: 12px;
                font-weight: 600;
            }

            /* Đường kẻ phân cách */
            .divider {
                border-bottom: 1px dashed #cbd5e1;
                margin: 15px 0;
            }

            /* Danh sách sản phẩm */
            .product-item {
                display: flex;
                gap: 15px;
                margin-bottom: 15px;
                align-items: center;
            }
            .product-img {
                width: 50px;
                height: 70px;
                object-fit: cover;
                border-radius: 4px;
                border: 1px solid #eee;
                background-color: #ddd; /* Placeholder màu xám nếu ảnh lỗi */
            }
            .product-info {
                flex: 1;
            }
            .product-name {
                font-size: 14px;
                font-weight: 600;
                margin-bottom: 5px;
                color: #333;
                line-height: 1.4;
                /* Cắt dòng nếu tên quá dài */
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }
            .product-meta {
                display: flex;
                justify-content: space-between;
                font-size: 13px;
            }
            .product-qty { color: #666; }
            .product-price { color: #0066FF; font-weight: 600; }

            /* --- FOOTER (Giữ nguyên) --- */
            .footer {
                background-color: #f8f9fa;
                padding: 20px;
                text-align: center;
                border-top: 1px solid #eeeeee;
                font-size: 13px;
                color: #888;
            }
            .slogan {
                color: #0066FF;
                font-style: italic;
                font-weight: 700;
                display: block;
                margin-bottom: 5px;
                font-family: 'Roboto Serif', serif;
            }
            .btn-link {
                display: block;
                width: fit-content;
                margin: 20px auto 0;
                padding: 10px 25px;
                background-color: #d6e4faff;
                color: white;
                text-decoration: none;
                border-radius: 5px;
                font-weight: 600;
                font-size: 14px;
            }
        </style>
    </head>
    <body>
        <div class="email-container">
            <div class="header">
                <h1>CLOUDY BOOKS</h1>
            </div>

            <div class="content">
                <div class="greeting">
                    <h2>Cảm ơn bạn đã đặt hàng!</h2>
                    <p style="margin: 0; color: #666; font-size: 14px;">Đơn hàng của bạn đã được tiếp nhận.</p>
                </div>

                <div class="invoice-ticket">
                    <div class="info-row">
                        <span class="label">Mã đơn:</span>
                        <span class="value blue">${orderData.orderId}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Ngày mua:</span>
                        <span class="value date">${orderData.date}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Người nhận:</span>
                        <span class="value" style="text-transform: uppercase;">${orderData.customerName}</span>
                    </div>
                    
                    <div class="divider"></div>

                    <div class="product-list">
                        ${productsHtml}
                    </div>

                    <div class="divider"></div>

                    <div class="info-row">
                        <span class="label" style="align-self: center;">Trạng thái:</span>
                        <span class="status-badge">${orderData.status}</span>
                    </div>
                    <div class="info-row" style="margin-top: 15px; margin-bottom: 0;">
                        <span class="label" style="font-size: 16px; font-weight: bold;">Tổng tiền:</span>
                        <span class="value red">${orderData.totalAmount}</span>
                    </div>
                </div>
                
                <a href="#" class="btn-link">Xem chi tiết đơn hàng</a>
            </div>

            <div class="footer">
                <span class="slogan">“Chạm vào mây, lật từng trang sách”</span>
                <p>&copy; 2025 CloudyBook App.</p>
            </div>
        </div>
    </body>
    </html>
    `;
};

// Export cả 2 hàm để dùng tùy mục đích
module.exports = { renderCloudyBookOTP, renderCloudyBookInvoice };