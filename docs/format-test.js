// 형식·판정 시험: 앱 페이지 안에서 실행 (헤드리스 크롬 Runtime.evaluate, CSP 메타를 뺀 사본에서).
// 결과는 "OK/XX 이름" 줄로 돌려줌. 시험 파일은 모두 이 안에서 만들어 씀(실제 사진·PPT 필요 없음).
(async()=>{
const O=[]; const ok=(c,name,info="")=>O.push((c?"OK  ":"XX  ")+name+(info?"  ("+info+")":""));
const E=914400;
const canvasBlob=async(w,h,draw,type="image/png")=>{const cv=document.createElement("canvas");cv.width=w;cv.height=h;draw(cv.getContext("2d"),w,h);return new Promise(r=>cv.toBlob(r,type));};
const photo=n=>canvasBlob(40,30,(g,w,h)=>{g.fillStyle="#333";g.fillRect(0,0,w,h);},"image/jpeg").then(b=>new File([b],n,{type:"image/jpeg"}));
// 그림 종류
const IMG={
  opaque: await canvasBlob(200,150,(g,w,h)=>{g.fillStyle="#468";g.fillRect(0,0,w,h);}),                  // 불투명 RGBA PNG 사진
  sticker:await canvasBlob(200,200,(g)=>{g.fillStyle="#f6a";g.beginPath();g.arc(100,100,60,0,7);g.fill();}),// 투명 배경 스티커(약 72% 투명)
  circle: await canvasBlob(200,200,(g)=>{g.fillStyle="#468";g.beginPath();g.arc(100,100,100,0,7);g.fill();}),// 동그랗게 오린 사진(약 21% 투명)
  round:  await canvasBlob(200,150,(g,w,h)=>{g.fillStyle="#468";g.beginPath();g.roundRect(0,0,w,h,30);g.fill();}),// 모서리 둥근 사진
  faint:  await canvasBlob(200,150,(g,w,h)=>{g.globalAlpha=0.96;g.fillStyle="#468";g.fillRect(0,0,w,h);}),   // 전체 불투명도 96% 사진
};
async function mkPptx(shapes){
  const z=new JSZip(); let rels="", n=2, body="";
  for(const [k,b] of Object.entries(IMG)){ z.file(`ppt/media/${k}.png`,b); rels+=`<Relationship Id="r_${k}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${k}.png"/>`; }
  const xf=s=>`<a:xfrm><a:off x="${s.x*E}" y="${s.y*E}"/><a:ext cx="${s.cx*E}" cy="${s.cy*E}"/></a:xfrm>`;
  const ln='<a:ln w="76200"><a:solidFill><a:srgbClr val="FF8800"/></a:solidFill></a:ln>';
  for(const s of shapes){
    if(s.t==="pic") body+=`<p:pic><p:nvPicPr><p:cNvPr id="${n++}" name="${s.name}"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="r_${s.img}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>${xf(s)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`;
    else body+=`<p:sp><p:nvSpPr><p:cNvPr id="${n++}" name="${s.name}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>${xf(s)}<a:custGeom><a:avLst/><a:gdLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="10" h="10"><a:moveTo><a:pt x="0" y="0"/></a:moveTo><a:lnTo><a:pt x="10" y="0"/></a:lnTo><a:lnTo><a:pt x="10" y="10"/></a:lnTo><a:close/></a:path></a:pathLst></a:custGeom>`+
      (s.img?`<a:blipFill><a:blip r:embed="r_${s.img}"/>${s.tile?'<a:tile/>':'<a:stretch><a:fillRect/></a:stretch>'}</a:blipFill>`:'<a:solidFill><a:srgbClr val="EEEEEE"/></a:solidFill>')+(s.ln?ln:"")+`</p:spPr>`+
      `<p:txBody><a:bodyPr/><a:p>${s.text?`<a:r><a:t>${s.text}</a:t></a:r>`:""}</a:p></p:txBody></p:sp>`;
  }
  z.file("[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="png" ContentType="image/png"/><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/></Types>`);
  z.file("ppt/slides/slide1.xml",`<?xml version="1.0" encoding="UTF-8"?><p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>${body}</p:spTree></p:cSld></p:sld>`);
  z.file("ppt/slides/_rels/slide1.xml.rels",`<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels}</Relationships>`);
  z.file("ppt/presentation.xml",`<?xml version="1.0" encoding="UTF-8"?><p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:sldIdLst><p:sldId id="256" r:id="rId1"/></p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/></p:presentation>`);
  z.file("ppt/_rels/presentation.xml.rels",`<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/></Relationships>`);
  return new File([await z.generateAsync({type:"uint8array"})],"t.pptx");
}
const names=()=>state.slots.map(s=>state.slides[0].slots.includes(s)?s.num:"").length, picked=()=>new Set(state.slots.map(s=>{const sl=state.slides.find(x=>x.no===s.slideNo);return s.spid;}));
const namesOf=async()=>{ const x=new DOMParser().parseFromString(await (await JSZip.loadAsync(state.buf)).file("ppt/slides/slide1.xml").async("string"),"application/xml");
  const m={}; for(const c of x.getElementsByTagNameNS(NS.p,"cNvPr")) m[c.getAttribute("id")]=c.getAttribute("name"); return new Set(state.slots.map(s=>m[s.spid])); };
try{
  // 1) 꾸밈 판정: 그림으로 채운 도형(캔바식)
  await openFiles([await mkPptx([
    {t:"sp",name:"스티커",img:"sticker",x:0.5,y:0.5,cx:2.5,cy:2.5},
    {t:"sp",name:"불투명사진",img:"opaque",x:3.5,y:0.5,cx:3,cy:2.25,ln:1},
    {t:"sp",name:"동그란사진",img:"circle",x:7,y:0.5,cx:2.5,cy:2.5},
    {t:"sp",name:"둥근사진",img:"round",x:10,y:0.5,cx:3,cy:2.25},
    {t:"sp",name:"흐린사진",img:"faint",x:0.5,y:4,cx:3,cy:2.25},
    {t:"sp",name:"무늬카드",img:"opaque",tile:1,x:4,y:3.6,cx:4,cy:3.6},
    {t:"pic",name:"카드위사진",img:"opaque",x:4.3,y:3.9,cx:3.4,cy:2.5},
    {t:"sp",name:"그림카드",img:"opaque",x:8.5,y:3.6,cx:4,cy:3.6},
    {t:"pic",name:"그림카드위사진",img:"opaque",x:8.8,y:3.9,cx:3.4,cy:2.5},
  ])]);
  let got=await namesOf();
  for(const n of ["불투명사진","동그란사진","둥근사진","흐린사진","카드위사진","그림카드위사진"]) ok(got.has(n),"사진으로 잡음: "+n);
  for(const n of ["스티커","무늬카드","그림카드"]) ok(!got.has(n),"사진 자리 아님: "+n);
  ok(state.decorSkipped===1,"꾸밈 그림 수 안내",state.decorSkipped+"곳");
  // 2) 저장: 테두리 유지, 꾸밈 그림 유지
  for(const s of state.slots) s.photo=await preparePhoto(await photo(s.num+".jpg"));
  const z=await JSZip.loadAsync((await buildPptx()).blob); const x=await z.file("ppt/slides/slide1.xml").async("string");
  const p2=x.match(/<p:pic[^]*?<\/p:pic>/g).find(t=>/custGeom/.test(t)&&/FF8800/.test(t));
  ok(!!p2,"사진을 넣어도 원래 틀 테두리 유지");
  ok(/name="스티커"/.test(x) && /name="무늬카드"/.test(x),"꾸밈 그림·무늬 카드는 저장 뒤에도 그대로");
  // 3) 그림으로 채운 글 상자는 자리 아님(글 지워짐 방지)
  await openFiles([await mkPptx([{t:"sp",name:"글상자",img:"opaque",text:"안녕",x:1,y:1,cx:5,cy:4},{t:"pic",name:"사진",img:"opaque",x:7,y:1,cx:5,cy:4}])]);
  got=await namesOf(); ok(!got.has("글상자") && got.has("사진"),"그림 채운 글 상자는 자리 아님");
  // 4) 같은 번호 사진 두 장 / 없는 번호
  await placeFiles([await photo("1-1.jpg"),await photo("1-1 또.jpg"),await photo("9-9.jpg")]);
  ok(state.slots.filter(s=>s.photo).length===1 && /번호가 겹친 사진 1장/.test($("toast").textContent) && /9-9 자리가 없어서/.test($("toast").textContent),"겹친 번호·없는 번호는 넣지 않고 알림");
  // 5) HTML: 번호 읽기, span으로 나뉜 이름표, 원래 <img> 크기 유지, fragment 유지
  const html='<!DOCTYPE html><html><body><section><h2>가</h2><p class="slot fragment" style="width:300px;height:200px">📷 1-2 [사진: 이글루]</p><p class="slot" style="width:300px;height:200px">📷 1-1 <span>[사진: 스키]</span></p></section><section><img src="a.jpg" width="300" height="200"></section></body></html>';
  await openFiles([new File([html],"x.html")]);
  ok(state.slots.map(s=>s.num+":"+s.name).join(",")==="1-2:이글루,1-1:스키","HTML 적힌 번호 그대로, span 이름표도 상자 전체",state.slots.map(s=>s.num+":"+s.name).join(","));
  for(const s of state.slots) s.photo=await preparePhoto(await photo(s.num+".jpg"));
  let out=await (await buildHtml()).blob.text();
  ok(!/📷/.test(out) && /class="fragment"/.test(out),"HTML 저장: 이름표 상자가 사진으로 바뀌고 fragment 유지");
  $("incPics").checked=true; await load(state.file,state.buf); for(const s of state.slots) s.photo=await preparePhoto(await photo(s.num+".jpg"));
  out=await (await buildHtml()).blob.text();
  ok(/<img src="data:[^"]*" width="300" height="200"(?![^>]*width: 100%)/.test(out),"HTML 원래 <img> 크기 그대로");
  // 6) 슬라이드 그림: 이름 순서, 그린 자리에 사진, 원래 크기로 저장
  const slideImg=async n=>new File([await canvasBlob(1600,900,(g,w,h)=>{g.fillStyle="#c33";g.fillRect(0,0,w,h);})],n,{type:"image/png"});
  await openFiles([await slideImg("슬라이드10.png"),await slideImg("슬라이드2.png")]);
  ok(state.slides.map(s=>s.title).join(",")==="슬라이드2.png,슬라이드10.png","그림 파일 이름 순서");
  state.overrides.news.push({key:"",num:"",slideNo:1,path:0,elIdx:null,spid:null,kind:"new",label:"",name:"",x:100,y:100,cx:800,cy:450,abs:{x:100,y:100,cx:800,cy:450},ok:true,inGroup:false,companions:[],existingUrl:null,photo:null,mode:"fill",pos:50,created:1});
  await reanalyze(); await placeFiles([await photo("1-1.jpg")]);
  const zi=await JSZip.loadAsync((await buildImages()).blob); const f2=Object.keys(zi.files).find(n=>n.startsWith("슬라이드2"));
  const bm=await createImageBitmap(await zi.file(f2).async("blob")); const cv=document.createElement("canvas");cv.width=bm.width;cv.height=bm.height;const g=cv.getContext("2d");g.drawImage(bm,0,0);
  const px=(x,y)=>Array.from(g.getImageData(x,y,1,1).data.slice(0,3)).join(",");
  ok(bm.width===1600 && px(500,300)!==px(50,50),"그림 저장: 원래 크기, 그린 자리에 사진",px(500,300)+" / "+px(50,50));
  // 6-2) 크기가 다른 그림 섞기: 정사각 사진을 정사각 자리에 '꽉 채우기'로 넣으면 다른 크기 그림에서도 정사각으로
  const tallImg=new File([await canvasBlob(900,1600,(g,w,h)=>{g.fillStyle="#c33";g.fillRect(0,0,w,h);})],"b2.png",{type:"image/png"});
  await openFiles([await slideImg("a1.png"),tallImg]);
  state.overrides.news.push({key:"",num:"",slideNo:2,path:1,elIdx:null,spid:null,kind:"new",label:"",name:"",x:400,y:200,cx:400,cy:400,abs:{x:400,y:200,cx:400,cy:400},ok:true,inGroup:false,companions:[],existingUrl:null,photo:null,mode:"fill",pos:50,created:1});
  await reanalyze();
  const sq=new File([await canvasBlob(300,300,(g,w,h)=>{g.fillStyle="#00f";g.fillRect(0,0,w,h);},"image/jpeg")],"2-1.jpg",{type:"image/jpeg"});
  await placeFiles([sq]);
  const zb=await JSZip.loadAsync((await buildImages()).blob); const bb=await createImageBitmap(await zb.file(Object.keys(zb.files).find(n=>n.startsWith("b2"))).async("blob"));
  const cb=document.createElement("canvas");cb.width=bb.width;cb.height=bb.height;const gb=cb.getContext("2d");gb.drawImage(bb,0,0);
  const d=gb.getImageData(0,0,bb.width,bb.height).data; let minX=1e9,maxX=-1,minY=1e9,maxY=-1;
  for(let y=0;y<bb.height;y+=2)for(let x=0;x<bb.width;x+=2){const i=(y*bb.width+x)*4; if(d[i+2]>200&&d[i]<60){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}}
  const rw=maxX-minX, rh=maxY-minY;
  ok(rw>0 && Math.abs(rw/rh - (400*900/1600)/(400*1600/900)) < 0.05,"크기 다른 그림: 자리 비율대로 저장(사진 안 찌그러짐)",rw+"x"+rh);
  // 8) HTML 보안: 원래 그림 주소에 코드를 끼워 넣어도 실행되지 않음
  window.__x=0;
  const evil='<!DOCTYPE html><html><body><section><img src=\'data:image/png;base64,AAAA" onerror="window.__x=1\' width="300" height="200"></section></body></html>';
  await openFiles([new File([evil],"evil.html")]); await new Promise(r=>setTimeout(r,300));
  ok(window.__x===0 && !state.slots[0].existingUrl,"HTML 속 코드가 앱에서 실행되지 않음");
  // 9) HTML 설정을 켜고 꺼도 사진이 같은 요소에 저장됨 + 적힌 번호를 번호 없는 자리가 빼앗지 않음
  const mixed='<!DOCTYPE html><html><body><section><img id="I" src="a.jpg" width="300" height="200"><p id="A" class="slot" style="width:300px;height:200px">📷 [사진: 가]</p><p id="B" class="slot" style="width:300px;height:200px">📷 1-1 [사진: 나]</p></section></body></html>';
  await openFiles([new File([mixed],"m.html")]);
  ok(state.slots.map(s=>s.num+":"+s.name).join(",")==="1-2:가,1-1:나","적힌 번호(1-1)는 그대로, 번호 없는 자리는 남는 번호",state.slots.map(s=>s.num+":"+s.name).join(","));
  state.slots.find(s=>s.name==="나").photo=await preparePhoto(await photo("x.jpg"));
  $("incPics").checked=true; await load(state.file,state.buf); $("incPics").checked=false; await load(state.file,state.buf); $("incPics").checked=true; await load(state.file,state.buf);
  out=await (await buildHtml()).blob.text();
  ok(/<img id="B"[^>]*src="data:/.test(out) && /<img id="I" src="a.jpg"/.test(out),"설정을 바꿔도 사진은 처음 고른 자리(B)에");
  ok(!document.querySelector('[data-a="drop"]'),"HTML에서는 되살릴 수 없는 '자리 빼기'를 숨김");
  // 7) 깨진 PDF 안내 (여는 시험은 pdf-test.js)
  await openFiles([new File(["x"],"a.pdf")]); ok(/PDF 파일은 열 수 없어요/.test($("toast").textContent),"깨진 PDF는 안내만");
}catch(e){ O.push("ERR "+e.stack); }
return O.join("\n");
})()
