# EduPro - Mini LMS Dashboard

Ứng dụng mô phỏng nền tảng học trực tuyến, xây dựng để thực hành
React core và cách tổ chức một Single Page Application.

## Demo

- Website: [Điền URL sau khi deploy]
- GitHub: [Điền URL repository]
- GitLab: [Điền URL repository]

## Công nghệ

- React và TypeScript
- Vite
- React Router
- Redux Toolkit và React Redux
- CSS thuần

## Tính năng

- Trang chủ và danh sách khóa học
- Chi tiết khóa học theo ID trên URL
- Thêm và bỏ khóa học yêu thích
- Đăng nhập, đăng xuất giả lập
- Bảo vệ các route Dashboard
- Dashboard thống kê quá trình học
- Danh sách khóa học theo tài khoản
- Loading, thông báo lỗi, thử lại và trạng thái trống
- Trang 404
- Responsive cho mobile và desktop

## Chạy project

Yêu cầu cài Node.js tương thích với phiên bản Vite trong project.

```bash
npm install
npm run dev
```

## Kiểm tra và build

```bash
npm run lint
npm run build
npm run preview
```

## Tài khoản demo

Mật khẩu bất kỳ có ít nhất 6 ký tự.

| Email | Dữ liệu |
|---|---|
| student@example.com | 4 khóa học đã tham gia |
| student2@example.com | 2 khóa học đã tham gia |
| Email hợp lệ khác | Chưa có khóa học |

## Quản lý state

- authSlice: lưu user đăng nhập.
- coursesSlice: lưu khóa học, trạng thái tải và lỗi.
- favoritesSlice: lưu ID khóa học yêu thích.
- State của form được quản lý bằng useState.

Auth ban đầu dùng Context API, sau đó được chuyển sang Redux Toolkit
trong giai đoạn refactor.

## Dữ liệu bất đồng bộ

Project không gọi API thật. courseService sử dụng Promise và setTimeout
để mô phỏng thời gian tải.

Trong src/services/courseService.ts:

- SHOULD_FAIL_ONCE: mô phỏng lỗi lần đầu, cho phép thử lại.
- SHOULD_RETURN_EMPTY: mô phỏng danh sách trống.

Mặc định đặt cả hai biến là false.

## Giới hạn của bản demo

- Auth và Favorites chỉ lưu trong bộ nhớ, mất khi reload.
- Đăng nhập là mô phỏng, không có xác thực từ server.
- Đăng ký khóa học và tiến độ học dùng dữ liệu mock.
- Chưa có thanh toán, xem video hoặc chỉnh sửa hồ sơ.
- Hình ảnh được tải từ nguồn bên ngoài.

## Kiến thức thực hành

- Component, props và callback
- Render danh sách bằng key ổn định
- Dynamic routes, nested routes và protected routes
- Context API và chuyển state sang Redux
- Async thunk, useEffect và xử lý trạng thái giao diện
## vercel
https://mex1-ten.vercel.app/