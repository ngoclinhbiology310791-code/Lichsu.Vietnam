/* v105: gop v97-v104 thanh mot tep; mo rong 55 vua/chua dot 2 len 3000+ (du lieu trong data71-rulers), don loi nhan vat, boi tu-chu/khang-phap */

/* ===== v97-upgrade.js ===== */
/* v97: bo sung 3 thoi ky mong, 7 tran moi, tiep tuc doc/nghe, on tap muc da danh dau */
(function(){
"use strict";
function esc(t){return String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
var NEW_EV=[
 ["khang-phap",1946,"Hiệp định Sơ bộ và Tạm ước 1946: mặt trận ngoại giao đầu kháng chiến","6-3-1946 Hiệp định Sơ bộ, 14-9-1946 Tạm ước: Việt Nam tranh thủ thời gian, Pháp tìm cách quay lại Đông Dương."],
 ["khang-phap",1947,"Hậu phương kháng chiến: tài chính, công binh xưởng và nuôi quân","Từ ngân khố trống năm 1945, kháng chiến dựng thuế, công trái, xưởng quân giới và mạng lưới dân công nuôi bộ đội."],
 ["khang-phap",1951,"Chiến dịch Hòa Bình 1951–1952: Pháp chiếm Hòa Bình rồi phải rút","Tháng 11-1951 Pháp nhảy dù chiếm Hòa Bình, cắt liên lạc Việt Bắc với Liên khu 3, 4; đầu 1952 phải rút sau tổn thất lớn."],
 ["tu-chu",931,"Đại La – trung tâm quyền lực của họ Khúc, Dương và Ngô","Đại La từ trị sở đô hộ thành kinh đô tự chủ: nơi họ Khúc, Dương Đình Nghệ và Ngô Quyền dựng quyền lực."],
 ["tu-chu",939,"Ngô Quyền dựng nền quân chủ độc lập ở Cổ Loa","Xưng vương, đóng đô Cổ Loa, đặt quan chức: từ quyền tự chủ của Tiết độ sứ sang nhà nước quân chủ độc lập."],
 ["bac-thuoc-1",-106,"Hệ thống quận huyện Giao Chỉ – Cửu Chân – Nhật Nam","Năm 106 TCN nhà Hán lập Giao Chỉ bộ; ba quận Giao Chỉ, Cửu Chân, Nhật Nam thành khung cai trị phương Nam."]
];
var NEW_BAT=[
 ["cdvb1947","Chiến dịch Việt Bắc 1947",1947,"Việt Bắc: Bắc Kạn, Chợ Mới, Chợ Đồn, đường số 4","mountain","Quân đội nhân dân ↔ quân Pháp (Valluy)","#1f6f5b","Pháp mở cuộc hành quân lớn lên Việt Bắc nhằm tiêu diệt cơ quan đầu não và chủ lực kháng chiến. Quân ta rút cơ quan đầu não an toàn, dùng phục kích, tập kích trên đường rừng núi, đánh bại các mũi tiến công và buộc Pháp rút lui sau hơn hai tháng.","Pháp thất bại trong ý đồ đánh nhanh thắng nhanh; kháng chiến bảo toàn đầu não và chủ lực.","Bảo toàn lực lượng, đánh địch trên đường hành quân, lấy rừng núi làm trận địa.",["Pháp nhảy dù, tiến công Việt Bắc","Phục kích trên đường rừng núi","Pháp rút lui, đầu não an toàn"]],
 ["cdbg1950","Chiến dịch Biên Giới 1950",1950,"Đông Khê, Cao Bằng, đường số 4","mountain","Quân đội nhân dân ↔ quân Pháp","#b8860b","Quân ta chủ động tấn công Đông Khê, mở chiến dịch Biên giới, buộc Pháp rút khỏi Cao Bằng và hàng loạt cứ điểm trên đường số 4, khai thông biên giới Việt – Trung.","Khai thông hành lang biên giới, kháng chiến chuyển sang thế chủ động chiến lược.","Chọn điểm yếu của hệ thống cứ điểm địch để mở đột phá, rồi khai thác thắng lợi trên toàn tuyến.",["Tấn công Đông Khê","Pháp rút khỏi Cao Bằng","Chặn đánh trên đường số 4, khai thông biên giới"]],
 ["cdhb1951","Chiến dịch Hòa Bình 1951–1952",1951,"Hòa Bình, đường 6, sông Đà","mountain","Quân đội nhân dân ↔ quân Pháp (de Lattre)","#26355e","Pháp nhảy dù chiếm Hòa Bình nhằm cắt Việt Bắc với Liên khu 3, 4. Quân ta đánh trên đường tiếp tế đường 6, buộc Pháp rút khỏi Hòa Bình đầu năm 1952.","Ý đồ cắt đứt căn cứ địa của Pháp phá sản; bài học về cụm cứ điểm xa hậu phương.","Không đánh thẳng vào cứ điểm mạnh, bóp nghẹt đường tiếp tế buộc địch tự rút.",["Pháp nhảy dù chiếm Hòa Bình","Đánh đường tiếp tế đường 6","Pháp rút khỏi Hòa Bình"]],
 ["cdtb1952","Chiến dịch Tây Bắc 1952",1952,"Tây Bắc: Sơn La, Lai Châu, sông Đà","mountain","Quân đội nhân dân ↔ quân Pháp và quân Thái thân Pháp","#7a5a1e","Quân ta mở chiến dịch Tây Bắc, giải phóng phần lớn Sơn La, Lai Châu, mở rộng vùng tự do và tạo bàn đạp cho Điện Biên Phủ.","Giải phóng Tây Bắc phần lớn, mở rộng hậu phương và thế trận cho chiến dịch Điện Biên Phủ.","Kết hợp quân sự với vận động quần chúng các dân tộc, đánh địch ở vùng rừng núi xa hậu phương địch.",["Hành quân vượt sông Đà","Đánh các cứ điểm Sơn La, Lai Châu","Giải phóng Tây Bắc, tạo bàn đạp"]],
 ["bg1964","Trận Bình Giã 1964–1965",1964,"Bình Giã, Bà Rịa – Vũng Tàu","plain","Quân Giải phóng miền Nam ↔ quân Sài Gòn, cố vấn Mỹ","#8c1d18","Cuối năm 1964, quân Giải phóng đánh chiếm Bình Giã, đánh bại các đợt phản kích của quân Sài Gòn, chứng tỏ khả năng đánh lớn ở đồng bằng gần Sài Gòn.","Thắng lợi lớn đầu tiên của chủ lực Giải phóng ở miền Đông Nam Bộ, làm lung lay chiến lược chiến tranh đặc biệt.","Đánh chiếm điểm, buộc địch phản kích vào trận địa đã chuẩn bị, tiêu diệt lực lượng cơ động của địch.",["Đánh chiếm Bình Giã","Chặn đánh quân phản kích","Chủ động rút lui sau thắng lợi"]],
 ["vt1965","Trận Vạn Tường 1965",1965,"Vạn Tường, Quảng Ngãi","plain","Quân Giải phóng miền Nam ↔ thủy quân lục chiến Mỹ","#1f6f5b","Tháng 8-1965, ngay sau khi Mỹ đổ quân ồ ạt vào miền Nam, quân Giải phóng đánh trận Vạn Tường, gây tổn thất cho thủy quân lục chiến Mỹ.","Trận đánh lớn đầu tiên với quân Mỹ, khẳng định có thể đánh và thắng quân Mỹ.","Nắm thắt lưng địch mà đánh: áp sát, đánh gần để hạn chế hỏa lực không quân, pháo binh của Mỹ.",["Mỹ đổ quân, hành quân quanh Chu Lai","Đánh đêm áp sát Vạn Tường","Rút lui trước hỏa lực tập trung"]],
 ["d9nl1971","Chiến dịch Đường 9 – Nam Lào 1971",1971,"Đường 9, Tchepone, Nam Lào","mountain","Quân đội nhân dân + Pathet Lào ↔ quân Sài Gòn, không quân Mỹ","#26355e","Đầu năm 1971, quân Sài Gòn mở cuộc hành quân Lam Sơn 719 sang Nam Lào cắt đường Hồ Chí Minh, bị quân ta đánh bại, phải rút chạy về nước.","Cuộc hành quân lớn nhất của quân Sài Gòn ra ngoài biên giới thất bại, Việt Nam hóa chiến tranh bị giáng đòn nặng.","Chuẩn bị trận địa phòng ngự kết hợp phản công trên hướng địch buộc phải đi, đánh vào đường tiếp tế đường không.",["Quân Sài Gòn tiến dọc đường 9","Chặn đánh điểm cao, bãi đáp trực thăng","Quân Sài Gòn rút chạy về nước"]]
];
function phases(titles,summary){
 var pos=[[[90,70],[200,45],[310,70],[200,225]],[[120,120],[200,60],[280,120],[200,185]],[[200,75],[85,130],[315,130],[200,175]]];
 return titles.map(function(t,i){
  var p=pos[i];
  return {t:t,x:summary,u:[[p[0][0],p[0][1],"Lực lượng ta","a"],[p[1][0],p[1][1],"Chủ lực ta","a"],[p[2][0],p[2][1],"Phối hợp ta","a"],[p[3][0],p[3][1],"Quân đối phương","b"]],
   ar:[[p[1][0],p[1][1]+14,p[3][0],p[3][1]-16,"a"],[p[0][0]+14,p[0][1]+8,p[3][0]-24,p[3][1]-10,"a"]]};
 });
}
try{
 if(window.PERIODS){
  NEW_EV.forEach(function(n){
   var p=PERIODS.find(function(x){return x.id===n[0]});if(!p)return;
   if(!p.events.some(function(e){return e[1]===n[2]}))p.events.push([n[1],n[2],n[3]]);
   p.events.sort(function(a,b){return a[0]-b[0]});
  });
  if(typeof ALL_EV!=="undefined"){
   ALL_EV=[];PERIODS.forEach(function(p){p.events.forEach(function(e){ALL_EV.push({y:e[0],disp:e[3]||null,t:e[1],d:e[2],p:p})})});
   ALL_EV.sort(function(a,b){return a.y-b.y});
  }
 }
 if(window.BATTLES){
  NEW_BAT.forEach(function(b){
   if(BATTLES.some(function(x){return x.name===b[1]}))return;
   BATTLES.push({id:b[0],name:b[1],year:b[2],place:b[3],terrain:b[4],sides:b[5],color:b[6],summary:b[7],result:b[8],lesson:b[9],phases:phases(b[10],b[7])});
  });
  BATTLES.sort(function(a,b){return a.year-b.year});
 }
 var bh=document.querySelector('#view-battles .sec-head p');
 if(bh&&window.BATTLES)bh.textContent=bh.textContent.replace(/^\d+ trận/,BATTLES.length+' trận');
 var st=document.querySelector('#stats');
 if(st){
  if(typeof ALL_EV!=="undefined")st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> sự kiện/,'<b>'+ALL_EV.length+'</b> sự kiện');
  if(window.BATTLES)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> trận đánh/,'<b>'+BATTLES.length+'</b> trận đánh');
 }
 if(typeof renderPeriods==='function')try{renderPeriods()}catch(e){}
 if(typeof renderBattles==='function')try{renderBattles()}catch(e){}
 if(typeof renderAllEvents==='function')try{renderAllEvents()}catch(e){}
}catch(e){}

/* ---- Tiếp tục đọc / nghe ---- */
var RKEY='lsv_resume97';
function saveResume(r){
 try{localStorage.setItem(RKEY,JSON.stringify(r))}catch(e){}
 renderResumeBtn();
}
function getResume(){try{return JSON.parse(localStorage.getItem(RKEY)||'null')}catch(e){return null}}
function renderResumeBtn(){
 var main=document.querySelector('main.wrap');if(!main)return;
 var r=getResume(),btn=document.getElementById('resume97Btn');
 if(!r||!r.label){if(btn)btn.remove();return}
 if(!btn){
  btn=document.createElement('button');btn.id='resume97Btn';btn.type='button';btn.className='pbtn main';
  btn.style.cssText='display:block;width:100%;margin:10px 0;padding:12px;border-radius:14px;text-align:left';
  main.insertBefore(btn,main.firstChild);
  btn.addEventListener('click',goResume);
 }
 btn.textContent='▶ Tiếp tục đọc / nghe: '+r.label;
}
function openCardByTitle(listSel,title){
 var cards=document.querySelectorAll(listSel+' .v52-card');
 for(var i=0;i<cards.length;i++){
  var s=cards[i].querySelector('summary b');
  if(s&&s.textContent.trim()===title){cards[i].open=true;cards[i].scrollIntoView({behavior:'smooth',block:'start'});return true}
 }
 return false;
}
function goResume(){
 var r=getResume();if(!r)return;
 try{
  if(r.kind==='period'&&window.PERIODS){
   var i=PERIODS.findIndex(function(p){return p.id===r.key});if(i>=0&&typeof openPeriod==='function')openPeriod(i);
  }else if(r.kind==='event'&&window.PERIODS){
   var j=PERIODS.findIndex(function(p){return p.id===r.key});
   if(j>=0&&typeof openPeriod==='function'){openPeriod(j);setTimeout(function(){
    var ds=document.querySelectorAll('#periodReader .ev-det');
    for(var k=0;k<ds.length;k++){var b=ds[k].querySelector('summary b');
     if(b&&b.textContent.trim()===r.title){ds[k].open=true;ds[k].scrollIntoView({behavior:'smooth',block:'start'});break}}
   },80)}
  }else if(r.kind==='battle'&&window.BATTLES){
   var bi=BATTLES.findIndex(function(b){return b.name===r.key});
   if(bi>=0&&typeof openBattle==='function')openBattle(bi);
  }else if(r.kind==='figure'){
   if(typeof openFigure==='function')openFigure(r.key);
  }else if(r.kind==='story'||r.kind==='ruler'){
   if(typeof showView==='function')showView(r.kind==='story'?'stories52':'rulers52');
   var done=function(){openCardByTitle(r.kind==='story'?'#story52List':'#ruler52List',r.title)};
   if(window.__V52_ENSURE)window.__V52_ENSURE().then(function(){setTimeout(done,80)}).catch(function(){});
   else setTimeout(done,400);
  }
 }catch(e){}
}
try{
 if(typeof openPeriod==='function'){var _op97=openPeriod;openPeriod=function(i){var r=_op97(i);var p=window.PERIODS&&PERIODS[i];if(p)saveResume({kind:'period',key:p.id,label:p.name});return r}}
 if(typeof openBattle==='function'){var _ob97=openBattle;openBattle=function(i){var r=_ob97(i);var b=window.BATTLES&&BATTLES[i];if(b)saveResume({kind:'battle',key:b.name,label:b.name});return r}}
 if(typeof openFigure==='function'){var _of97=openFigure;openFigure=function(name){var r=_of97(name);saveResume({kind:'figure',key:name,label:name});return r}}
 document.addEventListener('toggle',function(ev){
  var d=ev.target;if(!d||!d.open||!d.classList)return;
  if(d.classList.contains('ev-det')&&!d.classList.contains('v52-card')){
   var box=d.querySelector('.ev-art[data-lazy-ev]'),b=d.querySelector('summary b');
   if(box&&b){var pid=box.dataset.lazyEv.split('|')[0];
    saveResume({kind:'event',key:pid,title:b.textContent.trim(),label:b.textContent.trim()});}
  }else if(d.classList.contains('v52-card')){
   var inStory=!!d.closest('#story52List'),t=d.querySelector('summary b');
   if(t)saveResume({kind:inStory?'story':'ruler',title:t.textContent.trim(),label:t.textContent.trim()});
  }
 },true);
 renderResumeBtn();
}catch(e){}

/* ---- Ôn tập từ mục đã đánh dấu ---- */
function lsJson(k,def){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?def:v}catch(e){return def}}
function markedQuestions(){
 var bm=lsJson('lsv26_bookmarks',{period:[],battle:[],figure:[]});
 var read=lsJson('lsv26_read',[]);
 var qs=[];
 function opts(correct,pool){
  var o=[correct];pool.forEach(function(x){if(o.length<4&&x!==correct&&o.indexOf(x)<0)o.push(x)});
  var rot=correct.length%Math.max(1,o.length);
  o=o.slice(rot).concat(o.slice(0,rot));
  return {o:o,a:o.indexOf(correct)};
 }
 var pids=(bm.period||[]).slice();
 if(!pids.length)pids=read.slice();
 pids.forEach(function(id){
  var p=window.PERIODS&&PERIODS.find(function(x){return x.id===id});if(!p)return;
  var pool=PERIODS.map(function(x){return x.era}).filter(function(x,i,a){return a.indexOf(x)===i});
  var r=opts(p.era,pool);
  qs.push({q:'Thời kỳ “'+p.name+'” thuộc giai đoạn nào?',o:r.o,a:r.a,x:p.name+' ('+p.years+') thuộc giai đoạn '+p.era+'.'});
 });
 (bm.battle||[]).forEach(function(id){
  var b=window.BATTLES&&BATTLES.find(function(x){return (x.id||x.name)===id});if(!b)return;
  var pool=BATTLES.map(function(x){return String(x.year)});
  var r=opts(String(b.year),pool);
  qs.push({q:'Trận “'+b.name+'” diễn ra năm nào?',o:r.o,a:r.a,x:b.name+' diễn ra năm '+b.year+' tại '+b.place+'.'});
 });
 (bm.figure||[]).forEach(function(name){
  var f=window.FIGURES&&FIGURES.find(function(x){return x.name===name});if(!f||f._p==null||!window.PERIODS)return;
  var p=PERIODS[f._p];if(!p)return;
  var r=opts(p.name,PERIODS.map(function(x){return x.name}));
  qs.push({q:'Nhân vật “'+name+'” gắn với thời kỳ nào?',o:r.o,a:r.a,x:name+' gắn với thời kỳ '+p.name+'.'});
 });
 return qs.slice(0,10);
}
try{
 var qv=document.querySelector('#view-quiz');
 if(qv&&!document.getElementById('markedQuiz97')){
  var wrap=document.createElement('div');wrap.id='markedQuiz97';
  wrap.innerHTML='<p style="margin:12px 0 6px"><button type="button" class="pbtn" id="markedQuizBtn97">🎯 Ôn tập từ mục đã đánh dấu</button></p><div id="markedQuizBox97"></div>';
  qv.appendChild(wrap);
  document.getElementById('markedQuizBtn97').addEventListener('click',function(){
   var box=document.getElementById('markedQuizBox97'),qs=markedQuestions();
   if(!qs.length){box.innerHTML='<p>Chưa có mục đánh dấu hoặc thời kỳ đã đọc. Mở một thời kỳ, trận đánh hay nhân vật rồi đánh dấu ⭐, quay lại đây ôn tập nhé.</p>';return}
   var i=0,score=0;
   function draw(){
    if(i>=qs.length){box.innerHTML='<p><b>Xong ôn tập: đúng '+score+'/'+qs.length+'.</b></p>';return}
    var q=qs[i];
    box.innerHTML='<p><b>Câu '+(i+1)+'/'+qs.length+':</b> '+esc(q.q)+'</p>'+q.o.map(function(o,j){
     return '<p style="margin:6px 0"><button type="button" class="pbtn" data-mq="'+j+'">'+esc(o)+'</button></p>'}).join('')+'<p id="mqFb97"></p>';
    box.querySelectorAll('[data-mq]').forEach(function(btn){
     btn.addEventListener('click',function(){
      var ok=+btn.dataset.mq===q.a;if(ok)score++;
      document.getElementById('mqFb97').innerHTML=(ok?'✅ Đúng. ':'❌ Chưa đúng. ')+esc(q.x)+' <button type="button" class="pbtn" id="mqNext97">Câu tiếp →</button>';
      document.getElementById('mqNext97').addEventListener('click',function(){i++;draw()});
     });
    });
   }
   draw();
  });
 }
}catch(e){}
window.__V97={cache:'lich-su-viet-nam-v97',events:(typeof ALL_EV!=="undefined"?ALL_EV.length:0),battles:window.BATTLES?BATTLES.length:0};
})();

