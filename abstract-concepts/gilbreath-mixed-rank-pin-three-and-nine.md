# Three mixed site checks pin the Gilbreath peak rank; nine survive one erasure

**Finite exact certificate.** Same cutoff-2909, indexed mod-4 tape and two anchors; forced inner block ranks 968183–968209. The target is to force value 14957633 at rank 968185, not to determine the full tape, optimize folded width, or prove the infinite conjecture. One mixed site check is either an unindexed inclusion of one actual prime or an unindexed exclusion of one composite, certified by a divisor at that value. Only distinct checks are allowed.

| Maximum composite exclusions | Minimum total checks | Number of optimal banks |
|---:|---:|---:|
|0|12|24|
|1|7|4|
|2|4|1|
|3 or more|3|1|

The unique unrestricted optimum consists entirely of composite exclusions:
- 14957561 = 3307 × 4523;
- 14957581 = 3433 × 4357;
- 14957741 = 3167 × 4723.

These three exclusions and the following six positive inclusion checks form the **unique** optimum for one announced erasure: 14957573, 14957633, 14957653, 14957681, 14957729, 14957737. Two erasures are impossible with these check types; so is a single unannounced lie, even if all sites can be read. Indeed a rival and the true tape disagree on exactly two admissible checks, and a transcript can agree with one at each disagreed site. This also rules out adaptive reads with at most one read per site in the one-lie model.

## Why the budgets are exact

