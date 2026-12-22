# Lịch Sử Việt Nam — Từ Sơ Khai Đến 1989 (v62)

Ứng dụng web PWA đọc và nghe Lịch sử Việt Nam từ thời tiền sử, Văn Lang – Âu Lạc tới năm 1989, kèm chuyên đề biên giới/Gạc Ma và đối chiếu nguồn sau 1989 khi cần. Nội dung viết lại bằng lời gốc, đối chiếu sử liệu chính thống lẫn ngoài chính thống, hồi ký, khảo cổ và nghiên cứu nước ngoài. Chỉ bản GitHub web, không APK ở bản này.

## v62
- Viết lại hồ sơ 208 nhân vật theo cấu trúc 7 phần: bảng tóm tắt, xuất thân & bối cảnh, cuộc đời & sự nghiệp, chân dung cá nhân, mối quan hệ & góc nhìn đa chiều, di sản/đánh giá/giai thoại, tổng hợp nguồn & khoảng trống dữ liệu; sau mỗi hồ sơ có bảng niên biểu Năm | Sự kiện gồm 5–8 mốc.
- Chỉ dùng dữ kiện trong tài liệu đã nạp trong app (126 nguồn, 563 sự kiện, 81 hồ sơ vua chúa, 36 truyền kỳ, 25 trận đánh); mục thiếu ghi [Tài liệu hiện có chưa đề cập], nhận định quan trọng kèm trích dẫn nguồn, mâu thuẫn chính sử/truyền thuyết/nghiên cứu hiện đại trình bày song song.
- Độ dài khoảng 2.000 chữ mỗi nhân vật tùy tài liệu, nhân vật lớn dài hơn; giữ 81 hồ sơ vua chúa/13 vua Nguyễn tách riêng, rồng vàng thời Lý, chip, nạp lười + runtime cache, cache lich-su-viet-nam-v62, dữ liệu sự kiện data62-ev-*.js.
## v61
- Tách riêng đủ 13 vua triều Nguyễn Gia Long→Bảo Đại thành 13 hồ sơ (Dục Đức, Hiệp Hòa, Kiến Phúc mỗi vị một hồ sơ), tab Vua chúa thành 81 hồ sơ; 13 vua Nguyễn trung bình 3352.3 chữ/hồ sơ, dài nhất trong app.
- Lấp đúng phần 4 Chân dung, 5 Hạn chế và góc nhìn đa chiều, 6 Di sản và giai thoại cho mọi hồ sơ bằng chất liệu sẵn có trong phần 2–3, không để trống khi đã có chất liệu; giai thoại ghi rõ dân gian/truyền kỳ.
- Gỡ khối độn sự kiện cùng thời ngoài triều khỏi hồ sơ vua mỏng và dọn cụm biên tập nội bộ khỏi bài đọc; chỗ thiếu chỉ giữ dấu ★ nhỏ.
- Thêm rồng vàng thời Lý bay nhẹ trên màn hình (SVG nhẹ, thân uốn lượn mềm, đầu nhỏ, sừng, râu dài, vảy, mây lửa), không che chữ, không chặn chạm/đọc, nút 🐉 tắt/bật và nhớ lựa chọn, tôn trọng giảm chuyển động.
- Mỗi hồ sơ vua/chúa 2028–3603 chữ, trung bình 2738.1 chữ, cấu trúc 6 phần + bảng tóm tắt; dữ liệu sự kiện nạp lười, runtime cache.
## v60
- Nâng 79 hồ sơ vua/chúa lên 2.000–3.000+ chữ (trung bình 2889.8 chữ, ngắn nhất 2320, dài nhất 3957), cấu trúc 6 phần bắt buộc: 1 Thông tin khái quát (bảng tóm tắt đầu bài), 2 Bối cảnh và con đường lên ngôi, 3 Dấu ấn trị vì (chính trị/pháp luật, quân sự/ngoại giao, kinh tế/văn hóa), 4 Chân dung con người và tính cách, 5 Hạn chế và góc nhìn đa chiều, 6 Di sản và giai thoại (giai thoại ghi rõ dân gian). Vua đời sau dài hơn vua sớm mỏng tư liệu.
- 13 vua triều Nguyễn Gia Long→Bảo Đại (11 hồ sơ, Dục Đức/Hiệp Hòa/Kiến Phúc kể riêng từng vị trong một hồ sơ) viết cực kỳ chi tiết, dài nhất, trung bình 3642.9 chữ/hồ sơ.
- Dựa hoàn toàn tư liệu đã nạp trong app (126 nguồn, 563 sự kiện, 208 nhân vật, trận đánh, truyền kỳ), tuyệt đối không bịa; tên húy/miếu hiệu/niên hiệu/sinh-mất thiếu ghi ★, không độn câu mẫu. Hồ sơ vua chúa nằm trong data52-stories-rulers.js nạp lười khi mở tab/chip.
- Dữ liệu sự kiện đổi tên data60-ev-*.js nạp lười, runtime cache, cache lich-su-viet-nam-v60.
## v59
- Gỡ nốt đoạn mẫu điền tên sự kiện theo rà soát v58 (228 đoạn ở 99/563 bài; gỡ 417 câu mẫu, độ dài tự nhiên trung bình 1,768 chữ, ngắn nhất 458, dài nhất 2080), gỡ khung/kết mẫu ở 36 hồ sơ vua chúa cũ (324 câu) và 36 truyện truyền kỳ (280 câu), viết chi tiết đủ 76 mục vua/chúa–niên hiệu nét riêng (công, tội/giới hạn, việc đã làm, câu chuyện, truyền kỳ, giá trị) dựa hoàn toàn tư liệu đã nạp trong app, điểm thiếu ★; cộng Hùng Vương, Mai Thúc Loan, Phùng Hưng thành 79 hồ sơ (trung bình 465 chữ/hồ sơ). Chip vua chúa khớp theo tên gọi khác + năm trị vì từng hồ sơ.
- Gỡ toàn bộ đoạn mẫu điền tên của v57 (840 đoạn ở 474/563 bài, cộng 48 câu mẫu điền tên lớp cũ), không ép mỗi bài 2.000 chữ nữa: 563 sự kiện giữ độ dài tự nhiên theo tư liệu (trung bình 1,808 chữ, ngắn nhất 625, dài nhất 2080), một mạch kể duy nhất, điểm thiếu vẫn ★. Vá thứ tự deep-link Hậu Hán thư quyển 24 và alias chip Điện Biên Phủ Trên Không 1972.
- Bổ sung báo cáo thực tế chi tiết về di tích Thành Cổ Loa (đọc toàn văn phần chữ): ba vòng thành đo được, lò đúc đền Thượng và mang khuôn mũi tên, đền Thượng/đình Ngự Triều Di Quy/am Mỵ Châu/chùa Bảo Sơn, xếp hạng di tích quốc gia đặc biệt 2012, xâm hại thành đất, kế hoạch bảo tồn, số hóa, lễ hội, bỏng Chủ, bún Mạch Tràng. Số đo/diện tích/ngân sách ghi theo báo cáo, điểm chưa đối chiếu văn bản gốc đánh dấu ★.
- Đối chiếu toàn văn Hậu Hán thư quyển 86 (đã có từ v54, không trùng lặp): bổ sung Bàn Hồ, Vũ Lăng Man, Việt Thường, Châu Nhai – Đạm Nhĩ, Hoàng Chi, Lý Cố và bảy lý do không điều bốn vạn quân, Chu Đạt, Hạ Phương, Ba Quận, Bản Thuẫn Man, Dạ Lang, Điền, Ai Lao, Shan, Bạch Lang, Nhiễm Mang, Bạch Mã Đê, Luận và Tán.
- Tỉa sạch lặp ý/cụm câu nội bộ trong cả 563 bài sự kiện (quét n-gram: không còn bài nào có hai đoạn chia sẻ từ 6 cụm 5 chữ trở lên), thay phần lặp bằng phân tích riêng của từng sự kiện, giữ một mạch kể duy nhất, độ dài tự nhiên theo tư liệu. Chip trận đánh chốt đúng thời kỳ (không còn Bạch Đằng 981 hiện ở bài 938, Điện Biên Phủ 1954/1972 tách đúng), chip vua chúa lọc theo niên đại trị vì không hiện vua nhắc so sánh xuyên thời kỳ, dòng giới thiệu Đố vui đồng bộ 179 câu hỏi. Đối chiếu toàn văn Hậu Hán thư quyển 24 (Mã Viện, 533 dòng trích xuất), bổ sung phần còn thiếu vào thời kỳ Bắc thuộc lần thứ nhất và thư viện, không trùng phần đã có từ v54.
- Vá audit v55: chip vua chúa chờ nạp dữ liệu rồi mới mở/cuộn (xuất `__V52_ENSURE`, thêm `popstate`), chip trận đánh ràng buộc niên đại/thời kỳ không khớp nhầm địa danh ngoài thời kỳ, tỉa câu lặp mở cảnh ở đoạn 2 và 4, meta description theo độ dài tự nhiên.
- Mỗi sự kiện một mạch kể duy nhất, độ dài tự nhiên theo tư liệu (563 sự kiện), không ghép nhầm/lặp xuyên thời kỳ. Dữ liệu `data60-ev-*.js` nạp lười, service worker runtime cache, cache bản v59.
- 19 thời kỳ, 563 sự kiện, 25 trận đánh, 208 nhân vật, 126 nguồn, 125 truyền thuyết & chuyện hay, 36 truyện truyền kỳ, 81 hồ sơ vua chúa, 76 mục vua/chúa – niên hiệu, 179 câu đố mức dễ.
- Điểm tư liệu thiếu/tranh luận chỉ đánh dấu ★ trong app; danh sách tư liệu cần tìm ghi riêng ngoài app.

## Triển khai trên GitHub Pages
1. Giải nén zip v62, ghi đè toàn bộ 31 tệp ở thư mục gốc repo Lichsu.Vietnam.
2. Mở trang một lần, đóng hẳn tab rồi mở lại để nhận cache v62.
3. Chạm vào bất kỳ sự kiện nào để mở bài kể đầy đủ theo tư liệu hiện có.

## Ghi chú
- Số liệu tranh cãi ghi theo khoảng kèm nguồn dẫn, không chốt một con số. Sách chưa đọc nguyên bản ghi rõ mức đọc trong thư viện.
- Bản đồ/sơ đồ là minh họa, không phải bản đồ đo đạc biên giới. Giọng đọc phụ thuộc thiết bị.
