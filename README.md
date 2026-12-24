# Lịch Sử Việt Nam — Từ Sơ Khai Đến 1989 (v83)

## v83

- Rà soát 19 thời kỳ: mỗi thời kỳ thêm đoạn “Đọc trọn vẹn v83” tổng hợp chính trị, kinh tế, xã hội, văn hóa, quân sự, di sản và giới hạn sử liệu từ dữ liệu đã có trong app; không thêm số liệu bịa, chỗ thiếu ghi ★.
- Sửa cụm lặp “thịnh trị thịnh trị” và câu lặp nền tự chủ.
- Giữ 19 thời kỳ, 566 sự kiện, 28 trận, 211 nhân vật, 81 vua/chúa, 46 truyện, 152 nguồn, 179 câu đố dễ, lưới 2–3 cột, mục lục ẩn ☰, hai bản đồ, không rồng.
- Tổng 41 tệp phẳng, cache `lich-su-viet-nam-v83`. Chỉ GitHub. Chưa test điện thoại, chưa gọi bản chốt.

## v82

- Bổ sung từ *Lịch Triều Hiến Chương Loại Chí* tập 2 (Phan Huy Chú) bản Scribd 730 trang Linh gửi. Mức đọc: mục lục cuối sách, Khoa mục chí trang in 5–6, 14–15, 28, 37–38, 48–49, 60, Quốc dụng chí trang in 85–87, Cách dùng tiền tệ trang in 111–113, 116–119 — chưa đọc trọn ★.
- Chuyên đề khoa cử thêm đoạn “Đọc sâu v82: Khoa mục chí”: khoa cử là đường tuyển người cho nhà nước, sàng lọc Hương–Hội–Đình, chi thi Hương khoảng 1.007 quan; số đỗ từng khoa chưa thống kê ★.
- Chuyên đề tiền tệ thêm đoạn “Đọc sâu v82: Quốc dụng chí”: tiền tệ là một trong tám môn quốc dụng, tiền giấy nhà Hồ mất tín nhiệm, nhà Lê đúc tiền cấm tiền xấu và giám sát đúc; số liệu tiền đúc/thuế cảng chưa có ★.
- Cập nhật mô tả nguồn Lịch Triều Hiến Chương Loại Chí trong thư viện (vẫn 152 nguồn, không thêm nguồn trùng), viết lại lời gốc, không chép nguyên văn.
- Tổng 41 tệp phẳng, cache `lich-su-viet-nam-v82`. Chỉ bản GitHub web. Chưa test điện thoại, chưa gọi bản chốt.

## v81

- **Tối ưu hiệu năng mạnh:** Tách toàn bộ khối script nội tuyến (~1,28 MB) khỏi `index.html` sang `data81-app.js`, giảm dung lượng `index.html` từ 1,62 MB xuống ~59 KB (~96%) giúp tải và dựng trang lần đầu nhanh hơn hẳn trên điện thoại; thêm `fetchpriority="high"` cho ảnh bìa `hero.webp`, rút gọn weight Google Fonts và thêm `debounce` 200ms cho ô tìm kiếm tiếng Việt.
- **Sửa lỗi kỹ thuật & giao diện:** Gỡ kẹt cuộn lồng nhau (`max-height`/`overflow-y:auto`) ở các lưới `#periodGrid`, `#battleGrid`, `#figureGrid`, `#libraryGrid`, `#searchResults`; xóa bản ghi trùng *Trần Thủ Độ* trong `HEAVY.figures`; cập nhật đúng dòng mô tả tab Đố vui (179 câu đố + xếp niên đại + đoán nhân vật) và đồng bộ thông số metadata.
- **Nâng cấp hiển thị 3D tối ưu GPU (`v81-upgrade.js` + `#v81-3d-css`):**
  - Thêm nút bật/tắt **🧊 3D / ◻ 2D** trên thanh công cụ (lưu lựa chọn, tự tôn trọng `prefers-reduced-motion`).
  - Thẻ, tab, chip và nút bấm nổi khối 3D (Tactile 3D UI) có viền sáng cạnh trên, gờ đáy nổi và hiệu ứng lún mượt khi bấm; hỗ trợ nghiêng 3D nhẹ theo chuột trên máy tính.
  - Nâng cấp 28 trận đánh thành **Sa bàn 2.5D Isometric** có độ sâu địa hình, bóng đổ quân ta/địch và nút chuyển nhanh **Sa bàn 3D / Bản đồ 2D** ngay trong bài trận đánh.
  - Tăng chiều sâu nổi khối cho bản đồ lịch sử và ghim mốc thời kỳ.