Start from the [forced block and mixed-check transport](https://github.com/eliottcassidy2000/math/blob/a12eb398f619442e332d17099b8124ed43c250ee/research/lagrange-gilbreath-factor-plus-prime-repair-peak-and-erasure.md), which rejected a *single* expensive assignment. Here union the three rival assignments at the target rank. An increasing path contradicts a composite check if it visits the corresponding composite. It contradicts a prime check if it skips the corresponding actual prime. At the same endpoint and rank, discard any contradiction set containing another: continuation only unions more contradictions, and constraints are monotone. The final 171 inclusion-minimal masks are therefore enough and are each realized by a rival.

A bank must meet each mask once when there is no erasure, twice with one erasure. For no erasure, branch over the allowed ways to add a missing hit on one unsatisfied mask. Every valid extension contains at least one branch choice. Prune only on the cost bound, the composite quota, and identical bank states. For one erasure, the twelve masks of size two already force the union of both members from each. Ten of those masks pair either 14957561 or 14957581 with one of 14957633, 14957653, 14957681, 14957729, 14957737. The other two pair 14957741 with either 14957573 or 14957633. This union has nine sites, and all 171 masks meet it twice. A size-two mask is also the obstruction to two erasures.

## Archive transfers

- The [Recamán inverse pair](https://github.com/eliottcassidy2000/math/blob/a06a1ef1d71f6e65adb282537e0871d59c3475c5/research/euclid-recaman-normalizer-one-pair-cube-seam.md) distinguishes marked recognition from generation. Here rank recognition collapses a union of three rival languages, without reconstructing any full gap sequence.
- The [weighted tournament subsequence deck](https://github.com/eliottcassidy2000/math/blob/a06a1ef1d71f6e65adb282537e0871d59c3475c5/05-knowledge/results/tournament_word_weighted_subsequence_exact_motif_threshold_20261211.md) filters increasing subsequences by a marked word. Here a prime check requires inclusion and a divisor check forbids inclusion; a rival is identified by the set of marks it contradicts.
- The [P3×Pn strip automaton](https://github.com/eliottcassidy2000/math/blob/a06a1ef1d71f6e65adb282537e0871d59c3475c5/04-computation/experiments/s91_f1_local_densities_20261110/bridges/b4_strip_automaton.py) replaces a global search with exact seam data. Here the coefficient of the tensor product is an antichain of masks: join is minimum-under-inclusion of a union and multiplication unions masks. The same finite transport works when the cost model changes.

## Self-contained replay for the frozen block

```js
console.log((()=>{
const input={"menus":[[14957519],[14957561,14957573,14957581,14957633],[14957573],[14957581,14957633,14957653,14957681],[14957633,14957653,14957681,14957729],[14957653,14957681,14957729,14957737],[14957681,14957729,14957737,14957741],[14957699,14957759,14957771],[14957729,14957737,14957741,14957801,14957809,14957821],[14957737,14957741,14957801,14957809,14957821,14957837],[14957741,14957801,14957809,14957821,14957837,14957849],[14957759,14957771,14957827,14957863],[14957801,14957809,14957821,14957837,14957849,14957893],[14957809,14957821,14957837,14957849,14957893,14957897],[14957827,14957863,14957947,14958007],[14957837,14957849,14957893,14957897,14958017],[14957863,14957947,14958007,14958019],[14957893,14957897,14958017,14958029],[14957897,14958017,14958029,14958037],[14957947,14958007,14958019,14958043],[14958017,14958029,14958037,14958049],[14958019,14958043,14958059],[14958029,14958037,14958049,14958061],[14958043,14958059,14958103,14958107],[14958059,14958103,14958107,14958127],[14958103,14958107,14958127,14958131],[14958133]],"C":[14957561,14957581,14957699,14957741,14957759,14957801,14957827,14957837,14958007,14958131],"pr":[14957519,14957573,14957633,14957653,14957681,14957729,14957737,14957771,14957809,14957821,14957849,14957863,14957893,14957897,14957947,14958017,14958019,14958029,14958037,14958043,14958049,14958059,14958061,14958103,14958107,14958127,14958133],"l":968183,"r":968185,"h":968209,"v":14957573};
const classes=(z)=>{
 const {menus,C,pr}=z, P=pr.slice(1,-1),sites=[...P,...C], k=P.length;
 const action=new Map(sites.map((x,i)=>[x,1n<<BigInt(i)])), Q=new Set(C);
 function add(L,m){if(L.some(x=>(m&x)===x))return;for(let j=L.length-1;j>=0;j--)if((L[j]&m)===m)L.splice(j,1);L.push(m);}
 let R=new Map([[menus[0][0],[0n]]]),peak=1,maxTotal=1;
 for(let t=1;t<menus.length;t++){
 const S=new Map();for(const y of menus[t]){
 const L=[];for(const [x,U]of R)if(x<y){
 let m=Q.has(y)?action.get(y):0n;
 for(const a of P)if(a>x&&a<y)m|=action.get(a);
 for(const u of U)add(L,u|m);
 }if(L.length)S.set(y,L);peak=Math.max(peak,L.length);
 }R=S;maxTotal=Math.max(maxTotal,[...R.values()].reduce((n,v)=>n+v.length,0));
 }
 return {P,C,sites,F:[...R.values()].flat(),peak,maxTotal,k};
};

input.menus[2]=[14957573,14957581,14957653];
const {F,sites,k}=classes(input);
function pop(m){let n=0;for(;m;m&=m-1n)n++;return n}
const bits=m=>sites.filter((_,i)=>(m>>BigInt(i))&1n);
function solve(q,limit=Infinity){
const min=Math.min(...F.map(pop));if(min<q)return {min,obstruction:bits(F.find(f=>pop(f)===min))};
let best=sites.length+1,ans=[],seen=new Set;
function dfs(m,c){
if(c>best||pop(m>>BigInt(k))>limit||seen.has(m))return;seen.add(m);
let active=null,nr=0,bestn=1e9;
for(const f of F){const r=q-pop(m&f);if(r<=0)continue;
const u=f&~m&(pop(m>>BigInt(k))===limit?(1n<<BigInt(k))-1n:~0n),n=pop(u);if(n<r)return;const nn=r===1?n:r===2?n*(n-1)/2:n*(n-1)*(n-2)/6;
if(nn<bestn){active=u;nr=r;bestn=nn;}}
if(active===null){if(c<best){ans=[];best=c}ans.push(m);return}
if(c+nr>best)return;
function extend(u,r,a){if(!r){dfs(m|a,c+nr);return}while(u){const b=u&-u;u^=b;extend(u,r-1,a|b);}}
extend(active,nr,0n);
}
dfs(0n,0);
return {best,min,seen:seen.size,n:ans.length,banks:ans.map(bits),type:[...new Set(ans.map(a=>pop(a>>BigInt(k))))]};
}
const ans=[0,1,2,3].map(i=>solve(1,i)), robust=solve(2), stop=solve(3);
const pairs=F.filter(f=>pop(f)===2), forced=pairs.reduce((a,b)=>a|b,0n);
if(F.length!==171||pairs.length!==12||pop(forced)!==9||
 F.some(f=>pop(f&forced)<2)||
 String(ans.map(x=>x.best))!=="12,7,4,3"||
 String(ans.map(x=>x.n))!=="24,4,1,1"||
 robust.best!==9||robust.n!==1||stop.min!==2)throw Error("certificate");
return {ans,robust,stop};
})());
```
