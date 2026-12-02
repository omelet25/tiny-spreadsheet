import N from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
[qD,qV,qR,qN,qA,qU,qC]='#DIV/0!|#VALUE!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|').map(e=>({e})),
F=Math.floor,RK={number:0,string:1,boolean:2},
TH=e=>{throw e},GD=c=>c&&TH(qV),
iE=v=>v?.e!==undefined,iR=v=>v?.[0]===2,sc=v=>iR(v)?qV:v,
TN=v=>{if(iE(v))return v;if(v==null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;
const s=v.trim(),m=/^[+-]?(\d*\.?\d+)(e[+-]?\d+)?(%?)$/i.exec(s),n=parseFloat(s);return m?(m[3]?n/100:n):qV},
TX=v=>iE(v)?v:v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15),
TB=v=>v==null?!1:typeof v=='boolean'?v:typeof v=='number'?v!==0:{'true':!0,'false':!1}[v.toLowerCase()]??TH(qV),
DF=v=>typeof v=='number'?0:typeof v=='string'?'':!1,
CP=(a,b)=>{if(a===null)a=DF(b??0);if(b===null)b=DF(a);
const ta=typeof a,tb=typeof b;if(ta!=tb)return RK[ta]-RK[tb];
if(ta=='number')return a-b;if(ta=='string')return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a-b},
AR=(o,a,b)=>{const r={'^':a**b,'/':a/b,'+':a+b,'-':a-b,'*':a*b}[o];
if(o=='^'&&a===0)return b===0?qU:b<0?qD:0;if(o=='/'&&b===0)return qD;return isFinite(r)?r:qU},
J=(y,m)=>{const yy=m<=2?y-1:y,ea=F(yy/400),ye=yy%400;
return ea*146097+ye*365+F(ye/4)-F(ye/100)+F((153*((m+9)%12)+2)/5)-693899},
mkr=(r1,r2)=>{const c1=r1.charCodeAt(0)-65,n1=+r1.slice(1),c2=r2.charCodeAt(0)-65,n2=+r2.slice(1),ca=c1<c2?c1:c2,cb=c1+c2-ca,ra=n1<n2?n1:n2,rb=n1+n2-ra,g=[];
for(let r=ra;r<=rb;r++)for(let c=ca;c<=cb;c++)g.push(String.fromCharCode(65+c)+r);
return[2,g,cb-ca+1,rb-ra+1]},
PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
nr=w=>w[0]+ +w.slice(1),
parse=s=>{const T=[];
s.replace(/ *(\d*\.?\d+|"((?:[^"]|"")*)"|[\w$]+|<>|<=|>=|.)/g,(_,w,q)=>T.push(w[0]=='"'?'"'+q.replace(/""/g,'"'):w[0]==+w[0]?+w:w.replace(/\$/g,'').toUpperCase()));
PRS=[];let p=0;
const ex=(mn=0)=>{let l=un();while(PR[T[p]]>=mn){const t=T[p++];l=[3,t,l,ex(PR[t]+1)]}return l};
const un=()=>{if('-+'.includes(T[p]))return[4,T[p++],un()];let l=pr();while(T[p]=='%'){p++;l=[4,'%',l]}return l};
const pr=()=>{const x=T[p++];if(x===+x)return[0,x];if(x[0]=='"')return[0,x.slice(1)];if(x=='('){const e=ex();p++;return e}
const w=x;if(T[p]=='('){p++;const a=[];while(T[p]!=')'){a.push(ex());if(T[p]==',')p++}p++;return[5,w,a]}
if(w=='TRUE'||w=='FALSE')return[0,w=='TRUE'];
if(/^[A-Z]\d+$/.test(w)){const r1=nr(w);if(T[p]==':'){p++;const g=mkr(r1,nr(T[p++]));PRS.push(...g[1]);return g}PRS.push(r1);return[1,r1]}
return[0,qN]};return ex()},
C=r=>{if(r in memo)return memo[r];
const c=cells[r];if(!c||!c.a)return c?c.v:null;
if(cyc.has(r))return qC;const v=ev(c.a);return memo[r]=iR(v)?qV:v},
tab=a=>a[0]==1?[[a[1]],1,1]:a.slice(1),SV=a=>{const v=sc(ev(a));return iE(v)?TH(v):v},IA=a=>{const q=TN(SV(a));return iE(q)?TH(q):Math.trunc(q)},
look=(v,refs,ty,st=1)=>{let cand=-1;
for(let i=0;i<refs.length;i+=st){const cv=C(refs[i]);if(cv==null||iE(cv)||typeof cv!=typeof v)continue;const c=CP(cv,v);if(ty?c*ty<=0:c==0){if(ty==0)return i;cand=i}else if(ty)break}return cand},
ev=x=>{const k=x[0];
if(k<3)return k==0?x[1]:k==1?C(x[1]):x;
if(k==4){const v=ev(x[2]);if(x[1]=='+')return v;const n=TN(sc(v));return iE(n)?n:x[1]=='-'?-n:n/100}
if(k==3){const o=x[1],l=sc(ev(x[2])),r=sc(ev(x[3]));if(iE(l))return l;if(iE(r))return r;
if(o=='&')return TX(l)+TX(r);
if(PR[o]==1){const c=CP(l,r);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const a=TN(l),b=TN(r);if(iE(a))return a;if(iE(b))return b;return AR(o,a,b)}
try{const n=x[1],A=x[2],L=A.length;
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(n)){GD(!L);
let sum=0,cnt=0,mn=1/0,mx=-mn,cn=0,st='',er1;
const ac=q=>{sum+=q;cnt++;if(q<mn)mn=q;if(q>mx)mx=q};
const item=(ic,v)=>{if(iE(v)){if(!er1)er1=v}else if(iR(v)){if(!er1)er1=qV}else{
if(typeof v=='number'||!ic&&(typeof v=='boolean'||typeof v=='string'&&!iE(TN(v))))cn++;
st+=TX(v);if(n!='COUNT'&&n!='CONCAT'){if(ic){if(typeof v=='number')ac(v)}else{const q=TN(v);if(iE(q)){if(!er1)er1=q}else ac(q)}}}};
for(const a of A)if(a[0]==1)item(1,C(a[1]));else if(a[0]==2)for(const r of a[1])item(1,C(r));else item(0,ev(a));
const sf=isFinite(sum)?sum:qU;
return n=='COUNT'?cn:er1||(n=='CONCAT'?st:n=='SUM'?sf:n=='AVERAGE'?cnt?sf==qU?qU:sf/cnt:qD:cnt?(n=='MIN'?mn:mx):0)}
switch(n){
case'IF':GD(L<2||L>3);return TB(SV(A[0]))?ev(A[1]):L==3?ev(A[2]):!1;
case'VLOOKUP':GD(L<3||L>4);const v=SV(A[0]);if(v==null)return qA;const T=tab(A[1]);const col=IA(A[2]);let ap=L<4||TB(SV(A[3]));if(col<1)TH(qV);if(col>T[1])TH(qR);const ix=look(v,T[0],ap?1:0,T[1]);return ix<0?qA:C(T[0][ix+col-1]);
case'INDEX':GD(L<2||L>3);const U=tab(A[0]);let row=IA(A[1]),cl=1;if(L==3)cl=IA(A[2]);else if(U[2]==1&&U[1]>1)cl=row,row=1;return row<1||cl<1?qV:row>U[2]||cl>U[1]?qR:C(U[0][(row-1)*U[1]+cl-1]);
case'MATCH':GD(L<2||L>3);const w=SV(A[0]);if(w==null)return qA;const Y=tab(A[1]);let ty=L<3?1:Math.sign(IA(A[2]));if(Y[2]>1&&Y[1]>1)TH(qA);const jx=look(w,Y[0],ty);return jx<0?qA:jx+1;
case'DATE':GD(L!=3);const d=A.map(IA);if(d[0]<1900||d[0]>9999)TH(qU);const tm=d[0]*12+d[1]-1,y2=F(tm/12),sr=J(y2,tm-y2*12+1)+d[2]-1;return sr<61||sr>2958465?qU:sr;}
if(/^(LEFT|RIGHT|LEN)$/.test(n)){GD(L<1||L>(n=='LEN'?1:2));const s=TX(SV(A[0]));if(n=='LEN')return s.length;let nn=L<2?1:IA(A[1]);if(nn<0)TH(qV);return n=='LEFT'?s.slice(0,nn):nn?s.slice(-nn):''}
if(/^(YEAR|MONTH|DAY)$/.test(n)){GD(L!=1);const sr=IA(A[0]);if(sr<61||sr>2958465)TH(qU);let y=1900+F(sr/365);while(J(y+1,1)<=sr)y++;while(J(y,1)>sr)y--;let m=1;while(m<12&&J(y,m+1)<=sr)m++;return n=='YEAR'?y:n=='MONTH'?m:sr-J(y,m)+1}
return qN}catch(e){return e}},
fmt=v=>v==null?'0':iE(v)?v.e:typeof v=='number'?v+'':typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE';
let PRS,cells,memo,cyc;
for(const id of N.readdirSync(I)){try{cells={};memo={};
const fs=new Set;
for(const ln of N.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){const[ref,ct]=ln.split('\t');
if(ct===undefined)continue;
cells[ref]=ct[0]=='='?{a:parse(ct.slice(1)),r:PRS}:ct[0]=="'"?{v:ct.slice(1)}:ct=='TRUE'?{v:!0}:ct=='FALSE'?{v:!1}:ct&&+ct==ct?{v:+ct}:{v:ct};
if(ct[0]=='=')fs.add(ref)}
cyc=new Set;
for(const r of fs){const sn=new Set,st=cells[r].r.filter(x=>fs.has(x));
while(st.length){const x=st.pop();if(x==r){cyc.add(r);break}if(!sn.has(x)){sn.add(x);st.push(...cells[x].r.filter(y=>fs.has(y)))}}}
let out='';
for(const r in cells)if(cells[r].a)out+=r+'\t'+fmt(C(r))+'\n';
N.mkdirSync(O+'/'+id,{recursive:!0});
N.writeFileSync(O+'/'+id+'/values.txt',out)}catch{}}