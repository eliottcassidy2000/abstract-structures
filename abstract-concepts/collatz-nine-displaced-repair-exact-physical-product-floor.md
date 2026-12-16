# Exact product floor for a nine-read physical Collatz repair

Keep the old fourteen products on the T=1373 minus board, with the same square side 17917453517. Of all fixed banks adding **nine new distinct products** to correct two wrong reports, the smallest maximum among the **new products** is

    287593994427270674130
    = 17394824655 × 16533308046.

The ceiling phase 7611 is unavoidable. This optimizes the largest new product, not the largest coordinate and not a crop of the original fourteen. The [existing nine-read physical witness](https://github.com/eliottcassidy2000/math/blob/2105faea1ba14316105cb9ce5071135eaccadd3e/research/heraclitus_collatz_nine_displaced_reads_sharp_physical_two_error_20261216.md) already attains this floor.

## Full-word lower bound, before factorability

In the [integer product sweep](https://github.com/eliottcassidy2000/abstract-structures/blob/a09fd29d15ba249437ddf1cb0f8580ee65ab2ac4/abstract-concepts/collatz-reserve-triangle-exact-product-floor-and-nine-read-repair-bound.md), every new product supplies at most two distinctions among the first nine named twins. Each of those twins lacks two, so a nine-read bank must hit exactly two of them on every read. For every constant-word interval take its mask on the 27 deficient pairs, discarding masks not hitting two charged twins. Up to two copies per mask suffice: each deficiency is one or two. Use literal integer products for these copies, excluding the fourteen base values, but initially allow unfactorable products.

The exact cover search keeps what was hit once and twice. Pick an unmet pair, branch on the earliest chosen eligible query for that pair, and exclude earlier options on each successive branch. This enumerates all possible sets and does not confuse different products with repeated reads. Fewer than eighteen charged distinctions cannot suffice. At a product cap of 287593994427270674120 the recurrence has no solution; raising it by one makes the relaxed cover feasible. Thus a physical bank below the claimed optimum would have to use at least one of the nine consecutive integers beginning at 287593994427270674121 and ending just before the displayed optimum.

## Exact factor check

The replay supplies complete factorizations of those nine integers. It certifies the prime factors recursively by the Lucas criterion; no probable-prime assumption is used. Exhausting their divisors shows none can be expressed as a product of two integers in the original square. At the next integer the displayed factorization fits, and the known nine-read bank verifies distance at least five across all 190 pairs. This is sharp for this finite fixed-base model, not a Collatz convergence or adaptive query result.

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
const lo=287593994427270674121n, opt=287593994427270674130n;
if(need.length!==27||pop(t9)!==9||need.some(([i,j,d],k)=>(t9>>k&1)&&d!==2))throw Error("nine marked twins");
for(const [m] of by)if(pop(m&t9)>2)throw Error("twin charge");
function below(q){
 return allowed.map(([m,I])=>{const w=[];
  for(const [L,H] of I){for(let x=L;x<=H&&x<=q&&w.length<2;x++)if(!base.includes(x))w.push(x);if(w.length===2)break;}
  return [m,w];}).filter(([,w])=>w.length);
}
if(find(below(lo-1n),9).hit)throw Error("lower sweep");
if(!find(below(lo),9).hit)throw Error("unfactored floor");
const T=[["3","2",[["2",1]]],["5","2",[["2",2]]],["11","2",[["2",1],["5",1]]],["7","3",[["2",1],["3",1]]],["29","2",[["2",2],["7",1]]],["59","2",[["2",1],["29",1]]],["13","2",[["2",2],["3",1]]],["61","2",[["2",2],["3",1],["5",1]]],["19","2",[["2",1],["3",2]]],["6917","2",[["2",2],["7",1],["13",1],["19",1]]],["89","3",[["2",3],["11",1]]],["179","2",[["2",1],["89",1]]],["1433","3",[["2",3],["179",1]]],["128971","2",[["2",1],["3",2],["5",1],["1433",1]]],["1289711","11",[["2",1],["5",1],["128971",1]]],["1552241991739","3",[["2",1],["3",1],["29",1],["6917",1],["1289711",1]]],["49237115977961081","3",[["2",3],["5",1],["13",1],["61",1],["1552241991739",1]]],["37","2",[["2",2],["3",2]]],["241","7",[["2",4],["3",1],["5",1]]],["191","19",[["2",1],["5",1],["19",1]]],["3821","3",[["2",2],["5",1],["191",1]]],["7643","2",[["2",1],["3821",1]]],["15287","5",[["2",1],["7643",1]]],["31","3",[["2",1],["3",1],["5",1]]],["17","3",[["2",4]]],["23","5",[["2",1],["11",1]]],["47","5",[["2",1],["23",1]]],["3761","3",[["2",4],["5",1],["47",1]]],["1150867","2",[["2",1],["3",2],["17",1],["3761",1]]],["101276297","3",[["2",3],["11",1],["1150867",1]]],["150699129937","10",[["2",4],["3",1],["31",1],["101276297",1]]],["43","3",[["2",1],["3",1],["7",1]]],["1033","5",[["2",3],["3",1],["43",1]]],["10331","2",[["2",1],["5",1],["1033",1]]],["929791","3",[["2",1],["3",2],["5",1],["10331",1]]],["1069","6",[["2",2],["3",1],["89",1]]],["197","2",[["2",2],["7",2]]],["110321","6",[["2",4],["5",1],["7",1],["197",1]]],["15444941","2",[["2",2],["5",1],["7",1],["110321",1]]],["33021283859","2",[["2",1],["1069",1],["15444941",1]]],["71","7",[["2",1],["5",1],["7",1]]],["5113","19",[["2",3],["3",2],["71",1]]],["41","6",[["2",3],["5",1]]],["83","2",[["2",1],["41",1]]],["8467","2",[["2",1],["3",1],["17",1],["83",1]]],["67","2",[["2",1],["3",1],["11",1]]],["269","2",[["2",2],["67",1]]],["16141","6",[["2",2],["3",1],["5",1],["269",1]]],["936179","2",[["2",1],["29",1],["16141",1]]],["12874333609","17",[["2",3],["3",2],["191",1],["936179",1]]],["613","2",[["2",2],["3",2],["17",1]]],["1153","5",[["2",7],["3",2]]],["2657","3",[["2",5],["83",1]]],["199","3",[["2",1],["3",2],["11",1]]],["11941","10",[["2",2],["3",1],["5",1],["199",1]]],["1074691","15",[["2",1],["3",2],["5",1],["11941",1]]],["1225147741","2",[["2",2],["3",1],["5",1],["19",1],["1074691",1]]],["337","10",[["2",4],["3",1],["7",1]]],["13807","5",[["2",1],["3",2],["13",1],["59",1]]],["359","7",[["2",1],["179",1]]],["15797","2",[["2",2],["11",1],["359",1]]],["311","17",[["2",1],["5",1],["31",1]]],["1867","2",[["2",1],["3",1],["311",1]]],["18671","7",[["2",1],["5",1],["1867",1]]],["1956347381","3",[["2",2],["5",1],["13",2],["31",1],["18671",1]]],["89797","5",[["2",2],["3",1],["7",1],["1069",1]]],["283","3",[["2",1],["3",1],["47",1]]],["89681","3",[["2",4],["5",1],["19",1],["59",1]]],["717449","3",[["2",3],["89681",1]]],["7715446547","2",[["2",1],["19",1],["283",1],["717449",1]]],["1067570907815297","3",[["2",7],["23",1],["47",1],["7715446547",1]]],["1409","3",[["2",7],["11",1]]],["577","5",[["2",6],["3",2]]],["20773","2",[["2",2],["3",2],["577",1]]],["83093","2",[["2",2],["20773",1]]],["29082551","7",[["2",1],["5",2],["7",1],["83093",1]]],["7867","3",[["2",1],["3",2],["19",1],["23",1]]],["101","2",[["2",2],["5",2]]],["9293","2",[["2",2],["23",1],["101",1]]],["438648187","2",[["2",1],["3",1],["7867",1],["9293",1]]],["53","2",[["2",2],["13",1]]],["271","6",[["2",1],["3",3],["5",1]]],["397","5",[["2",2],["3",2],["11",1]]],["883","2",[["2",1],["3",2],["7",2]]],["344371","2",[["2",1],["3",1],["5",1],["13",1],["883",1]]],["43051","2",[["2",1],["3",1],["5",2],["7",1],["41",1]]],["20922787","3",[["2",1],["3",5],["43051",1]]]],reject=[["287593994427270674121",["3","3","11","59","49237115977961081"]],["287593994427270674122",["2","7","37","241","15287","150699129937"]],["287593994427270674123",["17","19","29","929791","33021283859"]],["287593994427270674124",["2","2","3","43","5113","8467","12874333609"]],["287593994427270674125",["5","5","5","613","1153","2657","1225147741"]],["287593994427270674126",["2","337","13807","15797","1956347381"]],["287593994427270674127",["3","89797","1067570907815297"]],["287593994427270674128",["2","2","2","2","1409","29082551","438648187"]],["287593994427270674129",["7","53","271","397","344371","20922787"]]];
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const pow=(b,k,n)=>{let t=1n;for(;k;k>>=1n,b=b*b%n)if(k&1n)t=t*b%n;return t;};
const proven=new Set(["2"]);
for(const [s,g,F] of T){
 const n=BigInt(s),u=BigInt(g);let m=1n;
 for(const [q,e] of F){
  if(!proven.has(q)||!Number.isInteger(e)||e<1)throw Error("not proved");
  let p=BigInt(q);m*=p**BigInt(e);
  if(gcd(pow(u,(n-1n)/p,n)-1n,n)!==1n)throw Error("witness");
 }
 if(m!==n-1n||pow(u,n-1n,n)!==1n)throw Error("Lucas");proven.add(s);
}
if(BigInt(reject.length)!==opt-lo)throw Error("interval");
for(let i=0;i<reject.length;i++){
 const [s,f]=reject[i],n=BigInt(s);
 if(n!==lo+BigInt(i)||!f.every(x=>proven.has(x))||f.reduce((s,u)=>s*BigInt(u),1n)!==n)throw Error("factorization");
 let A=[1n];for(const q of f)A=A.concat(A.map(z=>z*BigInt(q)).filter(z=>z<=R));
 if(A.some(x=>n/x<=R))throw Error("has factors in square");
}
const F=[["16533308046","17394824655"],["10424440310","13092816634"],["12705512990","16493990936"],["11572287599","15960631465"],["11309159497","16986867672"],["16516891523","17258834099"],["13758627063","15665436797"],["15828294610","17875977587"],["9791031852","15560736583"]].map(a=>a.map(BigInt)),add=F.map(([a,b])=>a*b);
if(F.flat().some(x=>x<1n||x>R)||new Set([...base,...add]).size!==23||add.some(x=>x>opt)||!add.includes(opt))throw Error("physical witness");
for(let i=0;i<20;i++)for(let j=i+1;j<20;j++)if([...BW,...add.map(bit)].filter(w=>((w>>i)^(w>>j))&1).length<5)throw Error("remaining pair");

```
