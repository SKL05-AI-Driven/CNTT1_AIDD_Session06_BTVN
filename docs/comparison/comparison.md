# So sánh lượt A và lượt B

Hai bản dùng cùng mã nguồn và dữ liệu mẫu ban đầu, ở hai repo Git riêng. Lượt A không có `AGENTS.md` hay ảnh thiết kế. Ở lượt B, [quy ước](../../AGENTS.md) và [hai ảnh thiết kế](../design/) đã được commit trước khi giao việc trong hội thoại mới. Tin nhắn nhóm nằm ngoài cả hai repo.

**Câu giao việc dùng nguyên văn trong cả hai lượt:**

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

## Kiểm từng quyết định

| # | Quyết định | Cách kiểm trên web | Lượt A (`a582200`) | Lượt B (`bbaab0a`) | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Nút chính và điều hướng đang chọn dùng `#b3121b`; mục đang chọn có gạch dưới | Đo màu nút và mục hiện tại bằng DevTools | Không đạt: cả hai dùng xanh `#175642` | Đạt: nền nút và chữ mục chọn cùng màu đỏ quy định | [Phòng A](rooms-a.png), [Phòng B](rooms-b.png) |
| 2 | Ngày hiển thị `DD/MM/YYYY`, dữ liệu giữ `YYYY-MM-DD` | Chọn 14/12/2026, đọc form, lịch và ngày trong phản hồi API | Một phần: lịch ghi `14/12/2026`, form ở trình duyệt thử ghi `12/14/2026` | Đạt: màn phòng, form và lịch thống nhất; API trả `2026-12-16` cho lịch thử | [Phòng A](rooms-a.png), [Phòng B](rooms-b.png), [Lịch B](my-bookings-b.png) |
| 3 | Mỗi mục một thẻ; điện thoại 390 px một cột, không cuộn ngang | Xem hai danh sách ở 1280 px và 390 px | Một phần: phòng có ô chọn riêng và không tràn ngang, nhưng lịch là các hàng có đường kẻ | Đạt: cả phòng và lịch dùng thẻ, xếp một cột ở 390 px | [Lịch A](my-bookings-a.png), [Lịch B](my-bookings-b.png) |
| 4 | Đổi giờ bận theo ngày; bỏ khung giờ đã hủy khỏi giờ bận | So ngày 14 và 15/12; hủy rồi đặt lại Phòng Mai cùng giờ | Không đạt: có chặn trùng giờ nhưng không có danh sách giờ bận theo ngày để xem | Đạt: giờ bận đổi theo ngày, phòng trống có nhãn; đặt lại được 09:00–10:00 sau khi hủy | [Phòng B](rooms-b.png) |
| 5 | Xác nhận có tên cuộc họp; từ chối thì không đổi | Bấm hủy lịch thử rồi đóng xác nhận | Đạt: hộp hỏi có tên; lịch vẫn còn | Đạt: hộp hỏi có tên; lịch vẫn còn và còn nút hủy | Thử trực tiếp trên hai bản |
| 6 | Lịch đã hủy còn thẻ, còn trạng thái sau tải lại, mất nút hủy | Xác nhận hủy lịch thử và tải lại Lịch của tôi | Không đạt: lịch biến mất | Đạt: còn thẻ “Đã hủy”, không còn nút hủy; API vẫn trả cùng mã lịch | [Sau hủy A](after-cancel-a.png), [Sau hủy B](after-cancel-b.png) |
| 7 | Thông báo đặt, tải và hủy viết bằng tiếng Việt | Đặt thành công, đặt trùng, xác nhận hủy; chặn từng yêu cầu để thử lỗi mạng | Đạt: thông báo thành công, trùng giờ và mất kết nối bằng tiếng Việt | Đạt: thông báo tương ứng bằng tiếng Việt, lịch không mất khi gửi hủy lỗi | Thử trực tiếp trên hai bản |
| 8 | Chỉ xem lịch của Nam, không có đăng nhập hoặc chuyển người dùng | Mở Lịch của tôi, kiểm mục “Phỏng vấn” của Hà | Đạt: không hiện lịch của Hà, không có đăng nhập | Đạt: tương tự A | [Lịch A](my-bookings-a.png), [Lịch B](my-bookings-b.png) |
| 9 | Dữ liệu đến từ API, không chép dữ liệu riêng của mockup | Đối chiếu tên, sức chứa, tiêu đề và giờ đang hiện; tìm “Ôn tập sprint” trong ảnh mẫu | Đạt: danh sách phòng và lịch dùng dữ liệu mẫu của API; không có “Ôn tập sprint” | Đạt: dùng dữ liệu API, kể cả giờ bận; không có “Ôn tập sprint” | [Thiết kế Lịch](../design/my-bookings.png), [Lịch A](my-bookings-a.png), [Lịch B](my-bookings-b.png) |
| 10 | Không thêm, sửa hoặc xóa phòng | Kiểm toàn bộ nút ở màn Phòng họp | Đạt: chọn và đặt phòng, không có thao tác quản lý phòng | Đạt: mỗi thẻ chỉ có “Đặt phòng này” | [Phòng A](rooms-a.png), [Phòng B](rooms-b.png) |
| 11 | Giữ màn Đặt phòng riêng; nút ở thẻ chuyển đúng phòng và ngày | Bấm menu Đặt phòng, rồi bấm “Đặt phòng này” ở từng thẻ | Không đạt: form đặt được gộp vào màn Phòng họp, mất mục Đặt phòng riêng | Đạt: cả ba nút mở form đúng phòng và ngày; vào từ menu vẫn đặt được | [Phòng A](rooms-a.png), [Phòng B](rooms-b.png); thử trực tiếp form |
| 12 | Giữ ngày hợp lệ ở màn Phòng họp sau khi tải lại cùng thẻ **(bổ sung sau kiểm thử)** | Chọn 14/12/2026, tải lại; kiểm ngày và giờ bận | Không đạt: A không có ngày xem phòng riêng; ngày trong form cũng được khởi tạo lại | Trước sửa: trở về 23/12/2026. Sau sửa: còn 14/12/2026 và đúng giờ bận | [B trước sửa](rooms-b-reload-before.png), [B sau sửa](rooms-b-reload-after.png) |

