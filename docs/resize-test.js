// 사진 자리 키우기·옮기기 시험: 앱 페이지 안에서 실행. 그림 슬라이드와 PPT(그룹 안 자리 포함).
(async()=>{const O=[];const ok=(c,n,info="")=>O.push((c?"OK  ":"XX  ")+n+(info?"  ("+info+")":""));try{
Element.prototype.setPointerCapture=()=>{};
const blob=(w,h,col,t="image/png")=>{const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.fillStyle=col;g.fillRect(0,0,w,h);return new Promise(r=>c.toBlob(r,t));};
const photo=async()=>new File([await blob(400,300,"#f00")],"p.png",{type:"image/png"});
const open=k=>{const c=[...document.querySelectorAll(".mount")].find(m=>m.dataset.key===k);c.querySelector('[data-a="resize"]').click();return document.querySelector(`#zoom .box[data-key="${k}"]`);};
// dx, dy: 슬라이드 비율
const drag=(k,g,dx,dy)=>{const b=open(k),el=g?b.querySelector(`[data-g="${g}"]`):b,m=b.parentElement.getBoundingClientRect();
  const ev=(t,x,y)=>el.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:1,bubbles:true}));ev("pointerdown",500,500);ev("pointermove",500+dx*m.width,500+dy*m.height);ev("pointerup",0,0);$("zoom").close();};
const box=(s)=>[s.abs.x/state.sldW,s.abs.y/state.sldH,s.abs.cx/state.sldW,s.abs.cy/state.sldH].map(v=>Math.round(v*100)).join();
await openFiles([new File([await blob(1000,500,"#fff")],"1.png",{type:"image/png"})]);
state.overrides.news.push(newSlot(state.slides[0],200,100,200,100,1),newSlot(state.slides[0],700,100,200,100,2)); await reanalyze();
await setPhoto(state.slots[0],await photo());
drag("1-1","11",0.2,0.4); ok(box(state.slots[0])==="20,20,40,60","오른쪽 아래를 끌어 키우기",box(state.slots[0]));
drag("1-1","00",-0.1,-0.1); ok(box(state.slots[0])==="10,10,50,70","왼쪽 위를 끌면 오른쪽 아래는 그대로",box(state.slots[0]));
drag("1-1","",9,0.1); ok(box(state.slots[0])==="50,20,50,70","옮겨도 슬라이드 밖으로 안 나감",box(state.slots[0]));
drag("1-1","11",-9,-9); ok(box(state.slots[0])==="50,20,3,3","너무 작아지지 않음",box(state.slots[0]));
drag("1-1","11",0.27,0.37);
await reanalyze(); ok(box(state.slots[0])==="50,20,30,40"&&!!state.slots[0].photo&&state.slots.map(s=>s.num).join()==="1-1,1-2","다시 읽어도 크기·사진·번호 유지",box(state.slots[0]));
const bm=await createImageBitmap((await buildImages()).blob),c=document.createElement("canvas");c.width=1000;c.height=500;const g=c.getContext("2d");g.drawImage(bm,0,0);
const red=(x,y)=>g.getImageData(x,y,1,1).data[1]<20; ok(red(505,105)&&red(795,295)&&!red(495,105)&&!red(805,295)&&!red(505,305),"저장한 그림에 키운 자리만큼 사진");
const b=open("1-1"); b.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowLeft"})); b.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowDown",shiftKey:true})); $("zoom").close();
ok(box(state.slots[0])==="49,20,30,41","키보드로 옮기고 키우기",box(state.slots[0]));
// PPT: 그냥 자리 하나 + 반으로 줄인 그룹 안 자리 하나
const X=`xmlns:a="${NS.a}" xmlns:r="${NS.r}" xmlns:p="${NS.p}"`,R=b=>`<Relationships xmlns="${NS.rel}">${b}</Relationships>`,z=new JSZip();
const sp=(id,n,x,y,w,h)=>`<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="b${id}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr/><a:p><a:r><a:t>[사진: ${n}]</a:t></a:r></a:p></p:txBody></p:sp>`;
z.file("[Content_Types].xml",`<Types xmlns="${NS.ct}"><Default Extension="xml" ContentType="application/xml"/></Types>`);
z.file("ppt/presentation.xml",`<p:presentation ${X}><p:sldIdLst><p:sldId id="256" r:id="r1"/></p:sldIdLst><p:sldSz cx="10000000" cy="5000000"/></p:presentation>`);
z.file("ppt/_rels/presentation.xml.rels",R('<Relationship Id="r1" Type="slide" Target="slides/s1.xml"/>'));
z.file("ppt/slides/s1.xml",`<p:sld ${X}><p:cSld><p:spTree><p:nvGrpSpPr/><p:grpSpPr/>${sp(2,"가",1000000,1000000,2000000,1000000)}<p:grpSp><p:nvGrpSpPr><p:cNvPr id="3" name="g"/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="5000000" y="1000000"/><a:ext cx="2000000" cy="1000000"/><a:chOff x="0" y="0"/><a:chExt cx="4000000" cy="2000000"/></a:xfrm></p:grpSpPr>${sp(4,"나",0,0,4000000,2000000)}</p:grpSp></p:spTree></p:cSld></p:sld>`);
await openFiles([new File([await z.generateAsync({type:"uint8array"})],"a.pptx")]);
ok(state.slots.map(box).join(" / ")==="10,20,20,20 / 50,20,20,20","PPT 자리 두 곳",state.slots.map(box).join(" / "));
await setPhoto(state.slots[0],await photo()); await setPhoto(state.slots[1],await photo());
drag("1-1","11",0.1,0.2); drag("1-2","11",0.1,0.2); drag("1-2","",0.1,0.1); await reanalyze();
const xml=await (await JSZip.loadAsync((await buildPptx()).blob)).file("ppt/slides/s1.xml").async("string");
const at=[...xml.matchAll(/<p:pic[^]*?<a:off x="(-?\d+)" y="(-?\d+)"[^]*?<a:ext cx="(\d+)" cy="(\d+)"/g)].map(m=>m.slice(1).map(v=>Math.round(v/1e4)).join());
ok(at[0]==="100,100,300,200","PPT에 키운 크기로 저장",at[0]); ok(at[1]==="200,100,600,400","그룹 안 자리도 맞는 크기로 저장",at[1]);
await openFiles([new File(['<section><p class="slot">📷 1-1 [사진: 가]</p></section>'],"a.html")]); ok(!document.querySelector('[data-a="resize"]'),"HTML에서는 '자리 크기'를 숨김");
}catch(e){O.push("ERR "+e.stack)}return O.join("\n");})()
