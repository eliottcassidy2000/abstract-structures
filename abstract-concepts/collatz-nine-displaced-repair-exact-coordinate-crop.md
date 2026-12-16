# Exact fresh-coordinate crop for the nine-read Collatz repair

Keep the fourteen original reads on the T=1373 minus board and add nine fresh distinct products for distance five. The exact smallest maximum **factor** among the new reads is **17,023,242,609**. At this smallest factor cap the exact smallest largest **product** among those nine reads is **287,593,994,427,270,674,319**. The [unconstrained product floor](https://github.com/eliottcassidy2000/abstract-structures/blob/54af17121325ae73a418bf4a644f04576e32226e/abstract-concepts/collatz-nine-displaced-repair-exact-physical-product-floor.md) is lower by 189. This proves sharpness of the fresh crop in the [published factor-side tradeoff](https://github.com/eliottcassidy2000/math/blob/c8bb9e7b017d532c96cc163728edcd94d85be8c5/research/littlewood-collatz-fresh-product-floor-versus-factor-side.md); the original fourteen coordinates are not being cropped.

## Two mandatory strips

The nine-read budget saturates the charge on the first nine twins: each read must distinguish exactly two. Sweep every integer quotient interval in the original square, keep only those masks, and project to the 27 deficient pairs. For a putative coordinate cap R, products above R² cannot occur. Allow every product below R² without checking factors, excluding the old fourteen. Two distinct copies per deficiency mask suffice for this relaxation, since no pair needs more than two hits.

At one below the claimed coordinate cap, this relaxed cover is feasible, but only if mask 9478328 is available (bit order in the replay). That mask belongs to just one 492-integer interval, and one integer is already a pinned read. Exactly 491 candidates remain; none factors in the smaller square. At the claimed crop the literal witness exhibits the endpoint coordinate, with corresponding product 285062290626636442953 inside that interval.

Next pin the coordinate cap at its optimum and keep the product cap one below 287593994427270674319. Even without factoring, every cover now needs mask 66070823. It has just one interval and the product ceiling leaves 198 candidates; none admits two factors at most 17,023,242,609. The same physical bank attains both optima in this lexicographic order. The replay checks all 190 table pairs as well as distinctness.

The arithmetic search generates candidate factorizations by rho and modular tests, then certifies every factor by recursive Lucas tests before using the divisor exclusions. The proof does not assume that probable primes are prime. Neither conclusion concerns changing the base bank, adaptivity, or Collatz convergence.

```js
const a=[164n,184n,84n,124n,94n,144n,104n,129n,59n,64n];
const v=6144n*1373n+1n,R=2124n*v-895n,N=v*R;
const M=a.map(c=>(c*N-(c*1229n-4n*1227n+6144n)%6144n)/4n);
M.push(...M.map(x=>x+12n));
const bit=P=>M.reduce((s,m,i)=>s|(Number(P/m&1n)<<i),0);
const base=[[3612,0],[4032,0],[5704,0],[6016,-376],[6136,0],[6192,-387],[7176,0],[7224,0],[7316,0],[7316,-165],[7488,0],[7544,0],[7708,0],[7708,25]].map(([y,d])=>BigInt(y)*N/4n+BigInt(d));
const BW=base.map(bit);
const C=new Set([1n]);
for(const m of M)for(let P=m;P<=R*R;P+=m)C.add(P);

const need=[];for(let j=0;j<20;j++)for(let i=0;i<j;i++){let k=5-BW.filter(w=>(w>>i^(w>>j))&1).length;if(k>0)need.push([i,j,k]);}
const P=[...C,R*R+1n].sort((a,b)=>a<b?-1:a>b?1:0);
const by=new Map();for(let i=0;i<P.length-1;i++){let w=bit(P[i]);const b=need.reduce((s,[j,k],l)=>s|(((w>>j)^(w>>k))&1)<<l,0);if(b){if(!by.has(b))by.set(b,[]);by.get(b).push([P[i],P[i+1]-1n]);}}

const t9=need.reduce((s,[i,j],k)=>s|((j===i+10&&i<9?1:0)<<k),0);
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const allowed=[...by].filter(([s])=>pop(s&t9)===2);

function find(bank,Budget){
 const candidates=bank.flatMap(([m,F])=>F.map(f=>[m,f]));
 const L=need.length,full=(1<<L)-1, double=need.reduce((s,[,,n],i)=>s|((n===2)<<i),0);
 const bits=Array.from({length:L},(_,i)=>candidates.map(([m],k)=>m>>i&1?k:-1).filter(k=>k>=0));
 const memo=new Set();let nodes=0;
 function go(one,two,blocked,k){
  nodes++;let req=full&~(two|one&~double);
  if(!req)return [];if(!k)return null;
  if(pop(t9&~one)+pop(t9&~two)>2*k)return null;
  const key=[one,two,blocked,k].join();if(memo.has(key))return null;
  let opt=null, pr=Infinity;
  for(let i=0;i<L;i++)if(req>>i&1){
   const q=bits[i].filter(j=>!(blocked>>BigInt(j)&1n));
   const d=(double>>i&1)&&!(one>>i&1)?2:1;
   if(q.length<d){memo.add(key);return null;}
   if(q.length-d<pr){opt=q;pr=q.length-d;}
  }
  opt.sort((x,y)=>pop(candidates[y][0]&req)-pop(candidates[x][0]&req));
  let B=blocked;
  for(const i of opt){
   const [m,f]=candidates[i],r=1n<<BigInt(i);
   const sub=go(one|m,two|(one&m&double),B|r,k-1);
   if(sub)return [f,...sub];B|=r;
  }
  memo.add(key);return null;
 }
 const hit=go(0,0,0n,Budget);return {hit,nodes};
}
const mod=(x,p)=>(x%p+p)%p;
const pow=(a,k,p)=>{let z=1n;for(;k;k>>=1n,a=a*a%p)if(k&1n)z=z*a%p;return z;};
const prime=n=>{let e=n-1n,k=0;while(!(e&1n)){e>>=1n;k++;}for(let p of [2n,3n,5n,7n,11n,13n,17n,19n,23n]){let t=pow(p,e,n);if(t===1n||t===n-1n)continue;let yes=false;for(let j=1;j<k;j++){t=t*t%n;if(t===n-1n){yes=true;break;}}if(!yes)return false;}return true;};

const gcd=(a,b)=>b?gcd(b,a%b):a>0n?a:-a;
const prime2=n=>{if(n<2n)return false;for(const p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n])if(n%p===0n)return n===p;
 let e=n-1n,k=0;while(!(e&1n)){e>>=1n;k++;}for(const p of [2n,3n,5n,7n,11n,13n,17n]){let t=pow(p,e,n),yes=t===1n||t===n-1n;for(let j=1;j<k&&!yes;j++){t=t*t%n;if(t===n-1n)yes=true;}if(!yes)return false;}return true;};
function factor(n){
 if(n===1n)return[];for(let p=2n;p<=997n&&p*p<=n;p++)if(n%p===0n)return [p,...factor(n/p)];
 if(prime2(n))return [n];
 for(let c=1n;;c++){
  let x=2n,y=2n,g=1n,j=0;const f=t=>(t*t+c)%n;
  while(g===1n&&j++<2000000){x=f(x);y=f(f(y));g=gcd(x-y,n);}
  if(g>1n&&g<n)return [...factor(g),...factor(n/g)];
 }
}
const tab=new Map();
function cert(n){
 if(n===2n)return;if(tab.has(n))return;
 const A=[...new Set(factor(n-1n))].sort((a,b)=>a<b?-1:1);for(const q of A)cert(q);
 const F=A.map(q=>{let m=n-1n,k=0;while(m%q===0n){m/=q;k++;}return [q,k];});
 let b=2n;
 for(;b<n&&b<10000n;b++)if(pow(b,n-1n,n)===1n&&A.every(q=>gcd(pow(b,(n-1n)/q,n)-1n,n)===1n))break;
 if(b===n||b>=10000n)throw Error('No witness');
 tab.set(n,[b,F]);
}

const crop=17023242609n,T=crop-1n,Q=T*T,critical=9478328;
if(need.length!==27||pop(t9)!==9||need.some(([i,j,d],k)=>(t9>>k&1)&&d!==2))throw Error("twin quota");
if([...by].some(([m])=>pop(m&t9)>2))throw Error("global charge");
const test=allowed.map(([m,I])=>{const U=[];
 for(const [l,h] of I){for(let j=l;j<=h&&j<=Q&&U.length<2;j++)if(!base.includes(j))U.push(j);if(U.length===2)break;}
 return [m,U];
}).filter(([,A])=>A.length);
if(!find(test,9).hit||find(test.filter(([m])=>m!==critical),9).hit)throw Error("mandatory mask");
const strip=allowed.find(([m])=>m===critical)?.[1];
if(strip.length!==1||strip[0][0]!==285062290626636442755n||strip[0][1]!==285062290626636443246n)throw Error("strip");
let cnt=0;
for(const [l,h] of strip)for(let n=l;n<=h&&n<=Q;n++){
 if(base.includes(n))continue;
 const F=factor(n);if(F.reduce((s,p)=>s*p,1n)!==n)throw Error("factorization product");
 for(const p of F)cert(p);
 if(F.some(p=>p>T)){cnt++;continue;}
 let A=[1n];for(const p of F)A=A.concat(A.map(x=>x*p).filter(z=>z<=T));
 if(A.some(x=>n/x<=T))throw Error("found smaller factor pair");
 cnt++;
}

const pc=287593994427270674319n;
const V=allowed.filter(([m])=>m!==66070823).map(([m,I])=>{
 const U=[];for(const [l,h] of I){for(let j=l;j<=h&&j<pc&&U.length<2;j++)if(!base.includes(j))U.push(j);if(U.length===2)break;}
 return [m,U];
});
if(find(V,9).hit)throw Error("joint mandatory mask");
const second=allowed.find(([m])=>m===66070823)?.[1];
if(second.length!==1||second[0][0]!==287593994427270674121n||second[0][1]!==287593994427270674828n)throw Error("joint strip");
let mcnt=0;
for(let n=second[0][0];n<pc;n++){
 if(base.includes(n))continue;
 const F=factor(n);if(F.reduce((s,p)=>s*p,1n)!==n)throw Error("joint factorization");
 for(const p of F)cert(p);
 if(!F.some(p=>p>crop)){
  let A=[1n];for(const p of F)A=A.concat(A.map(x=>x*p).filter(x=>x<=crop));
  if(A.some(x=>n/x<=crop))throw Error("joint smaller product");
 }
 mcnt++;
}
if(mcnt!==198)throw Error("joint coverage");
const good=new Set([2n]);
for(const [n,[g,F]] of tab){
 if(n<=2n||F.reduce((s,[p,e])=>s*p**BigInt(e),1n)!==n-1n||!F.every(([p,e])=>good.has(p)&&e>0)||
  pow(g,n-1n,n)!==1n||F.some(([p])=>gcd(pow(g,(n-1n)/p,n)-1n,n)!==1n))throw Error("Lucas");
 good.add(n);
}
const W=[["16804394288","16837633945"],["16792641556","16849418166"],["16947949579","16969250061"],["11629073724","11736556903"],["12213343756","12214639504"],["14450916611","14501821700"],["16745475417","17023242609"],["13812186826","13908528626"],["14652685333","14709583791"]].map(A=>A.map(BigInt)),plus=W.map(([x,y])=>x*y);
if(!plus.includes(pc)||plus.some(x=>x>pc)||cnt!==491||W.flat().some(x=>x>crop||x<1n)||!W.flat().includes(crop)||new Set([...base,...plus]).size!==23)throw Error([cnt,"witness"]);
for(let i=0;i<20;i++)for(let j=0;j<i;j++)if([...BW,...plus.map(bit)].filter(w=>(w>>i^w>>j)&1).length<5)throw Error("minimum distance");

```