- **Bổ sung nội dung & tương tác mới:**
  - Thêm 2 chuyên đề đối chiếu viết lại lời gốc: *Khoa cử và giáo dục Đại Việt (1070–1919)* và *Tiền tệ và mạng lưới thương cảng Việt Nam qua các triều đại*.
  - Thêm chế độ chơi mới trong tab Đố vui: **🕵️ Đoán nhân vật qua 3 gợi ý** (tính điểm theo số gợi ý đã mở, liên kết thẳng tới hồ sơ 211 nhân vật).
- Tổng 41 tệp phẳng, cache `lich-su-viet-nam-v81`. Chỉ bản GitHub web.

## v80

- Rà soát v79: 19 thời kỳ, 566 sự kiện, 28 trận, 211 nhân vật, 81 vua/chúa, 46 truyện truyền kỳ (34.884 chữ), 152 nguồn, 179 câu đố dễ; không rồng, lưới 2–3 cột, mục lục ẩn ☰, hai bản đồ, icon Linh giữ chữ cổ áo, chỉ GitHub.
- Bổ sung đoạn “Đọc sâu từ hồ sơ hiện có” cho ba hồ sơ nhân vật mỏng nhất — Võ Thị Sáu, Đoàn Văn Khâm, Nguyễn Chí Thanh — chỉ tổng hợp từ chính mục 2–3 của từng hồ sơ, phần chưa có văn bản gốc giữ dấu ★, không thêm tình tiết bịa.
- Tổng 39 tệp phẳng, cache lich-su-viet-nam-v80. Chưa test điện thoại, chưa gọi bản chốt.

Ứng dụng web PWA đọc và nghe Lịch sử Việt Nam từ thời tiền sử, Văn Lang – Âu Lạc tới năm 1989, kèm chuyên đề biên giới/Gạc Ma và đối chiếu nguồn sau 1989 khi cần. Nội dung viết lại bằng lời gốc, đối chiếu sử liệu chính thống lẫn ngoài chính thống, hồi ký, khảo cổ và nghiên cứu nước ngoài. Chỉ bản GitHub web, không APK ở bản này.

## v79
- Rà soát tiếp v78: bổ sung lớp phân tích và nguồn cho 6 truyện Truyền Kỳ Mạn Lục mỏng nhất (Hạng Vương, Nghĩa phụ Khoái Châu, Đào Thị, Xương Giang, Chùa hoang Đông Triều, Lệ Nương) từ chính cốt truyện chương 1, 2, 7, 13, 15, 18 trong hai PDF Linh đã gửi, viết lại lời gốc, không thêm tình tiết bịa, tách lớp truyền kỳ/chính sử/quan điểm tác giả. Tổng chữ truyện 33551 → 34884.
- Sửa mô tả manifest còn ghi 25 trận thành đúng 28 trận, bổ sung đủ 566 sự kiện, 211 nhân vật, 81 vua/chúa, 46 truyện, 152 nguồn, 179 câu đố dễ. Giữ 19 thời kỳ, lưới 2–3 cột, mục lục ẩn ☰, quiz dễ, hai bản đồ, icon Linh giữ chữ cổ áo, không rồng, chỉ GitHub. Tổng 39 tệp phẳng, cache lich-su-viet-nam-v79. Chưa test điện thoại, chưa gọi bản chốt.

## v78
- Viết lại truyện Thánh Mẫu Liễu Hạnh thật hay, có hồn, từ sách kinh giáng bút Scribd 46 trang không rõ tác giả/năm: Bửu cáo, Tam thế thực lục văn vần trang Scribd 15–18, sự tích cuối sách trang 36–46 bị cắt cụt chỉ lần giáng thứ nhất 1434–1473 ở Trần Xá, Đại An, Nghĩa Hưng, Nam Định; cha Phạm Đức Chánh hiệu Huyền Viên, mẹ Thuần Nhứt, sinh giờ Dần ngày 6 tháng 3 năm Giáp Dần Thiệu Bình nguyên niên đời Lê Thái Tông, tên Tiên Nga, hương huệ, hiếu thảo, rời trần năm 1473 tuổi 40.
- Tách rõ lớp truyền thuyết/hạt nhân thật; dị bản dân gian, Phủ Dầy, Phủ Tây Hồ, Đền Sòng, hầu đồng ghi theo tư liệu app đã có, không gán cho file sách kinh. Thiếu ★ lần giáng thứ hai, thứ ba, thần tích gốc từng đền, lễ hội, tác giả/năm in sách kinh.
- Truyện Liễu Hạnh 716 → 1310 chữ; giữ 46 truyện, tổng khoảng 33,551 chữ truyện. Nguồn 151 → 152. Giữ 19 thời kỳ, 566 sự kiện, 28 trận, 211 nhân vật, 81 vua/chúa, 179 câu đố dễ, lưới 2–3 cột, mục lục ẩn ☰, hai bản đồ, icon Linh giữ chữ cổ áo, không rồng. Tổng 39 tệp phẳng, cache lich-su-viet-nam-v78. Chỉ GitHub, chưa test điện thoại, chưa gọi bản chốt.

