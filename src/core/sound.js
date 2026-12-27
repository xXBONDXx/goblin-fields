/* ================= sound (made in code, no audio files) ================= */
let AC=null,MG=null,NB=null;const sfxT={};
/* browsers only allow sound after the player clicks or presses a key */
/* ---- background music (it2, 2026-12-06): eight original loops (four more on 2026-12-07: market, evening, forest, glade), written note by note and synthesized here on first use
   (like the sound effects, no files). Town and indoors: chill; out skilling: skilling; dungeon waves: combat; a boss: boss ---- */
let MUSG=null,MUSN=null,MUSK='',MUSB={},MUSR={};
function musVol(){if(MUSG&&AC)MUSG.gain.setTargetAtTime(SET.mute||!SET.mus?0:.32*SET.mvol,AC.currentTime,.3)}
const MUSIC=(()=>{const SR=22050,mtof=m=>440*Math.pow(2,(m-69)/12),N=n=>{const m=/^([A-G])(#)?(\d)$/.exec(n);return 12*(+m[3]+1)+{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0)};
 const env=(t,d,a,r)=>Math.min(1,t/a)*Math.min(1,Math.max(0,(d-t)/r)),tri=p=>1-4*Math.abs((p%1)-.5),sq=(p,du)=>(p%1)<du?1:-1;let sd=1;const nz=()=>{sd=(sd*16807)%2147483647;return sd/1073741823.5-1};
 const I={pluck:f=>(t,d)=>tri(f*t)*Math.exp(-t*5)*env(t,d,.004,.05),
  pad:f=>(t,d)=>(Math.sin(6.2832*f*t)+.5*Math.sin(6.2832*f*1.003*t)+.25*Math.sin(12.566*f*t))*env(t,d,.35,.5)*.5,
  lead:f=>(t,d)=>tri(f*t+.002*Math.sin(34.56*t)*Math.min(1,t*3))*env(t,d,.02,.08)*(.75+.25*Math.exp(-t*4)),
  flute:f=>(t,d)=>{const p=6.2832*f*(1+.004*Math.sin(31.4*t)*Math.min(1,t*2))*t;return (Math.sin(p)+.18*Math.sin(2*p)+.03*nz())*env(t,d,.04,.07)},
  square:f=>{let lp=0;return (t,d)=>{lp+=(sq(f*t,.25)-lp)*.35;return lp*env(t,d,.006,.05)*(.7+.3*Math.exp(-t*6))}},
  bass:f=>{let lp=0;return (t,d)=>{lp+=(sq(f*t,.5)-lp)*.12;return lp*env(t,d,.005,.03)}},
  pbass:f=>(t,d)=>(Math.sin(6.2832*f*t)+.3*tri(f*t))*Math.exp(-t*3)*env(t,d,.004,.04),
  saw:f=>(t,d)=>{let s=0;for(let h=1;h<=8;h++)s+=Math.sin(6.2832*f*h*t+h)/h;return s*.55*env(t,d,.06,.15)},
  sub:f=>(t,d)=>Math.sin(6.2832*f*t)*env(t,d,.02,.1),
  kick:()=>t=>Math.sin(6.2832*(45*t+2.5*(1-Math.exp(-t*30))))*Math.exp(-t*9),
  snare:()=>{let lp=0;return t=>{lp+=(nz()-lp)*.5;return (lp*.8+.35*Math.sin(1162*t))*Math.exp(-t*18)}},
  hat:()=>{let pv=0;return t=>{const n=nz(),h=n-pv;pv=n;return h*Math.exp(-t*70)}},
  shaker:()=>{let pv=0;return t=>{const n=nz(),h=n-pv;pv=n;return h*Math.min(1,t*200)*Math.exp(-t*35)}},
  tom:f=>t=>Math.sin(6.2832*f*t*(1+.5*Math.exp(-t*20)))*Math.exp(-t*7)};
 /* each track: [bpm, bars, (S) => the notes]; S.n(beat, beats, voice, volume) */
 const CHD=(S,CH,ins,v,o)=>CH.forEach((c,b)=>c.forEach(n=>S.n(b*4,3.92,ins(mtof(N(n)+(o||0))),v)));
 const MEL=(S,ins,str,v)=>{let b=0;for(const tk of str.split(' ')){const [n,l]=tk.split(':');if(n!=='-')S.n(b,+l*.97,ins(mtof(N(n))),v);b+=+l}};
 const T={
  chill:[80,8,S=>{const CH=[['C4','E4','G4'],['A3','C4','E4'],['F3','A3','C4'],['G3','B3','D4']];const C=CH.concat(CH);CHD(S,C,I.pad,.09);
   C.forEach((c,b)=>[0,1,2,1,0,1,2,1].forEach((k,j)=>S.n(b*4+j*.5,.5,I.pluck(mtof(N(c[k])+12)),.1)));C.forEach((c,b)=>S.n(b*4,3.5,I.pbass(mtof(N(c[0])-12)),.22));
   MEL(S,I.lead,'E5:1 G5:1 A5:2 G5:1.5 E5:.5 D5:2 C5:1 D5:1 E5:1 G5:1 D5:4 E5:1 G5:1 C6:2 A5:1 G5:1 E5:2 D5:1 E5:1 G5:1 E5:1 D5:2 C5:2',.16)}],
  skill:[100,8,S=>{const CH=[['G3','B3','D4'],['E3','G3','B3'],['C3','E3','G3'],['D3','F#3','A3']],C=CH.concat(CH);CHD(S,C,I.pad,.06,12);
   C.forEach((c,b)=>[[0,0],[1.5,2],[2,1],[3,2]].forEach(([q,k])=>S.n(b*4+q,.9,I.pbass(mtof(N(c[k])-12)),.25)));
   for(let b=0;b<32;b++){S.n(b+.5,.27,I.shaker(),.07);if(b%2)S.n(b+.75,.22,I.shaker(),.04)}for(let b=0;b<8;b++)[0,1.5,2.5].forEach(q=>S.n(b*4+q,.6,I.tom(110),.12));
   MEL(S,I.flute,'B4:.5 D5:.5 G5:1 F#5:.5 E5:.5 D5:1 E5:1 G5:.5 E5:.5 B4:2 C5:.5 E5:.5 G5:.5 A5:.5 G5:1 E5:1 F#5:1 A5:1 D5:2 G5:.5 F#5:.5 G5:.5 A5:.5 B5:1 G5:1 E5:1 D5:.5 E5:.5 G5:2 A5:.5 G5:.5 E5:.5 C5:.5 D5:1 E5:1 D5:2 A4:1 C5:1',.17)}],
  combat:[140,8,S=>{const CH=[['D3','F3','A3'],['A#2','D3','F3'],['C3','E3','G3'],['A2','C#3','E3']],C=CH.concat(CH);
   C.forEach((c,b)=>{for(let j=0;j<8;j++)S.n(b*4+j*.5,.45,I.bass(mtof(N(c[0])-(j%4===3?0:12))),.3)});C.forEach((c,b)=>[0,1.5,3].forEach(q=>c.forEach(n=>S.n(b*4+q,.35,I.square(mtof(N(n)+12)),.05))));
   for(let b=0;b<32;b++){if(b%2===0)S.n(b,.7,I.kick(),.55);else S.n(b,.6,I.snare(),.32);if(b%4===3)S.n(b+.5,.7,I.kick(),.4);S.n(b+.5,.14,I.hat(),.09);S.n(b,.14,I.hat(),.05)}
   MEL(S,I.square,'D5:.5 D5:.5 F5:.5 A5:.5 G5:1 F5:1 F5:.5 E5:.5 D5:.5 F5:.5 A#4:2 C5:.5 E5:.5 G5:.5 C6:.5 A#5:1 G5:1 A5:1.5 G5:.5 F5:1 E5:1 D5:.5 F5:.5 A5:.5 D6:.5 C6:1 A5:1 A#5:1 A5:.5 G5:.5 F5:2 E5:.5 G5:.5 C6:.5 E6:.5 D6:1 C6:1 C#6:2 A5:2',.15)}],
  boss:[176,8,S=>{const C=[['E2','G2','B2'],['C2','E2','G2'],['D2','F#2','A2'],['B1','D#2','F#2'],['E2','G2','B2'],['C2','E2','G2'],['A1','C2','E2'],['B1','D#2','F#2']],O=[0,0,12,0,0,1,0,12,0,0,3,0,1,0,12,7];
   C.forEach((c,b)=>O.forEach((o,j)=>S.n(b*4+j*.25,.22,I.bass(mtof(N(c[0])+o)),.26)));C.forEach((c,b)=>S.n(b*4,3.92,I.sub(mtof(N(c[0])-12)),.34));CHD(S,C,I.saw,.085,12);
   for(let b=0;b<32;b++){S.n(b,.9,I.kick(),.55);S.n(b+.5,.9,I.kick(),.35);if(b%2)S.n(b,.7,I.snare(),.3);for(const q of [0,.25,.5,.75])S.n(b+q,.15,I.hat(),q?.05:.08)}
   for(let b=0;b<8;b++)[[2.5,110],[2.75,95],[3,80],[3.25,70],[3.5,60],[3.75,50]].forEach(([q,f])=>S.n(b*4+q,1,I.tom(f),.32));
   const M='E4:1 F4:.5 E4:.5 B4:2 C5:1.5 B4:.5 G4:2 D5:1 C5:.5 B4:.5 A4:1 F#4:1 D#4:2 B3:2 G4:1 F#4:.5 E4:.5 B4:1 E5:1 E5:1 D5:.5 C5:.5 G4:2 A4:1 C5:1 E5:1 F#5:1 D#5:3 B4:1';
   MEL(S,I.saw,M,.24);MEL(S,I.saw,M.replace(/(\d):/g,(m,o)=>(o-1)+':'),.12)}],
  dragon:[132,8,S=>{const C=[['D2','F2','A2'],['D2','F2','A2'],['A#1','D2','F2'],['C2','E2','G2'],['D2','F2','A2'],['D#2','G2','A#2'],['A#1','D2','F2'],['A1','C#2','E2']],O=[0,0,12,0,0,1,0,7];
   C.forEach((c,b)=>{for(let j=0;j<8;j++)S.n(b*4+j*.5,.42,I.bass(mtof(N(c[0])+O[j])),.24);S.n(b*4,3.92,I.sub(mtof(N(c[0])-12)),.36)});CHD(S,C,I.pad,.13,12);CHD(S,C,I.saw,.05,24);
   for(let b=0;b<8;b++){S.n(b*4,1.2,I.tom(55),.5);S.n(b*4+2.5,1,I.tom(60),.38);S.n(b*4,.9,I.kick(),.5);S.n(b*4+2,.9,I.kick(),.4);S.n(b*4+2,.8,I.snare(),.34);for(let q=0;q<8;q++)S.n(b*4+q*.5,.15,I.hat(),q%2?.03:.05)}
   [[3,95],[3.25,85],[3.5,75],[3.75,62]].forEach(([q,f])=>S.n(28+q,1,I.tom(f),.36));
   const M='D4:2 A4:2 D4:3 E4:.5 F4:.5 A#4:2 A4:1 G4:1 G4:1.5 A4:.5 E4:2 D5:2 C5:1 A4:1 A#4:1.5 A4:.5 G4:2 F4:1 G4:1 A4:1 A#4:1 A4:3 C#5:1';
   MEL(S,I.saw,M,.22);MEL(S,I.saw,M.replace(/(\d):/g,(m,o)=>(+o+1)+':'),.08)}],
  market:[96,8,S=>{const CH=[['F3','A3','C4'],['D3','F3','A3'],['A#2','D3','F3'],['C3','E3','G3']],C=CH.concat(CH);CHD(S,C,I.pad,.07);
   C.forEach((c,b)=>[0,2,1,2,0,2,1,2].forEach((k,j)=>S.n(b*4+j*.5,.45,I.pluck(mtof(N(c[k])+12)),.09)));C.forEach((c,b)=>[[0,0],[2,2],[3,1]].forEach(([q,k])=>S.n(b*4+q,.9,I.pbass(mtof(N(c[k])-12)),.22)));
   for(let b=0;b<32;b++){S.n(b+.5,.25,I.shaker(),.06)}
   MEL(S,I.flute,'A4:1 C5:1 F5:1 E5:.5 D5:.5 C5:2 A4:1 C5:1 D5:1 F5:1 A5:2 G5:1 F5:1 D5:2 F5:1 D5:1 A#4:2 C5:1 D5:1 F5:1 E5:1 C5:2 G5:1 A5:1 G5:1 E5:1 F5:2',.16)}],
  evening:[72,8,S=>{const CH=[['D3','F#3','A3'],['B2','D3','F#3'],['G2','B2','D3'],['A2','C#3','E3']],C=CH.concat(CH);CHD(S,C,I.pad,.1);
   C.forEach((c,b)=>[0,1,2,1].forEach((k,j)=>S.n(b*4+j,.9,I.pluck(mtof(N(c[k])+12)),.08)));C.forEach((c,b)=>S.n(b*4,3.6,I.pbass(mtof(N(c[0])-12)),.2));
   MEL(S,I.lead,'F#5:2 E5:1 D5:1 B4:3 A4:1 G4:1 B4:1 D5:1 G5:1 E5:4 F#5:1 A5:1 F#5:1 D5:1 B4:2 D5:2 B4:1 D5:1 G5:2 E5:1 C#5:1 D5:2',.15)}],
  forest:[88,8,S=>{const CH=[['A2','C3','E3'],['G2','B2','D3'],['D3','F#3','A3'],['A2','C3','E3']],C=CH.concat(CH);CHD(S,C,I.pad,.08,12);
   C.forEach((c,b)=>S.n(b*4,1.8,I.pbass(mtof(N(c[0])-12)),.24));for(let b=0;b<8;b++)[0,2.5].forEach(q=>S.n(b*4+q,.6,I.tom(90),.1));
   for(let b=0;b<32;b++)if(b%2)S.n(b+.5,.2,I.shaker(),.04);
   MEL(S,I.flute,'A4:1 C5:1 D5:1 E5:1 G5:1.5 E5:.5 D5:2 E5:1 D5:1 C5:1 B4:1 A4:4 C5:1 D5:1 E5:1 F#5:1 A5:2 G5:1 E5:1 D5:1.5 C5:.5 B4:1 G4:1 A4:4',.17)}],
  glade:[92,8,S=>{const CH=[['E3','G3','B3'],['C3','E3','G3'],['G2','B2','D3'],['D3','F#3','A3']],C=CH.concat(CH);CHD(S,C,I.pad,.06,12);
   C.forEach((c,b)=>[0,1,2,1,2,1,0,1].forEach((k,j)=>S.n(b*4+j*.5,.45,I.pluck(mtof(N(c[k]))),.08)));C.forEach((c,b)=>[[0,0],[1.5,0],[2,2]].forEach(([q,k])=>S.n(b*4+q,.8,I.pbass(mtof(N(c[k])-12)),.22)));
   MEL(S,I.flute,'B4:.5 E5:.5 G5:1 F#5:.5 E5:.5 D5:1 B4:2 A4:1 B4:1 G5:1 A5:.5 G5:.5 E5:2 D5:1 E5:1 B4:1 D5:1 E5:2 G5:1 A5:1 B5:1 A5:.5 G5:.5 E5:2 D5:2 B4:1 A4:1 B4:4',.16)}]};
 /* render a loop: notes into a buffer (in slices, so the game doesn't stutter), a light reverb wrapped round the loop's end */
 async function render(k){const [bpm,bars,fn]=T[k],spb=60/bpm,L=Math.round(bars*4*spb*SR),len=L+Math.round(2.5*SR),buf=new Float32Array(len),notes=[];
  fn({n:(b,d,g,v)=>notes.push([b*spb,d*spb,g,v])});
  for(let i=0;i<notes.length;i++){const [t0,d,g,v]=notes[i],s0=Math.floor(t0*SR),n=Math.floor(d*SR);for(let j=0;j<n&&s0+j<len;j++)buf[s0+j]+=g(j/SR,d)*v;if(i%8===7)await new Promise(r=>setTimeout(r,0))}
  const out=new Float32Array(len);for(const dl of [1116,1188,1277,1356].map(x=>Math.round(x*SR/44100))){const c=new Float32Array(dl);let q=0;for(let i=0;i<len;i++){const y=c[q];c[q]=buf[i]+y*.78;q=(q+1)%dl;out[i]+=y*.2}}
  const lp=new Float32Array(L);let pk=0;for(let i=0;i<len;i++){const v=buf[i]*.8+out[i]*.35;lp[i%L]+=v}for(const v of lp)pk=Math.max(pk,Math.abs(v));for(let i=0;i<L;i++)lp[i]*=.89/pk;
  const ab=AC.createBuffer(1,L,SR);ab.getChannelData(0).set(lp);return ab}
 return {render}})();
/* ---- the composer (it2, 2026-12-13: "a ton of soundtracks, at least an hour without hearing one twice; change softly between areas, pick up pace in a fight").
   Every track is written here from a number: a key and mode, chord progressions, a melody built from a motif and its variations, a form (intro, verses,
   a bridge, a quiet break, an outro), instruments and drums, all chosen to suit the area's style. The number counts up and is kept in the settings, so a
   track never comes round again. Tracks are made and played a section at a time (8 bars or so), so they start fast and need little memory.
   Each area style has a fight version: the same kind of scale, faster, with drums and a driving bass. Sound only: nothing here touches the game. ---- */
const COMP=(()=>{const SR=22050,mtof=m=>440*Math.pow(2,(m-69)/12),TAU=6.283185307;
 const SC={ion:[0,2,4,5,7,9,11],dor:[0,2,3,5,7,9,10],aeo:[0,2,3,5,7,8,10],mix:[0,2,4,5,7,9,10],lyd:[0,2,4,6,7,9,11],phr:[0,1,3,5,7,8,10],hm:[0,2,3,5,7,8,11],pd:[0,1,4,5,7,8,10]};
 /* chord progressions as scale steps (0 = the home chord), four chords to a line */
 const PG={ion:[[0,4,5,3],[0,5,3,4],[0,3,4,0],[5,3,0,4],[0,3,5,4],[0,2,3,4],[3,4,2,5],[0,5,1,4],[3,0,4,5],[0,1,3,4],[0,3,0,4],[5,1,4,0]],
  dor:[[0,3,0,3],[0,3,6,0],[0,6,3,0],[0,2,3,0],[0,6,5,6],[0,4,3,0],[0,3,4,6],[2,3,0,6]],
  aeo:[[0,5,6,0],[0,5,2,6],[0,3,6,2],[0,6,5,6],[0,3,4,0],[5,6,0,0],[0,2,5,6],[3,0,6,0],[0,5,3,6],[5,3,0,6]],
  mix:[[0,6,3,0],[0,3,6,0],[0,6,0,3],[0,4,6,3],[3,0,6,0],[0,6,5,6]],lyd:[[0,1,0,1],[0,1,4,0],[0,1,6,4],[0,4,1,0],[0,1,5,4],[3,1,0,0]],
  phr:[[0,1,0,1],[0,1,6,0],[0,6,5,1],[0,3,1,0],[0,1,3,1]],hm:[[0,3,4,0],[0,5,3,4],[0,4,5,4],[0,3,1,4],[0,5,1,4],[5,3,4,0]],pd:[[0,1,0,1],[0,6,1,0],[0,3,1,0],[0,1,6,1],[0,1,3,1]]};
 /* one bar's rhythm for a tune, in beats, per metre; a minus is a rest */
 const RH={4:[[1,1,1,1],[1.5,.5,1,1],[2,1,1],[1,.5,.5,2],[.5,.5,1,2],[1,1,2],[3,1],[.5,.5,.5,.5,1,1],[1.5,.5,2],[2,2],[1,1,1.5,.5],[.5,1,.5,2],[-1,1,1,1],[-.5,.5,1,2],[1,.5,.5,1,1]],
  3:[[1,1,1],[2,1],[1.5,.5,1],[1,.5,.5,1],[3],[.5,.5,1,1],[1,2],[-1,1,1]],6:[[2,1,2,1],[3,3],[2,1,3],[1,1,1,2,1],[3,2,1],[2,1,1,1,1],[1,1,1,3],[3,1,1,1]]};
 const LONG={4:[[4],[2,2],[3,1]],3:[[3],[2,1]],6:[[6],[3,3]]};
 /* the area styles. sc: scales; bpm; m: metres (6 = 6/8, counted in eighths); hr: bars per chord; lead/lead2: tune instruments; acc: accompaniment;
    bass; dr: drums; pad; lo: the tune's lowest note; rv: reverb; key: the keys it likes. f: its fight version */
 const ST={
  town:{sc:['ion','mix','ion','dor'],bpm:[84,104],m:[4,4,3,6],hr:[1,1,2],lead:['flute','recorder','fiddle'],lead2:['lute','fiddle','recorder'],acc:['strum','arp','strum'],bass:['rf','walk','root'],dr:['frame','soft','tamb','none'],pad:'strings',lo:62,rv:.2,key:[0,2,5,7,9,10],
   f:{sc:['dor','mix','aeo'],bpm:[132,148],m:[4,6],lead:['fiddle','horn'],acc:['stab','strum'],bass:['oct8'],dr:['combat','march'],pad:'strings'}},
  home:{sc:['ion','lyd','ion'],bpm:[66,78],m:[4,3],hr:[1,2],lead:['harp','kalimba','flute'],lead2:['harp','flute'],acc:['harp','arp'],bass:['root'],dr:['none'],pad:'choir',lo:62,rv:.28,key:[0,2,5,7,9]},
  woods:{sc:['dor','aeo','mix','dor'],bpm:[76,96],m:[4,4,6,3],hr:[1,2],lead:['flute','recorder','ney'],lead2:['harp','lute','fiddle'],acc:['arp','harp','strum'],bass:['rf','root'],dr:['soft','frame','none'],pad:'strings',lo:62,rv:.26,key:[2,4,7,9,0],
   f:{sc:['dor','aeo'],bpm:[128,146],m:[4,6],lead:['fiddle','flute','horn'],acc:['ost','stab'],bass:['oct8','gallop'],dr:['tribal','combat'],pad:'strings'}},
  lake:{sc:['lyd','ion','mix'],bpm:[66,80],m:[4,3,6],hr:[2,1],lead:['flute','kalimba','harp'],lead2:['harp','flute'],acc:['harp','arp'],bass:['root'],dr:['none','soft'],pad:'choir',lo:64,rv:.34,key:[0,2,5,7],
   f:{sc:['dor','aeo'],bpm:[126,140],m:[4,6],lead:['flute','fiddle'],acc:['ost','harp'],bass:['oct8'],dr:['combat','tribal'],pad:'strings'}},
  snow:{sc:['aeo','dor','lyd'],bpm:[58,74],m:[4,3],hr:[2],lead:['bell','kalimba','flute'],lead2:['harp','choir'],acc:['bells','harp'],bass:['root','drone'],dr:['none'],pad:'choir',lo:64,rv:.42,key:[2,4,9,11,1],
   f:{sc:['aeo','hm'],bpm:[124,138],m:[4],lead:['horn','bell'],acc:['ost','stab'],bass:['oct8'],dr:['tribal','combat'],pad:'choir'}},
  mire:{sc:['phr','aeo','hm'],bpm:[58,70],m:[4,3],hr:[2],lead:['clar','ney'],lead2:['clar','bell'],acc:['drone','harp'],bass:['drone','root'],dr:['soft','none'],pad:'strings',lo:57,rv:.36,key:[4,9,2,11],
   f:{sc:['phr','hm'],bpm:[118,134],m:[4,6],lead:['clar','horn'],acc:['ost'],bass:['oct8','gallop'],dr:['tribal'],pad:'strings'}},
  ruins:{sc:['hm','aeo','dor'],bpm:[64,82],m:[4,3],hr:[1,2],lead:['ney','flute','bell'],lead2:['harp','choir'],acc:['harp','bells','drone'],bass:['root','drone'],dr:['soft','none','frame'],pad:'choir',lo:60,rv:.38,key:[2,4,9,7],
   f:{sc:['hm','phr'],bpm:[126,142],m:[4],lead:['horn','ney'],acc:['ost','stab'],bass:['oct8'],dr:['tribal','combat'],pad:'choir'}},
  grove:{sc:['lyd','ion','dor'],bpm:[64,78],m:[4,3,6],hr:[2,1],lead:['harp','flute','choir'],lead2:['kalimba','harp','bell'],acc:['harp','bells','arp'],bass:['root'],dr:['none','soft'],pad:'choir',lo:64,rv:.4,key:[0,2,5,7,9],
   f:{sc:['dor','lyd'],bpm:[124,138],m:[6,4],lead:['flute','fiddle'],acc:['harp','ost'],bass:['gallop','oct8'],dr:['tribal'],pad:'choir'}},
  desert:{sc:['pd','hm','phr'],bpm:[84,104],m:[4,4,6],hr:[1,2],lead:['ney','oud'],lead2:['oud','ney'],acc:['oudarp','drone'],bass:['rf','drone'],dr:['darb','frame'],pad:'strings',lo:60,rv:.24,key:[2,4,7,9],
   f:{sc:['pd','hm'],bpm:[128,144],m:[4],lead:['ney','oud','horn'],acc:['ost','oudarp'],bass:['oct8'],dr:['darbf','tribal'],pad:'strings'}},
  volc:{sc:['phr','hm','aeo'],bpm:[70,88],m:[4],hr:[2,1],lead:['horn','clar'],lead2:['horn','bell'],acc:['drone','stab'],bass:['drone','rf'],dr:['taiko','soft'],pad:'strings',lo:55,rv:.3,key:[4,2,9,11],
   f:{sc:['phr','hm'],bpm:[132,152],m:[4],lead:['horn'],acc:['stab','ost'],bass:['oct8','gallop'],dr:['boss','taiko'],pad:'strings'}},
  sea:{sc:['dor','mix','aeo','ion'],bpm:[96,116],m:[6,6,4],hr:[1],lead:['fiddle','squeeze','recorder'],lead2:['squeeze','lute'],acc:['strum','arp'],bass:['six8','rf'],dr:['shanty','frame'],pad:'strings',lo:62,rv:.22,key:[2,7,9,4,0],
   f:{sc:['dor','aeo'],bpm:[132,150],m:[6,4],lead:['fiddle','squeeze'],acc:['stab','strum'],bass:['gallop','oct8'],dr:['shanty','combat'],pad:'strings'}},
  keep:{sc:['dor','aeo','ion'],bpm:[78,96],m:[4,3],hr:[1,2],lead:['horn','fiddle','recorder'],lead2:['lute','horn'],acc:['strum','arp'],bass:['rf','walk'],dr:['march','frame'],pad:'strings',lo:60,rv:.3,key:[2,7,0,9],
   f:{sc:['dor','aeo','hm'],bpm:[132,148],m:[4],lead:['horn','fiddle'],acc:['stab','ost'],bass:['oct8','gallop'],dr:['march','combat'],pad:'strings'}},
  cave:{sc:['aeo','phr','dor'],bpm:[56,68],m:[4,3],hr:[2],lead:['bell','kalimba','clar'],lead2:['bell','harp'],acc:['drips','drone'],bass:['drone'],dr:['none','soft'],pad:'choir',lo:57,rv:.5,key:[4,9,2],
   f:{sc:['aeo','phr'],bpm:[120,136],m:[4],lead:['clar','bell'],acc:['ost'],bass:['oct8'],dr:['tribal'],pad:'choir'}},
  dark:{sc:['aeo','hm','phr'],bpm:[62,76],m:[4,3],hr:[2],lead:['clar','ney','bell'],lead2:['harp','choir'],acc:['harp','drone'],bass:['root','drone'],dr:['soft','none'],pad:'strings',lo:58,rv:.34,key:[2,4,9],
   f:{sc:['aeo','hm'],bpm:[128,144],m:[4],lead:['horn','fiddle'],acc:['ost','stab'],bass:['oct8','gallop'],dr:['tribal','combat'],pad:'strings'}},
  boss:{sc:['hm','phr','aeo'],bpm:[150,172],m:[4],hr:[1],lead:['horn','fiddle'],lead2:['choir','horn'],acc:['stab','ost'],bass:['oct8','gallop'],dr:['boss'],pad:'choir',lo:57,rv:.28,key:[4,2,9,11,0],fight:1}};
 for(const k in ST){const s=ST[k];if(s.f)ST[k+'!']=Object.assign({},s,{hr:[1],lo:s.lo,rv:s.rv*.8,key:s.key,fight:1},s.f)}
 /* random numbers from the track's number, so a track is the same every time it's made */
 const RNG=seed=>{let s=(seed>>>0)%2147483646+1;const r=()=>(s=s*16807%2147483647)/2147483647;r.pick=a=>a[Math.floor(r()*a.length)];r.int=(a,b)=>a+Math.floor(r()*(b-a+1));return r};
 const hash=str=>{let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};

 /* ---- instruments: each makes a voice that gives one sample at a time (t seconds in, d the note's length) ---- */
 let ns=1;const nz=()=>(ns=ns*16807%2147483647)/1073741823.5-1;
 const env=(t,d,a,r)=>Math.min(1,t/a)*Math.min(1,Math.max(0,(d-t)/r));
 /* a band-limited saw and pulse (so high notes don't buzz) */
 const blep=(p,dt)=>p<dt?(p/=dt,p+p-p*p-1):p>1-dt?(p=(p-1)/dt,p*p+p+p+1):0;
 const SAW=()=>{let p=0;return f=>{const dt=f/SR;p+=dt;if(p>=1)p-=1;return 2*p-1-blep(p,dt)}};
 const PUL=w=>{let p=0;return f=>{const dt=f/SR;p+=dt;if(p>=1)p-=1;let q=p+1-w;if(q>=1)q-=1;return (p<w?1:-1)+1-2*w+blep(p,dt)-blep(q,dt)}};
 const LP=()=>{let y=0;return (x,a)=>y+=(x-y)*a};
 /* a plucked string (Karplus-Strong): bright for a lute or oud, soft for a harp */
 const KS=(f,br,dec,buzz)=>{const n=Math.max(2,Math.round(SR/f)),b=new Float32Array(n);let lp=0;for(let i=0;i<n;i++){lp+=(nz()-lp)*br;b[i]=lp}let i=0,pv=0;
  return (t,d)=>{const j=(i+1)%n,v=b[i];b[i]=(v+b[j])*.5*dec+(buzz?buzz*(v-pv):0);pv=v;i=j;return v*env(t,d+.6,.002,.6)}};
 const vib=(t,r,dp,dl)=>1+dp*Math.sin(TAU*r*t)*Math.min(1,Math.max(0,(t-dl)*3));
 const I={
  lute:f=>{const k=KS(f,.55,.996);return (t,d)=>k(t,d)*1.3},
  oud:f=>{const k=KS(f,.7,.995,.06);return (t,d)=>k(t,d)*1.2},
  harp:f=>{const k=KS(f,.3,.9985);return (t,d)=>k(t,d)*1.5},
  kalimba:f=>(t,d)=>(Math.sin(TAU*f*t)+.25*Math.sin(TAU*f*5.4*t)*Math.exp(-t*12))*Math.exp(-t*3.2)*env(t,d+.5,.002,.5),
  bell:f=>(t,d)=>(Math.sin(TAU*f*t)+.5*Math.sin(TAU*f*2.01*t)*Math.exp(-t*1.5)+.3*Math.sin(TAU*f*2.76*t)*Math.exp(-t*3)+.18*Math.sin(TAU*f*5.4*t)*Math.exp(-t*6))*Math.exp(-t*1.4)*env(t,d+1.5,.002,1.5)*.7,
  flute:f=>{const l=LP();return (t,d)=>{const p=TAU*f*vib(t,5.2,.005,.25)*t;return (Math.sin(p)+.15*Math.sin(2*p)+.04*Math.sin(3*p)+l(nz(),.08)*.12)*env(t,d,.05,.09)}},
  recorder:f=>(t,d)=>{const p=TAU*f*vib(t,5,.003,.3)*t;return (Math.sin(p)+.32*Math.sin(2*p)+.1*Math.sin(3*p))*env(t,d,.025,.06)*.9},
  ney:f=>{const l=LP();return (t,d)=>{const p=TAU*f*vib(t,4.6,.007,.2)*t;return (Math.sin(p)+.1*Math.sin(2*p)+l(nz(),.15)*.35*(.4+.6*Math.exp(-t*4)))*env(t,d,.08,.12)}},
  clar:f=>(t,d)=>{const p=TAU*f*vib(t,4.8,.003,.35)*t;return (Math.sin(p)+.36*Math.sin(3*p)+.14*Math.sin(5*p)+.05*Math.sin(7*p))*env(t,d,.04,.08)*.8},
  fiddle:f=>{const o=SAW(),l=LP(),l2=LP();return (t,d)=>{const x=o(f*vib(t,5.8,.006,.2));return l2(l(x,.22),.4)*env(t,d,.04,.09)*1.4}},
  horn:f=>{const o=SAW(),l=LP();return (t,d)=>{const e=env(t,d,.07,.12);return l(o(f*vib(t,4.5,.003,.4)),.05+.13*Math.min(1,t*5)*e)*e*1.6}},
  squeeze:f=>{const a=PUL(.3),b=PUL(.3),l=LP();return (t,d)=>l(a(f)+b(f*1.006),.2)*env(t,d,.03,.06)*.7},
  choir:f=>(t,d)=>{let s=0;const v=vib(t,4.8,.004,.5);for(const [h,a] of [[1,1],[2,.45],[3,.28],[4,.12],[5,.07]])s+=a*Math.sin(TAU*f*h*v*t+h);return s*env(t,d,.45,.6)*.55},
  strings:f=>{const a=SAW(),b=SAW(),l=LP(),l2=LP();return (t,d)=>l2(l(a(f*vib(t,5,.003,.6))+b(f*1.004),.07),.25)*env(t,d,.5,.7)*.9},
  stab:f=>{const a=SAW(),b=SAW(),l=LP();return (t,d)=>l(a(f)+b(f*1.007),.16+.2*Math.exp(-t*10))*env(t,d,.008,.06)*.8},
  pluck:f=>{const k=KS(f,.45,.993);return (t,d)=>k(t,d)},
  sub:f=>(t,d)=>Math.sin(TAU*f*t)*env(t,d,.03,.12),
  bassK:f=>{const k=KS(f,.25,.997),l=LP();return (t,d)=>(l(k(t,d),.3)*1.4+.5*Math.sin(TAU*f*t)*Math.exp(-t*2))*env(t,d,.003,.05)},
  bassS:f=>{const o=SAW(),l=LP();return (t,d)=>l(o(f),.06+.1*Math.exp(-t*12))*env(t,d,.004,.04)*1.5},
  kick:()=>t=>Math.sin(TAU*(48*t+2.6*(1-Math.exp(-t*30))))*Math.exp(-t*8.5),
  snare:()=>{const l=LP();return t=>(l(nz(),.6)*.8+.3*Math.sin(TAU*185*t))*Math.exp(-t*16)},
  roll:()=>{const l=LP();return (t,d)=>l(nz(),.55)*(.5+.5*Math.sin(TAU*28*t))*env(t,d,.02,.05)*.5},
  hat:()=>{let pv=0;return t=>{const n=nz(),h=n-pv;pv=n;return h*Math.exp(-t*65)}},
  ohat:()=>{let pv=0;return t=>{const n=nz(),h=n-pv;pv=n;return h*Math.exp(-t*14)*.6}},
  shaker:()=>{let pv=0;return t=>{const n=nz(),h=n-pv;pv=n;return h*Math.min(1,t*180)*Math.exp(-t*34)}},
  tamb:()=>{let pv=0;return t=>{const n=nz(),h=n-pv;pv=n;return (h*.8+.25*Math.sin(TAU*5200*t))*Math.exp(-t*20)}},
  tom:f=>t=>Math.sin(TAU*f*t*(1+.5*Math.exp(-t*20)))*Math.exp(-t*7),
  frame:f=>{const l=LP();return t=>(Math.sin(TAU*f*t*(1+.25*Math.exp(-t*25)))*.9+l(nz(),.3)*.25)*Math.exp(-t*9)},
  doum:()=>t=>Math.sin(TAU*85*t*(1+.6*Math.exp(-t*30)))*Math.exp(-t*7),
  tek:()=>{let pv=0;return t=>{const n=nz(),h=n-pv;pv=n;return (h*.5+.6*Math.sin(TAU*620*t))*Math.exp(-t*28)}},
  taiko:()=>{const l=LP();return t=>(Math.sin(TAU*62*t*(1+.4*Math.exp(-t*15)))+l(nz(),.2)*.3*Math.exp(-t*20))*Math.exp(-t*4.5)},
  drip:f=>(t,d)=>Math.sin(TAU*f*(1+1.2*Math.exp(-t*40))*t)*Math.exp(-t*14)*env(t,d+.3,.001,.3)};

 /* ---- writing a track ---- */
 function compose(style,num){const S=ST[style]||ST.town,r=RNG(hash(style+':'+num)),F=!!S.fight;
  const mode=r.pick(S.sc),sc=SC[mode],m=r.pick(S.m),six=m===6,bb=six?6:m,bpm=six?r.int(S.bpm[0],S.bpm[1])*3:r.int(S.bpm[0],S.bpm[1]),spb=60/bpm,hr=six?1:r.pick(S.hr||[1]);
  const key=r.pick(S.key),root=48+key,lead=r.pick(S.lead),lead2=r.pick(S.lead2||S.lead),acc=r.pick(S.acc),bass=r.pick(S.bass),dr=r.pick(S.dr);
  const deg=i=>root+sc[((i%7)+7)%7]+12*Math.floor(i/7),chord=d=>[deg(d),deg(d+2),deg(d+4)],inS=n=>sc.includes(((n-root)%12+12)%12);
  const notes=[],N=(beat,len,ins,f,v,pan)=>notes.push({t:beat*spb,d:len*spb,ins,f,v,pan:pan||0});
  /* two progressions (the verse and the bridge), and a melody per section */
  const prog=r.pick(PG[mode]);let prB=r.pick(PG[mode]);for(let k=0;k<4&&prB.join()===prog.join();k++)prB=r.pick(PG[mode]);
  const bars=prog.length*hr; /* one line = 4 chords */
  const lo=S.lo+(F?0:0),hi=lo+19;
  const strong=six?[0,3]:m===3?[0]:[0,2];
  /* a melody line over the chords: a motif (2 bars), it again fitted to the chords, a new 2 bars, then home (a cadence) */
  const tune=(pr,seedK,oct)=>{const rr=RNG(hash(style+num+seedK)),R=RH[bb],out=[];const ra=rr.pick(R),rb=rr.pick(R),rc=rr.pick(R),rd=rr.pick(LONG[bb]);
   const plan=bars<=4?[ra,rb,ra,rd]:[ra,rb,ra,rr.pick([rb,rc]),rc,rr.pick([ra,rc]),rr.pick(R.filter(x=>x.length<=4)),rd];
   const L=plan.length,chAt=b=>pr[Math.floor(b/hr)%pr.length];let p=deg(7+rr.int(0,4)+(oct?-3:0));const mot=[];
   for(let b=0;b<L;b++){const rhy=plan[b],cd=chord(chAt(b)).map(n=>n+12),isCad=b===L-1;let t=0,k=0;const ctones=[];for(const n of cd)for(const o of [-12,0,12,24])ctones.push(n+o);
    for(const x of rhy){const len=Math.abs(x);if(x<0){t+=len;continue}const onS=strong.includes(t)||len>=2,ph=b*bb+t;let q;
     if(isCad&&t+len>=bb-.01){q=ctones.filter(n=>n>=lo-2&&n<=hi).sort((a,b_)=>Math.abs(a-p)-Math.abs(b_-p))[0];const rt=ctones.filter(n=>(n-cd[0])%12===0&&n>=lo-2&&n<=hi).sort((a,b_)=>Math.abs(a-p)-Math.abs(b_-p))[0];if(rt!=null&&b===L-1&&rr()<.7)q=rt}
     else if(b>=2&&mot[b%2]&&plan[b]===plan[b%2]&&mot[b%2][k]!=null&&rr()<.8){/* the motif again: the same shape, moved to fit the chord */q=p+mot[b%2][k]}
     else if(onS){const c=ctones.filter(n=>n>=lo&&n<=hi).sort((a,b_)=>Math.abs(a-p)-Math.abs(b_-p));q=c[rr()<.65?0:Math.min(1,c.length-1)]}
     else{const st=rr()<.7?1:2,dir=p>hi-4?-1:p<lo+4?1:(rr()<.5?-1:1);q=p;for(let s=0;s<st;s++){q+=dir;while(!inS(q))q+=dir}}
     if(q==null)q=p;if(q>hi)q=hi;if(q<lo-2)q=lo; /* out of range: stay at the edge (no octave jumps) */
     {const dn=q>=hi?-1:1;while(!inS(q))q+=dn}
     /* long notes and strong beats sit on the chord; a note a semitone off a chord note would clash, so it moves onto it */
     if((onS||len>=1)&&!ctones.includes(q)){const c=ctones.slice().sort((a,b_)=>Math.abs(a-q)-Math.abs(b_-q))[0];if(Math.abs(c-q)<=(onS||len>=1.5?2:1))q=c}
     out.push([ph,len*.94,q,onS?1:.82]);if(b<2)(mot[b]=mot[b]||[]).push(q-p);p=q;t+=len;k++}}
   return out};
  /* the voicing of each chord, moving as little as it can from the last one */
  let pv=null;const voice=d=>{const c=chord(d),C=[];for(let inv=0;inv<3;inv++){const v=c.map((n,i)=>n+(i<inv?12:0));for(const o of [0,12,-12])C.push(v.map(n=>n+o))}
   const ok=C.filter(v=>v[0]>=50&&v[2]<=72);const L_=ok.length?ok:C;let best=L_[0],bd=1e9;for(const v of L_){const dd=pv?v.reduce((s,n,i)=>s+Math.abs(n-pv[i]),0):Math.abs(v[0]-57);if(dd<bd){bd=dd;best=v}}pv=best.slice().sort((a,b)=>a-b);return pv};
  /* the sections: what plays in each (0 = quiet .. 3 = everything) */
  const FORMS=F?[['i','A','A','B','A','B','o'],['i','A','B','A','B','A','o'],['i','A','A','B','B','A','o']]:[['i','A','B','A','q','A','o'],['i','A','A','B','A','o'],['i','A','B','q','B','A','o'],['i','A','B','A','B','q','A','o']];
  const form=r.pick(FORMS),secs=[];let beat=0;const vol={lead:.17,acc:.085,pad:.055,bass:.2};
  const lA=[tune(prog,'a',0),tune(prog,'a2',0)],lB=tune(prB,'b',r()<.5?0:-5);
  let nA=0;
  const lineS=bars*bb*spb,LN=Math.max(2,Math.min(4,Math.round(22/lineS)));if(LN*lineS*4<110&&!F)form.splice(form.length-1,0,'B','A');
  for(const s of form){const pr=s==='B'?prB:prog,isI=s==='i',isO=s==='o',isQ=s==='q',lines=isI||isO?Math.max(1,LN>>1):isQ?Math.max(1,LN-1):LN,b0=beat;
   const lvl=isI?(F?2:1):isO?1:isQ?1:s==='B'?(F?3:2):(nA++>0&&!F?3:F?3:2);
   for(let ln=0;ln<lines;ln++){const lb=b0/spb*0+beat; /* start beat of the line */
    for(let c=0;c<pr.length;c++){const d=pr[c],v=voice(d),cb=lb+c*hr*bb,cl=hr*bb,rt=chord(d)[0];
     /* the pad */
     if(lvl>=1&&!(F&&isI))for(const n of v)N(cb,cl*.98,S.pad,mtof(n),vol.pad*(isQ?1.3:1),0);
     /* the bass */
     if(lvl>=2||isQ&&bass==='drone'||F&&!isO){const B=bass,bn=rt-12+(rt-12<36?12:0),b5=bn+7;
      if(B==='root')N(cb,cl*.96,'bassK',mtof(bn),vol.bass);
      else if(B==='drone')N(cb,cl*.99,'sub',mtof(root-12),vol.bass*.7);
      else if(B==='rf')for(let h=0;h<hr;h++){N(cb+h*bb,bb/2*.9,'bassK',mtof(bn),vol.bass);N(cb+h*bb+(six?3:bb===3?2:2),(six?3:1)*.9,'bassK',mtof(b5-(b5>bn+5?12:0)),vol.bass*.85)}
      else if(B==='walk'){const nx=chord(pr[(c+1)%pr.length])[0]-12;for(let q=0;q<cl;q++){let n=q===0?bn:q===cl-1?nx+(nx>bn?-1:1):bn+[0,4,7,5,2,9][q%6];while(!inS(n))n++;N(cb+q,.9,'bassK',mtof(n),vol.bass*.9)}}
      else if(B==='six8')for(let h=0;h<hr;h++){N(cb+h*6,2.6,'bassK',mtof(bn),vol.bass);N(cb+h*6+3,2.6,'bassK',mtof(b5-12),vol.bass*.8)}
      else if(B==='oct8')for(let q=0;q<cl*2;q++)N(cb+q/2,.45,'bassS',mtof(bn+(q%4===3?12:0)),vol.bass*.85);
      else if(B==='gallop')for(let q=0;q<cl;q++){N(cb+q,.4,'bassS',mtof(bn),vol.bass*.85);N(cb+q+.5,.22,'bassS',mtof(bn),vol.bass*.6);N(cb+q+.75,.22,'bassS',mtof(bn),vol.bass*.6)}}
     /* the accompaniment */
     if(lvl>=1&&!(isI&&F)){const A=isQ&&!F?'harp':acc,up=v.concat(v.map(n=>n+12));
      if(A==='arp'){const pat=six?[0,1,2,3,2,1]:bb===3?[0,1,2,1,2,1]:[0,1,2,3,2,1,2,1];for(let q=0;q<cl*(six?1:2);q++)N(cb+q/(six?1:2),.9,'pluck',mtof(up[pat[q%pat.length]]),vol.acc,q%2?-.3:.3)}
      else if(A==='harp'){const st=six?1:bb===3?.5:.5;let q=0;for(let x=0;x<cl;x+=st,q++)N(cb+x,2,'harp',mtof(up[(q%6)]+(q%12>=6?12:0)),vol.acc*.9,.35*Math.sin(q))}
      else if(A==='strum'){const pt=six?[0,3,4]:bb===3?[0,1,2]:[0,1,1.5,2,3];for(let h=0;h<hr;h++)for(const q of pt)v.forEach((n,i)=>N(cb+h*bb+q+i*.03,.8,lead==='lute'?'pluck':'lute',mtof(n),vol.acc*(q%1?.6:.85),-.25))}
      else if(A==='oudarp'){for(let q=0;q<cl*2;q++)if(q%4!==1)N(cb+q/2,.8,'oud',mtof(q%2?up[1]:up[q%4===0?0:2]),vol.acc,-.2)}
      else if(A==='bells'){for(let h=0;h<hr;h++){N(cb+h*bb,3,'bell',mtof(v[2]+12),vol.acc*.6,.4);if(r()<.6)N(cb+h*bb+(bb/2),3,'bell',mtof(v[1]+12),vol.acc*.5,-.4)}}
      else if(A==='drone'){if(c===0)N(cb,pr.length*cl*.99,'strings',mtof(root),vol.pad*1.4,0);if(c%2===0)N(cb,cl,'harp',mtof(v[0]),vol.acc*.7)}
      else if(A==='drips'){for(let q=0;q<cl;q++)if(r()<.3)N(cb+q+r()*.5,.6,'drip',mtof(v[r.int(0,2)]+24),vol.acc*.5,r()*1.4-.7)}
      else if(A==='stab'){const pt=six?[0,1.5,3,4.5]:[0,1.5,3,3.5];for(let h=0;h<hr;h++)for(const q of pt)for(const n of v)N(cb+h*bb+q,.35,'stab',mtof(n+12),vol.acc*.8,.2)}
      else if(A==='ost'){const o=[0,1,2,1,0,2,1,2];for(let q=0;q<cl*2;q++)N(cb+q/2,.45,'pluck',mtof(up[o[q%8]]+12),vol.acc*.9,q%2?.35:-.35)}}
     /* the drums */
     if(dr!=='none'&&(lvl>=2||F&&!isO||isI&&F)){const D=dr,h_=(b,i,v)=>N(cb+b,.5,i,0,v);
      for(let h=0;h<hr;h++){const o=h*bb,last=c===pr.length-1&&h===hr-1&&ln===lines-1;
       if(D==='soft'){for(let q=0;q<bb;q++)h_(o+q+.5,'shaker',.05);N(cb+o,.6,'frame',110,.09)}
       else if(D==='frame'){N(cb+o,.6,'frame',95,.14);N(cb+o+(six?3:bb===3?2:2.5),.5,'frame',140,.08);if(!six&&bb===4)N(cb+o+3.5,.4,'frame',140,.06);for(let q=0;q<bb;q++)h_(o+q+.5,'shaker',.035)}
       else if(D==='tamb'){for(let q=1;q<bb;q+=2)h_(o+q,'tamb',.07);N(cb+o,.6,'frame',95,.12)}
       else if(D==='march'){h_(o,'kick',.32);if(bb===4)h_(o+2,'kick',.26);for(let q=1;q<bb;q+=(bb===4?2:1))h_(o+q,'snare',.16);if(last)N(cb+o+bb-1,1,'roll',0,.2);else h_(o+bb-.5,'snare',.07)}
       else if(D==='shanty'){h_(o,'kick',.3);h_(o+3,'snare',.14);for(let q=0;q<6;q++)h_(o+q,'hat',q%3?.03:.05);if(F){h_(o+5,'kick',.18)}}
       else if(D==='darb'||D==='darbf'){h_(o,'doum',.3);h_(o+1.5,'doum',.24);h_(o+.5,'tek',.08);h_(o+2,'tek',.1);h_(o+3,'tek',.1);if(D==='darbf')for(let q=0;q<bb*2;q++)h_(o+q/2+.25,'tek',.04);else h_(o+3.5,'tek',.05)}
       else if(D==='taiko'){h_(o,'taiko',.45);if(bb===4){h_(o+2.5,'taiko',.3);h_(o+3,'taiko',.25)}}
       else if(D==='tribal'){const pt=six?[0,1.5,3,4,5]:[0,.75,1.5,2,2.75,3,3.5];pt.forEach((q,i)=>N(cb+o+q,.5,'tom',i%3===0?80:i%3===1?110:140,.2));h_(o,'kick',.35);for(let q=0;q<bb*2;q++)h_(o+q/2,'shaker',.03)}
       else if(D==='combat'){if(six){h_(o,'kick',.45);h_(o+3,'snare',.24);h_(o+4,'kick',.25);for(let q=0;q<6;q++)h_(o+q,'hat',.05)}
        else{h_(o,'kick',.45);h_(o+1.5,'kick',.3);h_(o+2,'kick',.4);for(let q=1;q<bb;q+=2)h_(o+q,'snare',.26);for(let q=0;q<bb*2;q++)h_(o+q/2,'hat',q%2?.04:.06);if(last){[[3,90],[3.25,80],[3.5,70],[3.75,60]].forEach(([q,f])=>N(cb+o+q,.6,'tom',f,.26))}}}
       else if(D==='boss'){for(let q=0;q<bb*2;q++)h_(o+q/2,'kick',q%2?.25:.42);for(let q=1;q<bb;q+=2)h_(o+q,'snare',.28);for(let q=0;q<bb*4;q++)h_(o+q/4,'hat',q%4?.025:.05);if(c===0&&h===0)h_(o,'taiko',.4);if(last)[[2,110],[2.5,95],[3,80],[3.5,65]].forEach(([q,f])=>N(cb+o+q,.6,'tom',f,.3))}}
      if(c===0&&ln===0&&lvl>=2&&(dr==='combat'||dr==='boss'||dr==='march'))h_(0,'ohat',.05)}}
    /* the tune */
    if(!isI&&(!isQ||r()<.7)){const L_=s==='B'?lB:lA[(ln+nA)%2],ins=s==='B'?lead2:isQ?lead2:lead,mel=isQ?L_.filter((x,i)=>i%2===0):L_,lb2=beat;
     for(const [ph,len,q,acc_] of mel)if(ph<bars*bb){const hz=mtof(q+(s==='B'&&ins===lead2&&['lute','harp','kalimba','bell'].includes(ins)?0:0));N(lb2+ph,len,ins,hz,vol.lead*acc_*(isQ?.85:1),.08)}
     /* a second voice, a third under the tune, on the long notes, in the last verse */
     if(s==='A'&&lvl>=3&&r()<.6)for(const [ph,len,q] of L_)if(len>=1.5){const cd=chord(pr[Math.floor(ph/bb/hr)%pr.length]),pcs=cd.map(n=>((n%12)+12)%12);let h=q-3;while(!pcs.includes(((h%12)+12)%12)&&h>q-9)h--;if(h<=q-9)continue;N(beat+ph,len,lead2==='lute'?'harp':lead2,mtof(h),vol.lead*.45,-.25)}}
    if(isO){/* the end: the home chord held, the tune's last note */for(const n of voice(0))N(beat+bars*bb,bb*2,S.pad,mtof(n),vol.pad*1.2);N(beat+bars*bb,bb*2,'harp',mtof(root+12),vol.acc)}
    beat+=bars*bb}
   secs.push({k:s,b0,b1:beat+(isO?bb*2:0)})}
  const len=beat*spb+(bb*2)*spb;
  return {style,num,mode,key,bpm:six?bpm/3:bpm,six,m,lead,lead2,acc,bass,dr,form,spb,len,notes,secs:secs.map(s=>({k:s.k,t0:s.b0*spb,t1:s.b1*spb})),rv:S.rv,fight:F}}

 /* ---- making a section's sound: notes that start in [t0, t1) into a stereo buffer, with a reverb (four combs and two all-passes a side) ---- */
 const yld=()=>new Promise(r=>setTimeout(r,0));
 const DRC={};let DRN=0;const DRS=['kick','snare','hat','ohat','shaker','tamb','tom','frame','doum','tek','taiko','roll'],RING={lute:.6,oud:.6,harp:.6,pluck:.6,kalimba:.6,bell:1.5,drip:.3,bassK:.6};
 const dOf=x=>DRS.includes(x.ins)?Math.min(1.2,x.d+.6):x.d+(RING[x.ins]||.12);
 async function renderPart(tr,t0,t1,live){const TAIL=3.2,sec=tr.notes.filter(x=>x.t>=t0&&x.t<t1),end=sec.reduce((a,x)=>Math.max(a,x.t+dOf(x)),t1),n=Math.ceil((end-t0+TAIL)*SR),L=new Float32Array(n),Rr=new Float32Array(n),W=new Float32Array(n);let clk=performance.now();
  ns=hash(tr.style+tr.num+':'+t0)%2147483646+1;
  for(const x of sec){const fac=I[x.ins];if(!fac)continue;const g=DRS.includes(x.ins)?null:fac(x.f||1),s0=Math.round((x.t-t0+(x.ins==='kick'||x.ins==='snare'?0:(nz()*.006)))*SR),
   isDr=DRS.includes(x.ins),dur=dOf(x),m=Math.min(n-Math.max(0,s0),Math.floor(dur*SR)),
   v=x.v*(1+nz()*.08),pl=v*Math.min(1,1-x.pan)*.9,pr=v*Math.min(1,1+x.pan)*.9,wet=isDr?.35:x.ins==='bassK'||x.ins==='bassS'||x.ins==='sub'?.15:1;
   if(isDr){/* drum hits are made once and kept (two of each, taken in turn) */const k=x.ins+':'+Math.round(x.f||0)+':'+(DRN++&1);let h=DRC[k];if(!h){const gg=fac(x.f||1);h=DRC[k]=new Float32Array(Math.floor(1.2*SR));for(let j=0;j<h.length;j++)h[j]=gg(j/SR,x.d)}
    for(let j=0;j<m&&j<h.length;j++){const i=s0+j;if(i<0)continue;const y=h[j];L[i]+=y*pl;Rr[i]+=y*pr;W[i]+=y*v*wet}continue}
   for(let j=0;j<m;j++){const i=s0+j;if(i<0)continue;const y=g(j/SR,x.d);L[i]+=y*pl;Rr[i]+=y*pr;W[i]+=y*v*wet}
   if(live&&performance.now()-clk>5){await yld();clk=performance.now()}}
  /* reverb */
  const rv=tr.rv;for(const [ch,ls] of [[L,[1116,1188,1277,1356]],[Rr,[1139,1211,1300,1379]]]){const o=new Float32Array(n);
   for(const dl0 of ls){const dl=Math.round(dl0*SR/44100*1.25),c=new Float32Array(dl);let q=0,lp=0;for(let i=0;i<n;i++){const y=c[q];lp=y*.6+lp*.4;c[q]=W[i]*.5+lp*(.8+rv*.18);q=(q+1)%dl;o[i]+=y*.25}
    if(live&&performance.now()-clk>5){await yld();clk=performance.now()}}
   for(const dl0 of [225,556]){const dl=Math.round(dl0*SR/44100),c=new Float32Array(dl);let q=0;for(let i=0;i<n;i++){const b=c[q],x=o[i];o[i]=-.5*x+b;c[q]=x+b*.5;q=(q+1)%dl}}
   for(let i=0;i<n;i++)ch[i]+=o[i]*rv*.9}
  /* gentle limiting, the same loudness for every track */
  for(const ch of [L,Rr])for(let i=0;i<n;i++){const x=ch[i]*1.25;ch[i]=x/(1+Math.abs(x)*.35)}
  return [L,Rr]}
 return {compose,renderPart,ST,SR,hash}})();
/* ---- what plays where (it2, 2026-12-13): each area has a style; a fight there switches to the style's fight music, quickly, and 9 s after the last
   blow it eases back into the tune that was playing. Walking into another area fades the old tune out slowly while the new one comes in.
   The old hand-written tunes still come round, each once a session, between the new ones ---- */
const MZONE={0:'town',5:'town',7:'town',9:'town',14:'town',15:'town',1:'lake',2:'woods',3:'woods',4:'woods',16:'woods',20:'woods',21:'woods',24:'woods',6:'sea',17:'sea',8:'sea',31:'sea',
 10:'cave',11:'cave',12:'cave',13:'cave',19:'cave',34:'cave',18:'dark',22:'volc',30:'volc',23:'ruins',25:'snow',32:'snow',26:'lake',27:'mire',28:'grove',29:'desert',33:'keep',35:'woods',36:'sea',37:'ruins',38:'grove',39:'volc',40:'volc',41:'sea',42:'snow'};
const MBIO={snow:'snow',peak:'snow',elder:'woods',desert:'desert',lake:'lake',mire:'mire',ruins:'ruins',volc:'volc',grove:'grove',isle:'sea',keep:'keep',plateau:'snow',cinder:'volc',ashen:'volc',farm:'woods',emerald:'grove',storm:'sea',frost:'snow',tidewall:'ruins'}; /* + the new world's regions (2b) */
const MDUN=['woods','ruins','volc','snow','mire','sea','desert','keep','snow','volc']; /* each dungeon's style, for its waves */
const MOLD={town:['chill','market','evening'],woods:['forest','skill','glade'],boss:['boss']}; /* the hand-written tunes, each once a session */
let MUSF=-1e9,MP=null,MPP=null,MPN=null,MSW={s:'',at:0},MOLDU={},MBUSY=false;
/* the style for where you are now */
function musWhere(){if(state==='house'||state==='stor'||state==='ward')return 'home';if(state==='title'||state==='make'||state==='lobby'||!P)return 'town';
 const z=P.zn,o=WO[z];if(z===RLM)return 'dark';if(o&&z<43&&P.x>=0&&P.x<zW(z)&&P.y>=0&&P.y<zH(z))return MZONE[z]||'woods';if(!o)return MZONE[z]||(DKZ(z)||z===SKZ||z===DPZ?'cave':'town');const x=o[0]+P.x,y=o[1]+P.y;if(inCity(x,y))return 'town';const i=regAt(x,y);return i>=0?MBIO[REG[i][5]]||'woods':'woods'}
function musWant(){if(state==='intro')return IN&&IN.cut?IN.cut.b>=LSB.length-2?'dark':'boss':'town';if(state==='play'||state==='dead'||state==='won'){if(E.some(e=>e.t==='dragon'&&!e.dead))return '~dragon';if(E.some(e=>T[e.t]&&T[e.t].boss&&!e.dead)||mode==='mayhem'||mode==='chaos'||mode==='week')return 'boss';return (MDUN[cur]||'woods')+'!'}
 if(state==='town'&&P&&P.zn===8&&SEA.on)return 'boss';
 if(state==='town'&&P&&SKBD.some((D,i)=>P.zn===D.z&&SKB[i].on))return 'boss'; /* the mining and smithing bosses */
 const w=musWhere();if(state==='town'&&performance.now()-Math.max(TPHIT,MUSF)<9000&&w!=='town'&&w!=='home')return w+'!';
 if(state==='shop'&&MP&&!MP.fight)return MP.style;return w}
/* a new track for a style: the next number for it (kept in the settings), or one of the old tunes once a session */
function musNew(st){if(st[0]==='~')return {style:st,old:st.slice(1),fight:true};const ol=MOLD[st],cnt=(MOLDU[st+'#']=(MOLDU[st+'#']||0)+1);
 if(ol&&cnt%3===2){const k=ol.find(k=>!MOLDU[k]);if(k){MOLDU[k]=1;return {style:st,old:k,fight:st==='boss'}}}
 if(!SET.mz||typeof SET.mz!=='object')SET.mz={};const n=(SET.mz[st]==null?Math.floor(Math.random()*1e6):SET.mz[st])+1;SET.mz[st]=n%1e9;try{saveSettings()}catch(e){}
 const tr=COMP.compose(st,n);return {style:st,tr,fight:tr.fight,parts:{},k:0,src:[]}}
/* make a section's sound (one at a time, a little each frame) */
async function musRender(m,k){if(m.parts[k]||m.parts[k]===0)return;m.parts[k]=0;MBUSY=true;try{const s=m.tr.secs[k],[l,r]=await COMP.renderPart(m.tr,s.t0,s.t1,true);
  const b=AC.createBuffer(2,l.length,COMP.SR);b.copyToChannel(l,0);b.copyToChannel(r,1);m.parts[k]=b}catch(e){delete m.parts[k]}finally{MBUSY=false}}
async function musOld(m){if(m.buf||m.ld)return;m.ld=1;MBUSY=true;try{const b=await MUSIC.render(m.old),rep=m.old==='dragon'?1:3,L=b.length,o=AC.createBuffer(1,rep===1?L:L*rep,b.sampleRate),src=b.getChannelData(0),d=o.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=src[i%L];if(rep>1)for(let i=0;i<b.sampleRate*3;i++)d[d.length-1-i]*=i/(b.sampleRate*3);m.buf=o;m.loop=rep===1}catch(e){}finally{MBUSY=false}}
/* start a track playing (or carry on a paused one at its next section) */
function musStart(m,fast){const t=AC.currentTime;m.g=AC.createGain();m.g.gain.value=0;m.g.gain.setTargetAtTime(1,t+.05,fast?.15:1.4);m.g.connect(MUSG);
 if(m.old){const s=AC.createBufferSource();s.buffer=m.buf;s.loop=!!m.loop;s.connect(m.g);s.start(t+.05);m.src=[s];m.end=m.loop?1e12:t+.05+m.buf.duration;return}
 m.t0=t+.1-m.tr.secs[m.k].t0;m.src=[]}
function musStop(m,tc){if(!m||!m.g)return;const t=AC.currentTime;m.g.gain.cancelScheduledValues(t);m.g.gain.setTargetAtTime(0,t,tc);for(const s of m.src)try{s.stop(t+tc*6)}catch(e){}m.src=[];const g=m.g;setTimeout(()=>{try{g.disconnect()}catch(e){}},tc*6000+500);m.g=null}
/* every frame: keep the right track playing, its next sections made and queued a few seconds ahead */
function musUpdate(){if(!AC||!SET.mus||SET.mute)return;if(!MUSG){MUSG=AC.createGain();MUSG.gain.value=0;MUSG.connect(AC.destination);musVol()}
 const now=performance.now(),w=musWant();if(w!==MSW.s){MSW={s:w,at:now}}
 const fightIn=w.endsWith('!')||w==='boss'||w[0]==='~',settle=fightIn?0:MP&&MP.fight?0:2500; /* a fight starts at once; a new area after 2.5 s there */
 if((!MP||MP.style!==w)&&now-MSW.at>=settle){
  let nx=MPN&&MPN.style===w?MPN:MPP&&MPP.style===w?MPP:null;if(!nx)nx=musNew(w);if(nx===MPN)MPN=null;
  if(nx.old?nx.buf:(nx.parts[nx.k]&&nx.parts[nx.k]!==0)){const fast=nx.fight||(MP&&MP.fight&&!nx.fight);
   if(MP){if(!MP.fight&&nx.fight&&!MP.old){MPP=MP;MP.k=Math.min(MP.tr.secs.length-1,(MP.k||0));musStop(MP,.35)}else musStop(MP,MP.fight&&!nx.fight?1.2:1.6)}
   if(nx===MPP)MPP=null;MP=nx;musStart(MP,fast)}
  else if(!MBUSY){if(nx.old)musOld(nx);else musRender(nx,nx.k)}
  if(nx!==MP&&nx!==MPP)MPN=nx;return}
 if(!MP||!MP.g)return;const t=AC.currentTime;
 if(MP.old){if(t>MP.end-2.5){const st=MP.style;musStop(MP,1.2);MP=null;MSW.at=0;MPN=musNew(st)}return}
 /* queue the next section when it's due in under 6 s; make it first if it isn't ready */
 const S_=MP.tr.secs;if(MP.k<S_.length){const s=S_[MP.k],at=MP.t0+s.t0;if(at<t+6){const b=MP.parts[MP.k];
   if(b&&b!==0){const src=AC.createBufferSource();src.buffer=b;src.connect(MP.g);src.start(Math.max(at,t+.02));MP.src.push(src);if(MP.src.length>4)MP.src.shift();MP.parts[MP.k]=null;MP.k++}
   else{if(!MBUSY)musRender(MP,MP.k);if(at<t+.05)MP.t0+=t+.05-at}}
  else if(!MBUSY&&MP.parts[MP.k]==null)musRender(MP,MP.k)}
 else if(t>MP.t0+MP.tr.len-1){const st=MP.style;MP=null;MSW.at=0;MPN=musNew(st);return} /* the track is over: the next one */
 /* get the next track's start ready in the background: this style's next, and its fight music if there's a fight style here */
 if(!MBUSY&&MP.k>=1){const fs=!MP.fight&&COMP.ST[MP.style+'!']?MP.style+'!':null;if(fs&&(!MPN||MPN.style!==fs)&&state==='town'){MPN=musNew(fs)}if(MPN){if(MPN.old)musOld(MPN);else if(MPN.parts[MPN.k]==null)musRender(MPN,MPN.k)}}}
function audioOn(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=.25*SET.vol;MG.connect(AC.destination)}catch(e){AC=null}}
function tone(f0,f1,dur,type,vol,dl){const t=AC.currentTime+(dl||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(MG);o.start(t);o.stop(t+dur+.02)}
function noise(dur,f,vol,dl,q){if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const t=AC.currentTime+(dl||0),s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;fl.type='bandpass';fl.frequency.value=f||1000;fl.Q.value=q||1;g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(MG);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
const SFX={
 squeal:()=>{tone(1500,2300,.07,'square',.06);tone(2200,1200,.13,'triangle',.08,.06);tone(1800,2600,.06,'square',.04,.17)}, /* a small animal's squeal: a trap caught something (it2) */
 swing:()=>noise(.12,1800,.25,0,.8),
 heave:()=>noise(.24,700,.32,0,.7), /* a heavy weapon swung, and its blow landing */
 heavy:()=>{tone(110,34,.26,'sine',.42);noise(.16,260,.34);tone(70,30,.3,'square',.06)},
 crit:()=>{tone(900,1500,.09,'triangle',.16);tone(1500,700,.12,'square',.05,.05)},
 bow:()=>{tone(520,180,.12,'triangle',.22);noise(.05,3000,.08)},
 cast:()=>tone(300,900,.18,'sine',.18),
 hit:()=>tone(160,60,.07,'square',.1),
 kill:()=>tone(420,120,.18,'square',.1),
 hurt:()=>tone(110,55,.15,'sawtooth',.18),
 coin:()=>{tone(1200,0,.06,'square',.08);tone(1600,0,.08,'square',.08,.06)},
 bones:()=>tone(500,700,.08,'triangle',.12),
 eat:()=>{noise(.08,700,.2);noise(.08,500,.2,.1)},
 level:()=>{[784,1047,1319,1568].forEach((f,i)=>{tone(f,0,.22,'triangle',.14,i*.06);tone(f*2,0,.12,'sine',.03,i*.06)});[1047,1319,1568,2093].forEach(f=>tone(f,0,.55,'sine',.05,.26));tone(2093,3136,.18,'sine',.03,.3);noise(.25,7000,.035,.26,3)}, /* it2 (2026-12-14): brief and cheerful: a quick chime run up and a sparkle (was 4 square beeps) */
 drop:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,0,.25,'triangle',.16,i*.1)),
 specm:()=>{noise(.35,900,.35,0,.6);tone(200,80,.3,'sawtooth',.14)},
 specr:()=>{for(let i=0;i<5;i++)tone(900,300,.1,'triangle',.12,i*.035)},
 firework:()=>{tone(400,1400,.2,'sine',.12);for(let i=0;i<3;i++){noise(.3,2500,.35,.2+i*.15,.7);tone(120,60,.15,'sine',.2,.2+i*.15)}},
 summon:()=>[392,523,659].forEach((f,i)=>tone(f,f*1.02,.4,'sine',.1,i*.05)),
 boss:()=>{tone(70,40,.8,'sawtooth',.2);noise(.6,200,.3)},
 /* it2 (2026-12-09): opening a loot box: a rattle while it shakes, then each rarity colour's own sound as it bursts (at 0.6 s) */
 box0:()=>{for(let i=0;i<5;i++)noise(.05,2400,.12,i*.11,3);noise(.25,300,.35,.6,.8);[[1047,0],[1319,.08],[1568,.16]].forEach(([f,d])=>tone(f,0,.5,'triangle',.12,.6+d))}, /* white: a bright chime */
 box1:()=>{for(let i=0;i<5;i++)noise(.05,2400,.12,i*.11,3);noise(.3,300,.4,.6,.8);[[784,0],[988,.07],[1175,.14],[1568,.21]].forEach(([f,d])=>{tone(f,0,.6,'triangle',.12,.6+d);tone(f*2,0,.3,'sine',.04,.6+d)})}, /* green: a rising sparkle */
 box2:()=>{for(let i=0;i<6;i++)noise(.05,1800,.14,i*.1,3);tone(110,220,.8,'sawtooth',.06,.3);noise(.4,200,.45,.6,.7);[[440,0],[523,.1],[659,.2],[880,.3],[1047,.4]].forEach(([f,d])=>{tone(f,0,.9,'triangle',.1,.6+d);tone(f*1.5,0,.9,'sine',.04,.6+d)})}, /* purple: a mystic swell */
 box3:()=>{for(let i=0;i<6;i++)noise(.06,1500,.16,i*.1,3);noise(.5,120,.55,.6,.7);[[392,0],[523,.12],[659,.24]].forEach(([f,d])=>{tone(f,0,.18,'square',.07,.6+d);tone(f,0,.18,'triangle',.1,.6+d)});for(const f of [523,659,784,1047]){tone(f,0,1.3,'triangle',.1,.98);tone(f*1.005,0,1.3,'square',.03,.98)}}, /* orange: a fanfare */
 box5:()=>{for(let i=0;i<6;i++)noise(.04,3200,.1,i*.1,3);noise(.3,500,.35,.6,.8);[[1175,0],[1480,.06],[1760,.12],[2349,.2],[1760,.3],[2349,.38]].forEach(([f,d])=>{tone(f,0,.7,'sine',.11,.6+d);tone(f*2.01,0,.35,'triangle',.03,.6+d)})}, /* hot pink (enhanced gems): glassy bells */
 box4:()=>{for(let i=0;i<5;i++)noise(.05,2600,.1,i*.11,3);noise(.2,400,.3,.6,.9);[[659,0],[880,.09],[784,.18],[1047,.27],[1319,.36]].forEach(([f,d])=>tone(f,f*1.2,.18,'sine',.16,.6+d))}, /* blue (pets): a happy chirp */
 rare:()=>{noise(.35,120,.5,0,.7);tone(110,55,.35,'sine',.4,0); /* it2's pick (fanfare C): a drum hit and a victory chord */
  [[392,.18],[392,.32]].forEach(([f,d])=>{tone(f,0,.12,'square',.08,d);tone(f,0,.12,'triangle',.12,d)});
  for(const [f,v] of [[523,.12],[659,.1],[784,.1],[1047,.07]]){tone(f,0,1.2,'triangle',v,.46);tone(f*1.005,0,1.2,'square',.03,.46)}noise(.5,120,.35,.46,.7);noise(.6,5000,.05,.46,2)},
 nova:()=>{tone(900,180,.28,'sine',.16);tone(1400,300,.25,'triangle',.06,.02);noise(.4,3000,.18,.28,1.5);[523,784,1047].forEach((f,i)=>tone(f,f*1.5,.3,'sine',.05,.3+i*.03))}, /* the arcane nova: a pull in, then a shimmering burst */
 frost:()=>{noise(.3,6000,.15,0,2);[1568,2093,2637].forEach((f,i)=>tone(f,f*.98,.35,'sine',.05,.2+i*.05));tone(300,120,.3,'triangle',.12,.2)},
 beam:()=>{tone(220,880,.15,'sawtooth',.08);tone(880,660,.45,'sine',.12,.12);noise(.4,2000,.12,.1,.8)},
 meteor:()=>{tone(1200,200,.3,'sine',.08);noise(.6,180,.45,.28,.6);tone(90,40,.6,'sine',.35,.28)},
 click:()=>tone(900,0,.03,'square',.05),
 whistle:()=>{tone(1400,2400,.18,'sine',.12);tone(2400,1800,.22,'sine',.12,.22)}, /* whistling for your horse (it2, 2026-12-22) */
 hooves:()=>{[0,.09,.3,.39].forEach(t=>noise(.04,900,.12,t,2))}, /* your horse arrives */
 win:()=>[523,659,784,1046,1318].forEach((f,i)=>tone(f,0,.3,'square',.1,i*.12)),
 die:()=>[400,300,200,120].forEach((f,i)=>tone(f,f*.9,.25,'square',.1,i*.18))
};
/* play a sound effect; gap = minimum ms between two of the same sound */
function sfx(n,gap){if(!AC||SET.mute||quiet)return;const now=performance.now();if(now-(sfxT[n]||0)<(gap||40))return;sfxT[n]=now;try{if(AC.state==='suspended')AC.resume();SFX[n]()}catch(e){}}

