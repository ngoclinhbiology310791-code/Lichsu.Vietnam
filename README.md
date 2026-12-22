# Lịch Sử Việt Nam — Từ Sơ Khai Đến 1989 (v58)

Ứng dụng web PWA đọc và nghe Lịch sử Việt Nam từ thời tiền sử, Văn Lang – Âu Lạc tới năm 1989, kèm chuyên đề biên giới/Gạc Ma và đối chiếu nguồn sau 1989 khi cần. Nội dung viết lại bằng lời gốc, đối chiếu sử liệu chính thống lẫn ngoài chính thống, hồi ký, khảo cổ và nghiên cứu nước ngoài. Chỉ bản GitHub web, không APK ở bản này.

## v58
- Gỡ toàn bộ đoạn mẫu điền tên của v57 (840 đoạn ở 474/563 bài, cộng 48 câu mẫu điền tên lớp cũ), không ép mỗi bài 2.000 chữ nữa: 563 sự kiện giữ độ dài tự nhiên theo tư liệu (trung bình 1,808 chữ, ngắn nhất 625, dài nhất 2080), một mạch kể duy nhất, điểm thiếu vẫn ★. Vá thứ tự deep-link Hậu Hán thư quyển 24 và alias chip Điện Biên Phủ Trên Không 1972.
- Bổ sung báo cáo thực tế chi tiết về di tích Thành Cổ Loa (đọc toàn văn phần chữ): ba vòng thành đo được, lò đúc đền Thượng và mang khuôn mũi tên, đền Thượng/đình Ngự Triều Di Quy/am Mỵ Châu/chùa Bảo Sơn, xếp hạng di tích quốc gia đặc biệt 2012, xâm hại thành đất, kế hoạch bảo tồn, số hóa, lễ hội, bỏng Chủ, bún Mạch Tràng. Số đo/diện tích/ngân sách ghi theo báo cáo, điểm chưa đối chiếu văn bản gốc đánh dấu ★.
- Đối chiếu toàn văn Hậu Hán thư quyển 86 (đã có từ v54, không trùng lặp): bổ sung Bàn Hồ, Vũ Lăng Man, Việt Thường, Châu Nhai – Đạm Nhĩ, Hoàng Chi, Lý Cố và bảy lý do không điều bốn vạn quân, Chu Đạt, Hạ Phương, Ba Quận, Bản Thuẫn Man, Dạ Lang, Điền, Ai Lao, Shan, Bạch Lang, Nhiễm Mang, Bạch Mã Đê, Luận và Tán.
- Tỉa sạch lặp ý/cụm câu nội bộ trong cả 563 bài sự kiện (quét n-gram: không còn bài nào có hai đoạn chia sẻ từ 6 cụm 5 chữ trở lên), thay phần lặp bằng phân tích riêng của từng sự kiện, giữ một mạch kể duy nhất, độ dài tự nhiên theo tư liệu. Chip trận đánh chốt đúng thời kỳ (không còn Bạch Đằng 981 hiện ở bài 938, Điện Biên Phủ 1954/1972 tách đúng), chip vua chúa lọc theo niên đại trị vì không hiện vua nhắc so sánh xuyên thời kỳ, dòng giới thiệu Đố vui đồng bộ 179 câu hỏi. Đối chiếu toàn văn Hậu Hán thư quyển 24 (Mã Viện, 533 dòng trích xuất), bổ sung phần còn thiếu vào thời kỳ Bắc thuộc lần thứ nhất và thư viện, không trùng phần đã có từ v54.
- Vá audit v55: chip vua chúa chờ nạp dữ liệu rồi mới mở/cuộn (xuất `__V52_ENSURE`, thêm `popstate`), chip trận đánh ràng buộc niên đại/thời kỳ không khớp nhầm địa danh ngoài thời kỳ, tỉa câu lặp mở cảnh ở đoạn 2 và 4, meta description theo độ dài tự nhiên.
- Mỗi sự kiện một mạch kể duy nhất, độ dài tự nhiên theo tư liệu (563 sự kiện), không ghép nhầm/lặp xuyên thời kỳ. Dữ liệu `data58-ev-*.js` nạp lười, service worker runtime cache, cache `lich-su-viet-nam-v58`.
- 19 thời kỳ, 563 sự kiện, 25 trận đánh, 208 nhân vật, 126 nguồn, 125 truyền thuyết & chuyện hay, 36 truyện truyền kỳ, 36 hồ sơ vua chúa, 76 mục vua/chúa – niên hiệu, 179 câu đố mức dễ.
- Điểm tư liệu thiếu/tranh luận chỉ đánh dấu ★ trong app; danh sách tư liệu cần tìm ghi riêng ngoài app.

## Triển khai trên GitHub Pages
1. Giải nén zip v58, ghi đè toàn bộ 31 tệp ở thư mục gốc repo Lichsu.Vietnam.
2. Mở trang một lần, đóng hẳn tab rồi mở lại để nhận cache v58.
3. Chạm vào bất kỳ sự kiện nào để mở bài kể đầy đủ theo tư liệu hiện có.

## Ghi chú
- Số liệu tranh cãi ghi theo khoảng kèm nguồn dẫn, không chốt một con số. Sách chưa đọc nguyên bản ghi rõ mức đọc trong thư viện.
- Bản đồ/sơ đồ là minh họa, không phải bản đồ đo đạc biên giới. Giọng đọc phụ thuộc thiết bị.
