# Three hidden losses: the unique genuine-recourse bank and its sharp read caps

Fix the same four shift-15 CRT completions with at most four odd-prime bucket losses. Compare reports that may omit up to three actual losses but never falsely claim a loss, with reports that may flip up to three flags in either direction. No label can be queried twice.

The [three-error storage cutoff](https://github.com/eliottcassidy2000/math/blob/9688e12c968d256ca12b07fc14d8dfade411be0a/research/gilbreath-shift-fifteen-three-false-flags-end-recourse.md) is still **563** under the easier one-sided model. At that storage there are exactly **three** normalized variable-site count profiles that tolerate three hidden losses. Two protect a preselected class and need no reads. The third genuinely needs recourse: no single class always survives. It tolerates both error models, with these exact read minima and sharp smallest largest queried prime:
    
| At the genuine-recourse profile only | Adaptive | Fixed | Prime cap at optimum |
|---|---:|---:|---:|
| Three missed losses only | 4 | 4 | 127 |
| Three arbitrary wrong flags | 7 | 7 | 179 |

These are certificate budgets for four pinned progressions. They make no endpoint primality claim.

## The general collapse to singleton reports

Let r≥2 be the actual loss bound and allow r−1 false negatives. Let each class be killed by containing any of its listed failure supports. It is enough to test the **empty report and reports naming just one loss**. Indeed, if an ambiguous full report S is nonempty, retain any one p of S and use the same adversarial true loss sets. Each has size at most r and contains p, so reporting just p hides at most r−1 losses. The empty report can kill all classes exactly when each class has some support of size at most r−1. For a singleton p, classes with any short support can always append p. A class without short supports can fail on that singleton report exactly when some size-r support contains p. Thus, among classes with no short support, intersect the unions of their size-r supports; the bank works iff that collection of classes is nonempty and its intersection is empty.

The replay uses this exact test. At constant sites, a support of size at most four would kill every class, so the required reserve there is forced. At a variable site, the union of its base supports plus its guards must have size at least five, and it never helps to count guards past the first number protecting all classes there. There are no double guards connecting two variable sites. Only the ten reserve primes through 170 can count twice at all. Subtracting ten from total necessary incidences filters every count profile of size at most 563. Three remain and all saturate the bound. The only one where every class can fail has variable counts (2,0,2,2,3,4,4,4,4,2) in the established order.

## Why the reads and prime caps are sharp

The genuine-recourse profile has just three dangerous four-loss worlds, with class-kill masks 5,14,12 (four classes indexed from zero). Only the first two are conflicting: either of their masks alone is safe, and mask 12 is compatible with both. The first two supports A and B are disjoint. A is two base labels 5,17 and the two guards at site 161; B is base label 3 and the three guards at site 64.

For three false negatives, at most three reads from each support on an all-zero transcript keep both worlds possible; four reads from all of A or all of B suffice. Use A: the two smallest possible distinct reserve labels are 113 and 127, and the verified double-hit assignment realizes both at 161. A plan with cap below 127 cannot read all of A or all of B. With three arbitrary errors, seven of their eight distinguishing labels are necessary and sufficient: on at most six such reads the adversary can balance discrepancies between the two worlds, regardless of feedback. Any bank for seven needs at least two guards from B. No prime through 170 can be spared as a singleton, and no double hit reaches 64, so those guards force cap at least 179. Giving site 64 the guards 173,179,181 and using the entire A plus 3,173,179 attains 179. Any third-world outcome remains compatible with a safe class for the selected side.

```js
const starts=["276717310961387024036924669692583592489540343","115744111070402560080508270757486291531965543","180114633706432652547716264530048736325885553","105444218720505187697860336410884988326952133"],E=[0,15,32,54,77,92,125,140,155,170],X=Array.from({length:169},(_,j)=>j+1).filter(x=>!E.includes(x));
const prime=p=>p>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,k)=>k+2).every(d=>p%d);
const P=Array.from({length:107},(_,i)=>i+3).filter(prime),Q=Array.from({length:60},(_,i)=>i+110).filter(prime);
const D=starts.map(y=>X.map(x=>P.filter(p=>(BigInt(y)+2n*BigInt(x))%BigInt(p)===0n).length));
const d=X.map((x,i)=>Math.min(...D.map(row=>row[i])));
if([1,2,3,4,5].map(i=>d.filter(x=>x===i).length).join()!=='112,36,9,2,2')throw Error('bad minimum');
const legal=(p,x)=>E.every(y=>(x-y)%p);

const raw=X.map((x,i)=>[x,starts.map(y=>P.filter(p=>(BigInt(y)+2n*BigInt(x))%BigInt(p)===0n))]);
const W=raw.filter(([x,V])=>V.some(S=>S.join()!==V[0].join()));
for(const p of Q)for(const [x] of W)for(const [y] of W)if(x<y&&y-x===p&&legal(p,x))throw Error('shared variable label');
const lo=W.map(([x,V])=>Math.max(0,5-new Set(V.flat()).size));
const hi=W.map(([x,V])=>Math.max(0,5-Math.min(...V.map(S=>S.length))));
const stock=(a,lbl=(j,k)=>10000+100*j+k)=>Array.from({length:4},(_,i)=>W.map(([x,V],j)=>V[i].concat(Array.from({length:a[j]},(_,k)=>lbl(j,k))).sort((x,y)=>x-y)).filter(S=>S.length<=4));
function usable(S){
 const H=S.filter(A=>A.every(T=>T.length===4));
 return H.length>0&&[...new Set(H[0].flat())].every(p=>H.some(A=>!A.flat().includes(p)));
}
const need=X.map((x,i)=>W.some(([y])=>x===y)?0:Math.max(0,5-d[i]));
const base=need.reduce((a,b)=>a+b,0), good=[];
function search(a,n){if(base+n-Q.length>563)return;
 const j=a.length;if(j===W.length){if(usable(stock(a)))good.push(a);return;}
 for(let k=lo[j];k<=hi[j];k++)search([...a,k],n+k);
}
search([],0);
if(good.length!==3||good.some(a=>base+a.reduce((x,y)=>x+y,0)-Q.length!==563))throw Error('storage cutoff');
const g=good.filter(a=>stock(a).every(A=>A.length));
if(g.length!==1||g[0].join()!=='2,0,2,2,3,4,4,4,4,2')throw Error('genuine recourse');
const a=g[0];
const pairs=[[113,48,161],[127,34,161],[167,1,168],[163,1,164],[157,1,158],[151,2,153],[149,2,151],[137,2,139],[139,3,142],[131,3,134]];
const B=pairs.map(([p,x,y])=>{
 if(y-x!==p||!legal(p,x)||!Q.includes(p))throw Error('double');
 return [p,x];
});
if(new Set(B.map(x=>x[0])).size!==Q.length)throw Error('bank labels');
for(let i=0;i<W.length;i++)need[X.indexOf(W[i][0])]=a[i];
for(const [p,x,y] of pairs){need[X.indexOf(x)]--;need[X.indexOf(y)]--;}
for(const p of [173,179,181]){B.push([p,64]);need[X.indexOf(64)]--;}
let q=181;
for(let i=0;i<X.length;i++){
 if(need[i]<0)throw Error('negative demand');
 while(need[i]-- >0){while(!prime(++q)){}B.push([q,X[i]]);}
}
const ins=x=>B.filter(([p,y])=>(x-y)%p===0).map(([p])=>p);
const S=stock(a,(j,k)=>ins(W[j][0])[k]);
const C=[...new Set(S.flat().map(A=>A.join()))];
const F=C.map(x=>S.reduce((z,A,i)=>z|(A.some(T=>T.join()===x)?1<<i:0),0));
if(B.length!==563||q!==4337||C.join('/')!=='5,17,113,127/3,173,179,181/3,41,883,887'||F.join()!=='5,14,12')throw Error('read bank');
if(Q.filter(p=>legal(p,161)&&X.includes(161-p)).slice(0,2).join()!=='113,127')throw Error('prime cap');
```
