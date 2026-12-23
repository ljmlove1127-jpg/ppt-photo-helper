// PDF 열기·저장 시험: 앱 페이지 안에서 실행(CSP 그대로 두고 함). 시험 PDF는 이 안에서 만듦.
(async()=>{const O=[];const ok=(c,n,info="")=>O.push((c?"OK  ":"XX  ")+n+(info?"  ("+info+")":""));try{
const jpg=(w,h,draw)=>{const cv=document.createElement("canvas");cv.width=w;cv.height=h;draw(cv.getContext("2d"));return new Promise(r=>cv.toBlob(r,"image/jpeg",0.95));};
const page=(w,h)=>jpg(w,h,g=>{g.fillStyle="#fff";g.fillRect(0,0,w,h);g.fillStyle="#D9D9D9";g.fillRect(w*0.1,h*0.2,w*0.4,h*0.5);});
const mk=async()=>new File([await pdfFromJpegs([{blob:await page(1600,900),w:1600,h:900,pt:[960,540]},{blob:await page(900,1200),w:900,h:1200,pt:[540,720]}])],"수업.v1.pdf",{type:"application/pdf"});
await openFiles([await mk()]);
ok(state&&state.slides.length===2,"두 쪽을 두 장으로 엶");
ok(state.buf[0].w===2000&&state.buf[0].h===1125&&state.buf[1].h===2000,"쪽 비율 유지",state.buf.map(p=>p.w+"x"+p.h).join(" "));
ok($("saveBtn").textContent==="PDF 저장","저장 단추 이름");
$("autoBtn").click(); while($("autoBtn").disabled) await new Promise(r=>setTimeout(r,100));
ok(state.slots.length===2,"빈 회색 자리 찾기",state.slots.map(s=>s.num).join(" "));
await placeFiles([new File([await jpg(400,300,g=>{g.fillStyle="#f00";g.fillRect(0,0,400,300);})],"1-1.jpg",{type:"image/jpeg"})]);
const r=await buildImages();
ok(r.name==="수업.v1_사진.pdf"&&r.placed===1,"저장 이름·사진 수",r.name);
const again=await loadPdf(new File([r.blob],"b.pdf"));
ok(again.length===2&&again[0].pt.join()==="960,540"&&again[1].pt.join()==="540,720","저장한 PDF를 다시 열면 쪽 수·크기 그대로",again.map(p=>p.pt).join(" / "));
const b=await createImageBitmap(again[0].file),cv=document.createElement("canvas");cv.width=b.width;cv.height=b.height;const g=cv.getContext("2d");g.drawImage(b,0,0);
const px=(x,y)=>[...g.getImageData(x*b.width,y*b.height,1,1).data];
ok(px(0.3,0.45)[0]>240&&px(0.3,0.45)[1]<20,"사진이 제자리에 들어감",px(0.3,0.45).join());
ok(px(0.8,0.9).every(v=>v>245),"자리 밖은 그대로");
// 자리 안에 적힌 번호·이름 (한 글자씩 쪼개진 글)
await openFiles([await mk()]); state.buf[0].texts=[..."사진 9-1 고구마 캐기"].map((s,i)=>({s,x:0.2+i*0.01,y:0.4}));
$("autoBtn").click(); while($("autoBtn").disabled) await new Promise(r=>setTimeout(r,100));
ok(state.slots.map(s=>s.num+":"+s.name).join()==="9-1:고구마 캐기,2-1:","적힌 번호·이름 쓰기, 없으면 쪽-순서",state.slots.map(s=>s.num+":"+s.name).join());
const before=state; await openFiles([new File(["abc"],"깨진.pdf")]);
ok(state===before&&/열 수 없어요/.test($("toast").textContent),"깨진 PDF는 알리고 하던 작업 유지",$("toast").textContent);
}catch(e){O.push("ERR "+e.stack)}return O.join("\n");})()
