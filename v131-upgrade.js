/* v131 guard: hoan renderLibrary trong cac khoi v97-v130, chi render 1 lan o cuoi file */
window.__V131_RENDER={libraryDeferred:0};
try{if(typeof renderLibrary==="function"){window.__realRenderLibrary131=renderLibrary;renderLibrary=function(){window.__V131_RENDER.libraryDeferred++;};}}catch(e){}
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
var NEW=[{"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "U.S. Marines in Vietnam: High Mobility and Standown, 1969", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Quân sử Thủy quân lục chiến Mỹ về năm 1969, khi lực lượng này vừa cơ động cao ở vùng duyên hải miền Trung vừa bắt đầu rút quân theo Việt Nam hóa. Giá trị đối chiếu nằm ở bước ngoặt: Mỹ không còn tăng quân vô hạn, mà chuyển gánh nặng chiến đấu sang quân Sài Gòn trong khi vẫn giữ hỏa lực, trực thăng và tiếp tế. App dùng khung này bổ sung bài Việt Nam hóa chiến tranh bằng lời gốc; diễn biến từng chiến dịch, quân số rút và thương vong chưa đọc trọn nên ghi ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vietnam Tracks: Armor in Battle, 1945–75", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách tranh chuyên về xe bọc thép và tăng trong chiến tranh Việt Nam từ 1945 tới 1975. Nhìn chiến tranh qua thiết giáp giúp thấy giới hạn của sức mạnh cơ giới trước địa hình rừng núi, đường sá yếu, mìn và vũ khí chống tăng, đồng thời thấy vai trò quyết định của tăng trong các chiến dịch cuối, nhất là 1975. App viết lại lời gốc, dùng đối chiếu Chiến dịch Tây Nguyên và Sài Gòn thất thủ; thông số từng loại xe, số lượng từng trận chưa đọc trọn nên không trích số ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "AA52 — Vietnam War, Vol. 1", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Ấn phẩm tranh về chiến tranh Việt Nam, tập đầu, thuộc dạng sách minh họa quân sự phổ thông phương Tây. Dạng sách này hữu ích để kiểm tra cách câu chuyện chiến tranh được kể cho độc giả đại chúng: hình ảnh, chú thích ngắn, mốc sự kiện lớn. App chỉ dùng như góc nhìn phổ thông đối chiếu, không lấy chú thích ảnh làm chứng cứ duy nhất, viết lại lời gốc; nội dung chi tiết từng chương chưa đọc trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vietnam Combat Operations, 1966", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tài liệu quân sử phía Mỹ về các hoạt động tác chiến năm 1966, năm quân Mỹ chuyển từ đổ bộ sang hành quân tìm diệt quy mô lớn. Năm 1966 là phép thử đầu tiên của chiến lược dùng hỏa lực, trực thăng và bộ binh cơ động để ép đối phương ra đánh lớn, trong khi phía giải phóng phân tán, bám dân và chọn thời điểm. App dùng khung này bổ sung bài Mỹ đổ quân bằng lời gốc; kết quả, thương vong từng cuộc hành quân ghi rõ phía nguồn và còn lệch ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vietnam Studies: Mounted Combat in Vietnam", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Quân sử chính thức phía Mỹ về tác chiến cơ giới, thiết giáp trong chiến tranh Việt Nam. Sách cho thấy bộ chỉ huy Mỹ tự đánh giá vai trò của xe bọc thép chở quân, tăng và kỵ binh thiết giáp trên địa hình mà họ ban đầu cho là không hợp cơ giới. Đối chiếu với sử liệu Việt Nam về chống tăng, mìn và phục kích đường bộ mới thấy đủ hai mặt. App viết lại lời gốc; số liệu tổn thất thiết giáp từng phía chưa đọc trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vietnam Studies: Field Artillery, 1954–1973", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Quân sử chính thức phía Mỹ về pháo binh dã chiến từ 1954 tới 1973. Pháo binh là xương sống hỏa lực của quân Mỹ và quân Sài Gòn: căn cứ hỏa lực, pháo tự hành, trực thăng vận chuyển pháo lên điểm cao. Nhưng pháo mạnh cũng kéo theo tiếp tế đạn khổng lồ và lộ vị trí trước pháo, cối đối phương. App dùng khung này bổ sung bài Mỹ đổ quân, ném bom miền Bắc bằng lời gốc; số khẩu pháo, lượng đạn từng chiến dịch chưa đọc trọn nên không trích số ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 1 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 1 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 2 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 2 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 3 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 3 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 4 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 4 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 5 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 5 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 6 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 6 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tư Trị Thông Giám, tập 7 — Tư Mã Quang, Bùi Thông dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập 7 trong bộ biên niên sử Trung Hoa của Tư Mã Quang, bản dịch Bùi Thông Linh gửi. Tư Trị Thông Giám là gương soi trị nước của các triều đình Đông Á: vua tôi, chiến tranh, thuế khóa, thiên tai và bài học hưng vong được kể theo năm tháng. Với lịch sử Việt Nam, giá trị lớn nhất là phía bên kia của quan hệ Việt – Trung: cách sử quan Trung Hoa ghi Giao Chỉ, An Nam, triều cống và các cuộc xâm lược, để đối chiếu với quốc sử Việt Nam. App viết lại lời gốc, chỉ dùng khung biên niên và góc nhìn sử quan; từng đoạn liên quan trực tiếp tới Việt Nam trong tập này chưa tra trọn nên ghi ★, không gán chi tiết chưa đọc cho sách."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Hùng Vương Dựng Nước, tập 4", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập bốn của bộ Hùng Vương dựng nước Linh gửi, bổ sung cùng tập 1 cho thời kỳ dựng nước. Đọc bộ này cần giữ hai lớp riêng: lớp bằng chứng khảo cổ đo đếm được và lớp truyền thống ghi chép về mười tám đời vua Hùng hình thành muộn hơn nhiều. App viết lại lời gốc, dùng đối chiếu tín ngưỡng Hùng Vương và Văn Lang trong ước đoán niên đại hiện đại; phần tập 2, tập 3 chưa có trong tay nên bộ sách còn thiếu ★."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Thời Đại Hùng Vương", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách về thời đại Hùng Vương Linh gửi, cùng mạch với bộ Hùng Vương Dựng Nước. Giá trị của nó là đặt vua Hùng vào bối cảnh Đông Sơn, đồng bằng sông Hồng và các cộng đồng Lạc Việt, thay vì kể như huyền thoại đứng riêng. App dùng đối chiếu bài Văn hóa Đông Sơn rực rỡ và Trống đồng Ngọc Lũ, viết lại lời gốc; luận điểm và niên đại cụ thể của sách chưa đọc trọn ★."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Khảo Cổ Học Việt Nam, tập I: Thời Đại Đá — Hà Văn Tấn chủ biên", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập đầu bộ Khảo cổ học Việt Nam về thời đại đá, do Hà Văn Tấn chủ biên. Đây là nền móng cho phần tiền sử trong app: người tối cổ, văn hóa Sơn Vi, Hòa Bình, Bắc Sơn và bước chuyển sang nông nghiệp. Khảo cổ đá cho bằng chứng cứng về cư trú, công cụ và môi trường, nhưng không tự nó kể được ngôn ngữ hay tộc người. App viết lại lời gốc, bổ sung bài Văn hóa Sơn Vi – Hòa Bình; niên đại từng di chỉ chưa tra trọn ★."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Khảo Cổ Học Việt Nam, tập II: Thời Đại Kim Khí — Hà Văn Tấn chủ biên", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập hai bộ Khảo cổ học Việt Nam về thời đại kim khí: Phùng Nguyên, Đồng Đậu, Gò Mun, Đông Sơn và bước vào đồ sắt. Đây là cầu nối vật chất giữa tiền sử và thời dựng nước, nơi trống đồng, mộ thuyền và nghề đúc đồng chuyên nghiệp xuất hiện. App dùng khung này bổ sung bài Văn hóa Phùng Nguyên và Đông Sơn, viết lại lời gốc; phân kỳ và niên đại tuyệt đối từng văn hóa còn tranh luận, chưa đọc trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Lịch Sử Vương Quốc Champa — Lương Ninh (ĐHQGHN, 2004)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Nghiên cứu của Lương Ninh về vương quốc Champa, nguồn quan trọng để app không kể miền Trung như khoảng trống chờ Đại Việt mở cõi. Champa là một nhà nước biển, thương mại và đền tháp Hindu giáo có lịch sử dài, quan hệ vừa chiến tranh vừa giao thương với Đại Việt, Khmer và thế giới biển Đông Nam Á. App dùng khung này bổ sung bài Lý Thánh Tông đánh Chiêm Thành và Khu Liên lập nước Lâm Ấp, viết lại lời gốc; chi tiết từng triều vua Champa chưa đọc trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Vương Quốc Chiêm Thành — Georges Maspero (lược biên)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Công trình cổ điển của Maspero về vương quốc Chiêm Thành, bản lược biên Linh gửi. Maspero đặt nền cho nghiên cứu Champa hiện đại bằng bia ký, sử liệu Trung Hoa và di tích, nhưng viết từ đầu thế kỷ XX nên nhiều niên đại, phiên âm và kết luận đã được nghiên cứu sau sửa lại. App dùng như góc nhìn cổ điển đối chiếu Lương Ninh, viết lại lời gốc; bản lược biên thiếu gì so với nguyên tác chưa xác minh ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Ô Châu Cận Lục — Dương Văn An", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Địa chí thế kỷ XVI của Dương Văn An về vùng Ô Châu, tức Thuận Hóa, Quảng Nam ngày nay. Đây là nguồn quý hiếm ghi địa lý, sản vật, phong tục và con người vùng đất mới phía nam đèo Ngang ngay trước và quanh thời Nguyễn Hoàng vào Thuận Hóa. Đọc Ô Châu cận lục giúp thấy Đàng Trong hình thành trên nền đất Champa cũ, di dân Việt và thương cảng biển, không phải vùng đất trống. App viết lại lời gốc, bổ sung bài Nguyễn Hoàng vào Thuận Hóa; từng mục địa danh, sản vật chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Một Số Trận Quyết Chiến Trong Lịch Sử Dân Tộc", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách tổng hợp các trận quyết chiến trong lịch sử dân tộc Linh gửi, cùng mạch với bản đồ chiến trường của app. Dạng sách này hữu ích để kiểm tra cách các trận đánh lớn được chọn, kể và rút bài học: địa hình, thế trận, chỉ huy và hậu quả chính trị. App dùng đối chiếu các trận Bạch Đằng, Chi Lăng – Xương Giang, Ngọc Hồi – Đống Đa, viết lại lời gốc; danh sách trận và số liệu từng trận trong sách chưa đọc trọn, còn lệch nguồn ★."}];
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
var NEW=[{"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Các Nền Văn Hóa Cổ Việt Nam — Hoàng Xuân Chinh", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tổng quan các nền văn hóa cổ trên đất Việt Nam, từ tiền sử tới kim khí. Giá trị là nhìn văn hóa như một chuỗi dài cư trú, nông nghiệp, thủ công và giao lưu, không cắt rời từng di chỉ. App dùng đối chiếu Đông Sơn và tiền sử, viết lời gốc; phân kỳ, niên đại từng nền văn hóa chưa tra trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Triều Đại Quang Trung Dưới Mắt Các Nhà Truyền Giáo Phương Tây — Đặng Phương Nghi", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Góc nhìn truyền giáo phương Tây về triều Quang Trung: nguồn ngoài triều đình, gần gũi dân chúng và thương cảng, nhưng mang thiên kiến tôn giáo, chính trị của người ghi. Đối chiếu quốc sử mới thấy Tây Sơn vừa là nhà nước cải cách, vừa bị nhìn qua lăng kính truyền giáo. App viết lời gốc; từng thư, báo cáo chưa tra trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Tứ Bình Thực Lục Thời Chúa Trịnh — Đinh Khắc Thuần", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Thực lục thời chúa Trịnh là nguồn triều đình Đàng Ngoài, quý cho chính trị, quân sự, thuế khóa và đời sống kinh thành thế kỷ XVII–XVIII. Đọc thực lục phải nhớ sử quan ghi cho nhà chúa, điều bất lợi thường nhẹ đi. App dùng đối chiếu phân tranh Trịnh Nguyễn, viết lời gốc; từng năm, từng việc chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Việt Nam Nhân Vật Chí — Vựng Biên Thái Văn Kiểm, Hồ Đắc Hàm", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách nhân vật chí tập hợp tiểu sử các nhân vật Việt Nam qua các thời. Dạng sách này tiện tra nhanh, nhưng dễ lặp lại giai thoại và đánh giá cũ nếu không đối chiếu chính sử, bia ký, nghiên cứu mới. App chỉ dùng làm đầu mối đối chiếu hồ sơ nhân vật, viết lời gốc; từng tiểu sử chưa kiểm chứng trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Vấn Đề An Dương Vương và Nước Âu Lạc — Đào Duy Anh (1957)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Chuyên khảo của Đào Duy Anh về An Dương Vương và Âu Lạc, một trong những tranh luận nền tảng của sử học Việt Nam: Thục Phán từ đâu tới, Âu Lạc gồm những vùng nào, Cổ Loa thuộc giai đoạn nào. App dùng đối chiếu bài An Dương Vương lập Âu Lạc, tách truyền thuyết Mỵ Châu, Trọng Thủy khỏi khảo cổ Cổ Loa; luận điểm chi tiết chưa đọc trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Vương Quốc Phù Nam — Lương Ninh", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Nghiên cứu của Lương Ninh về Phù Nam, vương quốc cổ ở hạ lưu Mê Kông gắn với Óc Eo, thương mại biển và Ấn Độ hóa. Phù Nam nhắc rằng Nam Bộ có lịch sử nhà nước, cảng thị rất sớm, trước nhiều thế kỷ so với mở cõi của người Việt. App bổ sung bài Óc Eo, Phù Nam bằng lời gốc; biên giới, niên đại, tộc thuộc còn tranh luận ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Đông Dương Ngày Xưa và Ngày Nay — Henri Cucherousset (1926)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách Pháp thời thuộc địa nhìn Đông Dương xưa và nay, vừa có tư liệu địa lý, kinh tế, vừa mang giọng biện minh cho cai trị thực dân. Đọc loại sách này phải tách số liệu, quan sát khỏi kết luận tuyên truyền. App dùng đối chiếu Liên bang Đông Dương, viết lời gốc; từng chương chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Các Nhóm Cộng Đồng Người Hoa ở Việt Nam — Châu Hải (1992)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Nghiên cứu về các nhóm cộng đồng người Hoa ở Việt Nam: bang hội, thương nghiệp, tín ngưỡng, quan hệ với nhà nước qua các thời. Người Hoa là một phần lâu dài của đô thị, thương cảng Việt Nam, đồng thời là điểm nhạy cảm trong quan hệ Việt Trung hiện đại. App bổ sung bài khủng hoảng Hoa kiều bằng lời gốc; số liệu từng nhóm, từng địa phương chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Dấu Xưa Tản Mạn Lịch Sử Nhà Nguyễn — Mathilde Tuyết Trần", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tản mạn lịch sử nhà Nguyễn nhìn từ ký ức, tư liệu gia tộc và di sản triều Nguyễn. Dạng viết này giữ được chi tiết đời sống cung đình, nhân vật mà chính sử ít ghi, nhưng cần đối chiếu thực lục, châu bản để tránh hoài niệm. App dùng đối chiếu Gia Long, nhà Nguyễn, viết lời gốc; từng giai thoại chưa kiểm chứng ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Bước Mở Đầu Của Sự Thiết Lập Hệ Thống Thuộc Địa Pháp ở Việt Nam 1858–1897 — Nguyễn Xuân Thọ", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Nghiên cứu quá trình Pháp dựng hệ thống thuộc địa từ nổ súng Đà Nẵng 1858 tới cuối thế kỷ XIX: chiếm đất, hòa ước, bộ máy cai trị, thuế và đàn áp kháng chiến. Đây là khung để hiểu thuộc địa không đến trong một ngày mà bằng từng bước quân sự, pháp lý. App bổ sung bài Pháp nổ súng Đà Nẵng, Liên bang Đông Dương, viết lời gốc; số liệu từng giai đoạn chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Bách Việt — Nguyễn Cát Ngạc (1950)", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách về Bách Việt, cộng đồng rộng lớn phía nam Ngũ Lãnh trước khi bị Tần, Hán sáp nhập từng phần. Hiểu Bách Việt giúp tránh nhìn Văn Lang, Âu Lạc như cô đảo: Lạc Việt là một phần của thế giới Việt tộc đa dạng ven biển, sông nước. App bổ sung bài Tần Thủy Hoàng đánh Bách Việt, viết lời gốc; phân loại các nhóm Việt và niên đại còn tranh luận ★."}, {"tag": "arc", "tagName": "Khảo cổ & dân gian", "name": "Khảo Cổ Học Việt Nam, tập 3: Khảo Cổ Học Lịch Sử Việt Nam", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Tập ba bộ khảo cổ học Việt Nam về giai đoạn lịch sử, nối khảo cổ tiền sử, kim khí với thành quách, mộ táng, gốm sứ và đô thị các triều đại. Khảo cổ lịch sử kiểm chứng điều chính sử ghi bằng lớp đất, hiện vật. App dùng đối chiếu Đông Sơn, Cổ Loa, viết lời gốc; từng di tích chưa tra trọn ★."}, {"tag": "non", "tagName": "Nghiên cứu nước ngoài", "name": "Anh Em Thù Địch — Nayan Chanda", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Sách của Nayan Chanda về quan hệ Việt Nam, Campuchia, Trung Quốc sau 1975, dẫn tới chiến tranh biên giới Tây Nam và phía Bắc. Góc nhìn nhà báo, học giả nước ngoài giúp đặt Việt Nam trong bàn cờ Đông Dương, đối chiếu sử liệu chính thống Việt Nam. App bổ sung bài Giải phóng Phnom Penh, viết lời gốc; từng cuộc phỏng vấn, số liệu chưa tra trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Ngự Chế Việt Sử Tổng Vịnh — triều Nguyễn", "meta": "Bản Scribd Linh gửi, văn bản Hán Nôm; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Thơ vịnh sử do vua Nguyễn ngự chế, tổng kết nhân vật, sự kiện lịch sử Việt Nam bằng thơ Hán Nôm. Đây là cách triều Nguyễn dạy lịch sử và khẳng định chính thống: chọn ai để khen, chê là một tuyên ngôn chính trị. App bổ sung bài In Ngự chế Việt sử tổng vịnh, viết lời gốc; bản Hán Nôm từng bài chưa dịch, tra trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Đại Nam Nhất Thống Chí, Lục Tỉnh Nam Việt, tập hạ — Nguyễn Tạo dịch", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Địa chí triều Nguyễn về sáu tỉnh Nam Kỳ, ghi địa giới, sông núi, sản vật, phong tục, nhân vật. Nguồn này quý cho Nam Bộ thế kỷ XIX trước và quanh thời Pháp chiếm, đồng thời là cái nhìn của nhà nước Nguyễn về vùng đất mới. App dùng đối chiếu mở cõi, thuộc địa, viết lời gốc; từng tỉnh, từng mục chưa tra trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Việt Sử Lược — Trần Quốc Vượng", "meta": "Bản Scribd Linh gửi; mức đọc: mục lục/cấu trúc — chưa đọc trọn ★", "desc": "Việt Sử Lược của Trần Quốc Vượng là bản lược sử hiện đại, đặt lịch sử Việt Nam trong văn hóa, địa lý và giao lưu khu vực. Trần Quốc Vượng nổi tiếng với cách nhìn sử học gắn dân gian, khảo cổ, địa danh. App dùng như khung đối chiếu tổng thể, viết lời gốc; từng luận điểm chưa đọc trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Đại Việt Sử Lược — khuyết danh, Nguyễn Gia Tường dịch (PDF Linh gửi)", "meta": "PDF 112 trang Linh gửi; mức đọc: bìa, trang xuất bản, Quyển I mở đầu và mẫu — chưa đọc trọn ★", "desc": "Đại Việt Sử Lược, soạn giả khuyết danh thế kỷ XIV, Nguyễn Gia Tường dịch, là một trong những bộ quốc sử sớm nhất còn lại. Quyển I mở đầu bằng mười lăm bộ, Hùng Vương, An Dương Vương, nỏ thần, Mỵ Châu và nhà Triệu, cho thấy cách sử quan Trần nhìn nguồn gốc nước nhà. Đối chiếu khảo cổ và Sử Ký mới tách được truyền thống ghi chép khỏi sự kiện kiểm chứng được. App viết lời gốc, không chép bản dịch; các quyển sau chưa đọc trọn ★."}, {"tag": "off", "tagName": "Chính thống / triều đình", "name": "Sử Ký — Tư Mã Thiên (PDF 520 trang Linh gửi)", "meta": "PDF 520 trang Linh gửi; mức đọc: lời giới thiệu, mở đầu và đối chiếu Nam Việt liệt truyện qua Hồ Bạch Thảo — chưa đọc trọn ★", "desc": "Sử Ký của Tư Mã Thiên là bộ sử nền tảng của Trung Hoa và là nguồn văn bản sớm nhất còn lại về Nam Việt, Triệu Đà, quan hệ Hán Việt. Đọc Sử Ký về phương nam phải nhớ đó là cái nhìn từ triều đình Hán: chính xác ở nhiều chi tiết ngoại giao, quân sự, nhưng gọi các cộng đồng Việt bằng ngôn ngữ đế quốc. App bổ sung bài Triệu Đà lập Nam Việt, viết lời gốc; toàn bộ 520 trang chưa đọc trọn ★."}, {"tag": "uno", "tagName": "Không chính thống / nghiên cứu & hồi ký", "name": "Triệu Đà và Nước Nam Việt — Hồ Bạch Thảo (PDF Linh gửi)", "meta": "PDF 10 trang Linh gửi; mức đọc: mở đầu, tranh luận Ngô Thì Sĩ và dịch Hán Thư mẫu — chưa đọc trọn ★", "desc": "Bài của Hồ Bạch Thảo tranh luận Nam Việt của Triệu Đà có phải tiền thân của Việt Nam hay không, đối chiếu Ngô Thì Sĩ phản đối trong Việt Sử Tiêu Án với Sử Ký quyển 113 và Hán Thư quyển 95. Đây là tranh luận chính thống kéo dài nhiều thế kỷ: Triệu Đà gốc Chân Định, đóng đô Phiên Ngung, nhưng dựng một nước độc lập ở phía nam Ngũ Lãnh gồm cả Giao Chỉ. App trình bày song song hai phía, viết lời gốc, không kết luận thay người đọc; phần cuối bài chưa đọc trọn ★."}];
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
window.__V108={cache:'lich-su-viet-nam-v131',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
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
window.__V108={cache:'lich-su-viet-nam-v131',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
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
window.__V115={cache:'lich-su-viet-nam-v131',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
})();

/* ===== v115: ra soat khong bia =====
   Tran: bo so do lap tom tat 3 lan, viet pha + khung 4 phan tu tom tat/ket qua/bai hoc/
   bai ke lai san co, thieu ghi sao. The: nam song/vai tro thay khoang thoi ky/mau.
   Do: xao vi tri dap an deu 43/43/43/43, giu nguyen dap an dung.
   Nguon: tag/tagName mot-mot, gan sao muc doc chua ro.
   FIG_EXTRA/PERIODS: noi alias an toan, khong gop Huyen Tran/Dinh (ghi sao). */
(function(){
"use strict";
try{
 /* ---- 1) Tran danh ---- */
 var PHASE={
  cdvb1947:{x:["Pháp mở cuộc hành quân lớn lên Việt Bắc, nhảy dù xuống Bắc Kạn, Chợ Mới, Chợ Đồn, nhằm tiêu diệt cơ quan đầu não và chủ lực kháng chiến.",
                 "Quân ta rút cơ quan đầu não an toàn, sơ tán kho tàng, dùng phục kích và tập kích trên đường rừng núi, đánh các cứ điểm lẻ và đoàn xe tiếp tế.",
                 "Sau hơn hai tháng Pháp buộc phải rút lui; ý đồ đánh nhanh thắng nhanh thất bại, đầu não và chủ lực kháng chiến được bảo toàn."],
            u:["Cơ quan đầu não","Quân ta phục kích","Quân ta tập kích","Quân Pháp (Valluy)"]},
  cdbg1950:{x:["Pháp giữ hệ thống cứ điểm dọc biên giới nhằm bao vây Việt Bắc; quân ta chủ động tấn công Đông Khê, điểm yếu trên đường số 4, mở chiến dịch.",
                 "Đông Khê thất thủ buộc Pháp rút khỏi Cao Bằng và hàng loạt cứ điểm trên đường số 4 để cứu nguy.",
                 "Trên đường rút, các binh đoàn Pháp bị chặn đánh; biên giới Việt – Trung được khai thông, kháng chiến chuyển sang thế chủ động."],
            u:["Quân ta tấn công Đông Khê","Quân ta chặn đánh","Quân ta trên đường số 4","Quân Pháp rút khỏi Cao Bằng"]},
  cdhb1951:{x:["Pháp nhảy dù chiếm Hòa Bình, củng cố cụm cứ điểm trên đường 6 nhằm cắt Việt Bắc với Liên khu 3, 4.",
                 "Quân ta không đánh thẳng vào thị xã mà đánh đường tiếp tế đường 6, các điểm cao và đồn lẻ bảo vệ hành lang.",
                 "Đầu năm 1952 Pháp rút khỏi Hòa Bình; ý đồ cắt đứt căn cứ địa phá sản vì cụm cứ điểm xa hậu phương, tiếp tế quá đắt."],
            u:["Quân ta đánh đường 6","Bộ đội địa phương, du kích","Chủ lực đánh hành lang đường 6","Quân Pháp (de Lattre)"]},
  cdtb1952:{x:["Quân ta mở chiến dịch Tây Bắc, hành quân đường rừng, vượt sông Đà tiến vào Sơn La, Lai Châu.",
                 "Chủ lực đánh các cứ điểm của Pháp và lực lượng Thái thân Pháp, kết hợp vận động đồng bào các dân tộc làm tan rã bộ máy cai trị vùng cao.",
                 "Phần lớn Tây Bắc được giải phóng, vùng tự do mở rộng, tạo bàn đạp cho chiến dịch Điện Biên Phủ."],
            u:["Chủ lực vượt sông Đà","Quân ta đánh cứ điểm","Cán bộ dân vận","Quân Pháp và quân Thái thân Pháp"]},
  bg1964:{x:["Cuối năm 1964 quân Giải phóng đánh chiếm Bình Giã, ấp chiến lược được coi là vững chắc ở đồng bằng gần Sài Gòn.",
                 "Quân Sài Gòn đưa lực lượng cơ động phản kích và bị chặn đánh trên đường tiến quân, quanh Bình Giã.",
                 "Quân Giải phóng giữ Bình Giã nhiều ngày rồi chủ động rút lui; thắng lợi làm lung lay chiến lược chiến tranh đặc biệt."],
            u:["Quân Giải phóng chiếm Bình Giã","Quân Giải phóng chặn đánh","Chủ lực Giải phóng","Quân Sài Gòn phản kích"]},
  vt1965:{x:["Tháng 8-1965, sau khi Mỹ đổ quân ồ ạt vào miền Nam, thủy quân lục chiến Mỹ hành quân quanh căn cứ Chu Lai, Quảng Ngãi.",
                 "Đêm 17 rạng 18-8-1965 quân Giải phóng đánh đêm, áp sát Vạn Tường, nắm thắt lưng địch mà đánh để hạn chế hỏa lực không quân, pháo binh.",
                 "Quân Giải phóng rút lui trước khi hỏa lực Mỹ tập trung; trận đánh lớn đầu tiên với quân Mỹ khẳng định có thể đánh và thắng quân Mỹ."],
            u:["Quân Giải phóng áp sát","Quân Giải phóng đánh đêm","Chủ lực Giải phóng","Thủy quân lục chiến Mỹ"]},
  d9nl1971:{x:["Đầu năm 1971 quân Sài Gòn mở cuộc hành quân Lam Sơn 719 dọc đường 9 sang Tchepone, Nam Lào, nhằm cắt đường Hồ Chí Minh, với yểm trợ hỏa lực lớn của không quân Mỹ.",
                 "Quân ta chuẩn bị sẵn trận địa, dùng pháo binh, xe tăng, bộ binh chặn đánh các mũi tiến công, điểm cao và bãi đáp trực thăng tiếp tế.",
                 "Cuối tháng 3-1971 quân Sài Gòn rút chạy về nước; cuộc hành quân lớn nhất ra ngoài biên giới thất bại, Việt Nam hóa chiến tranh bị giáng đòn nặng."],
            u:["Quân đội nhân dân chặn đánh","Pháo binh, xe tăng ta","Pathet Lào","Quân Sài Gòn, không quân Mỹ"]}
 };
 var DEEP={
  db1406:{context:"Năm 1406 quân Minh xâm lược Đại Ngu; nhà Hồ dựa vào thành Đa Bang, súng thần cơ và voi chiến để chặn địch, thay vì dàn quân đánh lớn ngay từ biên giới. Góc đối chiếu ★: vai trò súng thần cơ hai phía và nguyên nhân thất bại, quân sự hay lòng dân, còn tranh luận.",
          armies:"Nhà Hồ do Hồ Nguyên Trừng trông coi việc quân và hỏa khí, giữ thành Đa Bang với súng thần cơ, voi chiến. Quân Minh do Trương Phụ, Mộc Thạnh chỉ huy, có hỏa khí, pháo, kỵ binh và kinh nghiệm công thành. Quân số hai bên ★ chưa ghi rõ trong tư liệu hiện có.",
          course:"Quân Minh tiến công Đa Bang; súng thần cơ và voi chiến của nhà Hồ đối đầu pháo, súng và kỵ binh Minh. Voi hoảng loạn trước súng đạn, đội hình rối loạn, thành thất thủ đầu năm 1407.",
          meaning:"Đa Bang thất thủ làm nhà Hồ mất tuyến phòng thủ chính, dẫn tới sụp đổ và hai mươi năm thuộc Minh. Bài học: vũ khí mới không cứu được thế trận khi tổ chức, huấn luyện và lòng dân không theo kịp."},
  lt1630:{context:"Trong phân tranh Trịnh–Nguyễn, Đào Duy Từ giúp chúa Nguyễn đắp Lũy Thầy dọc sông Nhật Lệ để chặn đường tiến quân Đàng Ngoài. Góc đối chiếu ★: niên đại từng đoạn lũy và số lần Trịnh tấn công cần đối chiếu sử liệu hai Đàng.",
          armies:"Chúa Nguyễn giữ hệ thống thành lũy, hào, pháo đài dọc Nhật Lệ cùng thủy quân trên sông; chúa Trịnh tấn công từ phía Bắc. Pháo phương Tây được cả hai phía sử dụng. Quân số hai bên ★ chưa ghi rõ trong tư liệu hiện có.",
          course:"Từ khoảng năm 1630 lũy được đắp dài theo sông; quân Trịnh nhiều lần đánh vào lũy và cửa sông, gặp pháo đài và thủy quân Nguyễn chặn đánh, hao binh hao lương rồi phải rút.",
          meaning:"Lũy Thầy giữ vững Đàng Trong nhiều thập kỷ, góp phần tạo thế cân bằng phân tranh gần hai trăm năm. Phòng ngự thành lũy gắn địa hình sông biển có thể bù chênh lệch binh lực."},
  cg1873:{context:"Cầu Giấy là cửa ngõ Hà Nội, nơi hai trận phục kích cách nhau mười năm diễn ra. Góc đối chiếu ★: báo chí Pháp và sử Việt kể khác nhau về lực lượng, diễn biến phục kích.",
          armies:"Quân Cờ Đen của Lưu Vĩnh Phúc, dưới quyền chỉ huy chung của Hoàng Tá Viêm, phục kích ngoài thành Hà Nội; quân Pháp do Francis Garnier năm 1873 và Henri Rivière năm 1883 chỉ huy. Quân số chi tiết ★ còn lệch giữa các nguồn.",
          course:"Năm 1873 Garnier truy kích ra Cầu Giấy, bị quân Cờ Đen phục kích giết; Pháp rút khỏi Hà Nội theo hòa ước 1874. Năm 1883 Rivière truy kích ra Cầu Giấy và cũng tử trận tại đây.",
          meaning:"Hai chỉ huy Pháp tử trận gây chấn động nước Pháp, nhưng sau 1883 Pháp tăng quân chiếm Bắc Kỳ. Phục kích địa hình quen thuộc thắng đội quân viễn chinh nhỏ, nhưng cần thế chiến lược để giữ thành quả."},
  cdvb1947:{context:"Thu đông 1947 Pháp mở cuộc hành quân lớn lên Việt Bắc nhằm tiêu diệt cơ quan đầu não và chủ lực kháng chiến, buộc kháng chiến phải bảo toàn lực lượng ngay từ đầu. Số liệu quân số, thương vong hai phía còn ghi khác nhau giữa các nguồn ★.",
          armies:"Quân Pháp do Valluy chỉ huy, nhảy dù và tiến theo đường bộ, đường sông vào Bắc Kạn, Chợ Mới, Chợ Đồn. Quân ta gồm lực lượng bảo vệ đầu não, bộ đội phục kích, tập kích trên đường rừng núi. Quân số chi tiết ★ chưa thống nhất.",
          course:"Quân ta rút cơ quan đầu não, sơ tán kho tàng, bố trí phục kích trên các tuyến đường, tập kích cứ điểm lẻ và đoàn xe tiếp tế. Địa hình rừng núi, đường hẹp, cầu cống bị phá khiến Pháp tiến chậm, tiếp tế khó.",
          meaning:"Sau hơn hai tháng Pháp rút khỏi Việt Bắc; ý đồ đánh nhanh thắng nhanh thất bại, kháng chiến bảo toàn đầu não và chủ lực. Bài học: bảo toàn lực lượng, đánh địch trên đường hành quân, lấy rừng núi làm trận địa."},
  cdbg1950:{context:"Năm 1950 Pháp giữ hệ thống cứ điểm dọc biên giới phía Bắc nhằm bao vây căn cứ địa Việt Bắc, cắt đường liên lạc với Trung Quốc; quân ta chủ động mở chiến dịch Biên giới để phá thế bao vây ấy.",
          armies:"Quân Pháp giữ các cứ điểm Đông Khê, Cao Bằng và dọc đường số 4. Quân đội nhân dân tấn công điểm yếu Đông Khê rồi chặn đánh trên đường rút của đối phương. Quân số chi tiết ★ chưa ghi rõ trong tư liệu hiện có.",
          course:"Ngày 16-9-1950 quân ta tấn công Đông Khê, tiêu diệt cứ điểm này, buộc Pháp rút khỏi Cao Bằng; trên đường rút các binh đoàn Pháp bị chặn đánh ở đèo Bông Lau, Thất Khê, Na Sầm.",
          meaning:"Chiến dịch khai thông hành lang biên giới Việt – Trung, giải phóng vùng biên giới rộng lớn; kháng chiến chuyển sang thế chủ động chiến lược. Đây là chiến dịch tiến công quy mô lớn đầu tiên của quân đội nhân dân."},
  cdhb1951:{context:"Tháng 11-1951 Pháp nhảy dù chiếm Hòa Bình nhằm cắt liên lạc giữa Việt Bắc với Liên khu 3, 4, dựng cụm cứ điểm trên đường 6 sâu trong vùng tự do.",
          armies:"Quân Pháp do de Lattre chỉ huy giữ thị xã Hòa Bình và hành lang đường 6, sông Đà. Quân ta gồm chủ lực phối hợp bộ đội địa phương, du kích đánh đường tiếp tế. Quân số chi tiết ★ chưa ghi rõ trong tư liệu hiện có.",
          course:"Quân ta không lao thẳng vào thị xã mà tập trung đánh đoàn xe tiếp tế trên đường 6, các điểm cao và đồn lẻ bảo vệ hành lang, bóp nghẹt đường tiếp tế của cụm cứ điểm.",
          meaning:"Đầu năm 1952 Pháp rút khỏi Hòa Bình; ý đồ cắt đứt căn cứ địa phá sản. Bài học trực tiếp trước Điện Biên Phủ: không đánh thẳng vào cứ điểm mạnh, buộc địch tự rút bằng cách cắt tiếp tế."},
  cdtb1952:{context:"Thu đông 1952 quân ta mở chiến dịch Tây Bắc, tấn công các cứ điểm Pháp và lực lượng Thái thân Pháp ở Sơn La, Lai Châu, vùng rừng núi xa hậu phương địch.",
          armies:"Quân đội nhân dân gồm chủ lực hành quân đường rừng, vượt sông Đà, cùng cán bộ dân vận tranh thủ đồng bào các dân tộc. Đối phương là quân Pháp và quân Thái thân Pháp giữ các cứ điểm. Quân số chi tiết ★ chưa ghi rõ trong tư liệu hiện có.",
          course:"Chủ lực đánh chiếm nhiều vị trí ở Sơn La, Lai Châu, trong khi vận động quần chúng làm tan rã bộ máy cai trị của Pháp ở vùng cao; một số cứ điểm Pháp còn giữ được, trong đó có Điện Biên Phủ.",
          meaning:"Chiến dịch giải phóng phần lớn Tây Bắc, mở rộng vùng tự do và hậu phương, nối liền với thượng Lào, tạo bàn đạp trực tiếp cho chiến dịch Điện Biên Phủ hai năm sau."},
  bg1964:{context:"Cuối năm 1964, trong chiến lược chiến tranh đặc biệt, Bình Giã là ấp chiến lược được coi là vững chắc ở Bà Rịa, đồng bằng gần Sài Gòn; quân Giải phóng chọn nơi này để chứng tỏ khả năng đánh lớn.",
          armies:"Quân Giải phóng miền Nam đánh chiếm và giữ Bình Giã, chặn đánh quân phản kích. Quân Sài Gòn đưa đơn vị cơ động, biệt động quân, thủy quân lục chiến tới phản kích, có cố vấn Mỹ. Quân số chi tiết ★ chưa ghi rõ trong tư liệu hiện có.",
          course:"Đêm 28-12-1964 quân Giải phóng tấn công chiếm Bình Giã; các đợt phản kích của quân Sài Gòn bị chặn đánh trên đường tiến quân và quanh Bình Giã, tổn thất nặng; quân Giải phóng giữ nhiều ngày rồi chủ động rút lui.",
          meaning:"Đây là thắng lợi lớn đầu tiên của chủ lực Giải phóng ở miền Đông Nam Bộ, làm lung lay chiến lược chiến tranh đặc biệt. Bài học: đánh chiếm điểm, buộc địch phản kích vào trận địa đã chuẩn bị."},
  vt1965:{context:"Mùa hè 1965 Mỹ đổ quân chiến đấu ồ ạt vào miền Nam, mở các cuộc hành quân tìm diệt quanh căn cứ Chu Lai, Quảng Ngãi; Vạn Tường là trận đánh lớn đầu tiên giữa quân Giải phóng và quân Mỹ. Số liệu thương vong hai phía còn chênh lệch giữa các nguồn ★.",
          armies:"Quân Giải phóng miền Nam đánh đêm, áp sát để hạn chế hỏa lực không quân, pháo binh. Thủy quân lục chiến Mỹ mạnh hỏa lực và cơ động đường không. Diễn biến từng đại đội và thương vong còn chờ đọc trọn ★.",
          course:"Đêm 17 rạng 18-8-1965 quân Giải phóng tấn công các vị trí của thủy quân lục chiến Mỹ ở Vạn Tường, đánh gần, đánh đêm, gây tổn thất đáng kể rồi rút lui trước khi hỏa lực Mỹ tập trung.",
          meaning:"Vạn Tường khẳng định quân Mỹ trang bị hiện đại vẫn có thể bị đánh bại bằng chiến thuật áp sát, linh hoạt; ý nghĩa tinh thần lớn với quân và dân miền Nam buổi đầu Mỹ đổ quân."},
  d9nl1971:{context:"Đầu năm 1971 quân Sài Gòn mở cuộc hành quân Lam Sơn 719 dọc đường 9 sang Tchepone, Nam Lào, nhằm cắt đường mòn Hồ Chí Minh, trong bối cảnh Mỹ rút dần và đẩy Việt Nam hóa chiến tranh.",
          armies:"Quân Sài Gòn tiến dọc đường 9 với yểm trợ hỏa lực lớn của không quân Mỹ. Quân đội nhân dân cùng Pathet Lào chuẩn bị sẵn trận địa, dùng pháo binh, xe tăng, bộ binh chặn đánh. Quân số chi tiết ★ chưa ghi rõ trong tư liệu hiện có.",
          course:"Quân ta chặn đánh các mũi tiến công, đánh vào điểm cao và bãi đáp trực thăng tiếp tế; quân Sài Gòn tiến chậm, tổn thất tăng, cuối tháng 3-1971 phải rút lui hỗn loạn về nước.",
          meaning:"Cuộc hành quân lớn nhất của quân Sài Gòn ra ngoài biên giới thất bại, cho thấy quân Sài Gòn chưa đủ sức tự đảm đương chiến tranh; Việt Nam hóa chiến tranh bị giáng đòn nặng."}
 };
 if(window.BATTLES)BATTLES.forEach(function(b){
  var p=PHASE[b.id];
  if(p&&b.phases)b.phases.forEach(function(ph,i){ph.x=p.x[i];
   if(ph.u)ph.u.forEach(function(u,j){if(p.u[j])u[2]=p.u[j];});});
  if(DEEP[b.id])b.deep=DEEP[b.id];
 });

 /* ---- 2) The nhan vat: nam song/vai tro ---- */
 var CARD={"Thợ ngọc Phùng Nguyên": ["★ chưa rõ năm sống", "Thợ chế tác ngọc thời Phùng Nguyên (nhân vật đại diện)"], "Cư dân Hòa Bình cổ": ["★ chưa rõ năm sống", "Cư dân hang động thời Hòa Bình cổ (nhóm người đại diện)"], "Lạc tướng Cao Sơn": ["★ chưa rõ năm sống (truyền thuyết)", "Lạc tướng vùng trung du thời Văn Lang (hình tượng đại diện)"], "Thánh Gióng (truyền thuyết)": ["★ chưa rõ năm sống (truyền thuyết)", "Anh hùng truyền thuyết chống giặc Ân"], "Người thợ đúc trống đồng Ngọc Lũ": ["★ chưa rõ năm sống", "Thợ đúc trống đồng Đông Sơn (nhân vật đại diện)"], "Thủ lĩnh Đông Sơn (khuyết danh)": ["★ chưa rõ năm sống", "Thủ lĩnh cộng đồng Đông Sơn (hình tượng đại diện)"], "Trưng Nhị": ["★ chưa rõ năm sinh – mất năm 43", "Em gái Trưng Trắc, đồng lãnh đạo khởi nghĩa chống nhà Hán"], "Trưng Trắc": ["★ chưa rõ năm sinh – mất năm 43", "Lãnh đạo khởi nghĩa chống nhà Hán, xưng Trưng Vương"], "Triệu Thị Trinh": ["226 – 248", "Nữ anh hùng chống nhà Ngô (cùng người với Bà Triệu, chưa gộp ★)"], "Phạm Tu": ["★ chưa rõ năm sinh – năm mất (hoạt động 541–548)", "Tướng của Lý Bí thời Vạn Xuân"], "Triệu Quang Phục": ["★ chưa rõ năm sinh – mất năm 571", "Lãnh đạo kháng chiến Vạn Xuân ở đầm Dạ Trạch"], "Lý Phật Tử": ["★ chưa rõ năm sinh – năm mất", "Vua Vạn Xuân sau Triệu Quang Phục"], "Đinh Tiên Hoàng": ["924 – 979", "Hoàng đế khai quốc nhà Đinh (cùng người với Đinh Bộ Lĩnh, chưa gộp ★)"], "Khuông Việt đại sư": ["933 – 1011", "Thiền sư, quốc sư đầu triều Đinh – Tiền Lê"], "Dương Vân Nga": ["★ chưa rõ năm sinh – năm mất (hoạt động cuối thế kỷ X)", "Hoàng hậu nhà Đinh rồi nhà Tiền Lê"], "Lý Thánh Tông": ["1023 – 1072", "Hoàng đế nhà Lý, người đổi quốc hiệu Đại Việt"], "Trần Thủ Độ": ["1194 – ★ chưa rõ năm mất", "Thái sư nhà Trần, người dựng nền chuyển giao Lý–Trần"], "Huyền Trân": ["1287 – 1340", "Công chúa nhà Trần, hoàng hậu Champa (trùng người với Công chúa Huyền Trân, chưa gộp ★)"], "Hồ Nguyên Trừng": ["★ chưa rõ năm sinh – năm mất", "Hoàng tử nhà Hồ, nhà chế tạo súng thần cơ"], "Trương Phụ": ["★ chưa rõ năm sinh – năm mất", "Tướng nhà Minh xâm lược Đại Ngu"], "Ngô Sĩ Liên": ["★ chưa rõ năm sinh – năm mất", "Sử quan nhà Lê sơ, tác giả Đại Việt sử ký toàn thư"], "Nguyễn Hoàng": ["1525 – 1613", "Chúa Tiên, người đặt nền cơ nghiệp chúa Nguyễn ở Đàng Trong"], "Trịnh Kiểm": ["1503 – 1570", "Chúa Trịnh đầu tiên, nắm binh quyền Nam triều"], "Nguyễn Thiếp": ["1759 – 1804", "Danh sĩ, ẩn sĩ La Sơn thời Tây Sơn"], "Bùi Thị Xuân": ["Khoảng 1771 – 1802 ★", "Nữ tướng Tây Sơn"], "Nguyễn Nhạc": ["1743 – 1793", "Hoàng đế Thái Đức, anh cả ba anh em Tây Sơn"], "Minh Mạng": ["1791 – 1841", "Hoàng đế nhà Nguyễn, cải cách hành chính 1831–1832"], "Tự Đức": ["1829 – 1883", "Hoàng đế nhà Nguyễn trị vì lâu nhất (1847–1883)"], "Nguyễn Ái Quốc": ["1890 – 1969", "Tên gọi thời trẻ của Hồ Chí Minh"], "Trần Trọng Kim": ["1883 – ★ chưa rõ năm mất", "Học giả, tác giả Việt Nam sử lược, thủ tướng năm 1945"], "Henri Navarre": ["1898 – 1983", "Tổng chỉ huy quân Pháp ở Đông Dương thời Điện Biên Phủ"], "Thích Quảng Đức": ["1897 – 1963", "Hòa thượng tự thiêu năm 1963 phản đối đàn áp Phật giáo"], "Nguyễn Văn Thiệu": ["1923 – 2001", "Tổng thống Việt Nam Cộng hòa"], "Henry Kissinger": ["1923 – 2023", "Cố vấn an ninh, ngoại trưởng Mỹ thời chiến tranh Việt Nam"], "Pol Pot": ["1925 – 1998", "Lãnh đạo Khmer Đỏ ở Campuchia"], "Đặng Tiểu Bình": ["1904 – 1997", "Lãnh đạo Trung Quốc thời chiến tranh biên giới 1979"], "Edward Miller": ["★ chưa rõ năm sinh – năm mất", "Sử gia Mỹ, tác giả Misalliance về Ngô Đình Diệm"]};
 if(window.FIGURES)FIGURES.forEach(function(f){var c=CARD[f.name];if(c){f.years=c[0];f.role=c[1];}});

 /* ---- 4) Do vui: xao vi tri dap an deu, giu dap an dung ---- */
 if(window.QUIZ)QUIZ.forEach(function(q,i){
  if(!q.o||q.o.length!==4)return;
  var target=i%4,correct=q.o[q.a];
  if(q.a!==target){var tmp=q.o[target];q.o[target]=correct;q.o[q.a]=tmp;q.a=target;}
 });

 /* ---- 5) Nguon: tag/tagName mot-mot + sao muc doc ---- */
 var TAGMAP={
  "Quốc sử chính thống":["off","Quốc sử chính thống"],
  "Chính thống / triều đình":["off","Quốc sử chính thống"],
  "Thông sử Viện Sử học":["off","Quốc sử chính thống"],
  "Nghiên cứu nước ngoài":["for","Nghiên cứu nước ngoài"],
  "Nghiên cứu nước ngoài — chưa đọc được · thứ cấp/tổng hợp":["for","Nghiên cứu nước ngoài"],
  "Phân tích quân sự nước ngoài":["for","Nghiên cứu nước ngoài"],
  "Khảo cổ & dân gian":["arc","Khảo cổ & dân gian"],
  "Khảo cổ & Dân gian":["arc","Khảo cổ & dân gian"],
  "Truyền thuyết & dã sử":["arc","Khảo cổ & dân gian"],
  "Truyền thuyết & dã sử · thứ cấp/tổng hợp":["arc","Khảo cổ & dân gian"],
  "Truyền thuyết & dã sử · sách kinh giáng bút":["arc","Khảo cổ & dân gian"],
  "Dã sử & tín ngưỡng":["arc","Khảo cổ & dân gian"],
  "Nghiên cứu tín ngưỡng":["arc","Khảo cổ & dân gian"]
 };
 if(window.LIBRARY)LIBRARY.forEach(function(x){
  var g=TAGMAP[x.tagName]||["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước"];
  x.tag=g[0];x.tagName=g[1];
  if(((x.meta||"")+(x.desc||"")).indexOf("★")<0)
   x.desc=(x.desc||"")+" ★ Mức đọc: chưa ghi đầy đủ trong mục này.";
 });

 /* ---- 7) FIG_EXTRA mo coi + PERIODS figures gay: noi alias an toan ---- */
 if(window.FIG_EXTRA){
  /* Dinh Bo Linh -> the Dinh Tien Hoang (chua co FIG_EXTRA); khong gop ho so */
  if(FIG_EXTRA["Đinh Bộ Lĩnh"]&&!FIG_EXTRA["Đinh Tiên Hoàng"])
   FIG_EXTRA["Đinh Tiên Hoàng"]=FIG_EXTRA["Đinh Bộ Lĩnh"];
  delete FIG_EXTRA["Đinh Bộ Lĩnh"];
  /* Le Loi/Hai Thuong: noi dung da hien o the dich voi ban day hon -> bo khoa trung */
  delete FIG_EXTRA["Lê Lợi"];
  delete FIG_EXTRA["Hải Thượng Lãn Ông"];
  /* Dang Thuy Tram/Tran Van Giau: khong co the, khong tu tao ho so -> giu, ghi sao o danh sach thieu */
 }
 var ALIAS={"Hùng Vương":"Hùng Vương (truyền thuyết)","An Dương Vương (Thục Phán)":"An Dương Vương",
  "Lý Nam Đế":"Lý Bí (Lý Nam Đế)","Đinh Bộ Lĩnh":"Đinh Bộ Lĩnh (Đinh Tiên Hoàng)",
  "Lê Hoàn":"Lê Hoàn (Lê Đại Hành)","Lê Đại Hành":"Lê Hoàn (Lê Đại Hành)",
  "Lê Lợi":"Lê Lợi (Lê Thái Tổ)","Mạc Đăng Dung":"Mạc Đăng Dung (Mạc Thái Tổ)",
  "Nguyễn Ánh":"Gia Long (Nguyễn Ánh)","Nguyễn Huệ":"Nguyễn Huệ (Quang Trung)",
  "Gia Long":"Gia Long (Nguyễn Ánh)","Hải Thượng Lãn Ông":"Hải Thượng Lãn Ông (Lê Hữu Trác)"};
 if(window.PERIODS)PERIODS.forEach(function(p){
  if(!p.figures)return;
  var seen={},out=[];
  p.figures.forEach(function(f){var g=ALIAS[f]||f;if(!seen[g]){seen[g]=1;out.push(g);}});
  p.figures=out;
 });
 if(typeof renderBattles==="function")try{renderBattles();}catch(e){}
 if(typeof renderFigures==="function")try{renderFigures();}catch(e){}
 if(typeof renderLibrary==="function")try{renderLibrary();}catch(e){}
 if(typeof renderLibChips==="function")try{renderLibChips();}catch(e){}
}catch(e){}
window.__V116={cache:"lich-su-viet-nam-v116",sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),
 battles:(typeof BATTLES!=="undefined"?BATTLES.length:0),quiz:(typeof QUIZ!=="undefined"?QUIZ.length:0)};
})();

/* v116: bao co ban moi khi service worker doi controller, khong tu reload gay mat cho doc */
(function(){try{
 if(!("serviceWorker" in navigator))return;
 var hadController=!!navigator.serviceWorker.controller, shown=false;
 navigator.serviceWorker.addEventListener("controllerchange",function(){
  if(!hadController||shown)return; shown=true;
  var b=document.createElement("button");b.type="button";
  b.textContent="Có bản mới — chạm để tải lại";
  b.setAttribute("style","position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:9999;padding:10px 16px;border:0;border-radius:999px;background:#8c1d18;color:#fff;font:700 14px system-ui;box-shadow:0 6px 24px rgba(0,0,0,.35)");
  b.addEventListener("click",function(){location.reload();});
  document.body.appendChild(b);
 });
}catch(e){}})();

/* v116: ban do chinh cham phong to + muc luc/bo loc thu gon sau nut mo, chip ngan */
(function(){
"use strict";
/* --- Lightbox ban do chinh --- */
try{
 var btn=document.getElementById("mainMapBtn"),lb=document.getElementById("mapLightbox"),
     sc=document.getElementById("mapLbScroll"),img=document.getElementById("mapLbImg"),
     closeBtn=document.getElementById("mapLbClose");
 function openLb(){if(!lb)return;lb.classList.remove("hidden");document.body.classList.add("map-lb-open");if(sc){sc.classList.remove("zoomed");sc.scrollTop=0;sc.scrollLeft=0;}}
 function closeLb(){if(!lb)return;lb.classList.add("hidden");document.body.classList.remove("map-lb-open");}
 if(btn)btn.addEventListener("click",openLb);
 if(closeBtn)closeBtn.addEventListener("click",closeLb);
 if(img&&sc)img.addEventListener("click",function(){sc.classList.toggle("zoomed");});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")closeLb();});
}catch(e){}
/* --- Chip ngan: chi doi nhan hien thi, giu nguyen data-* de loc dung --- */
var SHORT={
 "Thời Tiền Sử & Văn Hóa Đông Sơn":"Tiền Sử","Văn Lang – Âu Lạc":"Văn Lang",
 "Bắc Thuộc Lần Thứ Nhất & Các Cuộc Khởi Nghĩa":"Bắc thuộc 1",
 "Vạn Xuân & Bắc Thuộc Lần Hai, Lần Ba":"Vạn Xuân",
 "Khúc – Dương – Ngô: Giành Lại Độc Lập":"Khúc–Dương–Ngô",
 "Đinh – Tiền Lê: Dựng Nước Đại Cồ Việt":"Đinh–Tiền Lê",
 "Nhà Lý: Thăng Long & Văn Hiến":"Nhà Lý","Nhà Trần: Ba Lần Phá Nguyên Mông":"Nhà Trần",
 "Nhà Hồ & Hai Mươi Năm Thuộc Minh":"Nhà Hồ","Khởi Nghĩa Lam Sơn & Nhà Lê Sơ":"Lê Sơ",
 "Mạc – Lê Trung Hưng & Trịnh–Nguyễn Phân Tranh":"Phân tranh",
 "Tây Sơn & Quang Trung":"Tây Sơn","Nhà Nguyễn: Thống Nhất Rồi Suy Yếu":"Nhà Nguyễn",
 "Pháp Thuộc & Phong Trào Yêu Nước":"Pháp thuộc","Cách Mạng Tháng Tám & Lập Nước":"1945",
 "Kháng Chiến Chống Pháp":"Chống Pháp","Chia Cắt Hai Miền & Đồng Khởi":"Chia cắt",
 "Kháng Chiến Chống Mỹ & Thống Nhất":"Chống Mỹ","Thống Nhất, Biên Giới & Đổi Mới":"Sau 1975",
 "Bắc thuộc & tự chủ":"Bắc thuộc","Phân tranh & Tây Sơn":"Phân tranh","Cận – hiện đại":"Cận–hiện đại",
 "Quốc sử chính thống":"Quốc sử","Sử tư nhân, hồi ký & nghiên cứu trong nước":"Tư nhân/hồi ký",
 "Sử liệu nước ngoài":"Nước ngoài","Khảo cổ & dân gian":"Khảo cổ","Nghiên cứu hiện đại":"Nghiên cứu",
 "Địa chí & văn hóa":"Địa chí","Truyền thuyết & dân gian":"Truyền thuyết","Dã sử & giai thoại":"Dã sử",
 "Sử Trung Hoa cổ":"Sử Hoa cổ","Mục lục / bộ lọc":"Bộ lọc"
};
function shortenChips(scope){
 (scope||document).querySelectorAll(".chip,.fig-chip").forEach(function(c){
  if(c.dataset.v116short)return;
  var t=(c.textContent||"").trim();
  if(SHORT[t]){c.title=t;c.textContent=SHORT[t];c.dataset.v116short="1";}
  else if(t.length>26){c.title=t;c.textContent=t.slice(0,24).trim()+"…";c.dataset.v116short="1";}
 });
}
/* --- Thu gon moi hang chip/muc luc sau nut ☰ (ke ca nap luoi) --- */
var LABELS={"eraChips":"Lọc thời kỳ","tlFilter":"Mục lục thời kỳ","libChips":"Lọc nguồn","story52Chips":"Lọc truyện","searchChips":"Lọc kết quả"};
function compactOne(el){
 if(!el||el.dataset.v116done)return;
 el.dataset.v116done="1";
 el.classList.remove("v71-hidden");
 el.classList.add("v116-hidden");
 var label=LABELS[el.id]||"Mục lục / bộ lọc";
 var b=document.createElement("button");
 b.type="button";b.className="v116-toggle";b.textContent="☰ "+label;
 b.setAttribute("aria-expanded","false");
 b.addEventListener("click",function(){
  var hidden=el.classList.toggle("v116-hidden");
  b.setAttribute("aria-expanded",String(!hidden));
  b.textContent=(hidden?"☰ ":"✕ ")+label;
  if(!hidden)shortenChips(el.parentNode||document);
 });
 el.parentNode.insertBefore(b,el);
}
function compactAll(){
 document.querySelectorAll(".chips,.fig-chips,.toc").forEach(function(el){if(el.closest("#view-quiz,.quiz-bar"))return;compactOne(el);});
 shortenChips(document);
}
compactAll();
try{
 var rafPending=false;
 function scheduleCompact(){
  if(rafPending)return; rafPending=true;
  var run=function(){rafPending=false;compactAll();};
  if(window.requestAnimationFrame)requestAnimationFrame(run);else setTimeout(run,16);
 }
 var mo=new MutationObserver(function(muts){
  var need=false;
  muts.forEach(function(m){
   if(!m.addedNodes)return;
   for(var i=0;i<m.addedNodes.length;i++){
    var n=m.addedNodes[i];
    if(n.nodeType!==1)continue;
    if(n.closest&&n.closest("#libraryGrid,#figureGrid,#battleGrid,#periodGrid"))continue;
    if((n.classList&&(n.classList.contains("chips")||n.classList.contains("fig-chips")||n.classList.contains("toc")))||(n.querySelector&&n.querySelector(".chips,.fig-chips,.toc"))){need=true;break;}
   }
  });
  if(need)scheduleCompact();
 });
 ["view-periods","view-timeline","view-library","view-stories52","searchView"].forEach(function(id){
  var el=document.getElementById(id);if(el)mo.observe(el,{childList:true,subtree:true});
 });
}catch(e){}
window.__V116_MAP={mainMap:"ban-do-lich-su.webp",lightbox:!!document.getElementById("mapLightbox"),compactToc:true,shortChips:true};
})();

/* ===== v117: Lich Su Viet Nam tap 1 PDF full Linh gui ===== */
(function(){
"use strict";
var NEW=[{"tag":"off","tagName":"Nghiên cứu hiện đại","name":"Lịch Sử Việt Nam tập 1 — Từ khởi thủy đến thế kỷ X (Vũ Duy Mền chủ biên, tái bản 2017)","meta":"PDF full 673 trang Linh gửi 25/12/2026, NXB Khoa học Xã hội, tái bản lần thứ nhất có bổ sung sửa chữa, ISBN 978-604-944-924-6; mức đọc: mục lục toàn tập, nội dung thật các chương I–IX và phụ lục ở chỗ bổ sung (tr.25–634), chưa đối chiếu bản in giấy ★","desc":"Tập 1 của bộ Lịch Sử Việt Nam 15 tập của Viện Sử học: nguyên thủy, Văn Lang, Âu Lạc, Bắc thuộc tới thế kỷ VI, kinh tế văn hóa Giao Châu VI–X, Tùy–Đường và khởi nghĩa tự chủ, làng xã Bắc thuộc, Champa và Phù Nam, kèm phụ lục quan An Nam đô hộ phủ, phả hệ Phù Nam – Chân Lạp và thư tịch cổ Trung Quốc. V117 dùng sách bổ sung 23 bài sự kiện mỏng thời Văn Lang – Âu Lạc – Bắc thuộc – Champa – Phù Nam – tự chủ và 6 hồ sơ nhân vật, viết lại lời gốc, ghi trang, điểm tranh cãi giữ ★, không chép nguyên văn."}];
try{if(typeof LIBRARY!=="undefined"){NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V117={cache:'lich-su-viet-nam-v131',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),tap1:true};
})();

/* ===== v118: Lich Su Viet Nam tap 2 DOCX Linh gui ===== */
(function(){
"use strict";
var NEW=[{"tag":"off","tagName":"Nghiên cứu hiện đại","name":"Lịch Sử Việt Nam tập 2 — Từ thế kỷ X đến thế kỷ XIV (Trần Thị Vinh chủ biên, 2013)","meta":"DOCX full Linh gửi 25/12/2026, NXB Khoa học Xã hội, Hà Nội 2013, mục lục tới tr.661; mức đọc: mục lục toàn tập, nội dung thật chương IV–XII ở chỗ bổ sung Lý–Trần (tr.147–656), chưa đối chiếu bản in giấy ★","desc":"Tập 2 của bộ Lịch Sử Việt Nam 15 tập của Viện Sử học: nhà Ngô, Đinh, Tiền Lê, chính trị/kinh tế/văn hóa thời Lý, kháng chiến chống Tống 1075–1077, chính trị/kinh tế/văn hóa thời Trần, ba lần kháng Nguyên và Champa thế kỷ X–XIV. Bổ sung v118 viết lại lời gốc, ghi chương/trang, số liệu tranh cãi giữ ★."}];
try{if(typeof LIBRARY!=="undefined"){NEW.forEach(function(ns){if(!LIBRARY.some(function(x){return x.name===ns.name}))LIBRARY.push(ns);});var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V118={cache:'lich-su-viet-nam-v118',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),tap2:true};
})();

/* ===== v119: tap 4 va tap 5 DOCX Linh gui, chong trung nguon tap 5 cu ===== */
(function(){
"use strict";
var TAP4={"tag":"off","tagName":"Nghiên cứu hiện đại","name":"Lịch Sử Việt Nam tập 4 — Từ thế kỷ XVII đến thế kỷ XVIII (Trần Thị Vinh chủ biên, 2017)","meta":"DOCX full Linh gửi 25/12/2026, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 648 trang, ISBN 978-604-944-927-7; mức đọc: mục lục và nội dung thật 12 chương ở chỗ bổ sung Trịnh–Nguyễn, Tây Sơn (tr.23–586), bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★","desc":"Tập 4 của bộ Lịch Sử Việt Nam 15 tập của Viện Sử học: phân liệt Đàng Trong Đàng Ngoài, chính trị hai Đàng, mở cõi phía Nam và biển đảo, kinh tế nông nghiệp công thương, khủng hoảng và khởi nghĩa nông dân, phong trào và triều Tây Sơn, tư tưởng văn hóa XVII–XVIII. Bổ sung v119 viết lại lời gốc, ghi chương/trang, số liệu tranh cãi giữ ★."};
try{if(typeof LIBRARY!=="undefined"){
if(!LIBRARY.some(function(x){return x.name===TAP4.name}))LIBRARY.push(TAP4);
var old=LIBRARY.find(function(x){return x.name==="Lịch Sử Việt Nam tập 5 (Viện Sử học)"});
if(old){old.name="Lịch Sử Việt Nam tập 5 — Từ năm 1802 đến năm 1858 (Trương Thị Yến chủ biên, 2017)";old.meta="DOCX full Linh gửi 25/12/2026 thay bản đọc trực tuyến mục lục cũ, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 720 trang; mức đọc: lời nói đầu, mục lục và nội dung thật 10 chương ở chỗ bổ sung triều Nguyễn 1802–1858 (tr.19–691), bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★";old.desc="Tập 5 của bộ Lịch Sử Việt Nam 15 tập của Viện Sử học: nhà nước quân chủ chuyên chế, hành chính địa phương và làng xã, ruộng đất nông nghiệp, công thương nghiệp, đối ngoại, phong trào đấu tranh, văn hóa và âm mưu xâm lược của Pháp tới 1858. Nguồn cũ đọc mục lục đã được cập nhật tại chỗ bằng DOCX full, không nhân đôi nguồn. Bổ sung v119 viết lại lời gốc, ghi chương/trang, tranh cãi giữ ★.";}
var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V119={cache:'lich-su-viet-nam-v119',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),tap4:true,tap5:true};
})();

/* ===== v120: tap 3 va tap 6 DOCX Linh gui, chong trung nguon tap 6 cu ===== */
(function(){
"use strict";
var TAP3={"tag":"off","tagName":"Nghiên cứu hiện đại","name":"Lịch Sử Việt Nam tập 3 — Từ thế kỷ XV đến thế kỷ XVI (Tạ Ngọc Liễn chủ biên, 2017)","meta":"DOCX full Linh gửi 25/12/2026, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 660 trang, ISBN 978-604-944-926-0; mức đọc: mục lục toàn tập và nội dung thật 10 chương ở chỗ bổ sung Hồ, Lam Sơn, Lê sơ, Mạc, Nam–Bắc triều (tr.27–538), bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★","desc":"Tập 3 của bộ Lịch Sử Việt Nam 15 tập của Viện Sử học: triều Hồ, kháng chiến chống Minh và khởi nghĩa Lam Sơn, bộ máy nhà nước, làng xã, pháp luật và đối ngoại, kinh tế, văn hóa triều Lê thế kỷ XV, khủng hoảng suy vong, triều Mạc và chiến tranh Nam–Bắc triều thế kỷ XVI. Bổ sung v120 viết lại lời gốc, ghi chương/trang, tranh cãi giữ ★."};
try{if(typeof LIBRARY!=="undefined"){
if(!LIBRARY.some(function(x){return x.name===TAP3.name}))LIBRARY.push(TAP3);
var old=LIBRARY.find(function(x){return x.name==="Lịch Sử Việt Nam tập 6 — 1858–1890 (Viện Sử học)"});
if(old){old.name="Lịch Sử Việt Nam tập 6 — Từ năm 1858 đến năm 1896 (Võ Kim Cương chủ biên, 2017)";old.meta="DOCX full Linh gửi 25/12/2026 thay bản Scribd đọc mục lục cũ, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 468 trang, ISBN 978-604-944-929-1; mức đọc: mục lục toàn tập và nội dung thật 5 chương ở chỗ bổ sung kháng Pháp 1858–1896 (tr.25–424), bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★";old.desc="Tập 6 của bộ Lịch Sử Việt Nam 15 tập của Viện Sử học: Việt Nam trước khi Pháp xâm lược, kháng chiến 1858–1873, kháng chiến Bắc Kỳ và Trung Kỳ 1873–1884, phong trào Cần Vương 1885–1890 và chuyển biến chính trị kinh tế xã hội nửa cuối thế kỷ XIX. Nguồn cũ đọc mục lục đã được cập nhật tại chỗ bằng DOCX full, không nhân đôi nguồn. Bổ sung v120 viết lại lời gốc, ghi chương/trang, tranh cãi giữ ★.";}
var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V120={cache:'lich-su-viet-nam-v120',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),tap3:true,tap6:true};
})();


/* ===== v121: tap 8, 9, 10, 11 DOCX Linh gui, chong trung 4 nguon cu ===== */
(function(){
"use strict";
var UPD=[["Lịch Sử Việt Nam tập 8 — 1919–1930 (Tạ Thị Thúy chủ biên, 2017)", "Lịch Sử Việt Nam tập 8 — Từ năm 1919 đến năm 1930 (Tạ Thị Thúy chủ biên, 2017)", "DOCX full Linh gửi 25/12/2026 thay bản đọc mục lục cũ, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 612 trang, ISBN 978-604-944-931-4; mức đọc: mục lục toàn tập và nội dung thật các chương I–IX ở chỗ bổ sung khai thác thuộc địa, giai cấp, Nguyễn Ái Quốc, Quốc dân Đảng/Yên Bái, ba tổ chức cộng sản và thành lập Đảng, bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★", "Tập 8 của bộ Lịch Sử Việt Nam 15 tập: chính sách thuộc địa, khai thác lần thứ hai, văn hóa xã hội, phân hóa giai cấp, phong trào yêu nước, các tổ chức cách mạng 1925–1929 và Đảng Cộng sản Việt Nam ra đời. Nguồn cũ đọc mục lục đã cập nhật tại chỗ bằng DOCX full, không nhân đôi. Bổ sung v121 viết lại lời gốc, ghi chương/trang, tranh cãi giữ ★."], ["Lịch Sử Việt Nam tập 9 — 1930–1945 (Viện Sử học)", "Lịch Sử Việt Nam tập 9 — Từ năm 1930 đến năm 1945 (Tạ Thị Thúy chủ biên, 2017)", "DOCX full Linh gửi 25/12/2026 thay bản đọc mục lục cũ, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 760 trang, ISBN 978-604-944-932-1; mức đọc: mục lục toàn tập và nội dung thật chương I–VI ở chỗ bổ sung Xô viết Nghệ Tĩnh, khủng bố trắng, Mặt trận Dân chủ, Việt Minh, nạn đói, 9/3/1945, Cách mạng tháng Tám và văn hóa, bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★", "Tập 9 của bộ Lịch Sử Việt Nam 15 tập: khủng hoảng 1930–1935, phong trào cách mạng, dân chủ 1936–1939, Pháp–Nhật cai trị và Tổng khởi nghĩa 1945. Nguồn cũ đọc mục lục đã cập nhật tại chỗ bằng DOCX full, không nhân đôi. Bổ sung v121 viết lại lời gốc, ghi chương/trang, tranh cãi giữ ★."], ["Lịch Sử Việt Nam tập 10 — 1945–1950 (Đinh Thị Thu Cúc chủ biên)", "Lịch Sử Việt Nam tập 10 — Từ năm 1945 đến năm 1950 (Đinh Thị Thu Cúc chủ biên, 2017)", "DOCX full Linh gửi 25/12/2026 thay bản đọc mẫu cũ, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 628 trang, ISBN 978-604-944-933-8; mức đọc: nội dung thật chương I–VI ở chỗ bổ sung chính quyền 1945–1946, Hiệp định Sơ bộ/Tạm ước, toàn quốc kháng chiến, Việt Bắc 1947, hậu phương, ngoại giao 1950 và Biên giới 1950, mục lục trong DOCX mất phần lớn nên trang trước tr.448 là ước tính ★, bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★", "Tập 10 của bộ Lịch Sử Việt Nam 15 tập: dựng nước và kháng chiến 1945–1950. Nguồn cũ đọc mẫu đã cập nhật tại chỗ bằng DOCX full, không nhân đôi. Bổ sung v121 viết lại lời gốc, ghi chương/trang, tranh cãi giữ ★."], ["Lịch Sử Việt Nam tập 11 — 1951–1954 (Nguyễn Văn Nhật chủ biên)", "Lịch Sử Việt Nam tập 11 — Từ năm 1951 đến năm 1954 (Nguyễn Văn Nhật chủ biên, 2017)", "DOCX full Linh gửi 25/12/2026 thay bản đọc mục lục cũ, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 500 trang, ISBN 978-604-944-934-5; mức đọc: mục lục toàn tập và nội dung thật chương I–VI ở chỗ bổ sung Đại hội II, Hòa Bình, Tây Bắc, Thượng Lào, Đông Xuân 1953–1954, Điện Biên Phủ, Geneva và giảm tô/cải cách ruộng đất, bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★", "Tập 11 của bộ Lịch Sử Việt Nam 15 tập: hậu phương, tiến công chiến lược Đông Xuân 1953–1954, Điện Biên Phủ và Geneva. Nguồn cũ đọc mục lục đã cập nhật tại chỗ bằng DOCX full, không nhân đôi. Bổ sung v121 viết lại lời gốc, ghi chương/trang, tranh cãi giữ ★."]];
try{if(typeof LIBRARY!=="undefined"){UPD.forEach(function(u){var old=LIBRARY.find(function(x){return x.name===u[0]});if(old){old.name=u[1];old.meta=u[2];old.desc=u[3];}else if(!LIBRARY.some(function(x){return x.name===u[1]})){LIBRARY.push({tag:"off",tagName:"Nghiên cứu hiện đại",name:u[1],meta:u[2],desc:u[3]});}});var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V121={cache:'lich-su-viet-nam-v121',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),tap8:true,tap9:true,tap10:true,tap11:true};
})();


/* ===== v122: tap 12, 13, 14, 15 DOCX Linh gui, chong trung nguon cu, app chi toi 1989 ===== */
(function(){
"use strict";
var UPD=[["Lịch Sử Việt Nam tập 12 (Viện Sử học)", "Lịch Sử Việt Nam tập 12 — Từ năm 1954 đến năm 1965 (Trần Đức Cường chủ biên, 2014)", "DOCX full Linh gửi 25/12/2026 thay hai bản đọc mục lục trực tuyến cũ, NXB Khoa học Xã hội, Hà Nội 2014; mức đọc: mục lục toàn tập và nội dung thật chương I–IV ở chỗ bổ sung miền Bắc khôi phục, miền Nam đấu tranh và Đồng Khởi, xây dựng miền Bắc 1961–1965, chiến tranh đặc biệt, bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★", "Tập 12 của bộ Lịch Sử Việt Nam 15 tập: hai miền sau Genève, Đồng Khởi, Mặt trận Giải phóng và chiến tranh đặc biệt tới 1965. Nguồn cũ đọc mục lục đã cập nhật tại chỗ bằng DOCX full, không nhân đôi. Bổ sung v122 viết lại lời gốc, ghi chương/trang, số liệu tranh cãi giữ ★."], ["Lịch Sử Việt Nam tập 13 (Viện Sử học)", "Lịch Sử Việt Nam tập 13 — Từ năm 1965 đến năm 1975 (Nguyễn Văn Nhật chủ biên, 2017)", "DOCX full Linh gửi 25/12/2026 thay bản Scribd đọc 215/588 trang cũ, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 588 trang, ISBN 978-604-944-936-9; mức đọc: mục lục toàn tập và nội dung thật chương I–VI ở chỗ bổ sung chiến tranh cục bộ, Tết Mậu Thân, Việt Nam hóa, Paris, hậu phương và Tổng tiến công mùa Xuân 1975, bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★", "Tập 13 của bộ Lịch Sử Việt Nam 15 tập: kháng chiến chống Mỹ 1965–1975 và thống nhất đất nước. Nguồn cũ đọc dở đã cập nhật tại chỗ bằng DOCX full, không nhân đôi. Bổ sung v122 viết lại lời gốc, ghi chương/trang, số liệu tranh cãi giữ ★."], ["Lịch Sử Việt Nam tập 15 — 1986–2000 (Nguyễn Ngọc Mão chủ biên, 2017)", "Lịch Sử Việt Nam tập 15 — Từ năm 1986 đến năm 2000 (Nguyễn Ngọc Mão chủ biên, 2017)", "DOCX full Linh gửi 25/12/2026 thay bản Scribd đọc mục lục cũ, NXB Khoa học Xã hội, Hà Nội 2017, 448 trang, ISBN 978-604-944-938-3; mức đọc: mục lục toàn tập và nội dung thật chương I 1986–1990 ở chỗ bổ sung Đổi Mới, Khoán 10, đối ngoại và rút quân khỏi Campuchia, chỉ dùng phần tới năm 1989 theo phạm vi app, số liệu 1990 không đưa vào, bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★", "Tập 15 của bộ Lịch Sử Việt Nam 15 tập: Đổi Mới 1986–2000, app chỉ dùng tới 1989. Nguồn cũ đọc mục lục đã cập nhật tại chỗ bằng DOCX full, không nhân đôi. Bổ sung v122 viết lại lời gốc, ghi chương/trang, điểm sách không nhắc như Gạc Ma 1988 ghi ★ thiếu tài liệu."]];
var TAP14={"tag":"off","tagName":"Nghiên cứu hiện đại","name":"Lịch Sử Việt Nam tập 14 — Từ năm 1975 đến năm 1986 (Trần Đức Cường chủ biên, 2017)","meta":"DOCX full Linh gửi 25/12/2026, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 480 trang, ISBN 978-604-944-937-6; mức đọc: mục lục toàn tập và nội dung thật chương I–III ở chỗ bổ sung thống nhất nhà nước, cải tạo công thương nghiệp, hai cuộc chiến tranh biên giới, Khoán 100, giá–lương–tiền 1985 và tìm đường đổi mới, bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★","desc":"Tập 14 của bộ Lịch Sử Việt Nam 15 tập: khắc phục hậu quả chiến tranh, thống nhất nhà nước, kế hoạch năm năm lần thứ hai và thứ ba, bảo vệ biên giới Tây Nam và phía Bắc, khủng hoảng kinh tế xã hội và tìm đường đổi mới 1975–1986. Bổ sung v122 viết lại lời gốc, ghi chương/trang, số liệu tranh cãi giữ ★."};
try{if(typeof LIBRARY!=="undefined"){UPD.forEach(function(u){var old=LIBRARY.find(function(x){return x.name===u[0]});if(old){old.name=u[1];old.meta=u[2];old.desc=u[3];}else if(!LIBRARY.some(function(x){return x.name===u[1]})){LIBRARY.push({tag:"off",tagName:"Nghiên cứu hiện đại",name:u[1],meta:u[2],desc:u[3]});}});if(!LIBRARY.some(function(x){return x.name===TAP14.name}))LIBRARY.push(TAP14);var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V122={cache:'lich-su-viet-nam-v122',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),tap12:true,tap13:true,tap14:true,tap15:true};
})();

/* ===== v123: tap 7 DOCX Linh gui, du bo 15 tap ===== */
(function(){
"use strict";
var TAP7={"tag":"off","tagName":"Nghiên cứu hiện đại","name":"Lịch Sử Việt Nam tập 7 — Từ năm 1897 đến năm 1918 (Tạ Thị Thúy chủ biên, 2017)","meta":"DOCX full Linh gửi 25/12/2026, NXB Khoa học Xã hội, Hà Nội 2017, tái bản lần thứ nhất có bổ sung sửa chữa, 663 trang, ISBN 978-604-944-930-7; mức đọc: mục lục toàn tập và nội dung thật chương I–VIII ở chỗ bổ sung chính sách thuộc địa, khai thác lần thứ nhất, văn hóa xã hội, giai cấp, phong trào yêu nước, đấu tranh các tầng lớp và xã hội trong Chiến tranh thế giới thứ nhất (tr.25–628), bản OCR lỗi dấu, chưa đối chiếu bản in giấy ★","desc":"Tập 7 của bộ Lịch Sử Việt Nam 15 tập của Viện Sử học: chương trình Paul Doumer và khai thác thuộc địa lần thứ nhất, kinh tế, văn hóa xã hội, các giai cấp, Phan Bội Châu, Phan Châu Trinh, Đông Du, Duy Tân, chống thuế, Đông Kinh Nghĩa Thục, Yên Thế, N’Trang Lơng, lính thợ và phong trào chống Pháp trong Chiến tranh thế giới thứ nhất. Đây là tập cuối cùng còn thiếu, nay bộ 15 tập đã đủ trong app. Bổ sung v123 viết lại lời gốc, ghi chương/trang, số liệu toàn Đông Dương ghi rõ phạm vi, mâu thuẫn nội bộ của sách giữ ★."};
try{if(typeof LIBRARY!=="undefined"){if(!LIBRARY.some(function(x){return x.name===TAP7.name}))LIBRARY.push(TAP7);var st=document.querySelector('#stats');if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}}}catch(e){}
window.__V123={cache:'lich-su-viet-nam-v123',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),tap7:true,duBo15:true};
})();


/* ===== v124: chuan hoa tagName o CUOI (sau moi khoi v117-v123 day nguon),
   toi uu may tinh/GitHub nang do, khong APK ===== */
(function(){
"use strict";
var TAGMAP124={
 "Quốc sử chính thống":["off","Quốc sử chính thống"],
 "Chính thống / triều đình":["off","Quốc sử chính thống"],
 "Thông sử Viện Sử học":["off","Quốc sử chính thống"],
 "Nghiên cứu hiện đại":["off","Quốc sử chính thống"],
 "Nghiên cứu nước ngoài":["for","Nghiên cứu nước ngoài"],
 "Nghiên cứu nước ngoài — chưa đọc được · thứ cấp/tổng hợp":["for","Nghiên cứu nước ngoài"],
 "Phân tích quân sự nước ngoài":["for","Nghiên cứu nước ngoài"],
 "Khảo cổ & dân gian":["arc","Khảo cổ & dân gian"],
 "Khảo cổ & Dân gian":["arc","Khảo cổ & dân gian"],
 "Truyền thuyết & dã sử":["arc","Khảo cổ & dân gian"],
 "Truyền thuyết & dã sử · thứ cấp/tổng hợp":["arc","Khảo cổ & dân gian"],
 "Truyền thuyết & dã sử · sách kinh giáng bút":["arc","Khảo cổ & dân gian"],
 "Dã sử & tín ngưỡng":["arc","Khảo cổ & dân gian"],
 "Nghiên cứu tín ngưỡng":["arc","Khảo cổ & dân gian"],
 "Hồi ký & quân sử":["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước"],
 "Không chính thống / nghiên cứu & hồi ký":["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước"],
 "Sử tư nhân, hồi ký & nghiên cứu trong nước":["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước"]
};
try{
 if(typeof LIBRARY!=="undefined"){
  LIBRARY.forEach(function(x){
   var g=TAGMAP124[x.tagName];
   if(/^Lịch Sử Việt Nam tập \d+/.test(x.name||""))g=["off","Quốc sử chính thống"];
   if(!g && x.tag==="off")g=["off","Quốc sử chính thống"];
   if(!g && x.tag==="for")g=["for","Nghiên cứu nước ngoài"];
   if(!g && x.tag==="arc")g=["arc","Khảo cổ & dân gian"];
   if(!g)g=["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước"];
   x.tag=g[0];x.tagName=g[1];
   if(((x.meta||"")+(x.desc||"")).indexOf("★")<0)
    x.desc=(x.desc||"")+" ★ Mức đọc: chưa ghi đầy đủ trong mục này.";
  });
  var st=document.querySelector('#stats');
  if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');
  if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}
 }
}catch(e){}
window.__V124={cache:'lich-su-viet-nam-v131',sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),desktop:true,tagNormalizedLast:true};
})();

/* ===== v125: sua loi an "Doc chi tiet" quay ve ban do =====
   Nguyen nhan: openPeriod/openBattle goi showView() + scrollTo(top:0),
   trong khi bai doc nam DUOI ban do chinh va luoi the, nen trang
   quay ve dau trang/ban do thay vi keo xuong bai.
   Nay: mo bai -> cuon toi dau bai doc (tru thanh cong cu sticky);
   dong bai -> tra ve dung vi tri truoc khi mo (the vua bam).
   Bam thoi ky truoc/tiep trong bai khong ghi de vi tri tra ve.
   Mo tu tab khac (tim kiem, dong thoi gian): dong xong cuon ve the
   cua thoi ky/tran do trong luoi thay vi vi tri so vo nghia. */
(function(){
"use strict";
var saved={period:null,battle:null};
function stickyH(){var t=document.querySelector(".toolbar");return t?t.getBoundingClientRect().height:0;}
function jumpTo(y){
 y=Math.max(0,Math.round(y));
 try{window.scrollTo({top:y,behavior:"instant"});}
 catch(e){window.scrollTo(0,y);}
}
function afterLayout(fn){
 if(window.requestAnimationFrame)requestAnimationFrame(function(){requestAnimationFrame(fn);});
 else setTimeout(fn,30);
}
function scrollToEl(el){
 if(!el)return;
 afterLayout(function(){
  var y=el.getBoundingClientRect().top+window.scrollY-stickyH()-10;
  if(Math.abs(y-window.scrollY)<window.innerHeight*1.2){
   try{window.scrollTo({top:Math.max(0,y),behavior:"smooth"});return;}catch(e){}
  }
  jumpTo(y);
 });
}
function restore(key,fallbackEl){
 var y=saved[key];saved[key]=null;
 afterLayout(function(){
  if(y!=null){jumpTo(y);return;}
  if(fallbackEl)scrollToEl(fallbackEl);
 });
}
function viewOn(id){var v=document.getElementById(id);return !!(v&&v.classList.contains("on"));}
try{
 if(typeof openPeriod==="function"){
  var _op125=openPeriod;
  openPeriod=function(i){
   var reader=document.getElementById("periodReader");
   var wasOpen=reader&&!reader.classList.contains("hidden");
   if(!wasOpen)saved.period=viewOn("view-periods")?window.scrollY:null;
   var r=_op125(i);
   scrollToEl(document.getElementById("periodReader"));
   return r;
  };
 }
 if(typeof closePeriod==="function"){
  var _cp125=closePeriod;
  closePeriod=function(){
   var r=_cp125();
   var card=null;
   if(typeof curPeriod!=="undefined"&&curPeriod!=null)
    card=document.querySelector('#periodGrid .card[data-p="'+curPeriod+'"]');
   restore("period",card);
   return r;
  };
 }
 if(typeof openBattle==="function"){
  var _ob125=openBattle;
  openBattle=function(i){
   var reader=document.getElementById("battleReader");
   var wasOpen=reader&&!reader.classList.contains("hidden");
   if(!wasOpen)saved.battle=viewOn("view-battles")?window.scrollY:null;
   var r=_ob125(i);
   /* Nut quay lai goc cuon ve dau trang: thay bang ban sao giu nguyen
      chu/ve ngoai, gan handler dong bai + tra ve vi tri cu. */
   var back=document.getElementById("bBack");
   if(back&&!back.dataset.v125){
    var nb=back.cloneNode(true);nb.dataset.v125="1";
    back.parentNode.replaceChild(nb,back);
    nb.addEventListener("click",function(){
     var br=document.getElementById("battleReader"),bg=document.getElementById("battleGrid");
     if(br)br.classList.add("hidden");
     if(bg)bg.classList.remove("hidden");
     try{history.pushState(null,"","#tab=battles");}catch(e){}
     var card=(typeof curBattle!=="undefined"&&curBattle!=null)?
      document.querySelector('#battleGrid .card[data-b="'+curBattle+'"]'):null;
     restore("battle",card);
    });
   }
   scrollToEl(document.getElementById("battleReader"));
   return r;
  };
 }
 /* Mo app bang link sau #period=.../#battle=...: bai da mo san truoc khi
    khoi v125 chay, cuon thang toi bai thay vi dung o ban do. */
 if(/^#period=/.test(location.hash||"")){
  var pr=document.getElementById("periodReader");
  if(pr&&!pr.classList.contains("hidden"))scrollToEl(pr);
 }else if(/^#battle=/.test(location.hash||"")){
  var br2=document.getElementById("battleReader");
  if(br2&&!br2.classList.contains("hidden"))scrollToEl(br2);
 }
}catch(e){}
window.__V125={cache:"lich-su-viet-nam-v131",scrollToReader:true,restoreOnClose:true,
 dating:{nguoiToiCo:"400.000-530.000 nam truoc, ESR Thẩm Khuyên/Thẩm Hai (tap 1, tr.29) ★",
  phungNguyen:"cuoi thien nien ky III - nua dau thien nien ky II TCN, ghi gon 2000-1500 TCN (tap 1, tr.90-91) ★"}};
})();
/* ===== v126: ra soat rieng tab nhan vat, viet lai toan bo 199 ho so ===== */
window.__V126={cache:"lich-su-viet-nam-v131",figuresRewritten:199,supplementWords:339783,profiles5000:132,profiles6000:7,sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0)};
/* ===== v128: xoa 12 nhan vat Linh chot, bo sung 5 ho so, ra soat vua chua ===== */
(function(){
 var DEL=["Hồ Xuân Hương","Hoàng Minh Thảo","Trương Hữu Quýnh","Huỳnh Tấn Phát","Trần Huy Liệu","Kiến Phúc","Lê Phụng Hiểu","Trương Phụ","Lê Cung Hoàng","Nguyễn Thị Lộ","Phan Thanh Giản","Lê Đức Thọ"];
 try{
  if(typeof FIGURES!=="undefined"&&Array.isArray(FIGURES)){
   for(var i=FIGURES.length-1;i>=0;i--) if(DEL.indexOf(FIGURES[i].name)>=0) FIGURES.splice(i,1);
  }
  if(typeof PERIODS!=="undefined") PERIODS.forEach(function(p){
   if(p&&Array.isArray(p.figures)) p.figures=p.figures.filter(function(n){return DEL.indexOf(n)<0;});
  });
  if(window.__V51_FIG) DEL.forEach(function(n){delete window.__V51_FIG[n];});
  if(Array.isArray(window.__V71_FIG_INDEX)) window.__V71_FIG_INDEX=window.__V71_FIG_INDEX.filter(function(n){return DEL.indexOf(n)<0;});
 }catch(e){}
 window.__V127={cache:"lich-su-viet-nam-v131",deletedFigures:DEL.length,
  note:"Kien Phuc xoa o tab nhan vat, giu ho so vua/chua theo danh sach 81"};
})();
/* ===== v129: nguon moi Linh gui 25/12, bo sung 44 ho so vua/chua ===== */
(function(){
var NEW129=[
["off","Quốc sử chính thống","Đại Việt Sử Ký Toàn Thư — Ngô Sĩ Liên và các sử thần Lê","PDF Linh gửi 25/12/2026, 2.546 trang, bản kéo tới 1675; mức đọc: nội dung thật từng vị vua/chúa ở chỗ bổ sung v129 (quyển XVI–XXI cho Lê Trung Hưng/chúa Trịnh), chưa đối chiếu bản in giấy ★","Quốc sử biên niên nền tảng của Đại Việt, từ Hồng Bàng tới Lê Trung Hưng. V129 lôi nội dung thật từng vị trong 44 hồ sơ vua/chúa chưa đạt chuẩn, ghi trang PDF, đối chiếu Cương mục chỗ khác nhau ghi song song ★, viết lại lời gốc."],
["off","Quốc sử chính thống","Khâm Định Việt Sử Thông Giám Cương Mục — Quốc sử quán triều Nguyễn","PDF Linh gửi 25/12/2026; mức đọc: nội dung thật Tiền Biên và Chính Biên quyển XXVIII–XLVII ở chỗ bổ sung vua Lê/chúa Trịnh/chúa Nguyễn v129, kèm lời phê/lời chua, chưa đối chiếu bản in ★","Biên niên chính thống triều Nguyễn, góc nhìn tôn Nguyễn chống Trịnh ghi rõ khi dùng. V129 dùng chi tiết từng năm triều Lê Trung Hưng, phủ chúa Trịnh và Đàng Trong, viết lại lời gốc, tranh cãi ghi ★."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Việt Sử Toàn Thư — Phạm Văn Sơn","PDF Linh gửi 25/12/2026; mức đọc: nội dung thật các đoạn vua/chúa bổ sung v129 (khoảng tr.111–380, 519–520), chỗ sai lệch so với Toàn thư/Cương mục ghi rõ không dùng ★","Thông sử tư nhân thế kỷ XX, mạch kể liền và nhiều chi tiết phụ. App đối chiếu với chính sử, chỉ dùng khi khớp hoặc ghi rõ dị bản ★."],
["off","Quốc sử chính thống","Đại Nam Thực Lục — bản DOC đủ 10 tập Linh gửi","DOC tập 1–10 Linh gửi 25/12/2026; mức đọc: tập 1 Tiền biên nội dung thật chúa Nguyễn ở chỗ bổ sung, tập 2–9 kiểm tra Chính biên, tập 10 chỉ mục, trích text một số tập lỗi font ★; Pham_le.doc là phàm lệ biên tập","Thực lục triều Nguyễn đủ bộ bản DOC, bổ sung cho 10 mục Thư Viện Hoa Sen trước đây mới mục lục. V129 dùng Tiền biên cho Chúa Nghĩa/Minh/Định Vương/Tân Chính, ghi quyển, viết lại lời gốc."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Đời Sống Cung Đình Triều Nguyễn — Tôn Thất Bình","PDF scan Linh gửi 25/12/2026, không lớp text trích được; mức đọc: kiểm tra cấu trúc, chưa lôi chi tiết ★","Sách về đời sống cung đình Huế. Bản scan chưa trích text nên v129 chưa gán chi tiết, ghi ★ chờ bản đọc được."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Các Trận Đánh Quan Trọng Trong Lịch Sử Việt Nam","PDF Linh gửi 25/12/2026; mức đọc: kiểm tra danh sách trận, ebook tổng hợp diễn đàn, số quân phóng đại ghi ★","Tuyển trận đánh phổ thông. App chỉ đối chiếu khung trận, không lấy số quân/thương vong làm con số chốt ★."],
["off","Quốc sử chính thống","Đồng Khánh, Khải Định Chính Yếu","PDF Linh gửi 25/12/2026; mức đọc: kiểm tra cấu trúc, dùng đối chiếu vua Nguyễn cuối khi bổ sung sau ★","Chính yếu hai triều Đồng Khánh, Khải Định thời Pháp thuộc. V129 ghi nguồn, chi tiết từng điều chờ đọc sâu ★."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Chiến Trường Tống – Lý","PDF Linh gửi 25/12/2026; mức đọc: kiểm tra phạm vi, chỉ chiến tranh Lý–Tống ★","Chuyên đề chiến trường thời Lý Thường Kiệt phạt Tống, dùng cho trận/sự kiện thời Lý khi bổ sung sau."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Bình Định An Nam Chiến Đồ","PDF Linh gửi 25/12/2026; mức đọc: kiểm tra phạm vi, chiến dịch Thanh 1788–1789 ★","Chiến đồ phía Thanh về chiến tranh 1789, góc nhìn đối phương đối chiếu Quang Trung đại phá quân Thanh."],
["arc","Khảo cổ & dân gian","Công Nương","PDF Linh gửi 25/12/2026; mức đọc: kiểm tra nội dung, lớp giai thoại cung đình ★","Truyện/giai thoại về các công nương, tách lớp truyền thuyết khi dùng, không làm chứng cứ niên đại ★."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Tây Sơn Thất Hổ Tướng","PDF Linh gửi 25/12/2026; mức đọc: kiểm tra cấu trúc, đối chiếu nhân vật Tây Sơn ★","Bảy hổ tướng Tây Sơn trong truyền thống kể. App tách hạt nhân thật và lớp tôn vinh ★."],
["arc","Khảo cổ & dân gian","Chuyện Các Bà Trong Cung Nguyễn","DOC Linh gửi 25/12/2026; mức đọc: kiểm tra nội dung, giai thoại cung đình ★","Chuyện các bà trong cung Nguyễn, dùng tách lớp giai thoại, đối chiếu Thực Lục ★."],
["arc","Khảo cổ & dân gian","Việt Sử Giai Thoại — Nguyễn Khắc Thuần","PDF Linh gửi 25/12/2026; mức đọc: nội dung thật các giai thoại thế kỷ XVI–XVII ở chỗ bổ sung v129, tách hạt nhân/lớp giai thoại/lời bàn hiện đại ★","Giai thoại lịch sử theo thế kỷ. V129 dùng cho vua Lê/chúa Trịnh chỗ có hạt nhân kiểm chứng được, ghi rõ lớp giai thoại."],
["arc","Khảo cổ & dân gian","Hoàng Lê Nhất Thống Chí — Ngô gia văn phái","PDF Linh gửi 25/12/2026; mức đọc: nội dung thật hồi đầu và đoạn chúa Trịnh cuối, tách lớp tiểu thuyết lịch sử ★","Tiểu thuyết lịch sử về cuối Lê, chúa Trịnh sụp đổ và Tây Sơn. App chỉ dùng không khí/nhân vật phụ trợ tách lớp, không làm chứng cứ chi tiết ★."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Quốc Sử Di Biên","PDF scan Linh gửi 25/12/2026, không trích xuất được văn bản; mức đọc: kiểm tra bản scan ★","Sử liệu bổ sung quốc sử, bản scan chưa đọc được chữ nên chưa gán chi tiết ★."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Việt Sử Tiêu Án — Ngô Thời Sỹ","PDF Linh gửi 25/12/2026; mức đọc: nội dung thật đoạn Tam Kha, Long Việt, Nhật Lễ, Giản/Trùng Quang ở chỗ bổ sung v129 ★","Sử luận phê phán của Ngô Thời Sỹ, góc nhìn độc lập đối chiếu Toàn thư."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Nam Hải Dị Nhân Liệt Truyện — Phan Kế Bính","PDF scan Linh gửi 25/12/2026, 0 chữ trích xuất; mức đọc: kiểm tra bản scan ★","Liệt truyện dị nhân, bản scan chưa đọc được nên chưa dùng chi tiết ★."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Đại Việt Thông Sử — Lê Quý Đôn","PDF Linh gửi 25/12/2026; mức đọc: nội dung thật họ Mạc, chiến dịch Trịnh Kiểm 1554–1570, thi cử ở chỗ bổ sung v129, niên đại khác Toàn thư ghi ★","Thông sử Lê Quý Đôn, nguồn quý về Mạc, Lê Trung Hưng buổi đầu và thể chế."],
["off","Quốc sử chính thống","Lam Sơn Thực Lục","PDF Linh gửi 25/12/2026; mức đọc: bối cảnh tiếp nối kháng Minh ở chỗ liên quan ★","Thực lục khởi nghĩa Lam Sơn, nền cho Lê sơ và các vua sau kháng Minh."],
["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước","Việt Nam Sử Lược — Trần Trọng Kim","DOC Linh gửi 25/12/2026, trích xuất lỗi mã hóa hạn chế; mức đọc: đối chiếu khung thông sử ★","Thông sử phổ thông kinh điển, dùng đối chiếu mạch kể, không làm chứng cứ gốc."],
["off","Quốc sử chính thống","Phủ Biên Tạp Lục — Lê Quý Đôn","DOC Linh gửi 25/12/2026, encoding lỗi đối chiếu hạn chế; mức đọc: nội dung Đàng Trong qua dẫn chứng và đoạn đọc được ★","Địa chí Đàng Trong thế kỷ XVIII của Lê Quý Đôn, nguồn nền về chúa Nguyễn, thuế, dân, thương cảng."],
["off","Quốc sử chính thống","Quốc Triều Chánh Biên Toát Yếu","PDF Linh gửi 25/12/2026; mức đọc: đối chiếu Gia Long, Loan/Hiếu Minh ở chỗ liên quan ★","Toát yếu chánh biên triều Nguyễn, đối chiếu Thực Lục cho chúa Nguyễn cuối và Gia Long."]
];
try{
 if(typeof LIBRARY!=="undefined"){
  NEW129.forEach(function(a){
   if(!LIBRARY.some(function(x){return x.name===a[2]}))
    LIBRARY.push({tag:a[0],tagName:a[1],name:a[2],meta:a[3],desc:a[4]});
  });
  var st=document.querySelector('#stats');
  if(st)st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,'<b>'+LIBRARY.length+'</b> nguồn');
  if(typeof renderLibrary==='function')try{renderLibrary()}catch(e){}
 }
}catch(e){}
window.__V129={cache:"lich-su-viet-nam-v131",rulersSupplemented:44,sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),
 note:"44 ho so vua/chua bo sung tu Toan thu, Cuong muc, Pham Van Son, Thuc Luc 10 tap va kho tai lieu Linh gui 25/12; chuan toi thieu 6000 neu du tai lieu, duoi ghi ro thieu gi, khong bia/lap"};
})();

/* ===== v130: bo sung 35 tran + 46 truyen, audit 5 loai ===== */
(function(){
try{
 if(typeof LIBRARY!=="undefined"){
  var notes={
   "Các Trận Đánh Quan Trọng Trong Lịch Sử Việt Nam":"V130: ebook forum Cận Vệ Đỏ, nguồn yếu; chỉ đối chiếu một điểm khớp chính sử (sử cũ không ghi quân số Bạch Đằng 938), không làm căn cứ số liệu ★",
   "Chiến Trường Tống – Lý":"V130: Trần Đại Sỹ, encoding cũ; dùng lớp diễn giải ký ức Lý Thường Kiệt/Ung Châu–Như Nguyệt, không phải tư liệu sự kiện ★",
   "Bình Định An Nam Chiến Đồ":"V130: đọc lời mở đầu và phân tích bộ tranh/ngự thi Càn Long cho Ngọc Hồi–Đống Đa, góc nhìn triều Thanh ★",
   "Nam Hải Dị Nhân Liệt Truyện — Phan Kế Bính":"V130: bản scan 145 trang, 0 chữ trích xuất; chưa lôi được chi tiết ★"
  };
  LIBRARY.forEach(function(x){for(var k in notes){if(x.name&&x.name.indexOf(k)>=0)x.meta=(x.meta||"")+" | "+notes[k];}});
 }
}catch(e){}
window.__V130={cache:"lich-su-viet-nam-v131",battlesSupplemented:35,storiesSupplemented:46,
 note:"35 tran + 46 truyen bo sung doc sau v130 tu Toan thu, LSVN 15 tap, Lam Son thuc luc, Linh Nam Chich Quai, Viet Dien U Linh, Truyen Ky Man Luc, Binh Dinh An Nam chien do; chua muc nao dat 6000, cuoi moi muc ghi ro thieu gi, khong bia/lap"};
})();

/* ===== v131: audit Linh gui 25/12 — don render, gop trung, TOC tien do,
   sua loi an thoi ky quay ve ban do ===== */
(function(){
"use strict";
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function words(html){return String(html||"").replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length;}
function normTxt(s){return String(s||"").replace(/<[^>]+>/g," ").toLowerCase().replace(/\s+/g," ").trim();}

/* --- 1) Gop 3 cap trung (Huyen Tran co 3 ho so) + FIG_EXTRA mo coi ---
   Giu ho so dai nhat lam chuan, chi noi cac doan <p> chua co trong ban
   chuan (khong lap doan), ten con lai thanh alias trong ten chuan de
   tim kiem/openFigure van ra. Dang Thuy Tram/Tran Van Giau: Linh da
   chot khong dua tac gia/hoc gia vao tab nhan vat (REMOVE o
   data81-app.js) nen xoa khoa FIG_EXTRA mo coi, khong tao the. */
var MERGES=[
 {canon:"Bà Triệu (Triệu Thị Trinh)",keep:"Bà Triệu",drop:["Triệu Thị Trinh"]},
 {canon:"Đinh Tiên Hoàng (Đinh Bộ Lĩnh)",keep:"Đinh Tiên Hoàng",drop:["Đinh Bộ Lĩnh (Đinh Tiên Hoàng)","Đinh Bộ Lĩnh"]},
 {canon:"Công chúa Huyền Trân (Huyền Trân Công chúa)",keep:"Công chúa Huyền Trân",drop:["Huyền Trân","Huyền Trân Công chúa"]}
];
var mergedInfo=[];
try{
 MERGES.forEach(function(m){
  var all=[m.keep].concat(m.drop);
  /* ho so sau __V51_FIG (nap luoi data71-fig-*.js, co the chua nap) */
  if(window.__V51_FIG){
   var base=window.__V51_FIG[m.keep]||"";
   if(base){
    var seen={},extra=[];
    (base.match(/<p[\s\S]*?<\/p>/g)||[]).forEach(function(p){seen[normTxt(p).slice(0,160)]=1;});
    m.drop.forEach(function(d){
     var html=window.__V51_FIG[d]||"";
     (html.match(/<p[\s\S]*?<\/p>/g)||[]).forEach(function(p){
      var k=normTxt(p).slice(0,160);
      if(normTxt(p).length>120&&!seen[k]){seen[k]=1;extra.push(p);}
     });
     delete window.__V51_FIG[d];
    });
    if(base.indexOf("Hợp nhất v131")<0)base+="<p><b>Hợp nhất v131:</b> hồ sơ trùng tên của cùng một người đã gộp về đây, tên còn lại giữ làm tên gọi khác để tìm kiếm; không nối đoạn trùng nội dung.</p>";
    window.__V51_FIG[m.canon]=base;
    if(m.canon!==m.keep)delete window.__V51_FIG[m.keep];
    mergedInfo.push({canon:m.canon,words:words(base),extraParas:extra.length});
   }
  }
  if(Array.isArray(window.__V71_FIG_INDEX)){
   window.__V71_FIG_INDEX=window.__V71_FIG_INDEX.filter(function(n){return all.indexOf(n)<0;});
   window.__V71_FIG_INDEX.push(m.canon);
  }
  if(typeof FIGURES!=="undefined"&&Array.isArray(FIGURES)){
   var card=null;
   for(var i=FIGURES.length-1;i>=0;i--){
    if(all.indexOf(FIGURES[i].name)>=0){
     if(!card||FIGURES[i].name===m.keep)card=FIGURES[i];
     FIGURES.splice(i,1);
    }
   }
   if(card){card.name=m.canon;card.role=String(card.role||"").replace(/\s*\((cùng người|trùng người)[^)]*\)/g,"");FIGURES.push(card);}
  }
  if(typeof PERIODS!=="undefined")PERIODS.forEach(function(p){
   if(!p||!Array.isArray(p.figures))return;
   var seen2={},out=[];
   p.figures.forEach(function(n){var g=all.indexOf(n)>=0?m.canon:n;if(!seen2[g]){seen2[g]=1;out.push(g);}});
   p.figures=out;
  });
  if(window.FIG_EXTRA){
   var ex=window.FIG_EXTRA[m.keep]||null;
   m.drop.forEach(function(d){if(!ex&&window.FIG_EXTRA[d])ex=window.FIG_EXTRA[d];delete window.FIG_EXTRA[d];});
   if(ex)window.FIG_EXTRA[m.canon]=ex;
   if(m.canon!==m.keep)delete window.FIG_EXTRA[m.keep];
  }
 });
 if(window.FIG_EXTRA){delete window.FIG_EXTRA["Đặng Thuỳ Trâm"];delete window.FIG_EXTRA["Đặng Thùy Trâm"];delete window.FIG_EXTRA["Trần Văn Giàu"];}
}catch(e){}

/* Khi data71-fig nap luoi SAU v131 (mo tab nhan vat lan dau), ap lai
   gop tren __V51_FIG vua nap: boc ham nap neu co, dong thoi kiem tra
   dinh ky ngan han toi khi thay khoa trung thi gop ngay. */
function mergeLoadedFig(){
 if(!window.__V51_FIG)return false;
 var need=MERGES.some(function(m){return m.drop.some(function(d){return !!window.__V51_FIG[d];})||(m.canon!==m.keep&&!!window.__V51_FIG[m.keep]&&!window.__V51_FIG[m.canon]);});
 if(!need)return false;
 MERGES.forEach(function(m){
  var base=window.__V51_FIG[m.canon]||window.__V51_FIG[m.keep]||"";
  if(!base)return;
  var seen={},extra=[];
  (base.match(/<p[\s\S]*?<\/p>/g)||[]).forEach(function(p){seen[normTxt(p).slice(0,160)]=1;});
  m.drop.forEach(function(d){
   var html=window.__V51_FIG[d]||"";
   (html.match(/<p[\s\S]*?<\/p>/g)||[]).forEach(function(p){
    var k=normTxt(p).slice(0,160);
    if(normTxt(p).length>120&&!seen[k]){seen[k]=1;extra.push(p);}
   });
   delete window.__V51_FIG[d];
  });
  if(base.indexOf("Hợp nhất v131")<0)base+="<p><b>Hợp nhất v131:</b> hồ sơ trùng tên của cùng một người đã gộp về đây, tên còn lại giữ làm tên gọi khác để tìm kiếm; không nối đoạn trùng nội dung.</p>";
  window.__V51_FIG[m.canon]=base;
  if(m.canon!==m.keep)delete window.__V51_FIG[m.keep];
 });
 return true;
}
var mergeTries=0;
var mergeTimer=setInterval(function(){
 mergeTries++;
 if(mergeLoadedFig()||mergeTries>40)clearInterval(mergeTimer);
},500);

/* --- 2) Chuan hoa tagName LAN CUOI (sau v129/v130) + chip loc + stats,
   renderLibrary dung 1 lan o cuoi khoi upgrade (cac lan goi truoc da
   bi guard dau file hoan lai) --- */
try{
 if(typeof LIBRARY!=="undefined"){
  var TAGMAP131={
   "Quốc sử chính thống":["off","Quốc sử chính thống"],
   "Chính thống / triều đình":["off","Quốc sử chính thống"],
   "Thông sử Viện Sử học":["off","Quốc sử chính thống"],
   "Nghiên cứu hiện đại":["off","Quốc sử chính thống"],
   "Nghiên cứu nước ngoài":["for","Nghiên cứu nước ngoài"],
   "Phân tích quân sự nước ngoài":["for","Nghiên cứu nước ngoài"],
   "Khảo cổ & dân gian":["arc","Khảo cổ & dân gian"],
   "Khảo cổ & Dân gian":["arc","Khảo cổ & dân gian"],
   "Truyền thuyết & dã sử":["arc","Khảo cổ & dân gian"],
   "Dã sử & tín ngưỡng":["arc","Khảo cổ & dân gian"],
   "Nghiên cứu tín ngưỡng":["arc","Khảo cổ & dân gian"],
   "Hồi ký & quân sử":["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước"],
   "Sử tư nhân, hồi ký & nghiên cứu trong nước":["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước"]
  };
  /* OCR 3 scan: kiem tra lai v131, ca 3 khong co lop text, moi truong
     khong co OCR tieng Viet nen chua lôi chi tiet, giu ★ trung thuc */
  LIBRARY.forEach(function(x){
   if(/Nam Hải Dị Nhân|Đời Sống Cung Đình|Quốc Sử Di Biên/.test(x.name||"")&&(x.meta||"").indexOf("v131")<0)
    x.meta=(x.meta||"")+" | v131: kiểm tra lại bản scan, không có lớp text, chưa OCR được trong môi trường hiện tại ★";
  });
  LIBRARY.forEach(function(x){
   var g=TAGMAP131[x.tagName];
   if(/^Lịch Sử Việt Nam tập \d+/.test(x.name||""))g=["off","Quốc sử chính thống"];
   if(!g&&x.tag==="off")g=["off","Quốc sử chính thống"];
   if(!g&&x.tag==="for")g=["for","Nghiên cứu nước ngoài"];
   if(!g&&x.tag==="arc")g=["arc","Khảo cổ & dân gian"];
   if(!g)g=["uno","Sử tư nhân, hồi ký & nghiên cứu trong nước"];
   x.tag=g[0];x.tagName=g[1];
  });
 }
}catch(e){}
try{
 if(window.__realRenderLibrary131)renderLibrary=window.__realRenderLibrary131;
 if(typeof renderLibChips==="function")renderLibChips();
 if(typeof renderLibrary==="function")renderLibrary();
 if(typeof renderCompare==="function")renderCompare();
}catch(e){}

/* --- 3) renderFigures sau khi xoa 12 (v128) + gop trung, cap nhat stats --- */
try{
 if(typeof renderFigures==="function")renderFigures();
 var st=$("#stats");
 if(st&&typeof FIGURES!=="undefined"){
  st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nhân vật/,"<b>"+FIGURES.length+"</b> nhân vật");
  if(typeof LIBRARY!=="undefined")st.innerHTML=st.innerHTML.replace(/<b>\d+<\/b> nguồn/,"<b>"+LIBRARY.length+"</b> nguồn");
 }
}catch(e){}

/* --- 4) Sua loi an thoi ky quay ve ban do ---
   Goc: ban do chinh nam tren bai doc trong view-periods, openPeriod
   khong an ban do, hai smooth-scroll-to-top + applyHash restore 90ms
   tranh voi cuon-bu v125. Nay: mo bai thi an ban do chinh/phu +
   sec-head, cuon thang (instant, tat CSS smooth tam thoi) toi dau
   bai, lap lai sau 120/320ms de thang restore cua applyHash; dong
   bai thi hien lai ban do va tra ve the vua bam. */
var savedY={period:null,battle:null};
function stickyH(){var t=$(".toolbar");return t?t.getBoundingClientRect().height:0;}
function jump(y){
 var de=document.documentElement,old=de.style.scrollBehavior;
 de.style.scrollBehavior="auto";
 try{window.scrollTo({top:Math.max(0,Math.round(y)),behavior:"instant"});}
 catch(e){window.scrollTo(0,Math.max(0,Math.round(y)));}
 de.style.scrollBehavior=old;
}
function jumpToReader(el){
 if(!el)return;
 var go=function(){
  if(el.classList.contains("hidden"))return;
  jump(el.getBoundingClientRect().top+window.scrollY-stickyH()-8);
 };
 if(window.requestAnimationFrame)requestAnimationFrame(function(){requestAnimationFrame(go);});
 setTimeout(go,120);setTimeout(go,320);
}
function setPeriodChrome(reading){
 ["#mainMap","#subMaps"].forEach(function(s){var el=$(s);if(el)el.style.display=reading?"none":"";});
 var head=$("#view-periods .sec-head");if(head)head.style.display=reading?"none":"";
 $$("#view-periods .v116-toggle").forEach(function(b){b.style.display=reading?"none":"";});
}
try{
 if(typeof openPeriod==="function"){
  var _op131=openPeriod;
  openPeriod=function(i){
   var reader=$("#periodReader");
   var wasOpen=reader&&!reader.classList.contains("hidden");
   if(!wasOpen&&$("#view-periods")&&$("#view-periods").classList.contains("on"))savedY.period=window.scrollY;
   var r=_op131(i);
   setPeriodChrome(true);
   jumpToReader($("#periodReader"));
   buildReaderToc($("#periodReader"));
   return r;
  };
 }
 if(typeof closePeriod==="function"){
  var _cp131=closePeriod;
  closePeriod=function(){
   var r=_cp131();
   setPeriodChrome(false);
   var y=savedY.period;savedY.period=null;
   setTimeout(function(){
    if(y!=null){jump(y);return;}
    var card=(typeof curPeriod!=="undefined"&&curPeriod!=null)?$('#periodGrid .card[data-p="'+curPeriod+'"]'):null;
    if(card)jump(card.getBoundingClientRect().top+window.scrollY-stickyH()-8);
   },60);
   return r;
  };
 }
 if(typeof openBattle==="function"){
  var _ob131=openBattle;
  openBattle=function(i){
   var r=_ob131(i);
   jumpToReader($("#battleReader"));
   buildReaderToc($("#battleReader"));
   return r;
  };
 }
 /* Tab khac / tab thoi ky: hien lai ban do neu khong con doc bai */
 $$(".tab").forEach(function(t){
  t.addEventListener("click",function(){
   setTimeout(function(){
    var reader=$("#periodReader");
    if(!reader||reader.classList.contains("hidden"))setPeriodChrome(false);
   },0);
  });
 });
 /* Deep-link #period= mo san: an ban do + cuon toi bai */
 if(/^#period=/.test(location.hash||"")){
  var pr=$("#periodReader");
  if(pr&&!pr.classList.contains("hidden")){setPeriodChrome(true);jumpToReader(pr);}
 }
}catch(e){}

/* --- 5) Thanh tien do doc + nut len dau bai + TOC noi bai dai --- */
var bar=document.createElement("div");bar.id="v131Progress";bar.setAttribute("aria-hidden","true");
bar.innerHTML="<i></i>";document.body.appendChild(bar);
var topBtn=document.createElement("button");topBtn.id="v131Top";topBtn.type="button";
topBtn.textContent="↑";topBtn.title="Lên đầu bài";topBtn.setAttribute("aria-label","Lên đầu bài");
document.body.appendChild(topBtn);
topBtn.addEventListener("click",function(){
 var reader=$$("#periodReader:not(.hidden),#battleReader:not(.hidden)")[0];
 if(reader)jump(reader.getBoundingClientRect().top+window.scrollY-stickyH()-8);
 else jump(0);
});
var ticking=false;
function onScroll(){
 if(ticking)return;ticking=true;
 var run=function(){
  ticking=false;
  var h=document.documentElement;
  var max=h.scrollHeight-window.innerHeight;
  var pct=max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0;
  bar.firstChild.style.width=pct+"%";
  bar.style.opacity=window.scrollY>240?"1":"0";
  topBtn.classList.toggle("show",window.scrollY>600);
  /* TOC noi: danh dau muc dang doc */
  var toc=$("#v131Toc");
  if(toc&&toc.classList.contains("show")){
   var links=$$("a",toc),cur=null;
   links.forEach(function(a){
    var el=document.getElementById(a.dataset.target);
    if(el&&el.getBoundingClientRect().top<=stickyH()+40)cur=a;
   });
   links.forEach(function(a){a.classList.toggle("on",a===cur);});
  }
 };
 if(window.requestAnimationFrame)requestAnimationFrame(run);else setTimeout(run,16);
}
window.addEventListener("scroll",onScroll,{passive:true});
onScroll();

var tocBox=document.createElement("nav");tocBox.id="v131Toc";
tocBox.setAttribute("aria-label","Mục lục bài đang đọc");
document.body.appendChild(tocBox);
function buildReaderToc(reader){
 tocBox.classList.remove("show");tocBox.innerHTML="";
 if(!reader||reader.classList.contains("hidden"))return;
 var heads=$$("h3,h4",reader).filter(function(h){return (h.textContent||"").trim().length>1;});
 if(heads.length<3||words(reader.innerHTML)<2500)return;
 var html="<b>Mục lục bài</b>";
 heads.slice(0,14).forEach(function(h,i){
  if(!h.id)h.id="v131h-"+i+"-"+Math.random().toString(36).slice(2,7);
  html+='<a href="#" data-target="'+h.id+'">'+String(h.textContent).trim().slice(0,52)+"</a>";
 });
 tocBox.innerHTML=html;
 $$("a",tocBox).forEach(function(a){
  a.addEventListener("click",function(ev){
   ev.preventDefault();
   var el=document.getElementById(a.dataset.target);
   if(el)jump(el.getBoundingClientRect().top+window.scrollY-stickyH()-8);
  });
 });
 tocBox.classList.add("show");
}
/* Bai nhan vat/vua chua/truyen mo bang details: dung TOC khi mo the dai */
document.addEventListener("toggle",function(ev){
 var d=ev.target;
 if(d&&d.tagName==="DETAILS"&&d.open&&words(d.innerHTML)>=5000)buildReaderToc(d);
},true);

window.__V131={cache:"lich-su-viet-nam-v131",
 renderLibraryDeferred:(window.__V131_RENDER?window.__V131_RENDER.libraryDeferred:0),
 merged:mergedInfo,
 figures:(typeof FIGURES!=="undefined"?FIGURES.length:0),
 sources:(typeof LIBRARY!=="undefined"?LIBRARY.length:0),
 note:"renderLibrary 1 lan cuoi, renderFigures sau xoa 12 + gop 3 cap trung (Huyen Tran 3 ho so), FIG_EXTRA mo coi Dang Thuy Tram/Tran Van Giau da xoa theo chot khong dua hoc gia vao nhan vat, tagName chuan hoa cuoi + chip dung lai, MutationObserver v116 thu gon, an ban do khi doc thoi ky + cuon instant toi bai, TOC noi/tien do/nut len dau"};
})();
