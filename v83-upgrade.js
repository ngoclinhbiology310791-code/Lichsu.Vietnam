/* v83-upgrade.js (nền v81 + bổ sung Lịch Triều Hiến Chương Loại Chí tập 2): 3D UI, 2.5D Battle Diorama, Search Debounce, 2 Thematic Essays, Guess-Figure Game */
(function(){
"use strict";

/* ===== 1. 3D Mode Toggle (persisted, respects reduced-motion) ===== */
var prefReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var saved3d = null;
try { saved3d = localStorage.getItem("lsv_3d"); } catch(e) {}
var is3d = saved3d ? (saved3d === "on") : !prefReduce;

function apply3d(on){
  is3d = !!on;
  document.documentElement.setAttribute("data-3d", is3d ? "on" : "off");
  var btn = document.getElementById("btn3d");
  if(btn){
    btn.setAttribute("aria-pressed", is3d ? "true" : "false");
    btn.textContent = is3d ? "🧊 3D" : "◻ 2D";
    btn.title = is3d ? "Đang bật giao diện 3D — chạm để chuyển 2D phẳng" : "Đang ở 2D phẳng — chạm để bật nổi 3D";
  }
  try { localStorage.setItem("lsv_3d", is3d ? "on" : "off"); } catch(e) {}
}
apply3d(is3d);
var btn3d = document.getElementById("btn3d");
if(btn3d){
  btn3d.addEventListener("click", function(){ apply3d(!is3d); });
}

/* ===== 2. Desktop Subtle 3D Tilt (fine pointer only, rAF throttled) ===== */
if(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !prefReduce){
  var activeCard = null, rafId = 0, lastEv = null;
  function updateTilt(){
    rafId = 0;
    if(!activeCard || !lastEv || !is3d) return;
    var r = activeCard.getBoundingClientRect();
    if(!r.width || !r.height) return;
    var px = (lastEv.clientX - r.left) / r.width - 0.5;
    var py = (lastEv.clientY - r.top) / r.height - 0.5;
    var rx = (-py * 7.5).toFixed(2);
    var ry = (px * 7.5).toFixed(2);
    activeCard.style.transform = "perspective(850px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-3px)";
  }
  document.addEventListener("pointermove", function(e){
    if(!is3d) return;
    var card = e.target && e.target.closest ? e.target.closest("#periodGrid > .card, #battleGrid > .card") : null;
    if(card !== activeCard){
      if(activeCard) activeCard.style.transform = "";
      activeCard = card;
    }
    if(activeCard){
      lastEv = e;
      if(!rafId) rafId = requestAnimationFrame(updateTilt);
    }
  }, {passive: true});
  document.addEventListener("pointerout", function(e){
    if(activeCard && (!e.relatedTarget || !activeCard.contains(e.relatedTarget))){
      activeCard.style.transform = "";
      activeCard = null;
    }
  }, {passive: true});
}

/* ===== 3. 2.5D Battle Diorama Auto-Enhancer ===== */
var battleReader = document.getElementById("battleReader");
if(battleReader && window.MutationObserver){
  function enhanceBattleStage(){
    var svg = battleReader.querySelector("svg.battle-svg");
    if(!svg || svg.parentElement.classList.contains("battle-stage-3d")) return;
    var stage = document.createElement("div");
    stage.className = "battle-stage-3d" + (is3d ? " is-3d" : "");
    svg.parentNode.insertBefore(stage, svg);
    stage.appendChild(svg);
    var bAuto = document.getElementById("bAuto");
    if(bAuto && bAuto.parentNode && !document.getElementById("bToggle3d")){
      var tBtn = document.createElement("button");
      tBtn.type = "button";
      tBtn.id = "bToggle3d";
      tBtn.className = "pbtn" + (stage.classList.contains("is-3d") ? " on" : "");
      tBtn.textContent = stage.classList.contains("is-3d") ? "🗺️ Sa bàn 3D" : "🗺️ Bản đồ 2D";
      tBtn.addEventListener("click", function(){
        var now3d = stage.classList.toggle("is-3d");
        tBtn.classList.toggle("on", now3d);
        tBtn.textContent = now3d ? "🗺️ Sa bàn 3D" : "🗺️ Bản đồ 2D";
      });
      bAuto.parentNode.appendChild(tBtn);
    }
  }
  new MutationObserver(enhanceBattleStage).observe(battleReader, {childList: true, subtree: true});
}

/* ===== 4. Search Input Debounce (200ms) for smooth Vietnamese typing ===== */
setTimeout(function(){
  var inp = document.getElementById("searchInput");
  if(!inp || inp.dataset.v81Debounced) return;
  inp.dataset.v81Debounced = "1";
  var timer = null;
  inp.addEventListener("input", function(e){
    if(e.detail === "v81-pass") return;
    e.stopImmediatePropagation();
    clearTimeout(timer);
    timer = setTimeout(function(){
      var ev = new CustomEvent("input", {bubbles: true, detail: "v81-pass"});
      inp.dispatchEvent(ev);
    }, 200);
  }, true);
}, 300);

/* ===== 5. New Thematic Content (v81): Khoa cử & Giáo dục + Tiền tệ & Thương cảng ===== */
(function(){
  if(!window.PERIODS) return;
  function findP(id){ return PERIODS.find(function(x){ return x.id === id; }); }
  var le = findP("le-so");
  if(le && !le.paras.some(function(t){ return t.indexOf("Khoa cử và giáo dục Đại Việt (1070–1919)") >= 0; })){
    le.paras.push(
      "<span class='deep-h'>Chuyên đề: Khoa cử và giáo dục Đại Việt (1070–1919)</span><br>" +
      "Hệ thống giáo dục và khoa cử Nho học ở Việt Nam kéo dài hơn tám thế kỷ, khởi đầu từ việc nhà Lý lập Văn Miếu (1070), mở khoa thi Minh kinh bác học (1075) và dựng Quốc Tử Giám (1076). " +
      "Qua thời Trần với danh hiệu Tam khôi (Trạng nguyên, Bảng nhãn, Thám hoa) và đỉnh cao thời Lê Thánh Tông với lệ khắc bia tiến sĩ năm 1484, khoa cử trở thành kênh tuyển chọn quan lại chủ đạo, mở đường cho con em bình dân có thực học bước vào bộ máy nhà nước thay vì chỉ dựa vào quý tộc thế tập. " +
      "Từ kỳ thi Hương ở địa phương tới thi Hội, thi Đình tại kinh đô, sĩ tử phải vượt qua nhiều vòng kinh nghĩa, chiếu biểu, thơ phú và văn sách. Tuy nhiên, càng về cuối thời quân chủ, lối học từ chương nặng thuộc lòng kinh sách dần bộc lộ hạn chế trước khoa học kỹ thuật phương Tây; tới năm 1919, khoa thi Hội cuối cùng ở Huế khép lại, nhường chỗ cho nền giáo dục chữ Quốc ngữ hiện đại. " +
      "(Tổng hợp đối chiếu từ <i>Lịch triều hiến chương loại chí — Khoa mục chí</i> và <i>Đại Việt sử ký toàn thư</i>; v82 đã đọc trực tiếp tập 2 bản Scribd 730 trang ở các trang in 5–6, 14–15, 28, 37–38, 48–49, 60 — chưa đọc trọn ★, số liệu sĩ tử và số đỗ từng khoa vẫn cần thống kê bổ sung ★.)"
    );
  }
  var pt = findP("phan-tranh");
  if(pt && !pt.paras.some(function(t){ return t.indexOf("Tiền tệ và mạng lưới thương cảng Việt Nam") >= 0; })){
    pt.paras.push(
      "<span class='deep-h'>Chuyên đề: Tiền tệ và mạng lưới thương cảng Việt Nam qua các triều đại</span><br>" +
      "Cùng với nông nghiệp lúa nước, tiền tệ và giao thương đường biển đóng vai trò mạch máu kinh tế của các triều đại. Từ đồng tiền đúc độc lập đầu tiên <i>Thái Bình hưng bảo</i> thời Đinh (970), các triều Lý – Trần – Lê đều đúc tiền đồng mang niên hiệu vua để khẳng định chủ quyền tài chính; riêng nhà Hồ năm 1396 từng phát hành tiền giấy <i>Thông bảo hội sao</i> nhưng sớm gặp khó khăn do thiếu niềm tin thị trường và chiến tranh. " +
      "Trên trục biển Đông, thương cảng Vân Đồn (Quảng Ninh) mở từ năm 1149 thời Lý đã kết nối Đại Việt với tàu buôn phương Bắc và Đông Nam Á. Sang thế kỷ XVII–XVIII, trong bối cảnh phân tranh Đàng Ngoài – Đàng Trong, Phố Hiến (Hưng Yên) và Kẻ Chợ ở phía Bắc cùng Hội An (Quảng Nam), Cù Lao Phố, Sài Gòn – Chợ Lớn và Hà Tiên ở phía Nam hình thành mạng lưới đô thị – cảng thị sầm uất, nơi tơ lụa, gốm sứ, đường cát, trầm hương được trao đổi lấy bạc, đồng, vũ khí và hàng hóa từ Nhật Bản, Trung Hoa, Hà Lan, Bồ Đào Nha. " +
      "(Tổng hợp đối chiếu từ <i>Quốc dụng chí — Lịch triều hiến chương loại chí</i>, <i>Phủ biên tạp lục</i> và <i>Nguyễn Cochinchina</i>; v82 đã đọc trực tiếp tập 2 bản Scribd 730 trang ở Quốc dụng chí trang in 85–87 và mục Cách dùng tiền tệ trang in 111–113, 116–119 — chưa đọc trọn ★, số liệu thuế cảng và tiền đúc từng triều vẫn cần bổ sung ★.)"
    );
  }

  /* v82: Đọc sâu từ Lịch Triều Hiến Chương Loại Chí tập 2 (Phan Huy Chú, Scribd 730 trang, đọc chọn lọc — chưa đọc trọn ★) */
  if(le && !le.paras.some(function(t){ return t.indexOf("Đọc sâu v82: Khoa mục chí") >= 0; })){
    le.paras.push(
      "<span class='deep-h'>Đọc sâu v82: Khoa mục chí — khoa cử là đường tuyển người cho nhà nước</span><br>" +
      "Trong <i>Khoa mục chí</i> (tập 2, các trang in 5–6, 14–15, 28, 37–38, 48–49, 60 đã đọc trực tiếp), Phan Huy Chú trình bày khoa cử trước hết như cơ chế nhà nước chọn người ra làm quan: triều đình mở khoa thi để tìm người có học vấn, đức hạnh bổ vào bộ máy, thay vì chỉ trông vào dòng dõi hay tiến cử tùy tiện. " +
      "Con đường ấy đi qua nhiều lớp sàng lọc nối tiếp nhau — thi Hương ở địa phương lọc lấy người đủ sức đi thi tiếp, thi Hội ở kinh đô chọn trong số đã đỗ Hương, rồi thi Đình xếp hạng cuối cùng trước mặt nhà vua; qua mỗi vòng, số người còn lại thu hẹp dần và thứ hạng đỗ quyết định bước khởi đầu của hoạn lộ. " +
      "Khoa cử vì thế vừa là thang thăng tiến cho sĩ tử bình dân, vừa là gánh nặng tổ chức của triều đình: riêng chi phí cho một kỳ thi Hương, sách ghi khoảng 1.007 quan tiền — con số cho thấy mở một khoa thi là việc quốc gia tốn kém, cần chuẩn bị trường thi, quan chấm, giấy mực và lệ phí cho đông đảo sĩ tử. " +
      "Phần đã đọc chưa cho phép thống kê số người đỗ của từng khoa qua các triều ★; muốn dựng bảng số đỗ Hương – Hội – Đình theo từng kỳ thi cần đọc tiếp toàn văn Khoa mục chí và đối chiếu bia tiến sĩ, đăng khoa lục. Mức đọc v82: bản Scribd 730 trang, đọc mục lục cuối sách và các trang in nêu trên, chưa đọc trọn tập 2 ★."
    );
  }
  if(pt && !pt.paras.some(function(t){ return t.indexOf("Đọc sâu v82: Quốc dụng chí") >= 0; })){
    pt.paras.push(
      "<span class='deep-h'>Đọc sâu v82: Quốc dụng chí — tiền tệ trong tám môn quốc dụng</span><br>" +
      "Trong <i>Quốc dụng chí</i> (tập 2, trang in 85–87) và mục <i>Cách dùng tiền tệ</i> (trang in 111–113, 116–119), Phan Huy Chú xếp tiền tệ là một trong tám môn quốc dụng — tức một đầu mục lớn của tài chính nhà nước, ngang hàng với các nguồn thu chi trọng yếu khác của triều đình, chứ không phải chuyện buôn bán lẻ tẻ ngoài chợ. " +
      "Nhìn lại các triều, sách ghi nhận bài học tiền giấy thời Hồ: phát hành tiền giấy thay tiền đồng nhưng dân không tin dùng, đồng tiền giấy mất tín nhiệm và không trụ được — tiền chỉ có giá trị khi người cầm tin rằng nhà nước bảo đảm cho nó. " +
      "Sang thời Lê, triều đình quay lại đúc tiền đồng mang niên hiệu, đồng thời cấm tiền xấu — tiền giả, tiền kém chất lượng lưu hành lẫn với tiền thật — và đặt việc giám sát đúc tiền dưới sự quản lý của nhà nước để giữ chuẩn mực đồng tiền. Ba việc ấy đi cùng nhau: đúc tiền, cấm tiền xấu, giám sát lò đúc, cho thấy nhà nước quân chủ hiểu rõ uy tín đồng tiền gắn liền với uy tín triều đình. " +
      "Phần đã đọc chưa có số liệu lượng tiền đúc từng triều hay thuế thu ở các thương cảng ★; cần đọc tiếp toàn văn Quốc dụng chí và đối chiếu sử liệu kinh tế khác để viết sâu hơn. Mức đọc v82: bản Scribd 730 trang, đọc mục lục cuối sách và các trang in nêu trên, chưa đọc trọn tập 2 ★."
    );
  }
})();

/* v83: Đọc trọn vẹn 19 thời kỳ — tổng hợp từ dữ liệu/sự kiện/nhân vật/nguồn đã có trong app, không thêm số liệu bịa; chỗ thiếu ghi ★ */
(function(){
 if(!window.PERIODS)return;
 var extra={"tien-su": "Đọc trọn vẹn v83: Tiền sử không phải khoảng trống trước lịch sử thành văn. Công cụ đá, mộ táng, đồ gốm và trống đồng cho thấy con người từng bước làm chủ lửa, nông nghiệp, luyện kim và tổ chức làng. Điểm cần giữ khi đọc là phân biệt bằng chứng khảo cổ với suy đoán về tộc người hay nhà nước; niên đại, quan hệ giữa các văn hóa và quá trình hình thành cộng đồng Việt cổ vẫn cần thêm khai quật, phân tích vật liệu và đối chiếu khu vực ★.", "van-lang": "Đọc trọn vẹn v83: Văn Lang – Âu Lạc nằm giữa truyền thuyết và lịch sử. Hùng Vương, Lạc hầu, Lạc tướng, An Dương Vương, thành Cổ Loa và nỏ Liên Châu phản ánh ký ức về một trật tự chính trị sớm ở lưu vực sông Hồng, sông Mã. Cổ Loa chứng minh năng lực huy động lao động và phòng thủ quy mô lớn, nhưng ranh giới lãnh thổ, dân số, niên đại từng đời vua chưa thể khẳng định như sử liệu thành văn đời sau ★.", "bac-thuoc-1": "Đọc trọn vẹn v83: Hơn sáu thế kỷ Bắc thuộc lần thứ nhất không chỉ là chuỗi khởi nghĩa. Chính quyền quận huyện, chữ Hán, Nho giáo, Phật giáo, giao thương và di cư làm xã hội Việt biến đổi sâu, đồng thời tạo sức đề kháng bản địa. Hai Bà Trưng, Bà Triệu, Lý Bí cần đọc cùng đời sống làng xã, thuế khóa, hào trưởng địa phương; số liệu dân cư, thuế và quân số phần lớn do sử Trung Hoa ghi, phải đối chiếu thận trọng ★.", "van-xuan": "Đọc trọn vẹn v83: Vạn Xuân là lần thử dựng quốc hiệu và triều đình độc lập sau khởi nghĩa Lý Bí, nhưng sức ép nhà Tùy, nhà Đường và chia rẽ nội bộ khiến nền tự chủ chưa bền. Giai đoạn này cho thấy giành chính quyền khó, giữ bộ máy, tài chính, quân đội và quan hệ với phương Bắc còn khó hơn. Tư liệu về tổ chức Vạn Xuân, Mai Thúc Loan, Phùng Hưng còn mỏng, nhiều chi tiết dựa truyền thuyết địa phương ★.", "tu-chu": "Đọc trọn vẹn v83: Từ họ Khúc đến Dương Đình Nghệ và Ngô Quyền là quá trình chuyển từ tự chủ trong danh nghĩa Tiết độ sứ sang vương quyền độc lập. Bạch Đằng 938 quyết định bằng địa hình, thủy triều, cọc ngầm và khả năng tập hợp lực lượng, không chỉ mưu kế một trận. Sau chiến thắng, nhà Ngô vẫn yếu vì kế vị, sứ quân và tài chính; độc lập quân sự chưa tự động thành nhà nước tập quyền bền vững.", "dinh-tien-le": "Đọc trọn vẹn v83: Đinh Bộ Lĩnh thống nhất mười hai sứ quân, đặt quốc hiệu Đại Cồ Việt, niên hiệu và tiền Thái Bình hưng bảo; Lê Hoàn giữ nước trước nhà Tống và Chiêm Thành. Hoa Lư hợp phòng thủ nhưng chật hẹp cho kinh đô lâu dài. Chuyển giao Đinh – Lê, vai trò Dương Vân Nga và tính chính danh của Lê Hoàn là điểm sử liệu còn tranh luận, cần trình bày song song thay vì kết luận một chiều ★.", "ly": "Đọc trọn vẹn v83: Nhà Lý bền hơn hai thế kỷ nhờ dời đô Thăng Long, luật Hình thư, khoa cử, đê điều, thương cảng Vân Đồn và quân sự chủ động trước Tống, Chiêm. Phật giáo, Nho giáo và tín ngưỡng dân gian cùng tồn tại trong triều đình. Suy yếu cuối Lý gắn kế vị, ngoại thích, ruộng đất, thuế khóa và quyền lực địa phương; không nên rút gọn thành lỗi riêng của một vị vua hay một hoàng hậu.", "tran": "Đọc trọn vẹn v83: Nhà Trần thắng Nguyên Mông ba lần nhờ kết hợp triều đình, quý tộc, quân đội, dân binh, địa hình sông nước và chiến lược tránh đối đầu khi địch mạnh, phản công khi địch suy. Hội nghị Diên Hồng, Hịch tướng sĩ, vườn không nhà trống cho thấy sức mạnh chính trị – xã hội, không chỉ tài cầm quân. Cuối Trần, ruộng đất tập trung, nông dân nổi dậy, Hồ Quý Ly cải cách trong khủng hoảng sâu.", "ho-minh": "Đọc trọn vẹn v83: Nhà Hồ cải cách tiền giấy, ruộng đất, thuế khóa, quân sự và dời đô Tây Đô trong thời gian ngắn, nhưng mất lòng dân, chia rẽ triều đình và đối mặt quân Minh mạnh hơn. Hai mươi năm thuộc Minh là chiếm đóng, đồng hóa, vơ vét sách vở, thợ thủ công, đồng thời là trường học kháng chiến cho Lam Sơn. Đánh giá Hồ Quý Ly cần tách ý tưởng cải cách khỏi cách thực thi và bối cảnh xâm lược.", "le-so": "Đọc trọn vẹn v83: Khởi nghĩa Lam Sơn thắng bằng căn cứ, dân chúng, ngoại giao, đánh thành diệt viện và Bình Ngô đại cáo khẳng định chính nghĩa. Nhà Lê sơ, nhất là Lê Thánh Tông, xây luật Hồng Đức, hành chính, khoa cử, quân đội, bản đồ và mở rộng phía nam. Mặt trái là tập quyền, thuế khóa, lao dịch, xung đột cung đình; sau Lê Thánh Tông, suy yếu dẫn tới Mạc Đăng Dung và phân tranh.", "phan-tranh": "Đọc trọn vẹn v83: Hơn hai thế kỷ phân tranh không phải chỉ nội chiến. Đàng Ngoài, Đàng Trong cùng phát triển nông nghiệp, thương cảng Phố Hiến, Hội An, chữ Quốc ngữ, kỹ thuật quân sự và giao thương quốc tế, đồng thời tranh giành chính danh Lê – Mạc – Trịnh – Nguyễn. Sông Gianh chia quyền lực nhưng dân cư, văn hóa, buôn bán vẫn nối hai miền; khủng hoảng ruộng đất, thuế khóa nuôi phong trào Tây Sơn.", "tay-son": "Đọc trọn vẹn v83: Tây Sơn từ phong trào nông dân thành lực lượng thống nhất, đánh đổ Trịnh, Nguyễn, thắng Xiêm ở Rạch Gầm – Xoài Mút và Thanh ở Ngọc Hồi – Đống Đa. Quang Trung cải cách hành chính, quân sự, giáo dục, ngoại giao trong thời gian rất ngắn. Sau khi Quang Trung mất, tranh chấp nội bộ, tài chính và sức ép Nguyễn Ánh làm triều Tây Sơn sụp đổ; đánh giá cần tránh thần thánh hóa hoặc phủ nhận toàn bộ.", "nguyen": "Đọc trọn vẹn v83: Nhà Nguyễn thống nhất lãnh thổ, xây kinh đô Huế, hành chính, luật Gia Long, đê điều, khai hoang và khẳng định chủ quyền biển đảo. Đồng thời, tập quyền, thuế khóa, lao dịch, hạn chế thương mại, xử lý Thiên Chúa giáo và chậm cải cách làm xã hội căng thẳng. Từ Tự Đức, Pháp xâm lược từng bước; triều đình chia phe chủ chiến, chủ hòa, phong trào kháng chiến nhân dân vượt khỏi kiểm soát của Huế.", "phap-thuoc": "Đọc trọn vẹn v83: Pháp thuộc biến đổi kinh tế bằng đồn điền, mỏ, đường sắt, cảng biển, thuế khóa và lao động cưỡng bức, đồng thời tạo đô thị, báo chí, trường học, giai cấp mới. Phong trào Cần Vương, Đông Du, Duy Tân, Việt Nam Quốc dân đảng và cộng sản khác nhau về đường lối nhưng cùng tìm độc lập. Cần đọc cả đời sống thường dân, phụ nữ, công nhân, nông dân, không chỉ tiểu sử lãnh tụ và các cuộc khởi nghĩa.", "cach-mang-45": "Đọc trọn vẹn v83: Cách mạng Tháng Tám thành công khi Nhật đầu hàng, chính quyền Trần Trọng Kim mất chỗ dựa, Việt Minh có tổ chức, lực lượng và thời cơ. Tuyên ngôn Độc lập 2-9-1945 khẳng định quyền dân tộc, nhưng nước mới đối mặt đói, ngân sách trống, quân Đồng minh, Pháp quay lại và chia rẽ đảng phái. Năm 1945–1946 là bài toán giữ chính quyền, ngoại giao và chuẩn bị kháng chiến cùng lúc.", "khang-phap": "Đọc trọn vẹn v83: Kháng chiến chống Pháp đi từ chiến tranh du kích, căn cứ Việt Bắc, cải cách ruộng đất, xây dựng quân đội chính quy tới Điện Biên Phủ và Hiệp định Genève. Thắng lợi quân sự gắn hậu cần nhân dân, ngoại giao quốc tế và biến động chính trị Pháp. Mặt trái chiến tranh là thương vong, di cư, cải cách ruộng đất sai lầm; số liệu từng mặt trận cần đối chiếu nguồn Việt, Pháp và quốc tế ★.", "chia-cat": "Đọc trọn vẹn v83: Sau Genève 1954, hai miền đi hai con đường chính trị, kinh tế, xã hội. Miền Bắc xây dựng chủ nghĩa xã hội, cải cách ruộng đất, hợp tác hóa; miền Nam dưới Ngô Đình Diệm và các chính quyền sau gắn với Mỹ, cải cách điền địa hạn chế, đàn áp đối lập. Đồng khởi 1959–1960, Mặt trận Dân tộc Giải phóng và quyết định đưa quân Mỹ vào làm chiến tranh leo thang; đời sống dân thường hai miền cần được kể đầy đủ hơn ★.", "khang-my": "Đọc trọn vẹn v83: Kháng chiến chống Mỹ kết hợp chiến trường miền Nam, hậu phương miền Bắc, đường Hồ Chí Minh, ngoại giao Paris và phong trào phản chiến quốc tế. Tết Mậu Thân, Linebacker, Hiệp định Paris 1973, Phước Long và Chiến dịch Hồ Chí Minh là các bước ngoặt nối nhau. Thống nhất 1975 là thắng lợi lớn, đồng thời để lại thương vong, chất độc da cam, bom mìn, chia rẽ xã hội và bài toán hòa giải lâu dài.", "bien-gioi": "Đọc trọn vẹn v83: Sau 1975, thống nhất nhà nước, cải tạo kinh tế, bao cấp, cấm vận, chiến tranh biên giới Tây Nam, chiến tranh phía Bắc 1979, Vị Xuyên, Gạc Ma và rút quân khỏi Campuchia 1989 nối thành một giai đoạn nhiều biến động. Đổi Mới 1986 mở đường kinh tế thị trường định hướng xã hội chủ nghĩa. Thương vong, liệt sĩ, tài liệu phía Trung Quốc và Campuchia còn thiếu, số liệu tranh cãi phải ghi khoảng kèm nguồn ★."};
 Object.keys(extra).forEach(function(id){var p=PERIODS.find(function(x){return x.id===id});if(p&&!p.paras.some(function(t){return t.indexOf("Đọc trọn vẹn v83:")>=0}))p.paras.push("<span class='deep-h'>Đọc trọn vẹn v83</span><br>"+extra[id]);});
})();

/* ===== 6. New Interactive Mini-Game in Quiz: Đoán nhân vật qua 3 gợi ý ===== */
function mountGuessFigureGame(){
  var viewQuiz = document.getElementById("view-quiz");
  if(!viewQuiz || document.getElementById("v81GuessBox") || !window.FIGURES || FIGURES.length < 10) return;

  var wrap = document.createElement("div");
  wrap.id = "v81GuessBox";
  wrap.className = "v26-card";
  wrap.style.marginTop = "14px";
  viewQuiz.appendChild(wrap);

  var pool = FIGURES.filter(function(f){ return f && f.name && f.role && f.bio && f.bio.length > 40; });
  var gScore = 0, gRound = 0, current = null, clueStep = 1, answered = false;

  function maskName(text, name){
    var out = text;
    var parts = [name.split("(")[0].trim()];
    var m = name.match(/\(([^)]+)\)/); if(m) parts.push(m[1].trim());
    parts.forEach(function(clean){
      if(clean.length >= 3){
        try { out = out.replace(new RegExp(clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "•••"); } catch(e){}
      }
    });
    return out;
  }

  function nextRound(){
    answered = false;
    clueStep = 1;
    gRound++;
    var idx = Math.floor(Math.random() * pool.length);
    current = pool[idx];
    var opts = [current];
    var guard = 0;
    while(opts.length < 4 && guard < 100){
      guard++;
      var cand = pool[Math.floor(Math.random() * pool.length)];
      if(opts.indexOf(cand) < 0) opts.push(cand);
    }
    opts.sort(function(){ return Math.random() - 0.5; });
    render(opts);
  }

  function render(opts){
    var c1 = "<b>Gợi ý 1 (Niên đại / Thời kỳ):</b> " + esc(current.years || "Lịch sử Việt Nam");
    var c2 = "<b>Gợi ý 2 (Vai trò):</b> " + esc(maskName(current.role, current.name));
    var bioSnippet = maskName(String(current.bio||"").replace(/<[^>]+>/g," ").replace(/\s+/g," "), current.name);
    if(bioSnippet.length > 190) bioSnippet = bioSnippet.slice(0, 187).replace(/\s+\S*$/, "") + "…";
    var c3 = "<b>Gợi ý 3 (Dấu ấn):</b> " + esc(bioSnippet);

    wrap.innerHTML =
      "<div class='v26-row' style='justify-content:space-between;margin-bottom:6px'>" +
        "<h3 style='margin:0'>🕵️ Đoán nhân vật qua 3 gợi ý</h3>" +
        "<span class='quiz-best'>Vòng " + gRound + " · Điểm: " + gScore + "</span>" +
      "</div>" +
      "<p style='margin:0 0 8px;color:var(--muted);font-size:.86rem'>Đoán đúng càng sớm càng nhiều điểm (Gợi ý 1: +3đ, Gợi ý 2: +2đ, Gợi ý 3: +1đ).</p>" +
      "<div class='v81-clue'>" + c1 + "</div>" +
      (clueStep >= 2 ? "<div class='v81-clue'>" + c2 + "</div>" : "") +
      (clueStep >= 3 ? "<div class='v81-clue'>" + c3 + "</div>" : "") +
      "<div class='v26-row' style='margin:8px 0'>" +
        (clueStep < 3 && !answered ? "<button class='v26-btn' id='v81MoreClue'>💡 Mở thêm gợi ý (" + (clueStep + 1) + "/3)</button>" : "") +
        "<button class='v26-btn' id='v81Skip'>🎲 Nhân vật khác</button>" +
      "</div>" +
      "<div id='v81Opts'>" +
        opts.map(function(o, i){
          return "<button class='quiz-opt' data-gopt='" + i + "'>" + String.fromCharCode(65 + i) + ". " + esc(o.name) + "</button>";
        }).join("") +
      "</div>" +
      "<div id='v81Res'></div>";

    var moreBtn = document.getElementById("v81MoreClue");
    if(moreBtn) moreBtn.addEventListener("click", function(){ clueStep++; render(opts); });
    document.getElementById("v81Skip").addEventListener("click", nextRound);

    wrap.querySelectorAll("[data-gopt]").forEach(function(btn){
      btn.addEventListener("click", function(){
        if(answered) return;
        answered = true;
        var pick = opts[+btn.dataset.gopt];
        var ok = (pick === current);
        var pts = ok ? (4 - clueStep) : 0;
        gScore += pts;
        wrap.querySelectorAll("[data-gopt]").forEach(function(b2){
          var o2 = opts[+b2.dataset.gopt];
          if(o2 === current) b2.classList.add("right");
          else if(o2 === pick) b2.classList.add("wrong");
        });
        var res = document.getElementById("v81Res");
        res.innerHTML =
          "<div class='note-box'><h4>" + (ok ? ("✓ Chính xác! +" + pts + " điểm") : ("Chưa đúng — Đáp án: " + esc(current.name))) + "</h4>" +
          "<p><b>" + esc(current.name) + "</b> (" + esc(current.years) + ") — " + esc(current.role) + ". " + esc(String(current.bio||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").slice(0, 220)) + (current.bio.length > 220 ? "…" : "") + "</p></div>" +
          "<div class='v26-row' style='margin-top:8px'>" +
            "<button class='big-btn' id='v81Next'>Câu tiếp theo →</button>" +
            "<button class='v26-btn' id='v81OpenFig'>👤 Mở hồ sơ nhân vật</button>" +
          "</div>";
        document.getElementById("v81Next").addEventListener("click", nextRound);
        document.getElementById("v81OpenFig").addEventListener("click", function(){
          if(typeof openFigure === "function") openFigure(current.name);
        });
      });
    });
  }

  nextRound();
}
setTimeout(mountGuessFigureGame, 500);

window.__V83 = {
  version: "v83",
  cache: "lich-su-viet-nam-v83",
  features: ["3D tactile UI", "2.5D battle diorama", "desktop 3D tilt", "no nested scroll trap", "split data81-app.js", "search debounce", "2 thematic essays", "guess-figure 3-clue game", "v83 doc tron ven 19 thoi ky, sua lap chu", "v82 Lich Trieu Hien Chuong tap 2: Khoa muc chi + Quoc dung chi doc sau"]
};
})();