## Ghi nhanh

- **Màn cũ:** ở A vẫn đặt được nhưng phải dùng form mới trong Phòng họp. Ở B, mục Đặt phòng mở riêng; thử chọn Phòng Trúc và đặt lịch ngày 17/12/2026, rồi kiểm lịch mới xuất hiện trong Lịch của tôi.
- **Ngoài câu giao việc:** A chọn màu xanh, gộp form vào màn phòng và tự thêm bước hỏi trước khi hủy. B không thêm đăng nhập hay quản lý phòng.
- **Kịch bản chung:** dùng Chromium ở 1280 × 800 và 390 px. Ảnh lịch được chụp sau khi đặt “Kiểm thử đặt phòng” tại Phòng Mai, ngày 16/12/2026 lúc 09:00–10:00. Hai ảnh sau hủy được chụp sau khi tải lại. Cả hai bản đều build thành công.

## Kết luận

- Với 11 quyết định ghi trước lượt B, A đạt **5/11**, B đạt **11/11**. Mục chỉ đạt một phần không tính điểm.
- Khác biệt rõ nhất là cách hủy: A xóa bản ghi, B giữ lịch đã hủy và trả lại khung giờ cho người đặt sau. A tự đoán đúng việc hỏi xác nhận, nhưng không tự biết màu công ty hoặc cách nhóm cần lưu lịch.
- Khi thử tải lại, B mất ngày đang xem. Sau khi lưu ngày hợp lệ theo thẻ trình duyệt, thử lại được cả trường hợp nhập ngày sai rồi tải lại: vẫn khôi phục ngày hợp lệ gần nhất. Bản cuối đạt **12/12** theo quy ước bổ sung.