## v77
- Đối chiếu Truyền Kỳ Mạn Lục hai PDF cùng bản dịch: bản 205 trang và bản thuviensach 166 trang, lời tựa Nguyễn Dữ Đỗ Tùng Thanh Miện, in 1768, Nguyễn Bỉnh Khiêm phủ chính, Nguyễn Thế Nghi dịch Nôm, 20 truyện. Không dị cốt, chỉ khác dàn trang/tiêu đề lặp, không trùng nguồn.
- Sửa đúng cốt gốc Cây Gạo chương 3, Dạ Xoa chương 20, Phạm Tử Hư chương 10; bổ sung Từ Thức chương 9, Nam Xương chương 12, Tản Viên chương 8. Thêm 6 truyện mới: Hạng Vương, Nghĩa phụ Khoái Châu, Đào Thị, Xương Giang, Chùa hoang Đông Triều, Lệ Nương. Truyện 40 → 46, tổng khoảng 32.957 chữ.
- Bổ sung Bà Chúa Xứ núi Sam từ Hồ Thị Đào, Nguyễn Quốc Bình, Tạp chí Khoa học ĐH Đồng Tháp 10(2) 2021 trang 37–46: Shiva/Uma/Kali, miếu 1820, tượng Vishnu/Malleret, lễ Vía Bà 22–27 tháng tư âm lịch, giá trị văn hóa; niên đại tượng ★.
- Bổ sung Thiên Y A Na từ Bá Minh Truyền 2025 trang 71–80, bài Khánh Hòa trang in 108–111 và Scribd Tháp Bà Ponaga 12 trang không rõ tác giả nguồn thứ cấp: Po Ina Nagar mẫu hệ Chăm, Katê/Cambur, đền Hữu Đức/Bỉnh Nghĩa/Vụ Bổn, dung hội Việt Chăm, Am Chúa, lễ tháng ba; số đo/niên đại tháp tượng Scribd ★ cần khảo cổ độc lập.
- Nguồn 146 → 151. Giữ 19 thời kỳ, 566 sự kiện, 28 trận, 211 nhân vật, 81 vua/chúa, 179 câu đố dễ, lưới 2–3 cột, mục lục ẩn ☰, hai bản đồ, icon Linh giữ chữ cổ áo, không rồng. Tổng 39 tệp phẳng, cache lich-su-viet-nam-v77. Chỉ GitHub, chưa test điện thoại, chưa gọi bản chốt.

## v75
- Bổ sung Lịch sử Việt Nam tập II, Phan Huy Lê chủ biên cùng Nguyễn Quang Ngọc, Dương Văn Huân, Nguyễn Đức Nhuệ, Trương Hữu Quýnh, Phạm Xanh, Nguyễn Đình Lễ, Trần Bá Đệ, NXB Giáo dục; Scribd 833 trang quét, sách in 7–826, mục lục 828–835, đọc mục lục gần toàn bộ và mẫu rải khắp, không hết 833 trang, OCR lỗi dấu.
- Narrative lời gốc gắn Hồ–Minh, Lê sơ, Mạc/phân tranh, Tây Sơn, Nguyễn, trích trang in 7, 8, 48, 64, 120, 154, 203, 281, 335, 344, 426, 471, 494, 644, 794; số liệu kiểm chứng trang gốc ★.
- Đối chiếu Việt Điện U Linh Tập, Lý Tế Xuyên, Lê Hữu Mục dịch, PDF 110 trang: Bố Cái 27–29, Triệu Việt Vương–Lý Nam Đế 30–34, Nhị Trưng 36–37, Lý Ông Trọng 44–45, Tô Lịch 49–50, Đồng Cổ 73–74, Long Độ 75–76, Tản Viên Sơn Tinh 81–82; bổ sung dị bản vào truyện Sơn Tinh–Thủy Tinh, Lý Ông Trọng và đoạn thời kỳ liên quan, không chép nguyên văn dài.
- Nguồn 144 → 145, cập nhật mức đọc Việt Điện U Linh không trùng. Giữ 19 thời kỳ, 566 sự kiện, 28 trận, 211 nhân vật, 81 vua/chúa, 40 truyện, 179 câu đố dễ, lưới 2–3 cột, mục lục ẩn ☰, hai bản đồ, icon Linh giữ chữ cổ áo, không rồng. Tổng 39 tệp phẳng, cache lich-su-viet-nam-v76. Chỉ GitHub, chưa test điện thoại, chưa gọi bản chốt.

