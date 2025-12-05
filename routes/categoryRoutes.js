var express = require('express');
var router = express.Router();
var CategoryModel = require('../models/category');
//api
//POST: Thêm, PUT: Sửa, DELETE: Xóa, GET: Lấy dữ liệu
//Thêm 1 danh mục mới
//localhost:3000/categoris/add
router.post("/add", async function (req, res) {
    const { name, description, parentID } = req.body;
    const newCategory = { name, description, parentID };

    //luu
    await CategoryModel.create(newCategory);
    res.status(200).json({ status: true, message: "Thành công" });
});

router.put("/update", async function (req, res) {
    const { id, name, parentID } = req.body;
    //tim kiem
    const item = await CategoryModel.findById(id);
    if (item) {
        //cap nhat
        item.name = name ? name : item.name;
        item.parentID = parentID ? parentID : item.parentID;
        await item.save();
        res.status(200).json({ status: true, message: "Cập nhật thành công" });
    }
    else {
        res.status(200).json({ status: false, message: "Không tìm thấy danh mục" });
        return;
    }


});
//localhost:3000/categoris/delete?id=1234567890
//localhost:3000/categoris/delete/abcdef
router.delete("/delete", async function (req, res) {
    const { id } = req.query;
    const item = await CategoryModel.findById(id);
    if (item) {
        //xoa
        await CategoryModel.findByIdAndDelete(id);
        res.status(200).json({ status: true, message: "Xóa thành công" });
    } else {
        res.status(200).json({ status: false, message: "Không tìm thấy danh mục" });
        return;
    }
});


module.exports = router;