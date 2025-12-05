var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const mongoose = require('mongoose');

// --- 1. IMPORT THƯ VIỆN SWAGGER ---
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

// Import Models
require("./models/product");
require("./models/category");
require("./models/cart");
// require("./models/user"); // Bỏ comment nếu bạn muốn dùng model User

// Import Routes
var categoryRouter = require('./routes/categoryRoutes');
var productRouter = require('./routes/productRoutes');
// var usersRouter = require('./routes/users'); // Bỏ comment nếu bạn có file users.js

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// --- 2. CẤU HÌNH SWAGGER ---
// Load file swagger.yaml từ thư mục gốc
const swaggerDocument = YAML.load('./swagger.yaml');

// Tạo đường dẫn xem tài liệu: http://localhost:3000/api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Kết nối Database
mongoose.connect('mongodb+srv://test:khanh@lab8.l0f11jt.mongodb.net/LAB8')
  .then(() => console.log('>>>>>>>>>> DB Connected!!!!!!'))
  .catch(err => console.log('>>>>>>>>> DB Error: ', err));

// Định nghĩa các Routes
// Lưu ý: Các đường dẫn này phải khớp với cấu hình trong swagger.yaml
app.use('/categories', categoryRouter);
app.use('/products', productRouter);
// app.use('/users', usersRouter); // Bỏ comment nếu muốn dùng API User trong Swagger

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;