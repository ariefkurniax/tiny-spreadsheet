import fs from'node:fs';const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const isE=v=>!!(v&&v.e),isN=v=>typeof v==='number',DV={e:'#DIV/0!'},VL={e:'#VALUE!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'},M=Math,th=x=>{throw x},ck=v=>isE(v)?th(v):v,P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let cells;function cv(k){const cell=cells[k];if(!cell)return null;if(cell.cy)return CI;if(cell.a===undefined)return cell.v;if(cell.m!==undefined)return cell.m;
let v;try{v=evS(cell.a)}catch(x){v=isE(x)?x:VL}if(v===null)v=0;return cell.m=v}const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/,rk=v=>isN(v)?0:v===v+''?1:2;
function tn(v){if(isN(v))return v;if(v===true||v===false||v===null)return v?1:0;
const m=NR.exec(v);if(!m)th(VL);return m[2]?m[1]/100:+m[1]}function tt(v){if(v===v+'')return v;if(v===null)return'';
if(v===true||v===false)return v?'TRUE':'FALSE';return+v.toPrecision(15)+''}function tb(v){if(v===true||v===false)return v;if(isN(v))return v!==0;if(v===null)return false;
const u=v.toUpperCase();if(u==='TRUE'||u==='FALSE')return u==='TRUE';th(VL)}function cp(a,b){if(a===null&&b===null)return 0;
if(a===null)a=isN(b)?0:b===b+''?'':false;if(b===null)b=isN(a)?0:a===a+''?'':false;const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){a=a.toLowerCase();b=b.toLowerCase()}
return ra===2?(a===b?0:a?1:-1):a<b?-1:a>b?1:0}function evS(n){const v=ev(n);if(v&&v.g)th(VL);return v}
const ir=n=>Array.isArray(n)&&'rg'.includes(n[0]),rc=n=>n[0]==='r'?[n[1],n[2],n[1],n[2]]:n.slice(1);function ks(n){const[c1,r1,c2,r2]=rc(n),o=[];
for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(r*32+c);return o}function each(a,fr,fv){
for(const arg of a){if(ir(arg)){for(const k of ks(arg))fr(cv(k))}else fv(arg)}}function lk(v,node,type){const ls=ks(node);let best=-1;for(let i=0;i<ls.length;i++){const c0=cv(ls[i]);
if(c0===null||isE(c0)||rk(c0)!==rk(v))continue;const c=cp(c0,v);if(type===0){if(c===0)return i}
else if(type===1?c<=0:c>=0)best=i;else break}return best}const EP=Date.UTC(1899,11,30),sb=s=>{if(s<61||s>2958465)th(NU);return s};function ev(n){
if(!Array.isArray(n))return n;const t=n[0];if(t==='x')th(NM);if(t==='r')return ck(cv(n[2]*32+n[1]));if(t==='g')return{g:n};
if(t==='%')return tn(evS(n[1]))/100;if(t==='u')return-tn(evS(n[1]))||0;if(t==='p')return evS(n[1]);if(t==='&')return tt(evS(n[1]))+tt(evS(n[2]));if(P[t]===1){const c=cp(evS(n[1]),evS(n[2]));
return t==='='?c===0:t==='<>'?c!==0:t==='<'?c<0:t==='>'?c>0:t==='<='?c<=0:c>=0}if(t==='f'){
const nm=n[1],a=n[2],L=a.length,A=i=>evS(a[i]),AI=i=>M.trunc(tn(A(i)));const rg=(lo,hi)=>{if(L<lo||L>hi)th(VL)};
const lv=()=>{const v=A(0);if(v===null)th(NA);if(!ir(a[1]))th(VL);return v};if(['SUM','AVERAGE','MIN','MAX'].includes(nm)){const ns=[];
each(a,v=>{ck(v);if(isN(v))ns.push(v)},arg=>ns.push(tn(evS(arg))));if(nm==='MIN'||nm==='MAX'){if(!ns.length)return 0;let m=ns[0];for(const x of ns)if(nm==='MIN'?x<m:x>m)m=x;return m}
let s=0;for(const x of ns)s+=x;if(!isFinite(s))th(NU);return nm==='SUM'?s:ns.length?s/ns.length:th(DV)}if(nm==='COUNT'){let cnt=0;each(a,v=>{if(isN(v))cnt++},arg=>{try{const v=ev(arg);
if(isN(v)||v===true||v===false||NR.test(v))cnt++}catch(x){}});return cnt}if(nm==='IF'){rg(2,3);return tb(A(0))?A(1):L>2?A(2):false}if(nm==='VLOOKUP'){rg(3,4);const v=lv();
const col=AI(2),ap=L>3?tb(A(3)):true;const[c1,r1,c2,r2]=rc(a[1]);if(col<1)th(VL);if(col>c2-c1+1)th(RF);const i=lk(v,['g',c1,r1,c1,r2],ap?1:0);if(i<0)th(NA);return ck(cv((r1+i)*32+c1+col-1))}
if(nm==='INDEX'){rg(2,3);if(!ir(a[0]))th(VL);const[c1,r1,c2,r2]=rc(a[0]),h=r2-r1+1,w=c2-c1+1;const x=AI(1),hz=h===1&&w>1;const row=L===3?x:hz?1:x,col=L===3?AI(2):hz?x:1;
if(row<1||col<1)th(VL);if(row>h||col>w)th(RF);return ck(cv((r1+row-1)*32+c1+col-1))}if(nm==='MATCH'){rg(2,3);
const v=lv();const t2=L>2?AI(2):1,type=t2>0?1:t2<0?-1:0;const q=rc(a[1]);if(q[3]>q[1]&&q[2]>q[0])th(NA);const i=lk(v,a[1],type);if(i<0)th(NA);return i+1}if(nm==='CONCAT'){let out='';
each(a,v=>{out+=tt(ck(v))},arg=>{out+=tt(evS(arg))});return out}if(nm==='LEFT'||nm==='RIGHT'){rg(1,2);
const t2=tt(A(0)),n2=L>1?AI(1):1;if(n2<0)th(VL);return nm==='LEFT'?t2.slice(0,n2):t2.slice(-n2||t2.length)}
if(nm==='LEN'){rg(1,1);return tt(A(0)).length}if(nm==='DATE'){rg(3,3);const y=AI(0),m2=AI(1),d=AI(2);
if(y<1900||y>9999)th(NU);return sb((Date.UTC(y,m2-1,d)-EP)/864e5)}if(nm==='YEAR'||nm==='MONTH'||nm==='DAY'){rg(1,1);const s=sb(M.floor(tn(A(0))));
const dt=new Date(EP+s*864e5);return nm==='YEAR'?dt.getUTCFullYear():nm==='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}th(NM)}const x=tn(evS(n[1])),y=tn(evS(n[2]));
const r=t==='+'?x+y:t==='-'?x-y:t==='*'?x*y:t==='/'?(y===0?th(DV):x/y):x===0?(y===0?th(NU):y<0?th(DV):M.pow(x,y)):M.pow(x,y);
if(!isFinite(r))th(NU);return r}for(const id of fs.readdirSync(I)){const text=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');let out='';try{cells={};const od=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,ct]=line.split('\t');const k=+ref.slice(1)*32+ref.charCodeAt(0)-64;if(ct[0]==='='){const S=ct.slice(1),refs=[];let ast;try{
const T=[],re=/(\d+\.?\d*)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*\/%^&()=<>,])/y;
let p=0,m,i=0;while(p<S.length){if(S[p]<=' '){p++;continue}re.lastIndex=p;if(!(m=re.exec(S)))break;p=re.lastIndex;T.push(m)}const at=c=>T[i]&&T[i][5]===c;function pr(){
m=T[i++];if(!m)th(VL);if(m[1])return+m[1];if(m[2]!==undefined)return m[2].replace(/""/g,'"');if(m[3]){
const q=m[3].replace(/\$/g,'').split(':');const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];const[c1,r1]=cr(q[0]);
if(!q[1]){refs.push(r1*32+c1);return['r',c1,r1]}const[c2,r2]=cr(q[1]);const a=M.min(c1,c2),b=M.min(r1,r2),c=M.max(c1,c2),d=M.max(r1,r2);
for(let r=b;r<=d;r++)for(let cc=a;cc<=c;cc++)refs.push(r*32+cc);return['g',a,b,c,d]}if(m[4]){const u=m[4].toUpperCase();if(at('(')){i++;const a=[];
if(!at(')')){a.push(ex(1));while(at(',')){i++;a.push(ex(1))}}i++;return['f',u,a]}return u==='TRUE'?true:u==='FALSE'?false:['x']}if(m[5]==='('){const e2=ex(1);i++;return e2}th(VL)}
function un(){if(at('-')){i++;return['u',un()]}if(at('+')){i++;return['p',un()]}let e2=pr();while(at('%')){i++;e2=['%',e2]}return e2}function ex(min){let l=un();for(;;){m=T[i];
if(!m||!(P[m[5]]>=min))return l;i++;l=[m[5],l,ex(P[m[5]]+1)]}}ast=ex(1);}catch(x){ast=['x']}cells[k]={a:ast,r:refs};od.push([ref,k])}else if(ct[0]==="'")cells[k]={v:ct.slice(1)};
else cells[k]={v:ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(?:\.\d+)?$/.test(ct)?+ct:ct}}for(const[,v]of od){const sn=new Set(),st=[...cells[v].r];while(st.length){const w=st.pop();
if(w===v){cells[v].cy=1;break}if(sn.has(w))continue;sn.add(w);if(cells[w]?.a)for(const u of cells[w].r)st.push(u)}}
out=od.map(([ref,k])=>{const v=cv(k);return ref+'\t'+(isE(v)?v.e:v===null?'0':isN(v)?v+'':v===true||v===false?v?'TRUE':'FALSE':JSON.stringify(v))+'\n'}).join('');
}catch(x){}fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