## v74
- Giao diện lưới 2–3 cột toàn app: máy tính/máy tính bảng rộng 3 cột, máy tính bảng hẹp và điện thoại 2 cột, màn rất hẹp 1 cột. Áp dụng thời kỳ, dòng thời gian, trận đánh, nhân vật, Truyền kỳ, Vua chúa, sử liệu, tìm kiếm và playlist nghe kể; thẻ mở chi tiết chiếm toàn hàng.
- Chip lọc xuống hàng không cắt, mục lục/bộ lọc/thống kê phụ vẫn ẩn sau nút ☰, nội dung chính hiện trước, hero gọn, nav không bóp chữ, không tràn ngang.
- Giữ nguyên nội dung v72: 19 thời kỳ, 566 sự kiện, 28 trận, 211 nhân vật, 81 vua/chúa, 40 truyện, 144 nguồn, 179 câu đố dễ, hai bản đồ, icon Linh giữ chữ cổ áo, không rồng. Tổng 39 tệp phẳng, cache lich-su-viet-nam-v74. Chỉ GitHub, chưa test điện thoại, chưa gọi bản chốt.

## v72
- Rà soát độc lập bản phê bình v70: sửa CSS nav 641–900px, hero điện thoại 92px, khung cuộn truyện/vua chúa, thẻ Truyền kỳ lưới gọn, chip lọc xuống hàng không cắt, mục lục/bộ lọc/thống kê phụ mặc định ẩn sau nút mở.
- Chuẩn hóa tag nguồn, chip lọc thư viện theo tagName thật, khử trùng sự kiện/nguồn lúc chạy; runtime giữ 563 sự kiện, 144 nguồn, 208 nhân vật, 81 vua/chúa, 36 truyện, 179 câu đố dễ.
- Vạn Xuân thống nhất 602–603; mốc 1428 sửa nền móng Quốc triều hình luật thời Lê Thái Tổ; Ngọc Hồi – Đống Đa viết hoa đầu câu.
- Hiệu năng: tách data71-stories.js/data71-rulers.js; hồ sơ nhân vật tách mục lục nhẹ + 6 nhóm data71-fig-*.js, bỏ nạp trước lúc ranh; nén icon. Tổng 38 tệp phẳng, cache lich-su-viet-nam-v72. Chỉ GitHub, chưa test điện thoại, chưa gọi bản chốt.

