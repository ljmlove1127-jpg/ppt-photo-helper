// 사진 자리 자동으로 찾기 시험: 앱 페이지 안에서 실행(CSP 뺀 사본). 시험 그림은 이 안에서 만듦.
(async()=>{const O=[];const log=s=>O.push(s);try{
// 사진 대신 쓸 '복잡한 그림': 무작위 색 점 + 그라데이션 (실제 사진과 비슷하게 색이 많이 섞임)
const photoLike=(g,x,y,w,h,seed)=>{let r=seed;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
  const gr=g.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,"#5a8fd0");gr.addColorStop(1,"#e9c46a");g.fillStyle=gr;g.fillRect(x,y,w,h);
  for(let i=0;i<1500;i++){g.fillStyle=`hsl(${rnd()*360},${40+rnd()*40}%,${30+rnd()*50}%)`;g.fillRect(x+rnd()*w,y+rnd()*h,4+rnd()*14,4+rnd()*14);} };
const slides=[
 ["사진2+회색자리+글", g=>{g.fillStyle="#F5EEDC";g.fillRect(0,0,1600,900);g.fillStyle="#333";g.font="bold 64px sans-serif";g.fillText("겨울에는 무엇을 할까요?",80,110);
   photoLike(g,80,200,380,300,1);photoLike(g,500,200,380,300,2);g.fillStyle="#D9D9D9";g.fillRect(950,180,560,320);
   g.fillStyle="#333";g.font="28px sans-serif";for(let i=0;i<5;i++)g.fillText("우리 반 친구들이 이글루를 만들었어요. 눈사람도 함께 만들어요",80,600+i*44);
   g.fillStyle="#E8A";g.beginPath();g.arc(1500,820,40,0,7);g.fill();}, 3],
 ["글 카드 3장(사진 없음)", g=>{g.fillStyle="#FFF";g.fillRect(0,0,1600,900);for(let i=0;i<3;i++){g.fillStyle="#EEF";g.fillRect(80+i*500,200,450,500);g.fillStyle="#222";g.font="36px sans-serif";g.fillText("카드 "+(i+1)+" 설명 글",120+i*500,300);g.fillText("두 번째 줄 글자",120+i*500,360);}}, 0],
 ["카드 위 사진 4장", g=>{g.fillStyle="#FDF6E3";g.fillRect(0,0,1600,900);for(let i=0;i<4;i++){g.fillStyle="#fff";g.fillRect(60+i*380,250,350,450);photoLike(g,80+i*380,270,310,300,10+i);g.fillStyle="#333";g.font="30px sans-serif";g.fillText("스키",180+i*380,640);}}, 4],
];
const jp=[];for(let k=0;k<12;k++){const c=document.createElement("canvas");c.width=400;c.height=400;photoLike(c.getContext("2d"),0,0,400,400,100+k);const gg=c.getContext("2d");gg.fillStyle="#fff";gg.fillRect(150,40,120,60);jp.push(c);} // 사진 속 흰 곳도 넣음
slides.push(["실제 사진 4장 한 줄(틈 30px)+제목+설명",g=>{g.fillStyle="#E9F3FB";g.fillRect(0,0,1600,900);g.fillStyle="#335";g.font="bold 60px sans-serif";g.fillText("우리들의 추억",80,100);
  for(let i=0;i<4;i++) g.drawImage(jp[4+i],80+i*370,220,340,420);g.font="30px sans-serif";g.fillText("봄에 친구들과 꽃을 보았어요",80,740);},4]);
slides.push(["실제 사진 2장 + 큰 사진 1장",g=>{g.fillStyle="#FFF";g.fillRect(0,0,1600,900);g.drawImage(jp[8],60,60,700,780);g.drawImage(jp[9],820,60,700,370);g.drawImage(jp[10],820,470,700,370);},3]);
const files=[];
for(const [n,draw] of slides){const cv=document.createElement("canvas");cv.width=1600;cv.height=900;draw(cv.getContext("2d"));files.push(new File([await new Promise(r=>cv.toBlob(r,"image/png"))],files.length+1+"_"+n+".png",{type:"image/png"}));}
await openFiles(files);
$("autoBtn").click(); await new Promise(r=>setTimeout(r,3000));
for(const [i,[n,,exp]] of slides.entries()){const sl=state.slides[i]; log((sl.slots.length===exp?"OK  ":"XX  ")+n+": 기대 "+exp+" / 찾음 "+sl.slots.length+" "+sl.slots.map(s=>s.num+"@"+Math.round(s.x/16)+","+Math.round(s.y/9)+" "+Math.round(s.cx/16)+"x"+Math.round(s.cy/9)+"%").join(" "));}

$("autoBtn").click(); await new Promise(r=>setTimeout(r,2000)); const n1=state.slots.length; $("autoBtn").click(); await new Promise(r=>setTimeout(r,1500)); log((state.slots.length===n1?"OK  ":"XX  ")+"두 번 눌러도 자리가 겹치지 않음");
// PPT: 단추가 두 설정을 켬
const z=new JSZip();z.file("ppt/presentation.xml",'<p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><p:sldIdLst/><p:sldSz cx="12192000" cy="6858000"/></p:presentation>');
await openFiles([new File([await z.generateAsync({type:"uint8array"})],"e.pptx")]); $("autoBtn").click(); await new Promise(r=>setTimeout(r,800));
log(($("autoBoxes").checked&&$("incPics").checked?"OK  ":"XX  ")+"PPT에서는 두 설정을 켬");
}catch(e){log("ERR "+e.stack)} return O.join("\n");})()
