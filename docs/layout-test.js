// 여러 모양의 시험 PPT를 만들어 사진 자리를 몇 곳 찾는지 / 저장 위치가 맞는지 본다
const E=914400;
async function mkPptx(slides, W=12192000, H=6858000){
  const z=new JSZip();
  const cv=document.createElement("canvas");cv.width=8;cv.height=8;cv.getContext("2d").fillRect(0,0,8,8);
  z.file("ppt/media/i.png",await new Promise(r=>cv.toBlob(r,"image/png")));
  z.file("[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="png" ContentType="image/png"/><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/></Types>`);
  let ids="",rels="";
  const xf=(s,ch)=>`<a:xfrm${s.rot?` rot="${s.rot*60000}"`:""}><a:off x="${Math.round(s.x*E)}" y="${Math.round(s.y*E)}"/><a:ext cx="${Math.round(s.cx*E)}" cy="${Math.round(s.cy*E)}"/>${ch?`<a:chOff x="${Math.round(ch.x*E)}" y="${Math.round(ch.y*E)}"/><a:chExt cx="${Math.round(ch.cx*E)}" cy="${Math.round(ch.cy*E)}"/>`:""}</a:xfrm>`;
  slides.forEach((sh,i)=>{
    ids+=`<p:sldId id="${256+i}" r:id="rId${i+1}"/>`; rels+=`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i+1}.xml"/>`;
    let n=2;
    const one=s=>{
      if(s.t==="grp") return `<p:grpSp><p:nvGrpSpPr><p:cNvPr id="${n++}" name="Group"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr>${xf(s,s.ch)}</p:grpSpPr>${s.kids.map(one).join("")}</p:grpSp>`;
      if(s.t==="pic") return `<p:pic><p:nvPicPr><p:cNvPr id="${n++}" name="${s.name||"Picture"}"${s.descr?` descr="${s.descr}"`:""}/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="${s.broken?"rIdX":"rIdImg"}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>${xf(s)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`;
      return `<p:sp><p:nvSpPr><p:cNvPr id="${n++}" name="${s.name||"Shape"}"/><p:cNvSpPr/><p:nvPr>${s.t==="ph"?'<p:ph type="pic" idx="1"/>':s.t==="title"?'<p:ph type="title"/>':""}</p:nvPr></p:nvSpPr><p:spPr>${xf(s)}<a:prstGeom prst="${s.geom||"rect"}"><a:avLst/></a:prstGeom>${s.fill?'<a:solidFill><a:srgbClr val="DDDDDD"/></a:solidFill>':(s.line?'<a:noFill/><a:ln><a:solidFill><a:srgbClr val="999999"/></a:solidFill></a:ln>':'<a:noFill/>')}</p:spPr><p:txBody><a:bodyPr/><a:p>${s.text?`<a:r><a:t>${s.text}</a:t></a:r>`:""}</a:p></p:txBody></p:sp>`;
    };
    z.file(`ppt/slides/slide${i+1}.xml`,`<?xml version="1.0" encoding="UTF-8"?><p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>${sh.map(one).join("")}</p:spTree></p:cSld></p:sld>`);
    z.file(`ppt/slides/_rels/slide${i+1}.xml.rels`,`<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdImg" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/i.png"/></Relationships>`);
  });
  z.file("ppt/presentation.xml",`<?xml version="1.0" encoding="UTF-8"?><p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:sldIdLst>${ids}</p:sldIdLst><p:sldSz cx="${W}" cy="${H}"/></p:presentation>`);
  z.file("ppt/_rels/presentation.xml.rels",`<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels}</Relationships>`);
  return new File([await z.generateAsync({type:"uint8array"})],"syn.pptx");
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const P=(x,y,cx,cy,o={})=>({t:"pic",x,y,cx,cy,photo:1,...o});           // 사진(찾아야 함)
const D=(x,y,cx,cy,o={})=>({t:"pic",x,y,cx,cy,...o});                   // 장식·로고(찾으면 안 됨)
const card=(x,y,cx,cy)=>({t:"sp",x,y,cx,cy,fill:1,geom:"roundRect"});
const T=(x,y,cx,cy,text)=>({t:"sp",x,y,cx,cy,text});
const title=t=>({t:"title",x:0.5,y:0.3,cx:12,cy:0.8,text:t});
// 정해 둔 상황들: [이름, 슬라이드들, 기대 자리 수]
const cases=[
 ["카드 위 사진 2장",[[title("a"),card(0.5,1.5,6,5),P(0.7,1.7,5.6,3.8),T(2,5.8,3,0.5,"설명"),card(6.8,1.5,6,5),P(7,1.7,5.6,3.8)]],2],
 ["카드 없이 사진만 3장",[[title("b"),P(0.5,1.5,4,3),P(4.7,1.5,4,3),P(8.9,1.5,4,3)]],3],
 ["사진 + 구석 로고",[[title("c"),P(1,1.5,6,4.5),D(12,0.1,1.1,0.9,{name:"logo"})]],1],
 ["썸네일 12장(카드 위)",[[title("d"),...Array.from({length:12},(_,i)=>[card(0.4+(i%6)*2.1,1.5+Math.floor(i/6)*2.6,1.9,2.4),P(0.5+(i%6)*2.1,1.6+Math.floor(i/6)*2.6,1.7,1.3)]).flat()]],12],
 ["썸네일 12장(카드 없음)",[[title("e"),...Array.from({length:12},(_,i)=>P(0.5+(i%6)*2.1,1.6+Math.floor(i/6)*2.6,1.7,1.3))]],12],
 ["슬라이드 꽉 찬 배경 사진 + 사진 1장",[[D(0,0,13.333,7.5,{name:"bg"}),title("f"),P(4,2,5,4)]],1],
 ["그룹 안 사진 2장",[[title("g"),{t:"grp",x:1,y:1.5,cx:11,cy:5,ch:{x:0,y:0,cx:22,cy:10},kids:[card(0,0,10,10),P(0.5,0.5,9,7),card(12,0,10,10),P(12.5,0.5,9,7)]}]],2],
 ["회전한 사진",[[title("h"),P(2,2,4,3,{rot:8}),P(7,2,4,3,{rot:-5})]],2],
 ["그림 개체 틀(빈 칸) 2개",[[title("i"),{t:"ph",x:1,y:1.5,cx:5,cy:4},{t:"ph",x:7,y:1.5,cx:5,cy:4}]],2],
 ["[사진: 이름] 글 상자 + 기존 사진 섞임",[[title("j"),{t:"sp",x:1,y:1.5,cx:5,cy:4,fill:1,text:"[사진: 시장]"},P(7,1.5,5,4)]],2],
 ["📷 글 + 빈 선 상자",[[title("k"),{t:"sp",x:1,y:1.5,cx:5,cy:4,line:1},T(2.5,3.3,2,0.5,"📷 사진"),{t:"sp",x:7,y:1.5,cx:5,cy:4,line:1}]],1],
 ["빈 네모 상자만(이름표 없음)",[[title("l"),{t:"sp",x:1,y:1.5,cx:5,cy:4,line:1},{t:"sp",x:7,y:1.5,cx:5,cy:4,fill:1}]],2],
 ["깨진 그림(파일 빠짐)",[[title("m"),P(1,1.5,5,4,{broken:1}),P(7,1.5,5,4)]],2],
 ["4:3 슬라이드 카드+사진",[[title("n"),card(0.5,1.5,4.3,4),P(0.6,1.6,4.1,3),card(5.2,1.5,4.3,4),P(5.3,1.6,4.1,3)]],2,9144000],
 ["작은 아이콘 줄(장식)",[[title("o"),P(1,1.5,6,4.5),...Array.from({length:5},(_,i)=>D(8+i*1,6.3,0.7,0.7))]],1],
 ["꽉 찬 사진 한 장만(표지)",[[P(0,0,13.333,7.5),title("q")]],1],
 ["같은 크기 아이콘 2개(0.9인치)+사진",[[title("s"),P(1,1.5,6,4.5),D(9,6,0.9,0.9),D(10.2,6,0.9,0.9)]],1],
 ["이름표 PPT 속 기존 사진(바꿀 자리 아님)",[[title("p"),{t:"ph",x:1,y:1.5,cx:5,cy:4},D(7,1.5,5,4,{name:"example"})]],1],
];
(async()=>{const O=[];const log=s=>O.push(s);
const mk=async n=>{const cv=document.createElement("canvas");cv.width=40;cv.height=30;cv.getContext("2d").fillRect(0,0,40,30);return new File([await new Promise(r=>cv.toBlob(r,"image/jpeg"))],n+".jpg",{type:"image/jpeg"});};
for(const [name,slides,exp,W] of cases){
  try{
    const f=await mkPptx(slides,W||12192000,6858000);
    await openPpt(f); await wait(300);
    const got=state.slots.length;
    // 모든 자리에 사진 넣고 저장 → 새 그림이 원래 자리 좌표 그대로인지
    for(const s of state.slots) if(s.ok) s.photo=await preparePhoto(await mk(s.num));
    const {blob}=await buildPptx(); const z=await JSZip.loadAsync(blob);
    let same=0, tot=0;
    for(const s of state.slots.filter(s=>s.photo)){ tot++;
      const x=await z.file(s.path).async("string");
      const m=x.match(new RegExp('name="사진 '+s.num+'"[^]*?<a:off x="(\\d+)" y="(\\d+)"/><a:ext cx="(\\d+)" cy="(\\d+)"'));
      if(m && +m[1]===Math.round(s.x)&&+m[2]===Math.round(s.y)&&+m[3]===Math.round(s.cx)&&+m[4]===Math.round(s.cy)) same++; }
    log((got===exp?"OK  ":"XX  ")+name+": 기대 "+exp+" / 찾음 "+got+" ["+state.slots.map(s=>s.num+":"+s.kind).join(" ")+"] 저장위치 "+same+"/"+tot+" 설정 inc="+$("incPics").checked+" auto="+$("autoBoxes").checked);
  }catch(e){ log("ERR "+name+" "+e.message); }
}
// 무작위 배치 60장: 카드 유무·크기·개수·로고 무작위
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
let okN=0, bad=[];
for(let r=0;r<60;r++){
  const n=1+Math.floor(rnd()*8), cols=Math.min(n,1+Math.floor(rnd()*4)), rows=Math.ceil(n/cols), useCard=rnd()<0.6, logo=rnd()<0.4;
  const cw=12.3/cols, chh=6/rows; const sh=[title("r")];
  for(let i=0;i<n;i++){ const x=0.5+(i%cols)*cw, y=1.3+Math.floor(i/cols)*chh;
    if(useCard){ sh.push(card(x,y,cw*0.95,chh*0.95)); sh.push(P(x+0.1,y+0.1,cw*0.95-0.2,chh*0.7)); } else sh.push(P(x,y,cw*0.92,chh*0.85)); }
  if(logo) sh.push(D(12.2,0.1,0.9+rnd()*0.4,0.8+rnd()*0.3,{name:"logo"}));
  const f=await mkPptx([sh]); await openPpt(f); await wait(150);
  if(state.slots.length===n) okN++; else bad.push(`n=${n} ${cols}열 카드=${useCard} 로고=${logo} → ${state.slots.length}`);
}
log("무작위 60장: 맞음 "+okN+"/60"+(bad.length?"\n  틀림: "+bad.join("\n  "):""));
return O.join("\n");})()
