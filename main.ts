import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),isE=v=>v!==null&&typeof v==='object'&&'e' in v,isR=v=>v!==null&&typeof v==='object'&&'g' in v;
const DV=E('#DIV/0!'),VL=E('#VALUE!'),RF=E('#REF!'),NM=E('#NAME?'),NA=E('#N/A'),NU=E('#NUM!'),CI=E('#CIRC!');
const K=(c,r)=>r*32+c;
function parse(src){
 let p=0;const n=src.length;
 const ws=()=>{while(p<n&&(src[p]===' '||src[p]==='\t'))p++};
 function refAt(){
  const m=/^\$?([A-Z])\$?([1-9]\d{0,2})/.exec(src.slice(p));
  if(!m)return null;
  let q=p+m[0].length;const c1=m[1].charCodeAt(0)-64,r1=+m[2];
  if(src[q]===':'){
   const m2=/^\$?([A-Z])\$?([1-9]\d{0,2})/.exec(src.slice(q+1));
   if(!m2)return null;
   const c2=m2[1].charCodeAt(0)-64,r2=+m2[2];q=q+1+m2[0].length;
   if(/[A-Za-z0-9_.(]/.test(src[q]||''))return null;
   p=q;return['g',Math.min(c1,c2),Math.min(r1,r2),Math.max(c1,c2),Math.max(r1,r2)];
  }
  if(/[A-Za-z0-9_.(]/.test(src[q]||''))return null;
  p=q;return['r',c1,r1];
 }
 function prim(){
  ws();const ch=src[p];
  if(ch==='('){p++;const e=cmp();ws();p++;return e}
  if(ch==='"'){p++;let s='';while(p<n){if(src[p]==='"'){if(src[p+1]==='"'){s+='"';p+=2}else{p++;break}}else s+=src[p++]}return['s',s]}
  if(ch>='0'&&ch<='9'){const m=/^\d+(?:\.\d+)?/.exec(src.slice(p));p+=m[0].length;return['n',+m[0]]}
  const rf=refAt();if(rf)return rf;
  const m=/^[A-Za-z_][A-Za-z0-9_.]*/.exec(src.slice(p));
  if(m){const w=m[0];p+=w.length;ws();
   if(src[p]==='('){p++;const a=[];ws();if(src[p]!==')'){a.push(cmp());ws();while(src[p]===','){p++;a.push(cmp());ws()}}p++;return['f',w.toUpperCase(),a]}
   const u=w.toUpperCase();if(u==='TRUE')return['b',true];if(u==='FALSE')return['b',false];return['x']}
  throw new Error('tok');
 }
 function post(){let e=prim();for(;;){ws();if(src[p]==='%'){p++;e=['%',e]}else return e}}
 function un(){ws();if(src[p]==='-'){p++;return['-',un()]}if(src[p]==='+'){p++;return['+',un()]}return post()}
 function pow(){let e=un();for(;;){ws();if(src[p]==='^'){p++;e=['^',e,un()]}else return e}}
 function mul(){let e=pow();for(;;){ws();const c=src[p];if(c==='*'||c==='/'){p++;e=[c,e,pow()]}else return e}}
 function add(){let e=mul();for(;;){ws();const c=src[p];if(c==='+'||c==='-'){p++;e=[c,e,mul()]}else return e}}
 function cat(){let e=add();for(;;){ws();if(src[p]==='&'){p++;e=['&',e,add()]}else return e}}
 function cmp(){let e=cat();for(;;){ws();const m=/^(<>|<=|>=|=|<|>)/.exec(src.slice(p));if(m){p+=m[0].length;e=[m[1],e,cat()]}else return e}}
 return cmp();
}
let cells,memo,cyc;
function cellVal(k){
 if(cyc.has(k))return CI;
 const cell=cells.get(k);if(!cell)return null;
 if(!cell.a)return cell.v;
 if(memo.has(k))return memo.get(k);
 let v;try{v=evS(cell.a)}catch(e){v=VL}
 if(v===null)v=0;
 memo.set(k,v);return v;
}
const NUMRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/;
function toNum(v){
 if(isE(v))return v;
 if(typeof v==='number')return v;
 if(typeof v==='boolean')return v?1:0;
 if(v===null)return 0;
 const m=NUMRE.exec(v);if(!m)return VL;
 const x=Number(m[1]);return m[2]?x/100:x;
}
function toText(v){
 if(isE(v))return v;
 if(typeof v==='string')return v;
 if(v===null)return'';
 if(typeof v==='boolean')return v?'TRUE':'FALSE';
 return isFinite(v)?String(Number(v.toPrecision(15))):String(v);
}
function toBool(v){
 if(isE(v))return v;
 if(typeof v==='boolean')return v;
 if(typeof v==='number')return v!==0;
 if(v===null)return false;
 const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VL;
}
function toInt(v){const x=toNum(v);return isE(x)?x:Math.trunc(x)}
function cmpV(a,b){
 if(a===null&&b===null)return 0;
 if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;
 if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;
 const ra=typeof a==='number'?0:typeof a==='string'?1:2,rb=typeof b==='number'?0:typeof b==='string'?1:2;
 if(ra!==rb)return ra<rb?-1:1;
 if(ra===0)return a<b?-1:a>b?1:0;
 if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
 return a===b?0:a?1:-1;
}
function evS(n){const v=ev(n);return isR(v)?VL:v}
function ev(n){
 const t=n[0];
 if(t==='n'||t==='s'||t==='b')return n[1];
 if(t==='x')return NM;
 if(t==='r')return cellVal(K(n[1],n[2]));
 if(t==='g')return{g:n};
 if(t==='%'){const v=evS(n[1]);if(isE(v))return v;const x=toNum(v);return isE(x)?x:x/100}
 if(t==='-'&&n.length===2){const v=evS(n[1]);if(isE(v))return v;const x=toNum(v);if(isE(x))return x;const r=-x;return r===0?0:r}
 if(t==='+'&&n.length===2)return evS(n[1]);
 if(t==='&'){const a=evS(n[1]);if(isE(a))return a;const b=evS(n[2]);if(isE(b))return b;return toText(a)+toText(b)}
 if(t==='='||t==='<>'||t==='<'||t==='>'||t==='<='||t==='>='){
  const a=evS(n[1]);if(isE(a))return a;const b=evS(n[2]);if(isE(b))return b;const c=cmpV(a,b);
  return t==='='?c===0:t==='<>'?c!==0:t==='<'?c<0:t==='>'?c>0:t==='<='?c<=0:c>=0;
 }
 if(t==='f')return callFn(n[1],n[2]);
 const a=evS(n[1]);if(isE(a))return a;const x=toNum(a);if(isE(x))return x;
 const b=evS(n[2]);if(isE(b))return b;const y=toNum(b);if(isE(y))return y;
 let r;
 if(t==='+')r=x+y;else if(t==='-')r=x-y;else if(t==='*')r=x*y;
 else if(t==='/'){if(y===0)return DV;r=x/y}
 else{if(x===0){if(y===0)return NU;if(y<0)return DV}r=Math.pow(x,y)}
 return isFinite(r)?r:NU;
}
const isRef=n=>n[0]==='r'||n[0]==='g';
const rect=n=>n[0]==='r'?[n[1],n[2],n[1],n[2]]:[n[1],n[2],n[3],n[4]];
function keysOf(n){const[c1,r1,c2,r2]=rect(n),ks=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)ks.push(K(c,r));return ks}
function agg(name,a){
 const nums=[];
 for(const arg of a){
  if(isRef(arg)){for(const k of keysOf(arg)){const v=cellVal(k);if(isE(v))return v;if(typeof v==='number')nums.push(v)}}
  else{const v=evS(arg);if(isE(v))return v;const x=toNum(v);if(isE(x))return x;nums.push(x)}
 }
 if(name==='MIN')return nums.length?Math.min(...nums):0;
 if(name==='MAX')return nums.length?Math.max(...nums):0;
 let s=0;for(const x of nums)s+=x;
 if(!isFinite(s))return NU;
 return name==='SUM'?s:nums.length?s/nums.length:DV;
}
function lookup(v,ks,type){
 let best=-1;
 for(let i=0;i<ks.length;i++){
  const cv=cellVal(ks[i]);
  if(cv===null||isE(cv)||typeof cv!==typeof v)continue;
  const c=cmpV(cv,v);
  if(type===0){if(c===0)return i}
  else if(type===1){if(c<=0)best=i;else break}
  else{if(c>=0)best=i;else break}
 }
 return best;
}
function dfc(y,m,d){y-=m<=2?1:0;const era=Math.floor(y/400),yoe=y-era*400,doy=Math.floor((153*(m+(m>2?-3:9))+2)/5)+d-1,doe=yoe*365+Math.floor(yoe/4)-Math.floor(yoe/100)+doy;return era*146097+doe-719468}
const EP=dfc(1899,12,30);
function cfd(z){z+=719468;const era=Math.floor(z/146097),doe=z-era*146097,yoe=Math.floor((doe-Math.floor(doe/1460)+Math.floor(doe/36524)-Math.floor(doe/146096))/365),y=yoe+era*400,doy=doe-(365*yoe+Math.floor(yoe/4)-Math.floor(yoe/100)),mp=Math.floor((5*doy+2)/153),d=doy-Math.floor((153*mp+2)/5)+1,m=mp+(mp<10?3:-9);return[y+(m<=2?1:0),m,d]}
function callFn(name,a){
 switch(name){
 case'SUM':case'AVERAGE':case'MIN':case'MAX':return agg(name,a);
 case'COUNT':{
  let cnt=0;
  for(const arg of a){
   if(isRef(arg)){for(const k of keysOf(arg))if(typeof cellVal(k)==='number')cnt++}
   else{const v=ev(arg);if(isR(v)||isE(v))continue;if(typeof v==='number'||typeof v==='boolean')cnt++;else if(typeof v==='string'&&!isE(toNum(v)))cnt++}
  }
  return cnt;
 }
 case'IF':{
  if(a.length<2||a.length>3)return VL;
  const c=evS(a[0]);if(isE(c))return c;const b=toBool(c);if(isE(b))return b;
  return b?evS(a[1]):a.length>2?evS(a[2]):false;
 }
 case'VLOOKUP':{
  if(a.length<3||a.length>4)return VL;
  const v=evS(a[0]);if(isE(v))return v;if(v===null)return NA;
  if(!isRef(a[1]))return VL;
  const cv=evS(a[2]);if(isE(cv))return cv;const col=toInt(cv);if(isE(col))return col;
  let ap=true;
  if(a.length>3){const av=evS(a[3]);if(isE(av))return av;ap=toBool(av);if(isE(ap))return ap}
  const[c1,r1,c2,r2]=rect(a[1]);
  if(col<1)return VL;if(col>c2-c1+1)return RF;
  const ks=[];for(let r=r1;r<=r2;r++)ks.push(K(c1,r));
  const i=lookup(v,ks,ap?1:0);if(i<0)return NA;
  return cellVal(K(c1+col-1,r1+i));
 }
 case'INDEX':{
  if(a.length<2||a.length>3)return VL;
  if(!isRef(a[0]))return VL;
  const[c1,r1,c2,r2]=rect(a[0]),h=r2-r1+1,w=c2-c1+1;
  let row,col;
  if(a.length===3){
   const rv=evS(a[1]);if(isE(rv))return rv;row=toInt(rv);if(isE(row))return row;
   const cv=evS(a[2]);if(isE(cv))return cv;col=toInt(cv);if(isE(col))return col;
  }else{
   const xv=evS(a[1]);if(isE(xv))return xv;const x=toInt(xv);if(isE(x))return x;
   if(h===1&&w>1){row=1;col=x}else{row=x;col=1}
  }
  if(row<1||col<1)return VL;if(row>h||col>w)return RF;
  return cellVal(K(c1+col-1,r1+row-1));
 }
 case'MATCH':{
  if(a.length<2||a.length>3)return VL;
  const v=evS(a[0]);if(isE(v))return v;if(v===null)return NA;
  if(!isRef(a[1]))return VL;
  let type=1;
  if(a.length>2){const tv=evS(a[2]);if(isE(tv))return tv;const ti=toInt(tv);if(isE(ti))return ti;type=ti>0?1:ti<0?-1:0}
  const[c1,r1,c2,r2]=rect(a[1]);
  if(r2>r1&&c2>c1)return NA;
  const i=lookup(v,keysOf(a[1]),type);return i<0?NA:i+1;
 }
 case'CONCAT':{
  let out='';
  for(const arg of a){
   if(isRef(arg)){for(const k of keysOf(arg)){const v=cellVal(k);if(isE(v))return v;out+=toText(v)}}
   else{const v=evS(arg);if(isE(v))return v;out+=toText(v)}
  }
  return out;
 }
 case'LEFT':case'RIGHT':{
  if(a.length<1||a.length>2)return VL;
  const tv=evS(a[0]);if(isE(tv))return tv;const t=toText(tv);
  let n=1;
  if(a.length>1){const nv=evS(a[1]);if(isE(nv))return nv;n=toInt(nv);if(isE(n))return n;if(n<0)return VL}
  return name==='LEFT'?t.slice(0,n):n===0?'':t.slice(-n);
 }
 case'LEN':{
  if(a.length!==1)return VL;
  const tv=evS(a[0]);return isE(tv)?tv:toText(tv).length;
 }
 case'DATE':{
  if(a.length!==3)return VL;
  const yv=evS(a[0]);if(isE(yv))return yv;const y=toInt(yv);if(isE(y))return y;
  const mv=evS(a[1]);if(isE(mv))return mv;const m=toInt(mv);if(isE(m))return m;
  const dv=evS(a[2]);if(isE(dv))return dv;const d=toInt(dv);if(isE(d))return d;
  if(y<1900||y>9999)return NU;
  const tm=y*12+(m-1),yy=Math.floor(tm/12),mm=tm-yy*12+1,s=dfc(yy,mm,1)-EP+(d-1);
  return s<61||s>2958465?NU:s;
 }
 case'YEAR':case'MONTH':case'DAY':{
  if(a.length!==1)return VL;
  const v=evS(a[0]);if(isE(v))return v;const x=toNum(v);if(isE(x))return x;
  const s=Math.floor(x);if(s<61||s>2958465)return NU;
  const[y,m,d]=cfd(s+EP);return name==='YEAR'?y:name==='MONTH'?m:d;
 }
 }
 return NM;
}
function refsOf(n,out){
 if(!Array.isArray(n))return;
 if(n[0]==='r'){out.push(K(n[1],n[2]));return}
 if(n[0]==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)out.push(K(c,r));return}
 for(const x of n)refsOf(x,out);
}
function findCycles(order,adj){
 cyc=new Set();
 const idx=new Map(),low=new Map(),on=new Set(),st=[];let cnt=0;
 function strong(v){
  idx.set(v,cnt);low.set(v,cnt);cnt++;st.push(v);on.add(v);
  for(const w of adj.get(v)||[]){
   const cell=cells.get(w);if(!cell||!cell.a)continue;
   if(!idx.has(w)){strong(w);low.set(v,Math.min(low.get(v),low.get(w)))}
   else if(on.has(w))low.set(v,Math.min(low.get(v),idx.get(w)));
  }
  if(low.get(v)===idx.get(v)){
   const comp=[];let w;do{w=st.pop();on.delete(w);comp.push(w)}while(w!==v);
   if(comp.length>1||(adj.get(v)||[]).includes(v))for(const x of comp)cyc.add(x);
  }
 }
 for(const[,k]of order)if(!idx.has(k))strong(k);
}
const fmt=v=>isE(v)?v.e:v===null?'0':typeof v==='number'?String(v):typeof v==='boolean'?v?'TRUE':'FALSE':JSON.stringify(v);
function runWorkbook(text){
 cells=new Map();const order=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const t=line.indexOf('\t');if(t<0)continue;
  const ref=line.slice(0,t),content=line.slice(t+1);
  const k=K(ref.charCodeAt(0)-64,+ref.slice(1));
  if(content.startsWith('=')){let ast;try{ast=parse(content.slice(1))}catch(e){ast=['x']}cells.set(k,{a:ast});order.push([ref,k])}
  else if(content.startsWith("'"))cells.set(k,{v:content.slice(1)});
  else if(content==='TRUE')cells.set(k,{v:true});
  else if(content==='FALSE')cells.set(k,{v:false});
  else if(/^-?\d+(?:\.\d+)?$/.test(content))cells.set(k,{v:+content});
  else cells.set(k,{v:content});
 }
 memo=new Map();
 const adj=new Map();
 for(const[,k]of order){const out=[];refsOf(cells.get(k).a,out);adj.set(k,out)}
 findCycles(order,adj);
 return order.map(([ref,k])=>ref+'\t'+fmt(cellVal(k))+'\n').join('');
}
for(const id of readdirSync(I).sort()){
 const text=readFileSync(join(I,id,'workbook.txt'),'utf8');
 let out;
 try{out=runWorkbook(text)}catch(e){
  console.error(e);
  out=text.split('\n').filter(l=>l.includes('\t=')).map(l=>l.slice(0,l.indexOf('\t'))+'\t0\n').join('');
 }
 mkdirSync(join(O,id),{recursive:true});
 writeFileSync(join(O,id,'values.txt'),out);
}
