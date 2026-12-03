import fs from 'node:fs'
const[eV,eD,eN,eA,eR,eM,eC]='#VALUE! #DIV/0! #NUM! #N/A #REF! #NAME? #CIRC!'.split(' ').map(e=>({e})),iE=v=>v&&typeof v=='object',iN=v=>typeof v=='number',iS=v=>typeof v=='string',{min,max,sign,trunc,floor,pow}=Math,PQ='=<>&+-*/^',QQ='111233445',th=e=>{throw e},ho=Object.hasOwn,AG={SUM:1,AVERAGE:1,MIN:1,MAX:1},sk=()=>{while(s[p]<=' ')p++}
let s='',p=0,C,M,Y
const pm=()=>{
sk()
if(s[p]=='('){p++;const x=pr(0);p++;return x}
if(s[p]=='"'){p++;let t='';for(;;){if(s[p]=='"'){if(s[p+1]!='"')break;t+='"';p+=2}else t+=s[p++]}p++;return['s',t]}
if(/\d/.test(s[p])){let t='';while(/[\d.]/.test(s[p]||''))t+=s[p++];return['n',+t]}
let t='';while(/[\w$]/.test(s[p]||''))t+=s[p++];sk()
const u=t.toUpperCase()
if(s[p]=='('){p++;const a=[];sk();while(s[p]!=')'){a.push(pr(0));if(s[p]==',')p++}p++;return['c',u,a]}
const m=/^\$?([A-Z])\$?([1-9]\d*)$/.exec(t)
if(m&&+m[2]<=999){const r=+m[2],q=m[1].charCodeAt(0)-64;if(s[p]==':'){p++;const z=pm();return z[0]=='r'?['g',min(q,z[1]),min(r,z[2]),max(q,z[1]),max(r,z[2])]:['e']}return['r',q,r]}
return u=='TRUE'||u=='FALSE'?['b',u=='TRUE']:['e']
},pr=mn=>{
sk();let l
if('+-'.includes(s[p])){const c=s[p++];l=['u',c,pr(7)]}else l=pm()
while(sk(),s[p]=='%'){p++;l=['u','%',l]}
for(;;){sk();let o=s[p],q=+QQ[PQ.indexOf(o)]
if(s[p+1]=='='&&'<>'.includes(o))o+='='
else if(o=='<'&&s[p+1]=='>')o+='>'
if(!q||q<=mn)return l
p+=o.length;l=['o',o,l,pr(q)]}
}
const tn=v=>{
if(!iS(v))return iN(v)?v:v?1:0
let t=v.trim(),q=t.at(-1)=='%';if(q)t=t.slice(0,-1).trim()
if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t))th(eV)
return q?+t/100:+t
},tt=v=>iS(v)?v:v===null?'':iN(v)?''+(+v.toPrecision(15)):v?'TRUE':'FALSE',tb=v=>{
if(!iS(v))return iN(v)?v!==0:!!v
const t=v.toLowerCase();return t=='true'?true:t=='false'?false:th(eV)
},cp=(a,b)=>{
if(iN(a))return a<b?-1:+(a>b)
if(typeof a=='boolean')return a==b?0:+a?1:-1
const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:+(x>y)
}
const rk=v=>iN(v)?0:iS(v)?1:2,df=v=>[0,'',false][rk(v)]
const cv=(c,r)=>{
const k=c*1000+r,e=C.get(k)
if(!e||!e.f)return e?e.v:null
if(Y.has(k))return eC
if(M.has(k))return M.get(k)
let v;try{v=ev(e.f)}catch(x){v=x}
if(v===null)v=0
M.set(k,v);return v
},cq=(c,r)=>{const v=cv(c,r);if(iE(v))th(v);return v}
const ev=n=>{
const t=n[0]
if('nsb'.includes(t))return n[1]
if(t=='e')th(eM);if(t=='r')return cq(n[1],n[2]);if(t=='g')th(eV)
if(t=='u'){const v=ev(n[2]);return n[1]=='+'?v:n[1]=='-'?-tn(v):tn(v)/100}
return t=='o'?bn(n):cl(n)
},no=n=>tn(ev(n)),io=n=>trunc(no(n)),bn=n=>{
const o=n[1],l=ev(n[2])
if(o=='&')return tt(l)+tt(ev(n[3]))
if('=<>'.includes(o[0])){let a=l,b=ev(n[3])
if(a===null)a=b===null?0:df(b)
if(b===null)b=df(a)
const d=rk(a)-rk(b),c=d?sign(d):cp(a,b)
return!!({'=':2,'<>':5,'<':1,'>':4,'<=':3,'>=':6}[o]>>c+1&1)}
const a=tn(l),b=tn(ev(n[3]))
if(o=='/'&&b===0)th(eD)
if(o=='^'&&a===0&&b<=0)th(b===0?eN:eD)
const y=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:pow(a,b)
if(!isFinite(y))th(eN);return y
}
const ir=n=>'rg'.includes(n[0]),bd=n=>n[0]=='r'?[n[1],n[2],n[1],n[2]]:n.slice(1)
const rv=n=>{
const[c1,r1,c2,r2]=bd(n),a=[]
for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)a.push(cv(c,r))
return a
},ea=(a,rf,vf)=>{for(const x of a)if(ir(x)){for(const v of rv(x))rf(v)}else vf(x)},ag=(nm,a)=>{
const ns=[];ea(a,v=>{if(iE(v))th(v);if(iN(v))ns.push(v)},x=>ns.push(no(x)))
const L=ns.length
let t=0,m=ns[0]
for(const x of ns){t+=x;m=(nm=='MIN'?min:max)(m,x)}
if(nm=='MIN'||nm=='MAX')return L?m:0
if(!isFinite(t))th(eN);if(nm=='SUM')return t
if(!L)th(eD);return t/L
},cn=a=>{
let k=0;ea(a,v=>{if(iN(v))k++},x=>{try{const v=ev(x);if(iS(v))tn(v);if(v!==null)k++}catch{}});return k
},cc=a=>{
let t='';ea(a,v=>{if(iE(v))th(v);t+=tt(v)},x=>t+=tt(ev(x)));return t
}
const lk=(v,lst,tp)=>{
let b=-1
for(const[i,w]of lst.entries()){if(w===null||iE(w)||typeof w!=typeof v)continue
const c=cp(w,v)
if(tp==0){if(c==0)return i}
else if(tp==1?c<=0:c>=0)b=i
else break}
return b
},la=a=>{const v=ev(a[0]);if(v===null)th(eA);if(!ir(a[1]))th(eV);return v},vl=a=>{
const v=la(a),col=io(a[2]),ap=a[3]?tb(ev(a[3])):true
const[c1,r1,c2,r2]=bd(a[1])
if(col<1)th(eV);if(col>c2-c1+1)th(eR)
const ix=lk(v,rv(['g',c1,r1,c1,r2]),ap?1:0)
if(ix<0)th(eA);return cq(c1+col-1,r1+ix)
},id=a=>{
if(!ir(a[0]))th(eV)
let row=io(a[1]),col=1
const[c1,r1,c2,r2]=bd(a[0]),h=r2-r1+1,w=c2-c1+1
if(a[2])col=io(a[2]);else if(h==1&&w>1){col=row;row=1}
if(row<1||col<1)th(eV);if(row>h||col>w)th(eR)
return cq(c1+col-1,r1+row-1)
},mt=a=>{
const v=la(a),tp=a[2]?sign(io(a[2])):1
const[c1,r1,c2,r2]=bd(a[1]);if(r2>r1&&c2>c1)th(eA)
const ix=lk(v,rv(a[1]),tp);if(ix<0)th(eA);return ix+1
}
const dt=a=>{
const y=io(a[0]),m=io(a[1]),d=io(a[2])
if(y<1900||y>9999)th(eN);if(isNaN(y+d)||!isFinite(m))return NaN
const sr=Date.UTC(y,m-1,d)/864e5+25569
if(!(sr>60&&sr<2958466))th(eN);return sr
},ym=(a,part)=>{
const sr=floor(no(a[0]));if(sr<61||sr>2958465)th(eN)
const d=new Date((sr-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][part]
}
const AR={IF:32,VLOOKUP:43,INDEX:32,MATCH:32,LEFT:21,RIGHT:21,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11},FN={COUNT:cn,CONCAT:cc,VLOOKUP:vl,INDEX:id,MATCH:mt,DATE:dt}
const cl=n=>{
const nm=n[1],a=n[2],ar=ho(AR,nm)?AR[nm]:NaN,L=a.length
if(ar!==ar&&!ho(FN,nm)&&!AG[nm])th(eM)
else if(L<ar%10||L>ar/10|0)th(eV)
if(AG[nm])return ag(nm,a)
if(ho(FN,nm))return FN[nm](a)
if(nm=='IF')return tb(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false
if(nm=='LEFT'||nm=='RIGHT'){const t=tt(ev(a[0])),n=a[1]?io(a[1]):1;if(n<0)th(eV);return nm=='RIGHT'?t.slice(max(0,t.length-n)):t.slice(0,n)}
if(nm=='LEN')return tt(ev(a[0])).length
return ym(a,nm=='YEAR'?0:nm=='MONTH'?1:2)
}
const ro=(n,o)=>{
const t=n[0]
if(t=='r'||t=='g')o.push(t=='r'?['g',n[1],n[2],n[1],n[2]]:n)
else if(t=='u')ro(n[2],o)
else if(t=='o')ro(n[2],o),ro(n[3],o)
else if(t=='c')for(const x of n[2])ro(x,o)
},fc=()=>{
const adj={},fk=[]
for(const[k,e]of C)if(e.f)fk.push([k,k/1000|0,k%1000])
for(const[k]of fk){const o=[],es=[];ro(C.get(k).f,o)
for(const x of o)for(const[k2,c,r]of fk)if(c>=x[1]&&c<=x[3]&&r>=x[2]&&r<=x[4])es.push(k2)
adj[k]=es}
Y=new Set()
for(const[k]of fk){const sn={},st=[...adj[k]]
while(st.length){const x=st.pop();if(x==k){Y.add(k);break}if(sn[x])continue;sn[x]=1;st.push(...adj[x])}}
}
const fm=v=>v===null?'0':iE(v)?v.e:iN(v)?''+v:iS(v)?JSON.stringify(v):v?'TRUE':'FALSE',run=wb=>{
C=new Map();M=new Map();const od=[]
for(const ln of wb.split('\n')){if(!ln)continue
const ti=ln.indexOf('\t'),rf=ln.slice(0,ti),cx=ln.slice(ti+1)
const k=(rf.charCodeAt(0)-64)*1000+ +rf.slice(1)
if(cx[0]=='='){s=cx.slice(1);p=0;C.set(k,{f:pr(0)});od.push([rf,k])}
else C.set(k,{v:cx[0]=="'"?cx.slice(1):cx=='TRUE'||cx=='FALSE'?cx=='TRUE':/^-?\d+(\.\d+)?$/.test(cx)?+cx:cx})}
fc();let o=''
for(const[rf,k]of od)o+=rf+'\t'+fm(cv(k/1000|0,k%1000))+'\n'
return o
}
const{MAKEFUN_INPUT_DIR:iD='/input',MAKEFUN_OUTPUT_DIR:oD='/output'}=process.env
for(const d of fs.readdirSync(iD)){let wb
try{wb=fs.readFileSync(iD+'/'+d+'/workbook.txt','utf8')}catch{continue}
fs.mkdirSync(oD+'/'+d,{recursive:true});fs.writeFileSync(oD+'/'+d+'/values.txt',run(wb))}
