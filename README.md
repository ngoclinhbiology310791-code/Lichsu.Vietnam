# Lịch Sử Việt Nam — Từ Sơ Khai Đến 1989 (v51)

Ứng dụng web PWA đọc và nghe Lịch sử Việt Nam từ thời tiền sử, Văn Lang – Âu Lạc tới năm 1989, kèm chuyên đề biên giới/Gạc Ma và đối chiếu nguồn sau 1989 khi cần. Nội dung viết lại bằng lời gốc, đối chiếu sử liệu chính thống lẫn ngoài chính thống, hồi ký, khảo cổ và nghiên cứu nước ngoài. Chỉ bản GitHub web, không APK ở bản này.

## Số liệu bản v51

- **563 sự kiện**, mỗi sự kiện một bài chi tiết đầy đủ: Bối cảnh — Diễn biến — Nhân vật, quân lính & chế độ — Ý nghĩa — Sử liệu & tranh luận — Liên kết đọc tiếp. Kiểm chứng tự động: 563/563 sự kiện có bài, trung bình khoảng 774 chữ, ngắn nhất khoảng 550 chữ.
- 19 thời kỳ, **25 trận đánh** viết sâu, **208 nhân vật**, **124 nguồn sử liệu**, **125 truyền thuyết & chuyện hay** có giọng đọc, **76 mục vua/chúa – niên hiệu**, **174 câu đố** mức dễ.
- v47 bổ sung Hà Văn Tấn – Phạm Thị Tâm, *Cuộc kháng chiến chống xâm lược Mông Nguyên thế kỷ XIII*, bản ebook 156 trang đủ chương mở đầu và chín chương: nguồn sử liệu hai phía, ngoại giao 1258–1284, Chiêm Thành, ba lần kháng chiến, nguyên nhân thắng lợi; thêm 7 sự kiện, 1 nguồn, 2 chuyện hay, 8 câu đố dễ. Đã đọc toàn văn 3/8 cuốn xương sống (Taylor, Marr, Hà Văn Tấn).
- v46 tự rà soát: khử trùng gần giống cùng thời kỳ/cùng năm (giữ bản mô tả giàu hơn), bỏ trùng xuyên thời kỳ Nạn đói Ất Dậu và Tết Mậu Thân, sửa niên đại lệch Phùng Nguyên, An Dương Vương, Lê Văn Hưu, Tây Đô, Minh Mạng; mở rộng mảng yếu Khúc – Dương – Ngô, Hồ – Minh, Cách mạng 1945, chia cắt hai miền, kháng Pháp, Vạn Xuân, Pháp thuộc; thêm sự kiện, chuyện hay và câu đố dễ.
- PWA cài được, offline sau lần tải đầu; service worker cache `lich-su-viet-nam-v51`.

## Triển khai trên GitHub Pages
1. Giải nén zip v51, ghi đè toàn bộ tệp ở thư mục gốc repo Lichsu.Vietnam.
2. Mở trang, tải lại một lần để nhận cache v51; nếu vẫn thấy bản cũ, đóng hẳn tab rồi mở lại.
3. Chạm vào bất kỳ sự kiện nào để mở bài chi tiết đầy đủ.

## Ghi chú
- Số liệu tranh cãi ghi theo khoảng kèm nguồn dẫn, không chốt một con số. Sách chưa đọc nguyên bản ghi rõ mức đọc trong thư viện.
- Bản đồ/sơ đồ là minh họa, không phải bản đồ đo đạc biên giới. Giọng đọc phụ thuộc thiết bị.

- v48 vá lỗi rà soát: gộp toàn bộ chuyên mục từng nằm ở `p.deep` vào bài thời kỳ (đọc/nghe/tìm kiếm đều thấy), hoãn render lặp của các bản vá chỉ vẽ lại một lần cuối, bài sự kiện nạp lười khi chạm mở, bỏ regex lookbehind cho Safari cũ, trận đánh hợp dark mode, thanh trượt năm đồng bộ sự kiện mới nhất, thư viện gom 4 nhóm tag, meta/stats đúng số, bỏ ghi chú nội bộ khỏi văn bản hiển thị. Chỉ GitHub web, không APK.

- v49 vá nốt rà soát v48: bấm mở sự kiện lần đầu không còn bị đóng sập (bài chi tiết nạp lười tại chỗ), mở thẳng deep-link `#period=...` thấy đủ chuyên mục sâu, bỏ render lặp ở đuôi các bản vá chỉ vẽ một lần cuối, sạch câu chữ ghi chú nội bộ trong văn bản hiển thị, câu đố bỏ hỏi về tệp PDF, sửa một mục thư viện thiếu tên (Nam C. Kim) từng gây lỗi khi mở thời kỳ. Chỉ GitHub web, không APK.

- v50 bản đồ xưa–nay: hai bản đồ cạnh nhau căn giữa cân đối toàn khung, lãnh thổ theo thời kỳ bên trái và hành chính ngày nay bên phải, cùng dáng chữ S, Hoàng Sa – Trường Sa ở cả hai bản, chạm số 1–19 để đổi thời kỳ đồng bộ hai bản đồ. Chỉ GitHub web, không APK.

- v51 Narrative History (22/12/2026): viết lại sâu từng sự kiện, nhân vật, trận đánh theo lối sách kể chuyện lôi cuốn, giàu tính điện ảnh, bối cảnh, tâm lý và lựa chọn nhân vật dựa trên tư liệu thật, hết sự kiện này mới sang sự kiện khác. 563 bài sự kiện kể chuyện riêng (không khung mẫu lặp), 208 hồ sơ nhân vật viết sâu, 25 trận thêm mục "Kể lại trận đánh". Dữ liệu chia thành 21 tệp `data51-*.js` ở thư mục gốc, nạp lười khi chạm mở sự kiện/nhân vật/trận để web vẫn chạy nhẹ; service worker cache sẵn các tệp dữ liệu cho offline. Chỉ GitHub web, không APK. Chỉ ghi đè repo Lichsu.Vietnam bằng v51, bỏ v50 trở xuống; nhớ ghi đè cả các tệp data51-*.js.