## v70
- Bổ sung quyết định Bắc Kinh 1979 qua hai nghiên cứu: King C. Chen, China's War with Vietnam, 1979: Issues, Decisions, and Implications, Hoover Institution Press 1987, Scribd 248 trang, đọc chọn lọc chương 4–7 trang sách 67–88, 96–114, 118, 150; Xiaoming Zhang, bài Journal of Cold War Studies 12(3) 2010 tr.3–29, bản dịch Vũ Minh Hải, Nghiên cứu Quốc tế #122 19/02/2014, PDF 30 trang đọc kỹ toàn bài. Bài Zhang 2010 không phải sách Deng Xiaoping's Long War nguyên bản còn thiếu ★.
- 8 đoạn narrative lời gốc vào thời kỳ biên giới: đấu tranh Hoa–Đặng, lý do chính thức và động cơ suy ra, leo thang 1978, ba lý do của Đặng, kế hoạch giới hạn 31/12/1978, báo Carter, thương vong khoảng kèm nguồn, hệ quả Chen/Zhang đối chiếu. BBC Vietnamese forum 2009 chưa đọc được ★, không tính nguồn đã đọc.
- Thư viện nguồn 142 → 144. Giữ 19 thời kỳ, 563 sự kiện, 25 trận, 208 nhân vật, 81 vua/chúa, 179 câu đố dễ, hai bản đồ, icon Linh giữ chữ cổ áo, không rồng, cache lich-su-viet-nam-v70. Chỉ GitHub. Chưa test điện thoại, chưa gọi bản chốt.
## v69
- Bổ sung bộ tư liệu chiến tranh biên giới 1979 đối chiếu ba phía: slide Scribd 509 trang "Tài liệu tham khảo chiến tranh biên giới Đông Bắc 1979" người đăng Nguyễn Ly (tổng hợp tiếng Việt phía Việt Nam lồng phát ngôn gán phía Trung Quốc, không phải văn bản gốc Trung Quốc, gắn nhãn từng khẳng định/số liệu); PDF "30 năm chiến tranh biên giới" 231 trang Bùi Minh Triết biên soạn từ BBC Việt Nam và Wikipedia (ký ức xã hội, người Hoa, Hoàng Văn Hoan); King C. Chen, China's War Against Vietnam, 1979: A Military Analysis, Occasional Papers No.5 1983 University of Maryland, PDF 46 trang (chỉ huy, quân số khoảng 31 sư đoàn/330.000/1.200 tăng trang in 11–12, hậu cần trang in 9–10, bảng tổn thất trang in 25).
- Quân số/thương vong ghi khoảng kèm nguồn từng con số, trình bày song song, không hòa giải giả; thiếu ★ văn bản gốc phía Trung Quốc kiểm chứng được, hồ sơ thương vong chính thức hai phía, danh sách liệt sĩ đầy đủ.
- Thư viện nguồn 139 → 142. Giữ 19 thời kỳ, 563 sự kiện, 25 trận, 208 nhân vật, 81 vua/chúa, 179 câu đố dễ, hai bản đồ, icon Linh giữ chữ cổ áo, không rồng, cache lich-su-viet-nam-v69. Chỉ GitHub. Chưa test điện thoại, chưa gọi bản chốt.
## v67
- Bổ sung hồi ký Vị Xuyên: Diễn đàn Quân Sử Việt Nam, chủ đề "Hồi ức chiến tranh Vị Xuyên" 3 trang, người đăng hoi_ls, bài tới #24, đọc công khai 23/12/2026. Hồi ức quanh Thiếu tướng Nguyễn Đức Huy, Mặt trận Vị Xuyên 1984–1989, đời sống bộ đội, nghĩa trang liệt sĩ, liệt sĩ chưa quy tập, nhật ký Trường Sa 2017 tưởng niệm Gạc Ma, diễn văn tri ân 2016/2019, loạt bài báo (1)–(11) nguồn An ninh Thủ đô, Thanh niên, Lao Động, Giao thông. Hồi ức một phía đăng lại trên diễn đàn: số liệu thương vong/quân số/đạn pháo đối chiếu nguồn chính thức/học thuật, ghi khoảng, thiếu ★.
- Ghi chú Goscha Studocu: tài liệu 33 trang Premium khóa, chỉ bìa/metadata, chưa đọc nội dung chương 1, không trích luận điểm, vẫn thiếu bản đầy đủ ★.
- Thư viện nguồn 132 → 134. Bổ sung 4 đoạn narrative vào thời kỳ Thống Nhất, Biên Giới & Đổi Mới. Giữ 19 thời kỳ, 563 sự kiện, 25 trận, 208 nhân vật, 81 vua/chúa, 179 câu đố dễ, hai bản đồ, icon Linh giữ chữ cổ áo, không rồng, cache lich-su-viet-nam-v67. Chỉ GitHub. Chưa test điện thoại, chưa gọi bản chốt.
## v66
- Bổ sung 8 sách Scribd Linh gửi 23/12/2026, đọc kiểm chứng gần toàn văn trong trình đọc Scribd, chưa lật từng trang hơn 5.300 trang, ghi mức đọc trung thực từng cuốn: Sử Ký 713 trang (đọc tới khoảng 700, bản tuyển chọn rút gọn, nhiều khả năng không có Nam Việt liệt truyện), An Nam Chí Nguyên 582 trang (tới khoảng 580), Lịch Sử Việt Nam tập 4 XVII–XVIII 650 trang, Phủ Biên Tạp Lục 445 trang (tới khoảng 440), Lịch Sử Việt Nam tập 1 Khởi thủy–X 672 trang, Tổ Chức Bộ Máy Nhà Nước Quân Chủ 939–1884 921 trang, Lịch Sử Việt Nam tập 7 1897–1918 664 trang, Lịch Sử Việt Nam tập 3 XV–XVI 680 trang.
- Thư viện nguồn 128 → 132: thêm mới tập 4, tập 7, tập 3 và Tổ Chức Bộ Máy; cập nhật mức đọc Sử Ký, An Nam Chí Nguyên, Phủ Biên Tạp Lục, Lịch Sử Việt Nam tập 1, không trùng.
- Bổ sung 19 đoạn narrative viết lại lời gốc gắn 14 thời kỳ: tiền sử/môi trường, Văn Lang–Âu Lạc/Nam Việt, Bắc thuộc, Vạn Xuân, tự chủ X, Đinh–Tiền Lê, bộ máy Lý/Trần/Hồ/Lê sơ, Mạc/Nam–Bắc triều, Đàng Trong–Ngoài/mở cõi/Hoàng Sa/Phủ Biên, Tây Sơn, bộ máy Nguyễn, 1897–1918; trích chương/trang Scribd, số tranh cãi ghi khoảng, thiếu ghi ★. Bổ sung hồ sơ Lê Quý Đôn, Phan Bội Châu, Mạc Đăng Dung.
- Giữ 19 thời kỳ, 563 sự kiện, 25 trận, 208 nhân vật, 81 vua/chúa, 179 câu đố dễ, hai bản đồ xưa–nay, icon Linh giữ chữ cổ áo, không rồng, cache lich-su-viet-nam-v66. Chỉ GitHub, không APK/VieNeu. Chưa test điện thoại, chưa gọi bản chốt.
## v65
- Lục lại sách Linh đã đưa + dữ liệu trong app, bổ sung 46 đoạn vào đúng phần 3/4/5/6 và niên biểu 18 hồ sơ ngắn/thiếu: Lê Phụng Hiểu (Việt Điện U Linh tr.53–54, Lĩnh Nam Chích Quái tr.135), An Tư (Hà Văn Tấn chương 6 tr.95–96), Triệu Thị Trinh (Taylor tr.70), Phạm Sư Man (luận án Óc Eo tr.38, 162), nhân vật đại diện tiền sử (Nam C. Kim tr.106–115), Lê Đức Anh/Đỗ Mười (Maritime Briefing tr.37, 41–42), Kissinger (sách trắng BNG 1988); còn lại từ bio/bài sự kiện/hồ sơ vua chúa đã nạp, viết lại lời gốc. Hồ sơ dưới 2.000 chữ 30→11, phần 5/6 dưới 80 chữ về 0; chỗ sách đã đưa không có giữ [Tài liệu hiện có chưa đề cập], không bịa.
- Thêm icon nhận diện thương hiệu từ ảnh Linh gửi (nhân vật áo trắng đeo kính, nền khối ngọc xanh, dấu tích lớn; giữ nguyên chữ trên cổ áo): icon-192.png, icon-512.png, icon-maskable-512.png (nhân vật trong vùng an toàn 80% giữa, nền ngọc tràn viền), icon-180.png. Avatar tròn nhỏ dùng icon-192.png ở header cạnh tiêu đề, không thêm tệp, vẫn 31 tệp.
- Cache lich-su-viet-nam-v65; dữ liệu sự kiện giữ nguyên tên tệp data63-ev-*.js. Chỉ GitHub, không APK, không VieNeu.
## v63
- Sửa đều tay 208 hồ sơ nhân vật theo rà soát v62: gỡ toàn bộ trích chung chung “Hồ sơ nhân vật hiện có”/“Mục Công lao/Tranh luận trong hồ sơ nhân vật”, thay bằng tên bài sự kiện/thời kỳ/vua chúa/trận/truyện trong app chứa nhận định, hoặc tên tài liệu gốc khi truy được về đợt đối chiếu tài liệu đó (kèm mức đọc, không bịa trang); nhận định chưa truy được về tài liệu gốc ghi rõ khoảng trống nguồn ở phần 7.
- Lấp phần 4 Chân dung, 5 Quan hệ/đa chiều, 6 Di sản/giai thoại bằng chất liệu hành động/quan hệ/đánh giá đã có; gỡ câu khung “Đối chiếu song song…” lặp, chỉ giữ đối chiếu khi có mâu thuẫn cụ thể nêu rõ hai phía.
- Tỉa niên biểu: mốc của chính nhân vật là chính, bối cảnh thời kỳ tối đa 1 dòng và ghi rõ là bối cảnh; hồ sơ tư liệu mỏng thật (nhân vật đại diện/khuyết danh) giữ ngắn hơn và ghi vào danh sách tư liệu thiếu ngoài app thay vì độn mẫu.
- Bỏ hẳn rồng vàng thời Lý bay trên màn hình và nút 🐉 tắt/bật theo chốt của Linh 23/12 (“bỏ con rồng đi nhìn ngu lắm”); không còn hiệu ứng/nút rồng trong app.
- Giữ 19 thời kỳ, 563 sự kiện độ dài tự nhiên, 25 trận, 81 hồ sơ vua/chúa, 13 vua Nguyễn tách riêng, 128 nguồn, 179 câu đố dễ, hai bản đồ xưa–nay căn giữa Hoàng Sa–Trường Sa cả hai, nạp lười/runtime cache, cache lich-su-viet-nam-v63, dữ liệu sự kiện data63-ev-*.js. Chỉ GitHub, không APK, không VieNeu.
## v62
- Viết lại hồ sơ 208 nhân vật theo cấu trúc 7 phần: bảng tóm tắt, xuất thân & bối cảnh, cuộc đời & sự nghiệp, chân dung cá nhân, mối quan hệ & góc nhìn đa chiều, di sản/đánh giá/giai thoại, tổng hợp nguồn & khoảng trống dữ liệu; sau mỗi hồ sơ có bảng niên biểu Năm | Sự kiện gồm 5–8 mốc.
- Chỉ dùng dữ kiện trong tài liệu đã nạp trong app (128 nguồn, 563 sự kiện, 81 hồ sơ vua chúa, 36 truyền kỳ, 25 trận đánh); mục thiếu ghi [Tài liệu hiện có chưa đề cập], nhận định quan trọng kèm trích dẫn nguồn, mâu thuẫn chính sử/truyền thuyết/nghiên cứu hiện đại trình bày song song.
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
- Dựa hoàn toàn tư liệu đã nạp trong app (128 nguồn, 563 sự kiện, 208 nhân vật, trận đánh, truyền kỳ), tuyệt đối không bịa; tên húy/miếu hiệu/niên hiệu/sinh-mất thiếu ghi ★, không độn câu mẫu. Hồ sơ vua chúa nằm trong data71-stories.js + data71-rulers.js nạp lười khi mở tab/chip.
- Dữ liệu sự kiện đổi tên data60-ev-*.js nạp lười, runtime cache, cache lich-su-viet-nam-v60.
## v59
- Gỡ nốt đoạn mẫu điền tên sự kiện theo rà soát v58 (228 đoạn ở 99/563 bài; gỡ 417 câu mẫu, độ dài tự nhiên trung bình 1,768 chữ, ngắn nhất 458, dài nhất 2080), gỡ khung/kết mẫu ở 36 hồ sơ vua chúa cũ (324 câu) và 36 truyện truyền kỳ (280 câu), viết chi tiết đủ 76 mục vua/chúa–niên hiệu nét riêng (công, tội/giới hạn, việc đã làm, câu chuyện, truyền kỳ, giá trị) dựa hoàn toàn tư liệu đã nạp trong app, điểm thiếu ★; cộng Hùng Vương, Mai Thúc Loan, Phùng Hưng thành 79 hồ sơ (trung bình 465 chữ/hồ sơ). Chip vua chúa khớp theo tên gọi khác + năm trị vì từng hồ sơ.
- Gỡ toàn bộ đoạn mẫu điền tên của v57 (840 đoạn ở 474/563 bài, cộng 48 câu mẫu điền tên lớp cũ), không ép mỗi bài 2.000 chữ nữa: 563 sự kiện giữ độ dài tự nhiên theo tư liệu (trung bình 1,808 chữ, ngắn nhất 625, dài nhất 2080), một mạch kể duy nhất, điểm thiếu vẫn ★. Vá thứ tự deep-link Hậu Hán thư quyển 24 và alias chip Điện Biên Phủ Trên Không 1972.
- Bổ sung báo cáo thực tế chi tiết về di tích Thành Cổ Loa (đọc toàn văn phần chữ): ba vòng thành đo được, lò đúc đền Thượng và mang khuôn mũi tên, đền Thượng/đình Ngự Triều Di Quy/am Mỵ Châu/chùa Bảo Sơn, xếp hạng di tích quốc gia đặc biệt 2012, xâm hại thành đất, kế hoạch bảo tồn, số hóa, lễ hội, bỏng Chủ, bún Mạch Tràng. Số đo/diện tích/ngân sách ghi theo báo cáo, điểm chưa đối chiếu văn bản gốc đánh dấu ★.
- Đối chiếu toàn văn Hậu Hán thư quyển 86 (đã có từ v54, không trùng lặp): bổ sung Bàn Hồ, Vũ Lăng Man, Việt Thường, Châu Nhai – Đạm Nhĩ, Hoàng Chi, Lý Cố và bảy lý do không điều bốn vạn quân, Chu Đạt, Hạ Phương, Ba Quận, Bản Thuẫn Man, Dạ Lang, Điền, Ai Lao, Shan, Bạch Lang, Nhiễm Mang, Bạch Mã Đê, Luận và Tán.
- Tỉa sạch lặp ý/cụm câu nội bộ trong cả 563 bài sự kiện (quét n-gram: không còn bài nào có hai đoạn chia sẻ từ 6 cụm 5 chữ trở lên), thay phần lặp bằng phân tích riêng của từng sự kiện, giữ một mạch kể duy nhất, độ dài tự nhiên theo tư liệu. Chip trận đánh chốt đúng thời kỳ (không còn Bạch Đằng 981 hiện ở bài 938, Điện Biên Phủ 1954/1972 tách đúng), chip vua chúa lọc theo niên đại trị vì không hiện vua nhắc so sánh xuyên thời kỳ, dòng giới thiệu Đố vui đồng bộ 179 câu hỏi. Đối chiếu toàn văn Hậu Hán thư quyển 24 (Mã Viện, 533 dòng trích xuất), bổ sung phần còn thiếu vào thời kỳ Bắc thuộc lần thứ nhất và thư viện, không trùng phần đã có từ v54.
- Vá audit v55: chip vua chúa chờ nạp dữ liệu rồi mới mở/cuộn (xuất `__V52_ENSURE`, thêm `popstate`), chip trận đánh ràng buộc niên đại/thời kỳ không khớp nhầm địa danh ngoài thời kỳ, tỉa câu lặp mở cảnh ở đoạn 2 và 4, meta description theo độ dài tự nhiên.
- Mỗi sự kiện một mạch kể duy nhất, độ dài tự nhiên theo tư liệu (563 sự kiện), không ghép nhầm/lặp xuyên thời kỳ. Dữ liệu `data60-ev-*.js` nạp lười, service worker runtime cache, cache bản v59.
- 19 thời kỳ, 563 sự kiện, 25 trận đánh, 208 nhân vật, 128 nguồn, 125 truyền thuyết & chuyện hay, 36 truyện truyền kỳ, 81 hồ sơ vua chúa, 76 mục vua/chúa – niên hiệu, 179 câu đố mức dễ.
- Điểm tư liệu thiếu/tranh luận chỉ đánh dấu ★ trong app; danh sách tư liệu cần tìm ghi riêng ngoài app.

## Triển khai trên GitHub Pages
1. Giải nén zip v82, ghi đè toàn bộ 41 tệp ở thư mục gốc repo Lichsu.Vietnam.
2. Mở trang một lần, đóng hẳn tab rồi mở lại để nhận cache lich-su-viet-nam-v82.
3. Chạm vào bất kỳ sự kiện nào để mở bài kể đầy đủ theo tư liệu hiện có.

## Ghi chú
- Số liệu tranh cãi ghi theo khoảng kèm nguồn dẫn, không chốt một con số. Sách chưa đọc nguyên bản ghi rõ mức đọc trong thư viện.
- Bản đồ/sơ đồ là minh họa, không phải bản đồ đo đạc biên giới. Giọng đọc phụ thuộc thiết bị.


## v68
Bổ sung 6 sách Scribd: Đại Cương Lịch Sử Việt Nam tập 1–3, 10 Trận Đánh Nổi Tiếng, Lịch Sử Chế Độ Phong Kiến Việt Nam, Phủ Biên Tạp Lục I quyển 1–2–3 bản rõ hơn. Cache lich-su-viet-nam-v68. Ghi đè toàn bộ 31 file, mở một lần, đóng hẳn, mở lại.
