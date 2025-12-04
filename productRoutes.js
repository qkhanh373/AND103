var express = require('express');
var router = express.Router();
var Product = require('../models/product');
var upload = require('../utils/Upload');
var sendMail = require('../utils/Mail');
var { renderCloudyBookOTP, renderCloudyBookInvoice } = require('../utils/template');

// POST: Thêm sản phẩm mới
// localhost:3000/products/add
router.post("/add", async function (req, res) {
    try {
        const { name, description, price, quantity, status, category } = req.body;
        const newProduct = { name, description, price, quantity, status, category };

        await Product.create(newProduct);
        res.status(200).json({ status: true, message: "Thêm sản phẩm thành công" });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
});

// PUT: Cập nhật sản phẩm
// localhost:3000/products/update
router.put("/update", async function (req, res) {
    try {
        const { id, name, description, price, quantity, status, category } = req.body;
        const item = await Product.findById(id);
        if (item) {
            item.name = name || item.name;
            item.description = description || item.description;
            item.price = price || item.price;
            item.quantity = quantity || item.quantity;
            item.status = status !== undefined ? status : item.status;
            item.category = category || item.category;
            item.updatedAt = Date.now(); // tự động cập nhật updatedAt

            await item.save();
            res.status(200).json({ status: true, message: "Cập nhật sản phẩm thành công" });
        } else {
            res.status(200).json({ status: false, message: "Không tìm thấy sản phẩm" });
        }
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
});

// DELETE: Xóa sản phẩm
// localhost:3000/products/delete?id=123456
router.delete("/delete", async function (req, res) {
    try {
        const { id } = req.query;
        const item = await Product.findById(id);
        if (item) {
            await Product.findByIdAndDelete(id);
            res.status(200).json({ status: true, message: "Xóa sản phẩm thành công" });
        } else {
            res.status(200).json({ status: false, message: "Không tìm thấy sản phẩm" });
        }
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
});
//lay tat ca san pham
router.get("/all", async function (req, res) {
    const list = await Product.find({}, "name price quantity status");
    res.status(200).json({ status: true, message: "Lấy danh sách sản phẩm thành công", data: list });
});

// 1. Lọc danh sách sản phẩm có giá lớn hơn 50,000
router.get("/cau1", async function (req, res) {
    const list = await Product.find({ price: { $gt: 50000 } });
    res.status(200).json({ status: true, data: list });
});

// 2. Lọc danh sách sản phẩm có số lượng nhỏ hơn 10
router.get("/cau2", async function (req, res) {
    const list = await Product.find({ quantity: { $lt: 10 } });
    res.status(200).json({ status: true, data: list });
});

// 3. Tìm sản phẩm có name chứa từ khóa “socola”
router.get("/cau3", async function (req, res) {
    const list = await Product.find({ name: { $regex: 'socola', $options: 'i' } });
    res.status(200).json({ status: true, data: list });
});

// 4. Sắp xếp sản phẩm theo giá tăng dần
router.get("/cau4", async function (req, res) {
    const list = await Product.find().sort({ price: 1 });
    res.status(200).json({ status: true, data: list });
});

// 5. Lấy 3 sản phẩm có giá cao nhất
router.get("/cau5", async function (req, res) {
    const list = await Product.find().sort({ price: -1 }).limit(3);
    res.status(200).json({ status: true, data: list });
});

// 6. Lấy 5 sản phẩm có số lượng nhiều nhất
router.get("/cau6", async function (req, res) {
    const list = await Product.find().sort({ quantity: -1 }).limit(5);
    res.status(200).json({ status: true, data: list });
});

// 7. Lấy danh sách sản phẩm được tạo trong ngày hôm nay
router.get("/cau7", async function (req, res) {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const list = await Product.find({
        createdAt: { $gte: startOfDay, $lte: endOfDay }
    });
    res.status(200).json({ status: true, data: list });
});

// 8. Lọc sản phẩm có giá nằm trong khoảng từ 20,000 đến 100,000
router.get("/cau8", async function (req, res) {
    const list = await Product.find({ price: { $gte: 20000, $lte: 100000 } });
    res.status(200).json({ status: true, data: list });
});

// 9. Lấy danh sách sản phẩm có tên bắt đầu bằng chữ “Bánh”
router.get("/cau9", async function (req, res) {
    const list = await Product.find({
        name: { $regex: '^Bánh', $options: 'i' }
    });
    res.status(200).json({ status: true, data: list });
});

// 10. Tìm sản phẩm: giá < 100,000 VÀ quantity > 20
router.get("/cau10", async function (req, res) {
    const list = await Product.find({
        price: { $lt: 100000 },
        quantity: { $gt: 20 }
    });
    res.status(200).json({ status: true, data: list });
});

// 11. Giá < 100,000 VÀ status = true, sắp xếp theo giá giảm dần
router.get("/cau11", async function (req, res) {
    const list = await Product.find({
        price: { $lt: 100000 },
        status: true
    }).sort({ price: -1 });
    res.status(200).json({ status: true, data: list });
});

// 12. Quantity từ 10 đến 30 VÀ name chứa từ “bánh”
router.get("/cau12", async function (req, res) {
    const list = await Product.find({
        quantity: { $gte: 10, $lte: 30 },
        name: { $regex: 'bánh', $options: 'i' }
    });
    res.status(200).json({ status: true, data: list });
});

// 13. Giá > 200,000 VÀ (name chứa “kem” HOẶC “socola”)
router.get("/cau13", async function (req, res) {
    const list = await Product.find({
        price: { $gt: 200000 },
        $or: [
            { name: { $regex: "kem", $options: "i" } },
            { name: { $regex: "socola", $options: "i" } }
        ]
    });
    res.status(200).json({ status: true, data: list });
});

// 14. Số lượng > 20, sắp xếp theo số lượng giảm dần, nếu bằng nhau thì theo giá tăng dần
router.get("/cau14", async function (req, res) {
    const list = await Product.find({
        quantity: { $gt: 20 }
    }).sort({ quantity: -1, price: 1 });

    res.status(200).json({ status: true, data: list });
});

// 15. Lấy danh sách sản phẩm theo categoryID và status = true
router.get("/cau15/:cateID", async function (req, res) {
    const { cateID } = req.params;
    const list = await Product.find({
        category: cateID,
        status: true
    });

    res.status(200).json({ status: true, data: list });
});



// 16. Lấy sản phẩm có giá thấp nhất( lấy đồng giá luôn)
router.get("/cau16", async function (req, res) {
    const minPriceProduct = await Product.findOne().sort({ price: 1 });
    if (!minPriceProduct) {
        return res.status(200).json({ status: false, message: "Không có sản phẩm nào" });
    }
    const minPrice = minPriceProduct.price;

    const list = await Product.find({ price: minPrice });
    res.status(200).json({ status: true, data: list });
});

// 17. Lấy 5 sản phẩm có số lượng > 10, sắp xếp theo giá giảm dần
router.get("/cau17", async function (req, res) {
    const list = await Product.find({
        quantity: { $gt: 10 }
    }).sort({ price: -1 }).limit(5);

    res.status(200).json({ status: true, data: list });
});

// 18. Tìm sản phẩm có tên bắt đầu bằng "Bánh" và mô tả chứa từ "vani"
router.get("/cau18", async function (req, res) {
    const list = await Product.find({
        name: { $regex: "^Bánh", $options: "i" },
        description: { $regex: "vani", $options: "i" }
    });

    res.status(200).json({ status: true, data: list });
});

// 19. Lấy danh sách sản phẩm được tạo trong vòng 7 ngày gần đây
router.get("/cau19", async function (req, res) {
    const bayngay = new Date();
    bayngay.setDate(bayngay.getDate() - 7);

    const list = await Product.find({
        createdAt: { $gte: bayngay }
    });

    res.status(200).json({ status: true, data: list });
});

// 20. Lấy danh sách sản phẩm theo categoryID, chỉ hiển thị các trường name, price, quantity
router.get("/cau20/:cateID", async function (req, res) {
    const { cateID } = req.params;

    const list = await Product.find(
        { category: cateID },
        "name price quantity"
    );

    res.status(200).json({ status: true, data: list });
});

// 21. Lọc sản phẩm có giá từ 20,000 đến 200,000 và tên không chứa từ "socola"
router.get("/cau21", async function (req, res) {
    const list = await Product.find({
        price: { $gte: 20000, $lte: 200000 },
        name: { $not: { $regex: "socola", $options: "i" } }
    });

    res.status(200).json({ status: true, data: list });
});

router.post('/upload', [upload.single('hinhAnh')],
    async (req, res, next) => {
        try {
            const { file } = req;
            if (!file) {
                return res.json({ status: 0, link: "" });
            } else {
                const url = `http://localhost:3000/images/${file.filename}`;
                return res.json({ status: 1, url: url });
            }
        } catch (error) {
            console.log('Upload image error: ', error);
            return res.json({ status: 0, link: "" });
        }
    });


    router.post('/uploads', [upload.array('image', 9)],
    async (req, res, next) => {
        try {
            const { files } = req;
            if (!files) {
               return res.json({ status: 0, link : [] }); 
            } else {
              const url = [];
              for (const singleFile of files) {
                url.push(`http://localhost:3000/images/${singleFile.filename}`);
              }
                return res.json({ status: 1, url : url });
            }
        } catch (error) {
            console.log('Upload image error: ', error);
            return res.json({status: 0, link : [] });
        }
    });

//Mail
router.post("/send-mail", async function(req, res, next) {
    try {
        const { email } = req.body;
        
        // 1. Tạo mã OTP ngẫu nhiên 6 số
        const otpCode = Math.floor(100000 + Math.random() * 900000);

        // 2. Cấu hình nội dung mail
        const mailOptions = {
            from: '"CloudyBook Support" <xucuteff@gmail.com>', 
            to: email,
            subject: "Mã xác thực CloudyBook: " + otpCode,
            html: renderCloudyBookOTP(otpCode) // Sử dụng template mới
        };

        // 3. Gửi mail
        await sendMail.transporter.sendMail(mailOptions);

        // 4. Trả về kết quả
        res.status(200).json({ 
            status: true, 
            message: "Gửi mã OTP thành công", 
            otp: otpCode // Xóa dòng này khi chạy thực tế để bảo mật
        });

    } catch(err) {
        console.log("Lỗi gửi mail: ", err);
        res.status(500).json({ status: false, message: "Gửi mail thất bại" });
    }
});

// POST: Gửi hóa đơn qua email
// localhost:3000/products/send-invoice
router.post("/send-invoice", async function(req, res, next) {
    try {
        // Lấy email và dữ liệu đơn hàng từ Body (Client gửi lên)
        const { email, orderData } = req.body;

        if (!email || !orderData) {
            return res.status(400).json({ status: false, message: "Thiếu email hoặc dữ liệu đơn hàng" });
        }

        // Cấu hình nội dung mail
        const mailOptions = {
            from: '"CloudyBook Store" <xucuteff@gmail.com>', 
            to: email,
            subject: "Hóa đơn mua hàng #" + (orderData.orderId || 'Mới'),
            html: renderCloudyBookInvoice(orderData) // Gọi hàm tạo HTML hóa đơn
        };

        // Gửi mail
        await sendMail.transporter.sendMail(mailOptions);

        res.status(200).json({ 
            status: true, 
            message: "Đã gửi hóa đơn điện tử thành công" 
        });

    } catch(err) {
        console.log("Lỗi gửi mail hóa đơn: ", err);
        res.status(500).json({ status: false, message: "Gửi mail thất bại" });
    }
});

module.exports = router;