/* ===== v98-upgrade.js ===== */
/* v98: nguon tap 10, tap 11, Phu Day, Giap Dien Bien Phu 1964 */
(function(){
"use strict";
var NEW=[
{tag:"off",tagName:"Quốc sử chính thống",name:"Lịch Sử Việt Nam tập 10 — 1945–1950 (Đinh Thị Thu Cúc chủ biên)",meta:"Thư viện tỉnh Quảng Ngãi, bản đọc trực tuyến 625 trang; mức đọc: bìa, lời nói đầu, mẫu giữa sách, mục lục cuối — chưa đọc trọn ★",desc:"Tập 10 bao quát chặng đầu kháng chiến chống Pháp 1945–1950: dựng chính quyền, ngoại giao 1946, toàn quốc kháng chiến, Việt Bắc 1947 tới Biên Giới 1950. App dùng khung giai đoạn và mục lục của tập này để bổ sung bài Kháng chiến chống Pháp, viết lại lời gốc; chi tiết từng chương chưa đọc trọn nên số liệu cụ thể vẫn ghi ★, không gán điều chưa đọc cho sách."},
{tag:"off",tagName:"Quốc sử chính thống",name:"Lịch Sử Việt Nam tập 11 — 1951–1954 (Nguyễn Văn Nhật chủ biên)",meta:"Thư viện tỉnh Quảng Ngãi, PDF 498 trang; mức đọc: mục lục đầy đủ — chưa đọc trọn từng chương ★",desc:"Tập 11 bao quát chặng cuối kháng chiến chống Pháp 1951–1954: Đại hội Đảng lần thứ hai, Hòa Bình, Tây Bắc, kế hoạch Navarre, Điện Biên Phủ và Genève. App dùng mục lục và khung giai đoạn để bổ sung bài Kháng chiến chống Pháp bằng lời gốc; nội dung chi tiết từng chương còn chờ đọc trọn ★."},
{tag:"non",tagName:"Dã sử & tín ngưỡng",name:"Sự tích Thánh Mẫu Liễu Hạnh Phủ Dầy",meta:"phuday.com, đọc toàn văn trang sự tích; dã sử, niên đại ba lần giáng không thống nhất ★",desc:"Trang Phủ Dầy kể lần giáng thứ hai họ Trần ở An Thái, Vân Cát, kết duyên Trần Đào Lang; lần giáng thứ ba họ Lê ở Tây Mỗ, Nga Sơn; đền phủ và lễ hội tháng Ba, chính hội 3-3 âm lịch. App ghi rõ đây là lớp dã sử, truyền thuyết tín ngưỡng Mẫu, không phải niên biểu đã kiểm chứng; thần tích gốc từng đền còn thiếu ★."},
{tag:"off",tagName:"Hồi ký & quân sử",name:"Điện Biên Phủ — Võ Nguyên Giáp (bản tiếng Anh 1964)",meta:"Dien Bien Phu, Third Edition revised and enlarged, Foreign Languages Publishing House, Hanoi 1964; PDF 276 trang Linh gửi, OCR còn lỗi; mức đọc: bìa, mục lục, lời tựa, thư Hồ Chí Minh, mẫu chương I–VI và phụ lục — chưa đọc trọn ★",desc:"Tổng tư lệnh Võ Nguyên Giáp tự kể và phân tích chiến dịch: tình hình hè 1953, kế hoạch Navarre, phương hướng đông xuân 1953–1954, diễn biến ba đợt tấn công và ý nghĩa thắng lợi, kèm phụ lục mệnh lệnh, thư, điện. Đây là nguồn phía chỉ huy kháng chiến, rất quý về ý đồ và quyết tâm, nhưng số liệu thương vong, tù binh cần đối chiếu nguồn Pháp và nghiên cứu sau này ★. App viết lại lời gốc, không chép nguyên văn, không dịch trích dài."}
];
try{
 if(typeof LIBRARY!=="undefined"){
  NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});
  var st=document.querySelector('#stats');
  if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');
  if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}
 }
}catch(e){}
window.__V98={cache:'lich-su-viet-nam-v98',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

/* ===== v99-upgrade.js ===== */
/* v99: Coughlin Vietnam In China's Shadow 1967, Bernard Fall Hell in a Very Small Place */
(function(){
"use strict";
var NEW=[
{tag:"non",tagName:"Nghiên cứu nước ngoài",name:"Vietnam: In China's Shadow — M. Coughlin (1967)",meta:"Bản Scribd Linh gửi; mức đọc: trang 240–249, đọc hết 11 trang được giao — phần còn lại chưa đọc ★",desc:"Góc nhìn cổ điển đặt Việt Nam trong cái bóng dài của Trung Hoa qua ba lớp: Bắc thuộc cai trị trực tiếp, độc lập triều cống vay mượn thể chế Nho giáo, và cận hiện đại bị chi phối bởi cường quốc bên ngoài. App dùng khung này để bổ sung bài Bắc thuộc, họ Khúc tự chủ và thuộc Minh, đồng thời đối chiếu nghiên cứu mới nhấn mạnh vai trò chủ động của hào trưởng, làng xã và thương mại biển bản địa. Viết lại lời gốc; chi tiết ngoài 11 trang đã đọc còn chờ đối chiếu ★."},
{tag:"non",tagName:"Nghiên cứu nước ngoài",name:"Hell in a Very Small Place: The Siege of Dien Bien Phu — Bernard B. Fall",meta:"Bản Scribd 463 trang Linh gửi; mức đọc: cấu trúc và mục lục — chưa đọc trọn từng chương ★",desc:"Fall kể Điện Biên Phủ từ phía Pháp: tập đoàn cứ điểm trong thung lũng, tin vào pháo binh và tiếp tế hàng không, rồi bị vây hãm khi sân bay bị pháo kích và vòng núi thuộc về đối phương. Đặt cạnh hồi ký Võ Nguyên Giáp để đối chiếu hai phía. Số quân, thương vong, tù binh và tiếp tế trong sách là ước tính phía Pháp, ghi rõ ước tính và còn lệch nguồn ★. App viết lại lời gốc, không chép nguyên văn."}
];
try{
 if(typeof LIBRARY!=="undefined"){
  NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});
  var st=document.querySelector('#stats');
  if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');
  if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}
 }
}catch(e){}
window.__V99={cache:'lich-su-viet-nam-v99',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

/* ===== v100-upgrade.js ===== */
/* v100: 8 Scribd Linh gui, muc doc muc luc/cau truc, viet loi goc */
(function(){
"use strict";
var NEW=[
{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Seven Firefights in Vietnam", "meta": "Bản Scribd 173 trang Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn từng trận ★", "desc": "Tuyển tập quân sử phía Mỹ kể bảy trận giao tranh cấp nhỏ trong chiến tranh Việt Nam. Giá trị của dạng sách này nằm ở cấp độ rất thấp của chiến tranh: một đại đội, một ngọn đồi, một con đường, nơi quyết định của sĩ quan cấp cơ sở và phản ứng của đối phương hiện rõ hơn trong các bản tổng kết chiến lược. App dùng sách như góc nhìn phía Mỹ để đối chiếu trận Vạn Tường và các trận đánh bộ binh khác, viết lại lời gốc; diễn biến, quân số và thương vong từng trận chưa đọc trọn nên ghi ★, không dùng làm con số chốt."},
{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "The 33rd Regiment, North Vietnamese Army: Their History 1965–1989 — Bình Ba 1969 và Núi Lệ 1971", "meta": "Bản Scribd 189 trang Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Lịch sử một trung đoàn Quân đội nhân dân Việt Nam kéo dài từ 1965 tới 1989, với hai trận Bình Ba năm 1969 và Núi Lệ năm 1971 được nêu ngay trên bìa. Một đơn vị đi qua gần như trọn cuộc chiến và cả giai đoạn sau 1975 cho thấy chiến tranh không chỉ là các chiến dịch lớn, mà còn là sự bền bỉ, thay quân, học đánh và chịu đựng của từng trung đoàn. App dùng khung này bổ sung bài Việt Nam hóa chiến tranh bằng lời gốc; chi tiết Bình Ba, Núi Lệ và tổn thất hai phía còn chờ đọc trọn, đối chiếu nguồn Úc, Mỹ và Việt Nam ★."},
{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Last Year / The Navarre Plan — Bernard B. Fall", "meta": "Bản Scribd 9 trang Linh gửi; mức đọc: mục lục/cấu trúc bài ngắn — chưa đối chiếu toàn văn ★", "desc": "Bài ngắn của Bernard Fall về năm cuối của chiến tranh Đông Dương và kế hoạch Navarre. Fall là người quan sát Pháp – Mỹ hiếm hoi đi thực địa nhiều và viết sớm về sự sụp đổ của thế trận Pháp. Đặt bài này cạnh Hell in a Very Small Place và hồi ký Võ Nguyên Giáp giúp thấy cùng một kế hoạch từ ba góc: người thiết kế ở Paris và Sài Gòn, người chứng kiến phía Pháp, và người chỉ huy phía kháng chiến phá vỡ nó. App viết lại lời gốc; luận điểm chi tiết từng đoạn còn chờ đọc trọn ★."},
{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vietnam Studies: War in the Northern Provinces, 1966–1968", "meta": "Bản Scribd 123 trang Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Quân sử chính thức phía Mỹ về chiến tranh ở các tỉnh phía Bắc miền Nam giai đoạn 1966–1968, vùng Quảng Trị, Thừa Thiên và Huế. Đây là khu vực Mỹ và quân Sài Gòn phải giữ hành lang ven biển, bảo vệ Huế, Đà Nẵng và ngăn lực lượng từ miền Bắc thâm nhập qua giới tuyến. Sách cho góc nhìn bộ chỉ huy Mỹ về địa hình, tiếp tế và áp lực Tết Mậu Thân; app đối chiếu với sử liệu Việt Nam, viết lại lời gốc, số liệu thương vong và đánh giá thắng thua ghi rõ phía nguồn, còn lệch ★."},
{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "The Battle to Save Saigon", "meta": "Bản Scribd 262 trang Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách kể trận đánh giữ Sài Gòn, gắn với cú sốc Tổng tiến công Tết Mậu Thân 1968 khi chiến tranh tràn vào thủ đô miền Nam. Giá trị đối chiếu nằm ở phía Mỹ và Sài Gòn: bất ngờ, rối loạn chỉ huy những giờ đầu, rồi phản công giành lại từng khu phố. Đặt cạnh bài Tổng tiến công Tết Mậu Thân trong app, người đọc thấy cùng một biến cố vừa là thắng lợi chính trị, tâm lý của phía tiến công, vừa là trận thủ đô được giữ lại về quân sự. App viết lại lời gốc; chi tiết từng quận, thương vong dân thường còn chờ đọc trọn và đối chiếu ★."},
{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "The Vietnam War — DK", "meta": "Bản Scribd 73 trang Linh gửi; mức đọc: mục lục/cấu trúc sách tranh — chưa đọc trọn ★", "desc": "Sách tranh phổ thông của DK tóm lược chiến tranh Việt Nam bằng hình ảnh, bản đồ và dòng thời gian. Dạng sách này không thay nghiên cứu chuyên sâu, nhưng hữu ích để kiểm tra cách độc giả phương Tây phổ thông được kể câu chuyện: nguyên nhân can thiệp, leo thang, Tết Mậu Thân, Việt Nam hóa và kết thúc 1975. App chỉ dùng như góc nhìn phổ thông đối chiếu, viết lại lời gốc, không lấy chú thích ảnh làm chứng cứ duy nhất; chi tiết còn chờ đọc trọn ★."},
{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "The Illustrated History of the Vietnam War: Personal Firepower", "meta": "Bản Scribd 160 trang Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách tranh về hỏa lực cá nhân trong chiến tranh Việt Nam: súng bộ binh, súng máy, súng phóng lựu và trang bị của người lính hai phía. Nhìn chiến tranh qua vũ khí cầm tay giúp hiểu vì sao giao tranh cự ly gần trong rừng, làng mạc và đô thị lại khốc liệt đến vậy, và vì sao hỏa lực mạnh không tự nó quyết định thắng thua trước đối phương phân tán, bám dân và chọn thời điểm đánh. App dùng khung này bổ sung bài Mỹ đổ quân bằng lời gốc; thông số từng loại vũ khí chưa đọc trọn nên không trích số ★."},
{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Small Unit Action in Vietnam, Summer 1966", "meta": "Bản Scribd 143 trang Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Quân sử phía Mỹ về hành động của đơn vị nhỏ trong mùa hè 1966, khi quân Mỹ vừa đổ bộ ồ ạt và bắt đầu các cuộc hành quân tìm diệt ở miền Trung. Cấp độ tiểu đoàn, đại đội cho thấy khoảng cách giữa kế hoạch trên bản đồ và thực tế rừng núi, làng mạc, phục kích và liên lạc đứt quãng. App dùng sách đối chiếu trận Vạn Tường và giai đoạn Mỹ đưa quân chiến đấu, viết lại lời gốc; diễn biến và thương vong từng trận còn chờ đọc trọn ★."}
];
try{
 if(typeof LIBRARY!=="undefined"){
  NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});
  var st=document.querySelector('#stats');
  if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');
  if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}
 }
}catch(e){}
window.__V100={cache:'lich-su-viet-nam-v100',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

/* ===== v101-upgrade.js ===== */
/* v101: 22 Scribd Linh gui, muc doc muc luc/cau truc, viet loi goc; Vietnam Oct 1990 chua xac minh khong dung */
(function(){
"use strict";
var NEW=[{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "U.S. Marines in Vietnam: High Mobility and Standown, 1969", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Quân sử Thủy quân lục chiến Mỹ về năm 1969, khi lực lượng này vừa cơ động cao ở vùng duyên hải miền Trung vừa bắt đầu rút quân theo Việt Nam hóa. Giá trị đối chiếu nằm ở bước ngoặt: Mỹ không còn tăng quân vô hạn, mà chuyển gánh nặng chiến đấu sang quân Sài Gòn trong khi vẫn giữ hỏa lực, trực thăng và tiếp tế. App dùng khung này bổ sung bài Việt Nam hóa chiến tranh bằng lời gốc; diễn biến từng chiến dịch, quân số rút và thương vong chưa đọc trọn nên ghi ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vietnam Tracks: Armor in Battle, 1945–75", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách tranh chuyên về xe bọc thép và tăng trong chiến tranh Việt Nam từ 1945 tới 1975. Nhìn chiến tranh qua thiết giáp giúp thấy giới hạn của sức mạnh cơ giới trước địa hình rừng núi, đường sá yếu, mìn và vũ khí chống tăng, đồng thời thấy vai trò quyết định của tăng trong các chiến dịch cuối, nhất là 1975. App viết lại lời gốc, dùng đối chiếu Chiến dịch Tây Nguyên và Sài Gòn thất thủ; thông số từng loại xe, số lượng từng trận chưa đọc trọn nên không trích số ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "AA52 — Vietnam War, Vol. 1", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Ấn phẩm tranh về chiến tranh Việt Nam, tập đầu, thuộc dạng sách minh họa quân sự phổ thông phương Tây. Dạng sách này hữu ích để kiểm tra cách câu chuyện chiến tranh được kể cho độc giả đại chúng: hình ảnh, chú thích ngắn, mốc sự kiện lớn. App chỉ dùng như góc nhìn phổ thông đối chiếu, không lấy chú thích ảnh làm chứng cứ duy nhất, viết lại lời gốc; nội dung chi tiết từng chương chưa đọc trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vietnam Combat Operations, 1966", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tài liệu quân sử phía Mỹ về các hoạt động tác chiến năm 1966, năm quân Mỹ chuyển từ đổ bộ sang hành quân tìm diệt quy mô lớn. Năm 1966 là phép thử đầu tiên của chiến lược dùng hỏa lực, trực thăng và bộ binh cơ động để ép đối phương ra đánh lớn, trong khi phía giải phóng phân tán, bám dân và chọn thời điểm. App dùng khung này bổ sung bài Mỹ đổ quân bằng lời gốc; kết quả, thương vong từng cuộc hành quân ghi rõ phía nguồn và còn lệch ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vietnam Studies: Mounted Combat in Vietnam", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Quân sử chính thức phía Mỹ về tác chiến cơ giới, thiết giáp trong chiến tranh Việt Nam. Sách cho thấy bộ chỉ huy Mỹ tự đánh giá vai trò của xe bọc thép chở quân, tăng và kỵ binh thiết giáp trên địa hình mà họ ban đầu cho là không hợp cơ giới. Đối chiếu với sử liệu Việt Nam về chống tăng, mìn và phục kích đường bộ mới thấy đủ hai mặt. App viết lại lời gốc; số liệu tổn thất thiết giáp từng phía chưa đọc trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vietnam Studies: Field Artillery, 1954–1973", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Quân sử chính thức phía Mỹ về pháo binh dã chiến từ 1954 tới 1973. Pháo binh là xương sống hỏa lực của quân Mỹ và quân Sài Gòn: căn cứ hỏa lực, pháo tự hành, trực thăng vận chuyển pháo lên điểm cao. Nhưng pháo mạnh cũng kéo theo tiếp tế đạn khổng lồ và lộ vị trí trước pháo, cối đối phương. App dùng khung này bổ sung bài Mỹ đổ quân, ném bom miền Bắc bằng lời gốc; số khẩu pháo, lượng đạn từng chiến dịch chưa đọc trọn nên không trích số ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 1 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 1 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 2 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 2 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 3 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 3 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 4 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 4 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 5 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 5 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 6 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 6 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 7 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 7 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Hùng Vương Dựng Nước, tập 1", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập đầu của bộ nghiên cứu Hùng Vương dựng nước, gắn với chương trình khảo cổ và sử học về thời dựng nước. Đây là nguồn then chốt cho thời kỳ Văn Lang: từ di chỉ, mộ táng, trống đồng tới truyền thuyết vua Hùng, bộ sách cố gắng nối bằng chứng vật chất với ký ức dân tộc. App dùng khung này bổ sung bài Vua Hùng dựng nước Văn Lang và chương trình nghiên cứu Hùng Vương, viết lại lời gốc, tách rõ khảo cổ, truyền thuyết và suy luận; kết luận niên đại từng di chỉ chưa đọc trọn ★."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Hùng Vương Dựng Nước, tập 4", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập bốn của bộ Hùng Vương dựng nước Linh gửi, bổ sung cùng tập 1 cho thời kỳ dựng nước. Đọc bộ này cần giữ hai lớp riêng: lớp bằng chứng khảo cổ đo đếm được và lớp truyền thống ghi chép về mười tám đời vua Hùng hình thành muộn hơn nhiều. App viết lại lời gốc, dùng đối chiếu tín ngưỡng Hùng Vương và Văn Lang trong ước đoán niên đại hiện đại; phần tập 2, tập 3 chưa có trong tay nên bộ sách còn thiếu ★."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Thời Đại Hùng Vương", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách về thời đại Hùng Vương Linh gửi, cùng mạch với bộ Hùng Vương Dựng Nước. Giá trị của nó là đặt vua Hùng vào bối cảnh Đông Sơn, đồng bằng sông Hồng và các cộng đồng Lạc Việt, thay vì kể như huyền thoại đứng riêng. App dùng đối chiếu bài Văn hóa Đông Sơn rực rỡ và Trống đồng Ngọc Lũ, viết lại lời gốc; luận điểm và niên đại cụ thể của sách chưa đọc trọn ★."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Khảo Cổ Học Việt Nam, tập I: Thời Đại Đá — Hà Văn Tấn chủ biên", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập đầu bộ Khảo cổ học Việt Nam về thời đại đá, do Hà Văn Tấn chủ biên. Đây là nền móng cho phần tiền sử trong app: người tối cổ, văn hóa Sơn Vi, Hòa Bình, Bắc Sơn và bước chuyển sang nông nghiệp. Khảo cổ đá cho bằng chứng cứng về cư trú, công cụ và môi trường, nhưng không tự nó kể được ngôn ngữ hay tộc người. App viết lại lời gốc, bổ sung bài Văn hóa Sơn Vi – Hòa Bình; niên đại từng di chỉ chưa tra trọn ★."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Khảo Cổ Học Việt Nam, tập II: Thời Đại Kim Khí — Hà Văn Tấn chủ biên", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập hai bộ Khảo cổ học Việt Nam về thời đại kim khí: Phùng Nguyên, Đồng Đậu, Gò Mun, Đông Sơn và bước vào đồ sắt. Đây là cầu nối vật chất giữa tiền sử và thời dựng nước, nơi trống đồng, mộ thuyền và nghề đúc đồng chuyên nghiệp xuất hiện. App dùng khung này bổ sung bài Văn hóa Phùng Nguyên và Đông Sơn, viết lại lời gốc; phân kỳ và niên đại tuyệt đối từng văn hóa còn tranh luận, chưa đọc trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Lịch Sử Vương Quốc Champa — Lương Ninh (ĐHQGHN, 2004)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Nghiên cứu của Lương Ninh về vương quốc Champa, nguồn quan trọng để app không kể miền Trung như khoảng trống chờ Đại Việt mở cõi. Champa là một nhà nước biển, thương mại và đền tháp Hindu giáo có lịch sử dài, quan hệ vừa chiến tranh vừa giao thương với Đại Việt, Khmer và thế giới biển Đông Nam Á. App dùng khung này bổ sung bài Lý Thánh Tông đánh Chiêm Thành và Khu Liên lập nước Lâm Ấp, viết lại lời gốc; chi tiết từng triều vua Champa chưa đọc trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vương Quốc Chiêm Thành — Georges Maspero (lược biên)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Công trình cổ điển của Maspero về vương quốc Chiêm Thành, bản lược biên Linh gửi. Maspero đặt nền cho nghiên cứu Champa hiện đại bằng bia ký, sử liệu Trung Hoa và di tích, nhưng viết từ đầu thế kỷ XX nên nhiều niên đại, phiên âm và kết luận đã được nghiên cứu sau sửa lại. App dùng như góc nhìn cổ điển đối chiếu Lương Ninh, viết lại lời gốc; bản lược biên thiếu gì so với nguyên tác chưa xác minh ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Ô Châu Cận Lục — Dương Văn An", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Địa chí thế kỷ XVI của Dương Văn An về vùng Ô Châu, tức Thuận Hóa, Quảng Nam ngày nay. Đây là nguồn quý hiếm ghi địa lý, sản vật, phong tục và con người vùng đất mới phía nam đèo Ngang ngay trước và quanh thời Nguyễn Hoàng vào Thuận Hóa. Đọc Ô Châu cận lục giúp thấy Đàng Trong hình thành trên nền đất Champa cũ, di dân Việt và thương cảng biển, không phải vùng đất trống. App viết lại lời gốc, bổ sung bài Nguyễn Hoàng vào Thuận Hóa; từng mục địa danh, sản vật chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Một Số Trận Quyết Chiến Trong Lịch Sử Dân Tộc", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách tổng hợp các trận quyết chiến trong lịch sử dân tộc Linh gửi, cùng mạch với bản đồ chiến trường của app. Dạng sách này hữu ích để kiểm tra cách các trận đánh lớn được chọn, kể và rút bài học: địa hình, thế trận, chỉ huy và hậu quả chính trị. App dùng đối chiếu các trận Bạch Đằng, Chi Lăng – Xương Giang, Ngọc Hồi – Đống Đa, viết lại lời gốc; danh sách trận và số liệu từng trận trong sách chưa đọc trọn, còn lệch nguồn ★."}];
try{
 if(typeof LIBRARY!=="undefined"){
  NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});
  var st=document.querySelector('#stats');
  if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');
  if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}
 }
}catch(e){}
window.__V101={cache:'lich-su-viet-nam-v101',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

/* ===== v102-upgrade.js ===== */
/* v102: 17 Scribd + Dai Viet Su Luoc + Su Ky + Trieu Da PDF, muc doc muc luc/mau, viet loi goc */
(function(){
"use strict";
var NEW=[{"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Các Nền Văn Hóa Cổ Việt Nam — Hoàng Xuân Chinh", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tổng quan các nền văn hóa cổ trên đất Việt Nam, từ tiền sử tới kim khí. Giá trị là nhìn văn hóa như một chuỗi dài cư trú, nông nghiệp, thủ công và giao lưu, không cắt rời từng di chỉ. App dùng đối chiếu Đông Sơn và tiền sử, viết lời gốc; phân kỳ, niên đại từng nền văn hóa chưa tra trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Triều Đại Quang Trung Dưới Mắt Các Nhà Truyền Giáo Phương Tây — Đặng Phương Nghi", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Góc nhìn truyền giáo phương Tây về triều Quang Trung: nguồn ngoài triều đình, gần gũi dân chúng và thương cảng, nhưng mang thiên kiến tôn giáo, chính trị của người ghi. Đối chiếu quốc sử mới thấy Tây Sơn vừa là nhà nước cải cách, vừa bị nhìn qua lăng kính truyền giáo. App viết lời gốc; từng thư, báo cáo chưa tra trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tứ Bình Thực Lục Thời Chúa Trịnh — Đinh Khắc Thuần", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Thực lục thời chúa Trịnh là nguồn triều đình Đàng Ngoài, quý cho chính trị, quân sự, thuế khóa và đời sống kinh thành thế kỷ XVII–XVIII. Đọc thực lục phải nhớ sử quan ghi cho nhà chúa, điều bất lợi thường nhẹ đi. App dùng đối chiếu phân tranh Trịnh Nguyễn, viết lời gốc; từng năm, từng việc chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Việt Nam Nhân Vật Chí — Vựng Biên Thái Văn Kiểm, Hồ Đắc Hàm", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách nhân vật chí tập hợp tiểu sử các nhân vật Việt Nam qua các thời. Dạng sách này tiện tra nhanh, nhưng dễ lặp lại giai thoại và đánh giá cũ nếu không đối chiếu chính sử, bia ký, nghiên cứu mới. App chỉ dùng làm đầu mối đối chiếu hồ sơ nhân vật, viết lời gốc; từng tiểu sử chưa kiểm chứng trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Vấn Đề An Dương Vương và Nước Âu Lạc — Đào Duy Anh (1957)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Chuyên khảo của Đào Duy Anh về An Dương Vương và Âu Lạc, một trong những tranh luận nền tảng của sử học Việt Nam: Thục Phán từ đâu tới, Âu Lạc gồm những vùng nào, Cổ Loa thuộc giai đoạn nào. App dùng đối chiếu bài An Dương Vương lập Âu Lạc, tách truyền thuyết Mỵ Châu, Trọng Thủy khỏi khảo cổ Cổ Loa; luận điểm chi tiết chưa đọc trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Vương Quốc Phù Nam — Lương Ninh", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Nghiên cứu của Lương Ninh về Phù Nam, vương quốc cổ ở hạ lưu Mê Kông gắn với Óc Eo, thương mại biển và Ấn Độ hóa. Phù Nam nhắc rằng Nam Bộ có lịch sử nhà nước, cảng thị rất sớm, trước nhiều thế kỷ so với mở cõi của người Việt. App bổ sung bài Óc Eo, Phù Nam bằng lời gốc; biên giới, niên đại, tộc thuộc còn tranh luận ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Đông Dương Ngày Xưa và Ngày Nay — Henri Cucherousset (1926)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách Pháp thời thuộc địa nhìn Đông Dương xưa và nay, vừa có tư liệu địa lý, kinh tế, vừa mang giọng biện minh cho cai trị thực dân. Đọc loại sách này phải tách số liệu, quan sát khỏi kết luận tuyên truyền. App dùng đối chiếu Liên bang Đông Dương, viết lời gốc; từng chương chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Các Nhóm Cộng Đồng Người Hoa ở Việt Nam — Châu Hải (1992)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Nghiên cứu về các nhóm cộng đồng người Hoa ở Việt Nam: bang hội, thương nghiệp, tín ngưỡng, quan hệ với nhà nước qua các thời. Người Hoa là một phần lâu dài của đô thị, thương cảng Việt Nam, đồng thời là điểm nhạy cảm trong quan hệ Việt Trung hiện đại. App bổ sung bài khủng hoảng Hoa kiều bằng lời gốc; số liệu từng nhóm, từng địa phương chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Dấu Xưa Tản Mạn Lịch Sử Nhà Nguyễn — Mathilde Tuyết Trần", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tản mạn lịch sử nhà Nguyễn nhìn từ ký ức, tư liệu gia tộc và di sản triều Nguyễn. Dạng viết này giữ được chi tiết đời sống cung đình, nhân vật mà chính sử ít ghi, nhưng cần đối chiếu thực lục, châu bản để tránh hoài niệm. App dùng đối chiếu Gia Long, nhà Nguyễn, viết lời gốc; từng giai thoại chưa kiểm chứng ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Bước Mở Đầu Của Sự Thiết Lập Hệ Thống Thuộc Địa Pháp ở Việt Nam 1858–1897 — Nguyễn Xuân Thọ", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Nghiên cứu quá trình Pháp dựng hệ thống thuộc địa từ nổ súng Đà Nẵng 1858 tới cuối thế kỷ XIX: chiếm đất, hòa ước, bộ máy cai trị, thuế và đàn áp kháng chiến. Đây là khung để hiểu thuộc địa không đến trong một ngày mà bằng từng bước quân sự, pháp lý. App bổ sung bài Pháp nổ súng Đà Nẵng, Liên bang Đông Dương, viết lời gốc; số liệu từng giai đoạn chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Vua Gia Long và Người Pháp — Thụy Khuê (bản Scribd Linh gửi)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Nghiên cứu quan hệ Gia Long với người Pháp, từ Bá Đa Lộc, hiệp ước Versailles tới sĩ quan, kỹ thuật Pháp trong quân Nguyễn Ánh và sự dè dặt sau khi thống nhất. Quan hệ này không đơn giản là dựa Pháp hay chống Pháp, mà là tính toán sinh tồn của một thế lực đang tranh thiên hạ. App bổ sung bài Gia Long lập nhà Nguyễn, viết lời gốc; từng nhân vật Pháp chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Bách Việt — Nguyễn Cát Ngạc (1950)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách về Bách Việt, cộng đồng rộng lớn phía nam Ngũ Lãnh trước khi bị Tần, Hán sáp nhập từng phần. Hiểu Bách Việt giúp tránh nhìn Văn Lang, Âu Lạc như cô đảo: Lạc Việt là một phần của thế giới Việt tộc đa dạng ven biển, sông nước. App bổ sung bài Tần Thủy Hoàng đánh Bách Việt, viết lời gốc; phân loại các nhóm Việt và niên đại còn tranh luận ★."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Khảo Cổ Học Việt Nam, tập 3: Khảo Cổ Học Lịch Sử Việt Nam", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập ba bộ khảo cổ học Việt Nam về giai đoạn lịch sử, nối khảo cổ tiền sử, kim khí với thành quách, mộ táng, gốm sứ và đô thị các triều đại. Khảo cổ lịch sử kiểm chứng điều chính sử ghi bằng lớp đất, hiện vật. App dùng đối chiếu Đông Sơn, Cổ Loa, viết lời gốc; từng di tích chưa tra trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Anh Em Thù Địch — Nayan Chanda", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách của Nayan Chanda về quan hệ Việt Nam, Campuchia, Trung Quốc sau 1975, dẫn tới chiến tranh biên giới Tây Nam và phía Bắc. Góc nhìn nhà báo, học giả nước ngoài giúp đặt Việt Nam trong bàn cờ Đông Dương, đối chiếu sử liệu chính thống Việt Nam. App bổ sung bài Giải phóng Phnom Penh, viết lời gốc; từng cuộc phỏng vấn, số liệu chưa tra trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Ngự Chế Việt Sử Tổng Vịnh — triều Nguyễn", "meta": "Bản Scribd Linh gửi, văn bản Hán Nôm; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Thơ vịnh sử do vua Nguyễn ngự chế, tổng kết nhân vật, sự kiện lịch sử Việt Nam bằng thơ Hán Nôm. Đây là cách triều Nguyễn dạy lịch sử và khẳng định chính thống: chọn ai để khen, chê là một tuyên ngôn chính trị. App bổ sung bài In Ngự chế Việt sử tổng vịnh, viết lời gốc; bản Hán Nôm từng bài chưa dịch, tra trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Đại Nam Nhất Thống Chí, Lục Tỉnh Nam Việt, tập hạ — Nguyễn Tạo dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Địa chí triều Nguyễn về sáu tỉnh Nam Kỳ, ghi địa giới, sông núi, sản vật, phong tục, nhân vật. Nguồn này quý cho Nam Bộ thế kỷ XIX trước và quanh thời Pháp chiếm, đồng thời là cái nhìn của nhà nước Nguyễn về vùng đất mới. App dùng đối chiếu mở cõi, thuộc địa, viết lời gốc; từng tỉnh, từng mục chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Việt Sử Lược — Trần Quốc Vượng", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Việt Sử Lược của Trần Quốc Vượng là bản lược sử hiện đại, đặt lịch sử Việt Nam trong văn hóa, địa lý và giao lưu khu vực. Trần Quốc Vượng nổi tiếng với cách nhìn sử học gắn dân gian, khảo cổ, địa danh. App dùng như khung đối chiếu tổng thể, viết lời gốc; từng luận điểm chưa đọc trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Đại Việt Sử Lược — khuyết danh, Nguyễn Gia Tường dịch (PDF Linh gửi)", "meta": "PDF 112 trang Linh gửi; mức đọc: bìa, trang xuất bản, Quyển I mở đầu và mẫu — chưa đọc trọn ★", "desc": "Đại Việt Sử Lược, soạn giả khuyết danh thế kỷ XIV, Nguyễn Gia Tường dịch, là một trong những bộ quốc sử sớm nhất còn lại. Quyển I mở đầu bằng mười lăm bộ, Hùng Vương, An Dương Vương, nỏ thần, Mỵ Châu và nhà Triệu, cho thấy cách sử quan Trần nhìn nguồn gốc nước nhà. Đối chiếu khảo cổ và Sử Ký mới tách được truyền thống ghi chép khỏi sự kiện kiểm chứng được. App viết lời gốc, không chép bản dịch; các quyển sau chưa đọc trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Sử Ký — Tư Mã Thiên (PDF 520 trang Linh gửi)", "meta": "PDF 520 trang Linh gửi; mức đọc: lời giới thiệu, mở đầu và đối chiếu Nam Việt liệt truyện qua Hồ Bạch Thảo — chưa đọc trọn ★", "desc": "Sử Ký của Tư Mã Thiên là bộ sử nền tảng của Trung Hoa và là nguồn văn bản sớm nhất còn lại về Nam Việt, Triệu Đà, quan hệ Hán Việt. Đọc Sử Ký về phương nam phải nhớ đó là cái nhìn từ triều đình Hán: chính xác ở nhiều chi tiết ngoại giao, quân sự, nhưng gọi các cộng đồng Việt bằng ngôn ngữ đế quốc. App bổ sung bài Triệu Đà lập Nam Việt, viết lời gốc; toàn bộ 520 trang chưa đọc trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Triệu Đà và Nước Nam Việt — Hồ Bạch Thảo (PDF Linh gửi)", "meta": "PDF 10 trang Linh gửi; mức đọc: mở đầu, tranh luận Ngô Thì Sĩ và dịch Hán Thư mẫu — chưa đọc trọn ★", "desc": "Bài của Hồ Bạch Thảo tranh luận Nam Việt của Triệu Đà có phải tiền thân của Việt Nam hay không, đối chiếu Ngô Thì Sĩ phản đối trong Việt Sử Tiêu Án với Sử Ký quyển 113 và Hán Thư quyển 95. Đây là tranh luận chính thống kéo dài nhiều thế kỷ: Triệu Đà gốc Chân Định, đóng đô Phiên Ngung, nhưng dựng một nước độc lập ở phía nam Ngũ Lãnh gồm cả Giao Chỉ. App trình bày song song hai phía, viết lời gốc, không kết luận thay người đọc; phần cuối bài chưa đọc trọn ★."}];
try{if(typeof LIBRARY!=="undefined"){NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V102={cache:'lich-su-viet-nam-v102',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

/* ===== v103-upgrade.js ===== */
/* v103: Tam Quoc Chi Ngo Chi PDF Linh gui, muc doc gioi thieu + Si Tiep truyen + La Dai truyen + chu Trieu Au, viet loi goc */
(function(){
"use strict";
var NEW=[{"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Vài nét về trung tâm Phật giáo Luy Lâu (Bắc Ninh) — Nguyễn Văn Đoàn, Lê Văn Chiến", "meta": "PDF 12 trang Linh gửi (009.pdf), in trang 73–84, Museum Bulletin; mức đọc: đọc trọn bài — năm xuất bản không thấy trong file ★", "desc": "Bài nghiên cứu của hai tác giả Bảo tàng Lịch sử Quốc gia về thành cổ Luy Lâu ở Thanh Khương, Thuận Thành, Bắc Ninh, trị sở Giao Chỉ thời Bắc thuộc và trung tâm Phật giáo cổ xưa nhất Việt Nam. Bài nối thư tịch, huyền tích Khâu Đà La, Man Nương và Tứ Pháp với bằng chứng khảo cổ mới: khai quật 2012–2022, lá đề đồng mạ vàng, đầu ngói hoa sen, bia tháp xá lợi Nhân Thọ năm 601 là bảo vật quốc gia. Giá trị lớn nhất là cho thấy Phật giáo bén rễ ở Việt Nam bằng dung hợp với tín ngưỡng mây, mưa, sấm, sét của cư dân trồng lúa nước, sinh ra hệ thống 18 chùa Tứ Pháp quanh chùa Dâu. App bổ sung ba bài Luy Lâu, Phật giáo lan rộng và Sĩ Nhiếp bằng lời gốc, không chép nguyên văn; năm xuất bản của bài không thấy trong PDF ★."},{"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tam Quốc Chí, Ngô Chí — Trần Thọ (PDF 457 trang Linh gửi)", "meta": "PDF 457 trang Linh gửi; mức đọc: giới thiệu trang 2–4, Sĩ Tiếp truyện quyển 4 trang 123–127, Lã Đại truyện trang 346–348, chú thích Triệu Ẩu trang 408 — chưa đọc trọn 20 quyển ★", "desc": "Ngô Chí là phần viết về Đông Ngô trong Tam Quốc Chí của Trần Thọ, sử quan thế kỷ III, có Bùi Tùng Chi chú thích đời sau. Với lịch sử Việt Nam, đây là nguồn văn bản đương thời quý nhất về Giao Châu thời Tam Quốc: truyện Sĩ Nhiếp, bản dịch ghi Sĩ Tiếp, kể họ Sĩ giữ Giao Chỉ hơn bốn mươi năm; Lã Đại truyện kể nhà Ngô chia Giao Châu, Quảng Châu năm 226, giết anh em Sĩ Huy và sai sứ tới Phù Nam, Lâm Ấp. Đọc Ngô Chí phải nhớ đó là cái nhìn của triều đình Ngô: chính xác ở quan chế, niên đại, nhưng gọi dân bản địa bằng ngôn ngữ đế quốc và gần như im lặng về Bà Triệu, chỉ còn một chú thích về Triệu Ẩu. App bổ sung năm bài Bắc thuộc I bằng lời gốc, không chép bản dịch; mười chín quyển còn lại và phần chú Bùi Tùng Chi chưa đọc trọn ★."}];
try{
 if(typeof LIBRARY!=="undefined"){
  NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});
  var st=document.querySelector('#stats');
  if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');
  if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}
 }
}catch(e){}
window.__V103={cache:'lich-su-viet-nam-v103',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

/* ===== v104-upgrade.js ===== */
/* v104: mo rong ho so nhan vat/vua dot dau len 3000+ tu du lieu app, khong bia; them nguon Dao Duy Anh muc doc mau */
(function(){
"use strict";
var NEW=[{"tag":"uno","tagName":"Không chính thống / nghiên cứu & hồi ký","name":"Đất Nước Việt Nam Qua Các Đời — Đào Duy Anh","meta":"Bản Scribd Linh gửi, 500 trang, không mục lục; mức đọc: mẫu đầu/cuối, chương I Văn Lang trang 21–22, chương VI Tùy Đường trang 100 — chưa đọc trọn ★","desc":"Công trình của Đào Duy Anh nhìn đất nước và cương vực Việt Nam trong một hành trình dài qua các thời đại, mở đầu bằng Văn Lang rồi đi qua các giai đoạn sau, trong đó có chương về thời Tùy Đường. Giá trị với app là khung địa lý lịch sử: mỗi thời kỳ không chỉ có vua chúa và trận đánh, mà còn có đất đai, cư dân và quan hệ với các vùng quanh. App bổ sung bài Vua Hùng dựng nước Văn Lang bằng lời gốc ở mức đọc mẫu đã ghi; các chương còn lại chưa đọc trọn nên không gán luận điểm cụ thể ★."}];
try{if(typeof LIBRARY!=="undefined"){NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V104={cache:'lich-su-viet-nam-v104',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

;(function(){"use strict";window.__V105={cache:'lich-su-viet-nam-v105',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};})();

/* ===== v108: Dai Nam Thuc Luc 10 tap Thu Vien Hoa Sen, muc luc/outline chua doc tron ===== */
(function(){
"use strict";
var NEW=[{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 1 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Tiền biên 1558–1777 và Chính biên đệ nhất kỷ — Gia Long; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Phần Tiền biên bao quát các chúa Nguyễn từ Nguyễn Hoàng vào Thuận Hóa năm 1558 tới cuối thời chúa Nguyễn năm 1777; phần Chính biên đệ nhất kỷ ghi triều Gia Long. Đây là nguồn tra cứu chính cho Chúa Tiên, Chúa Sãi, Chúa Thượng, Chúa Hiền, Chúa Nghĩa, Chúa Minh, Chúa Ninh, Võ Vương và Gia Long. Quốc sử triều Nguyễn hệ thống niên đại tốt nhưng kể nguồn gốc họ Nguyễn và Tây Sơn theo lập trường triều đình. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."},{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 2 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Chính biên đệ nhị kỷ — Minh Mạng; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Phần nhị kỷ ghi triều Minh Mạng, nguồn tra cứu cho tổ chức nhà nước, chia tỉnh, khoa cử, luật lệ, bang giao, biển đảo, Champa, Chân Lạp và cấm đạo. Cần đối chiếu châu bản, tư liệu địa phương, Chăm, Khmer và giáo sĩ vì đây là tiếng nói của triều đình. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."},{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 3 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Chính biên đệ tam kỷ — Thiệu Trị; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Phần tam kỷ ghi triều Thiệu Trị 1841–1847, nguồn tra cứu cho giai đoạn chuyển giao sau Minh Mạng, trấn Tây Thành, Đà Nẵng năm 1847, khoa thi, văn hóa và tài chính. Triều ngắn nên càng cần đọc kỹ để không biến Thiệu Trị thành khoảng lặng giữa hai triều dài hơn. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."},{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 4 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Chính biên đệ tứ kỷ — Tự Đức; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Phần tứ kỷ ghi triều Tự Đức 1847–1883, nguồn tra cứu cho cấm đạo, khởi nghĩa, chiến tranh và đàm phán với Pháp, mất Nam Kỳ, tài chính, sử sách và khủng hoảng kế vị. Cần đối chiếu tư liệu Pháp, châu bản, văn thư địa phương và ký ức kháng chiến dân gian. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."},{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 5 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Chính biên đệ ngũ kỷ; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Tập 5 thuộc dãy Chính biên đệ ngũ kỷ theo thứ tự bộ sách. Mức đọc hiện tại mới là mục lục/outline, chưa chốt chi tiết từng quyển và chưa đọc trọn, nên app chưa gán sự kiện cụ thể từ tập này ★. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."},{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 6 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Chính biên đệ lục kỷ; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Tập 6 thuộc dãy Chính biên đệ lục kỷ theo thứ tự bộ sách. Mức đọc hiện tại mới là mục lục/outline, chưa chốt chi tiết từng quyển và chưa đọc trọn, nên app chưa gán sự kiện cụ thể từ tập này ★. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."},{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 7 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Phần tiếp theo của Chính biên; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Tập 7 nằm trong dãy mười tập Thư Viện Hoa Sen Linh gửi. Mức đọc hiện tại mới là mục lục/outline; phạm vi kỷ, quyển và niên đại chi tiết cần đối chiếu mục lục đầy đủ trước khi ghi thành dữ kiện ★. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."},{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 8 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Phần tiếp theo của Chính biên; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Tập 8 nằm trong dãy mười tập Thư Viện Hoa Sen Linh gửi. Mức đọc hiện tại mới là mục lục/outline; phạm vi kỷ, quyển và niên đại chi tiết cần đối chiếu mục lục đầy đủ trước khi ghi thành dữ kiện ★. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."},{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 9 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Phần tiếp theo của Chính biên; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Tập 9 nằm trong dãy mười tập Thư Viện Hoa Sen Linh gửi. Mức đọc hiện tại mới là mục lục/outline; phạm vi kỷ, quyển và niên đại chi tiết cần đối chiếu mục lục đầy đủ trước khi ghi thành dữ kiện ★. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."},{"tag":"off","tagName":"Quốc sử chính thống","name":"Đại Nam Thực Lục — Tập 10 (Thư Viện Hoa Sen)","meta":"PDF Thư Viện Hoa Sen Linh gửi; Chuyên đề; mức đọc: mục lục/outline, chưa đọc trọn ★","desc":"Tập 10 là phần chuyên đề của bộ Đại Nam Thực Lục trong dãy mười tập Thư Viện Hoa Sen. Mức đọc hiện tại mới là mục lục/outline, chưa đọc trọn từng chuyên đề, nên app chỉ ghi vị trí nguồn và chưa gán luận điểm hay số liệu cụ thể ★. App viết lại lời gốc, không chép nguyên văn; chi tiết chưa đọc trọn ghi ★."}];
try{if(typeof LIBRARY!=="undefined"){for(var i=LIBRARY.length-1;i>=0;i--){if(LIBRARY[i].name==="Đại Nam Thực Lục")LIBRARY.splice(i,1);}NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V108={cache:'lich-su-viet-nam-v112',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

/* ===== v108: noi dung that Tien bien tap 1 tr.52-98 ===== */
(function(){
"use strict";
try{if(typeof LIBRARY!=="undefined"){LIBRARY.forEach(function(x){
 if(x.name==="Đại Nam Thực Lục — Tập 1 (Thư Viện Hoa Sen)"){
  x.meta="PDF Thư Viện Hoa Sen Linh gửi; Tiền biên 1558–1777 và Chính biên đệ nhất kỷ — Gia Long; mức đọc: đã đọc nội dung Tiền biên tr.52–98 (Chúa Thượng, Chúa Hiền, Chúa Nghĩa), phần còn lại mục lục/outline ★";
  x.desc="Phần Tiền biên bao quát các chúa Nguyễn từ Nguyễn Hoàng vào Thuận Hóa năm 1558 tới cuối thời chúa Nguyễn năm 1777; phần Chính biên đệ nhất kỷ ghi triều Gia Long. V108 đã viết nội dung thật từ Tiền biên tr.52–98: Chúa Thượng lên ngôi 1635 dời phủ Kim Long tháng Chạp Ất Hợi, đánh tàu Hà Lan 1644 (nguồn Hà Lan ghi 1643), thắng quân Trịnh 1648 ở Trường Dục; Chúa Hiền chiếm bảy huyện Nghệ An 1655–1660, đình chiến sông Gianh 1672; Chúa Nghĩa dời phủ Phú Xuân năm 1687, sửa mốc cũ ghi nhầm 1672. Quốc sử triều Nguyễn hệ thống niên đại tốt nhưng kể nguồn gốc họ Nguyễn và Tây Sơn theo lập trường triều đình, con số ba vạn tù binh năm 1648 cần dè dặt. App viết lại lời gốc, không chép nguyên văn; phần chưa đọc trọn ghi ★.";
 }
});if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V108={cache:'lich-su-viet-nam-v112',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

/* ===== v112: nguon tap 5,6,8,9,12,13,15 va Do Bang Quang Trung ===== */
(function(){
"use strict";
var NEW=[{"tag": "off", "tagName": "Nghiên cứu hiện đại", "name": "Lịch Sử Việt Nam tập 5 (Viện Sử học)", "meta": "Linh gửi 24/12/2026, bản đọc trực tuyến Thư viện tỉnh Quảng Ngãi và Nam Kỳ Lục Tỉnh; mức đọc: mục lục ★, chưa đọc trọn từng chương", "desc": "Tập 5 trong bộ Lịch Sử Việt Nam của Viện Sử học. App mới ghi vị trí nguồn theo mục lục, chưa gán luận điểm hay số liệu cụ thể của tập này vào bài viết; khi bổ sung chi tiết sẽ đọc trọn chương liên quan và ghi trang ★."},
{"tag": "off", "tagName": "Nghiên cứu hiện đại", "name": "Lịch Sử Việt Nam tập 6 — 1858–1890 (Viện Sử học)", "meta": "Linh gửi 24/12/2026, bản Scribd; mức đọc: mục lục ★, chưa đọc trọn từng chương", "desc": "Tập 6 bao quát giai đoạn 1858–1890, từ Pháp nổ súng Đà Nẵng tới những năm đầu thuộc địa và phong trào Cần Vương. App mới dùng khung giai đoạn theo mục lục, chưa trích số liệu chi tiết ★."},
{"tag": "off", "tagName": "Nghiên cứu hiện đại", "name": "Lịch Sử Việt Nam tập 8 — 1919–1930 (Tạ Thị Thúy chủ biên, 2017)", "meta": "Linh gửi 24/12/2026, bản Scribd; mức đọc: mục lục ★, chưa đọc trọn từng chương", "desc": "Tập 8 bao quát 1919–1930, thời kỳ khai thác thuộc địa lần hai và sự ra đời các tổ chức cách mạng. App mới ghi vị trí nguồn theo mục lục, chưa gán chi tiết chưa đọc ★."},
{"tag": "off", "tagName": "Nghiên cứu hiện đại", "name": "Lịch Sử Việt Nam tập 9 — 1930–1945 (Viện Sử học)", "meta": "Linh gửi 24/12/2026, bản Scribd; mức đọc: mục lục ★, chưa đọc trọn từng chương", "desc": "Tập 9 bao quát 1930–1945, từ thành lập Đảng Cộng sản tới Cách mạng tháng Tám. App mới ghi vị trí nguồn theo mục lục, chưa trích luận điểm hay số liệu cụ thể ★."},
{"tag": "off", "tagName": "Nghiên cứu hiện đại", "name": "Lịch Sử Việt Nam tập 12 (Viện Sử học)", "meta": "Linh gửi 24/12/2026, hai bản đọc trực tuyến Thư viện tỉnh Quảng Ngãi khác nhau; mức đọc: mục lục ★, chưa đọc trọn từng chương", "desc": "Tập 12 trong bộ Lịch Sử Việt Nam của Viện Sử học, Linh gửi hai đường dẫn khác nhau của cùng tập. App ghi cả hai bản, mới đọc mục lục, chưa gán chi tiết chưa đọc ★."},
{"tag": "off", "tagName": "Nghiên cứu hiện đại", "name": "Lịch Sử Việt Nam tập 13 (Viện Sử học)", "meta": "Linh gửi 24/12/2026, bản Scribd 588 trang; mức đọc: 215/588 trang, tới trang 211, phần còn lại chưa đọc ★", "desc": "Tập 13 đã đọc được 215 trên 588 trang Scribd, tới trang 211; phần sau trang 211 chưa đọc nên app chỉ dùng phạm vi đã đọc và ghi ★ cho phần còn lại."},
{"tag": "off", "tagName": "Nghiên cứu hiện đại", "name": "Lịch Sử Việt Nam tập 15 — 1986–2000 (Nguyễn Ngọc Mão chủ biên, 2017)", "meta": "Linh gửi 24/12/2026, bản Scribd; mức đọc: mục lục ★, chưa đọc trọn từng chương; app chỉ tới năm 1989", "desc": "Tập 15 bao quát 1986–2000, app chỉ dùng khung tới năm 1989 theo phạm vi Từ Sơ Khai Đến 1989. Mới đọc mục lục, chưa trích chi tiết ★."},
{"tag": "off", "tagName": "Nghiên cứu hiện đại", "name": "Những khám phá về hoàng đế Quang Trung — Đỗ Bang", "meta": "PDF 99 trang Linh gửi 24/12/2026, NXB Văn hoá Thông tin, lời nói đầu Huế tháng 4/2006; mức đọc: đọc toàn văn PDF, chưa đối chiếu bản in ★", "desc": "Khảo cứu ba mươi năm của PGS.TS Đỗ Bang về quê hương Tây Sơn, gia đình, các bà vợ và con của Quang Trung, nghi án Ngọc Hân, cầu hôn công chúa nhà Thanh, giả vương Phạm Công Trị, cái chết và lăng mộ, thần thái, nghệ thuật dụng binh và hoài bão dựng nước. Sách dựa trên sử triều Nguyễn, Đại Thanh thực lục, thư giáo sĩ, gia phả và khảo sát địa phương; nhiều điểm tác giả tự ghi là truyền thuyết, suy đoán hoặc chưa kết luận. App viết lại lời gốc, tách truyền thuyết/tranh cãi ★, không chép nguyên văn."}];
try{if(typeof LIBRARY!=="undefined"){NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V112={cache:'lich-su-viet-nam-v112',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();
