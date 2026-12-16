# Shift 15: 1,046 cap-109 classes reached by residue exchanges

Start with the [ten documented cap-109 classes](https://github.com/eliottcassidy2000/math/blob/fc7821651bf97b6a16922106d5053ba59e2fd21f/research/heraclitus_gilbreath_shift15_ten_class_reserve_crossover.md). A vertex is one allowed residue at each odd prime through 109, clearing all 161 unmarked interior half-offsets while protecting the ten marked endpoints. An edge of length d changes exactly d prime choices at once.

| Maximum move | Reached vertices | Reached component sizes | Edges by exact length 1, 2, 3 |
|---|---:|---|---|
| Two choices | 948 | 935, 6, 4, 2, 1 | 0, 4486, — |
| Three choices | 1046 | 1031, 6, 4, 3, 2 | 0, 4919, 10644 |

Each reached class has at least one uniquely supplied site at every prime, since changing a redundant prime to a different legal residue would give a one-choice edge. Every prime here has at least two legal residues. Triple edits add 98 classes without merging any components. Among the five reached radius-three components the direct distances are
```
0 23 16 20 24
23 0 24 25 22
16 24 0 18 22
20 25 18 0 23
24 22 22 23 0
```
The least nonnegative representative within this family is 689782995566343586083337521159944835531793. This is neither a census of all sharp classes nor a claim about longer walks through unvisited covers.

For a set of edited primes, freeze all other residues. The uncovered positions are exactly those whose full supplier sets lie in the edit set. At each such site branch on which edited prime supplies it; after full coverage, fill any unused edited coordinate with any different legal residue. Every admissible change follows at least one branch, so exact closure counts only and all reachable vertices.

## Endpoint screen

Screened indices 0 through 99,999 in each of the 948 radius-two classes, with common modulus 279734996817854936178276161872067809674997230. After sieving through 10,000 and then applying strong base-two rejection successively at the ten endpoints, counts are 142998, 20790, 3025, 481, 66, 7, 0, 0, 0, 0, 0. Zero survives, an exact finite rejection. The additional 98 radius-three classes are not included in this screen. No ten-prime packet or Gilbreath proof is asserted.

## JavaScript replay

```js
const S=["74715654815580027375769095709218986909446513","105444218720505187697860336410884988326952133","180114633706432652547716264530048736325885553","276717310961387024036924669692583592489540343","115744111070402560080508270757486291531965543","12724429213776792441006990903968853504497989","111997613799998311847839283966516111006411179","180444671054195567915228830621119777839308189","80206504830072435444826675173419697824832919","20340123654558979846650894076738519887565453"];
const walk=(()=>{
const E=[0,15,32,54,77,92,125,140,155,170],P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109],X=Array.from({length:169},(_,i)=>i+1).filter(x=>!E.includes(x)),q=P.length;
const L=P.map(p=>Array.from({length:p},(_,r)=>E.every(e=>e%p!==r)));
function crt(a){let s=1n,m=2n;for(const [i,v]of P.entries()){let p=BigInt(v),r=BigInt(a[i]*2);while((s+r)%p)s+=m;m*=p}return s.toString()}
function from(s){return P.map(p=>Number((-BigInt(s)*BigInt((p+1)/2)%BigInt(p)+BigInt(p))%BigInt(p)))}
function walk(D){
 const W=S.map(from),seq=new Map(W.map((a,i)=>[a.join(),i])),ed=new Set();
 for(let s=0;s<W.length;s++){
 const a=W[s],u=X.map(x=>P.reduce((m,p,i)=>x%p===a[i]?m|1<<i:m,0));
 if(u.some(b=>!b)||a.some((r,i)=>!L[i][r]))throw Error("base cover");
 function check(keys){
  const mask=keys.reduce((m,i)=>m|1<<i,0),U=X.filter((x,i)=>(u[i]&mask)===u[i]),z=keys.map(()=>-1);
  function emit(){
    const b=a.slice();for(const [i,k] of keys.entries())b[k]=z[i];
    const key=b.join();if(!seq.has(key)){seq.set(key,W.length);W.push(b);}
    const j=seq.get(key);ed.add([Math.min(j,s),Math.max(j,s),keys.length].join(":"));
  }
  function free(j){if(j===keys.length){emit();return}if(z[j]>=0){free(j+1);return}const i=keys[j];for(let r=0;r<P[i];r++)if(r!==a[i]&&L[i][r]){z[j]=r;free(j+1)}z[j]=-1;}
  function go(){
   let pool=null;
   for(const x of U){
    if(keys.some((k,j)=>z[j]===x%P[k]))continue;
    const opts=[];for(const [j,k] of keys.entries()){const r=x%P[k];if(z[j]===-1&&r!==a[k]&&L[k][r])opts.push([j,r]);}
    if(!opts.length)return;
    if(!pool||opts.length<pool.length){pool=opts;if(pool.length===1)break;}
   }
   if(pool){for(const [j,r] of pool){z[j]=r;go();z[j]=-1;}}
   else free(0);
  }
  go();
 }
 for(let i=0;i<q;i++){check([i]);if(D<2)continue;for(let j=i+1;j<q;j++){check([i,j]);if(D<3)continue;for(let k=j+1;k<q;k++)check([i,j,k]);}}
 }
 return {starts:W.map(crt),edges:[...ed].sort(),rows:W};
}
return walk;
})();
const a2=walk(2),a3=walk(3);
function hist(a){return [a.starts.length,...[1,2,3].map(d=>a.edges.filter(e=>e.endsWith(":"+d)).length)];}
if(hist(a2).join()!=="948,0,4486,0"||hist(a3).join()!=="1046,0,4919,10644")throw Error("exchange graph");
const screen=((S)=>{
const A=[0,30,64,108,154,184,250,280,310,340],M=279734996817854936178276161872067809674997230n,L=100000;
const pp=[];for(let p=2;p<=10000;p++)if(pp.every(q=>q*q>p||p%q)){pp.push(p);}
function inv(a,b){let x=1,y=0,t=b;while(t){let d=Math.floor(a/t);[a,t]=[t,a-d*t];[x,y]=[y,x-d*y];}return (x%b+b)%b;}
const pre=pp.filter(p=>p>109).map(p=>[p,inv(Number(M%BigInt(p)),p)]);
function m(n){let d=n-1n,t=0;while(!(d&1n)){d>>=1n;t++;}let a=2n,x=1n;for(;d;d>>=1n,a=a*a%n)if(d&1n)x=x*a%n;if(x===1n||x===n-1n)return true;for(let i=1;i<t;i++){x=x*x%n;if(x===n-1n)return true;}return false;}
let hist=Array(11).fill(0),c=[];
for(const s of S){let n=BigInt(s),T=new Uint8Array(L);
 for(const [p,g] of pre){let o=Number(n%BigInt(p));const rs=new Set(A.map(x=>((p-(o+x)%p)*g)%p));for(const r of rs)for(let k=r;k<L;k+=p)T[k]=1;}
 for(let j=0;j<L;j++)if(!T[j]){const z=n+M*BigInt(j);hist[0]++;let i=0;while(i<10&&m(z+BigInt(A[i]))){hist[++i]++;}if(i===10)c.push([s,j,String(z)]);}
}
return {hist,c,L};
})(a2.starts);
if(screen.hist.join()!=="142998,20790,3025,481,66,7,0,0,0,0,0"||screen.c.length)throw Error("prime screen");
```
