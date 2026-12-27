// 사진 크기 조절 시험: 앱 페이지 안에서 실행. 네 귀퉁이 색이 다른 사진을 키워, 화면·PDF·PPT·HTML에서 같은 부분이 보이는지 봄.
(async()=>{const O=[];const ok=(c,n,info="")=>O.push((c?"OK  ":"XX  ")+n+(info?"  ("+info+")":""));try{
const cvs=(w,h,draw)=>{const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"));return c;};
const blob=(c,t)=>new Promise(r=>c.toBlob(r,t,0.95));
// 가로로 색이 0→250, 세로로 0→250 변하는 사진: 색만 보면 사진의 어느 곳인지 앎
const ph=cvs(800,400,g=>{for(let x=0;x<80;x++)for(let y=0;y<40;y++){g.fillStyle=`rgb(${x*250/80|0},${y*250/40|0},128)`;g.fillRect(x*10,y*10,10,10);}});
const photo=async()=>new File([await blob(ph,"image/png")],"1-1.png",{type:"image/png"});
const slide=new File([await blob(cvs(1000,1000,g=>{g.fillStyle="#fff";g.fillRect(0,0,1000,1000);}),"image/png")],"1.png",{type:"image/png"});
const at=async(b,x,y)=>{const m=await createImageBitmap(b),c=cvs(m.width,m.height,g=>g.drawImage(m,0,0));return [...c.getContext("2d").getImageData(x*m.width,y*m.height,1,1).data];};
const near=(a,b,t=9)=>Math.abs(a[0]-b[0])<=t&&Math.abs(a[1]-b[1])<=t;
await openFiles([slide]); state.overrides.news.push(newSlot(state.slides[0],200,200,600,600,1)); await reanalyze();
const s=()=>state.slots[0]; await setPhoto(s(),await photo());
const bar=()=>document.querySelector(".mount .size input"), set=v=>{bar().value=v;bar().dispatchEvent(new Event("input"));};
ok(bar().min==="100"&&bar().max==="300","꽉 채우기는 100~300%");
// 정사각 자리에 2:1 사진, 2배, 왼쪽 위로: 보이는 곳 = 가로 0~25%, 세로 0~50%
set(200); ok(document.querySelector(".map .box").style.backgroundSize==="400% 200%","슬라이드 미리보기에도 바로 보임",document.querySelector(".map .box").style.backgroundSize);
s().px=0; s().py=0; ok(s().zoom===2,"막대를 움직이면 크기 바뀜");
const out=(await buildImages()).blob, a=await at(out,0.21,0.21), z=await at(out,0.79,0.79);
ok(near(a,[2,4])&&near(z,[61,123]),"저장한 그림에 키운 부분만",a+" / "+z);
ok(near(await at(out,0.1,0.5),[255,255]),"자리 밖으로 넘치지 않음");
const c=cropRect(s()); ok(c.l===0&&c.r===75000&&c.t===0&&c.b===50000,"PPT 자르기 값",JSON.stringify(c));
// 끌기: 가로·세로 모두
refresh(s()); const im=document.querySelector(".mount .window img"); im.setPointerCapture=()=>{};
const ev=(t,x,y)=>im.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:1,bubbles:true}));
ev("pointerdown",100,100);ev("pointermove",60,60);ev("pointerup",60,60);
ok(s().px>0&&s().py>0,"끌면 가로·세로 모두 움직임",s().px.toFixed(1)+","+s().py.toFixed(1));
// 손가락: 화면을 밀어 올릴 때 사진 위치·크기가 바뀌지 않고, 한 번 누른 사진만 움직임
const card=()=>document.querySelector(".mount"), tp=(el,t,x,y)=>el.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:2,pointerType:"touch",bubbles:true})), swipe=()=>{tp(im,"pointerdown",60,60);tp(im,"pointermove",20,20);tp(im,"pointerup",20,20);}, pos=()=>s().px+","+s().py, p0=pos();
swipe(); const p1=pos(), free=getComputedStyle(im).touchAction; im.click(); const held=getComputedStyle(im).touchAction; swipe(); const p2=pos(); tp(document.body,"pointerdown",0,0); swipe();
ok(p1===p0&&free==="auto"&&held==="none"&&p2!==p1&&pos()===p2&&!card().matches(".held"),"손가락으로는 사진을 한 번 누른 다음에만 움직이고, 다른 곳을 누르면 놓음",[p0,free,p1,held,p2,pos()].join(" "));
tp(bar(),"pointerdown",0,0); set(300); tp(bar(),"pointercancel",0,0); ok(s().zoom===2&&bar().value==="200","크기 막대 위에서 화면을 밀면 크기가 되돌아옴",s().zoom);
await reanalyze(); ok(s().zoom===2&&s().px>0,"번호를 다시 매겨도 크기·위치 유지");
// 전체 보이기: 절반으로
document.querySelector('.mount [data-m="fit"]').click(); ok(s().zoom===1&&bar().max==="100","방식을 바꾸면 100%로"); set(50);
const o2=(await buildImages()).blob;
ok(near(await at(o2,0.5,0.5),[125,125])&&near(await at(o2,0.3,0.5),[255,255])&&near(await at(o2,0.5,0.6),[255,255]),"작게 줄인 사진은 가운데에, 둘레는 바탕");
await setPhoto(s(),await photo()); ok(s().zoom===1,"사진을 바꾸면 크기 처음으로");
// HTML: 키운 만큼 잘린 사진
await openFiles([new File(['<section><p class="slot">📷 1-1 [사진: 가]</p></section>'],"a.html")]); await setPhoto(s(),await photo()); s().zoom=2; s().px=100; s().py=100;
const img=new DOMParser().parseFromString(await (await buildHtml()).blob.text(),"text/html").querySelector("img"), im2=new Image(); im2.src=img.src; await im2.decode();
const g=cvs(im2.width,im2.height,g=>g.drawImage(im2,0,0)).getContext("2d");
ok(im2.width===400&&im2.height===200&&near([...g.getImageData(2,2,1,1).data],[125,125])&&img.style.objectFit==="cover","HTML에는 키운 부분만 잘라 넣음",im2.width+"x"+im2.height);
}catch(e){O.push("ERR "+e.stack)}return O.join("\n");})()
