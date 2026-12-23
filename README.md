# Đặt phòng họp — Bài tập buổi 6

Ứng dụng mẫu dùng React, Vite và SQLite. Bản này là **lượt B**, được triển khai sau khi thêm quy ước và ảnh thiết kế.

- **Đặt phòng:** chọn phòng, ngày và giờ. Hệ thống từ chối nếu phòng đã được đặt trong khoảng đó.
- **Phòng họp:** xem sức chứa và giờ đã đặt theo ngày; chọn một thẻ để mở form với thông tin tương ứng.
- **Lịch của tôi:** xem lịch của Nam. Lịch đã hủy vẫn hiện để đối chiếu.

## Chạy ở máy cá nhân

Cần Node.js 22.13 trở lên. Tại thư mục repo:

```sh
npm ci
```

Mở hai terminal trong cùng thư mục. Terminal thứ nhất chạy API:

```sh
npm run server
```

Terminal thứ hai chạy giao diện:

```sh
npm run dev
```

Mở <http://localhost:5190>. API chạy ở cổng `5191`. `server/data.db` được tạo từ dữ liệu mẫu khi chạy lần đầu, không đưa vào Git. Đây là bài thực hành cục bộ với một người dùng mẫu, không có cơ chế đăng nhập.

Để xem ngay dữ liệu mẫu, nhập `14/12/2026` ở màn **Phòng họp**. Phòng Sen có lịch 09:00–10:00 và Phòng Trúc có lịch 13:30–14:30.

Kiểm tra build:

```sh
npm run build
```

## Hồ sơ bài tập

- [Quy ước của nhóm](AGENTS.md)
- Thiết kế: [Phòng họp](docs/design/rooms.png), [Lịch của tôi](docs/design/my-bookings.png)
- [So sánh hai lượt và ảnh kiểm thử](docs/comparison/comparison.md)
