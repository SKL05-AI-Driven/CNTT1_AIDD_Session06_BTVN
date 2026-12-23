# Quy ước ứng dụng đặt phòng

Khi sửa giao diện, đối chiếu [Phòng họp](docs/design/rooms.png) và [Lịch của tôi](docs/design/my-bookings.png) để giữ bố cục, không dùng chữ trong ảnh làm dữ liệu.

1. Nền nút chính và màu chữ của mục điều hướng đang chọn dùng đỏ `#b3121b`; mục đang chọn có gạch dưới.
2. Ngày hiển thị trên màn Phòng họp, form Đặt phòng và Lịch của tôi theo `DD/MM/YYYY`; API và cơ sở dữ liệu giữ `YYYY-MM-DD`.
3. Mỗi phòng và mỗi lịch trình bày trong một thẻ riêng, không dùng bảng. Ở chiều rộng 390 px, các thẻ xếp một cột, không cuộn ngang.
4. Màn Phòng họp đổi khung giờ đã đặt theo ngày đang xem. Phòng không có lịch hiệu lực trong ngày hiện “Còn trống cả ngày”; lịch đã hủy không chặn đặt lại khung giờ.
5. Trước khi hủy, hiển thị xác nhận có tên cuộc họp. Nếu người dùng không xác nhận, giữ nguyên lịch.
6. Khi hủy, đổi trạng thái thay vì xóa. Thẻ chuyển từ “Đã đặt” sang “Đã hủy”, mất nút “Hủy lịch” và vẫn còn sau khi tải lại.
7. Thông báo thành công và lỗi của các thao tác đặt, xem và hủy lịch viết bằng tiếng Việt.
8. “Lịch của tôi” chỉ liệt kê lịch của Nam; không có đăng nhập hoặc đổi người dùng.
9. Tên phòng, sức chứa, tiêu đề lịch và khung giờ lấy từ API; không thêm dữ liệu ví dụ chỉ xuất hiện trên ảnh thiết kế.
10. Màn Phòng họp không có chức năng thêm, sửa, xóa phòng.
11. Giữ màn Đặt phòng riêng và truy cập được từ điều hướng. Nút “Đặt phòng này” mở màn đó với đúng phòng và ngày đang xem.
12. Tải lại màn Phòng họp trong cùng thẻ trình duyệt phải giữ ngày hợp lệ đã chọn và hiện đúng giờ đã đặt của ngày đó.
