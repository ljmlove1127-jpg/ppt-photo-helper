// 첫 화면의 AI 프롬프트 시험: 복사한 글이 보이는 글과 같은지, 프롬프트에 적힌 보기 그대로 만든 슬라이드를 앱이 정확히 읽는지, AI가 글자를 조금 바꿔 써도 번호를 읽는지. 앱 페이지 안에서 실행.
(async()=>{const O=[];const ok=(c,n,info="")=>O.push((c?"OK  ":"XX  ")+n+(info!==""?"  ("+info+")":""));try{
const E=914400, NSX='xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"', REL="http://schemas.openxmlformats.org/officeDocument/2006/relationships/";
const rels=l=>`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${l.map(([i,t,g])=>`<Relationship Id="${i}" Type="${REL+t}" Target="${g}"/>`).join("")}</Relationships>`;
const box=(t,i)=>`<p:sp><p:nvSpPr><p:cNvPr id="${i+2}" name="상자"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${(1+i*5)*E}" y="${E}"/><a:ext cx="${4*E}" cy="${3*E}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="DDDDDD"/></a:solidFill></p:spPr><p:txBody><a:bodyPr/><a:p><a:r><a:t>${t}</a:t></a:r></a:p></p:txBody></p:sp>`;
const deck=async slides=>{const z=new JSZip(); z.file("[Content_Types].xml",'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>');
  z.file("ppt/presentation.xml",`<p:presentation ${NSX}><p:sldIdLst>${slides.map((_,i)=>`<p:sldId id="${256+i}" r:id="r${i}"/>`).join("")}</p:sldIdLst><p:sldSz cx="${13*E}" cy="${7.5*E}"/></p:presentation>`); z.file("ppt/_rels/presentation.xml.rels",rels(slides.map((_,i)=>["r"+i,"slide",`slides/slide${i+1}.xml`])));
  slides.forEach((s,i)=>{z.file(`ppt/slides/slide${i+1}.xml`,`<p:sld ${NSX}><p:cSld><p:spTree>${s.map(box).join("")}</p:spTree></p:cSld></p:sld>`); z.file(`ppt/slides/_rels/slide${i+1}.xml.rels`,rels([]));}); return new File([await z.generateAsync({type:"blob"})],"시험.pptx");};
const page=slides=>new File(["<body>"+slides.map(s=>`<section><h2>글</h2>${s.map(t=>/^</.test(t)?t:`<p class="slot" style="width:480px;height:360px">${t}</p>`).join("")}</section>`).join("")],"시험.html");
const read=async f=>{await openFiles([f]); return state.slots.map(s=>s.num+" "+s.name).join(", ");};
const pdf=t=>{const l=pdfLabel({texts:[...t].map(s=>({x:.5,y:.5,s}))},0,0,1,1); return l.num+" "+l.name;};
// 1) 복사 (진짜 복사 칸은 건드리지 않음)
const text=$("askText").textContent; let got="", cmd=""; const clip=v=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:v}), old=document.execCommand;
clip({writeText:async t=>{got=t;}}); await $("askCopy").onclick(); ok(got===text&&text.length>800&&/복사했어요/.test($("toast").textContent),"복사한 글이 보이는 프롬프트와 똑같음",text.length+"자");
document.execCommand=c=>{cmd=c; return false;}; for(const v of [undefined,{writeText:async()=>{throw new Error("막힘");}}]){ clip(v); $("askText").closest("details").open=false; cmd=""; await $("askCopy").onclick(); ok(cmd==="copy"&&$("askText").closest("details").open&&getSelection().toString().trim()===text.trim()&&/바로 복사할 수 없어요/.test($("toast").textContent),"복사가 막힌 브라우저에서는 글을 펼쳐 골라 둠"); }
document.execCommand=old; delete navigator.clipboard; getSelection().removeAllRanges();
// 2) 프롬프트에 적힌 보기를 그대로 만들면 앱이 그대로 읽음
const ex=[...text.matchAll(/^📷 (\d+)-\d+ \[사진: .+\]$/gmu)].map(m=>m), want=ex.map(m=>m[0].replace(/📷 (\S+) \[사진: (.+)\]/u,"$1 $2")).join(", "), four=[1,2,3,4].map(n=>ex.filter(m=>+m[1]===n).map(m=>m[0]));
ok(want==="2-1 이글루, 2-2 눈사람, 4-1 썰매","프롬프트의 보기 이름표 세 개",want);
let r=await read(await deck(four)); ok(r===want,"보기대로 만든 PPT",r); r=await read(page(four)); ok(r===want,"보기대로 만든 HTML",r);
const tag=text.match(/<p class="slot".*<\/p>/)[0]; r=await read(page([[],[tag]])); ok(r==="2-1 이글루"&&state.slots[0].cx===480&&state.slots[0].cy===360,"보기의 HTML 태그를 그대로 읽고 크기도 앎",r);
// 3) AI가 글자를 바꿔 쓴 이름표. 3번 슬라이드에 적어, 번호를 못 읽으면 3-1이 됨
const V={"그대로":"📷 2-1 [사진: 이글루]","U+2011":"📷 2\u20111 [사진: 이글루]","U+2010":"📷 2\u20101 [사진: 이글루]","–":"📷 2–1 [사진: 이글루]","—":"📷 2 — 1 [사진: 이글루]","−":"📷 2−1 [사진: 이글루]","이모지 변형":"📷\uFE0F 2-1 [사진: 이글루]","숨은 빈칸":"📷\u200B 2-1 [사진: 이글루]","좁은 빈칸":"📷\u202F2-1\u00A0[사진: 이글루]","📸":"📸 2-1 [사진: 이글루]","🖼️":"🖼️ 2-1 [사진: 이글루]","이모지 없음":"2-1 [사진: 이글루]","괄호 안":"[사진 2-1: 이글루]","📷+괄호 안":"📷 [사진 2‑1: 이글루]","전각":"📷 2－1 ［사진：이글루］","굵은 표시":"**📷 2-1 [사진: 이글루]**","쌍점":"📷 2-1: [사진: 이글루]","빈칸 없음":"📷2-1[사진:이글루]"};
for(const [k,t] of Object.entries(V)){ const a=await read(await deck([["글"],["글"],[t]])), b=await read(page([[],[],[t]])), c=pdf(t); ok([a,b,c].every(x=>x==="2-1 이글루"),"바꿔 쓴 이름표: "+k,[a,b,c].join(" / ")); }
for(const [t,w] of [["📷 2-1 [사진: 3–4세 놀이]","2-1 3-4세 놀이"],["3-4세 [사진: 블록]","3-1 블록"],["2026-12-25 [사진: 눈]","3-1 눈"]]){ const a=await read(await deck([["글"],["글"],[t]])), b=await read(page([[],[],[t]])); ok(a===w&&b===w,"번호가 아닌 숫자는 번호로 읽지 않음: "+t,a+" / "+b); }
// 4) AI가 알려 준 파일 이름을 그대로 붙여 넣은 사진 (특수 하이픈)
await openFiles([await deck(four)]); const c=document.createElement("canvas"); c.width=c.height=20; c.getContext("2d").fillRect(0,0,20,20); const jpg=await new Promise(q=>c.toBlob(q,"image/jpeg"));
await placeFiles(["4\u20111.jpg","2\u20132.jpg","2-1.jpg"].map(n=>new File([jpg],n,{type:"image/jpeg"}))); r=state.slots.map(s=>s.num+"←"+(s.photo?.name||"")).join(); ok(r==="2-1←2-1.jpg,2-2←2\u20132.jpg,4-1←4\u20111.jpg","특수 하이픈이 든 사진 파일 이름도 번호대로 들어감",r);
}catch(e){O.push("XX  시험 중 오류 "+(e.stack||e).split("\n").slice(0,3).join(" "));} return O.join("\n");})()
