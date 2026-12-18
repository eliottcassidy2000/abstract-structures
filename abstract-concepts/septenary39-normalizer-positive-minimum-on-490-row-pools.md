# First nonnegative odd scales on the four 490-row Fano pools under order-21 symmetry

The [490-row signed-lift result](https://github.com/eliottcassidy2000/math/blob/2ff422cb0821c785f43674a54d5d931ec54de27b/research/septenary39-minimum-eight-lift-pool-odd-scale-490.md) identifies four smallest unions of minimum invariant lifts permitting signed scale one. What if the coefficients are nonnegative and the permutation multiset is invariant under the fixed order-21 Singer normalizer? The first positive odd scales are **69, 69, 55, 55**, respectively for the four source masks 17, 34, 80, 96. Repetitions are allowed. This is separate from the [unrestricted-support normalizer result](https://github.com/eliottcassidy2000/math/blob/5a24d6c29418f50290fbbcd25c100048c235313e/research/septenary39-singer-normalizer-all-scales-from-three.md): with a free choice of support, all scales from 3 work. An asymmetric lift on the four pools has not been excluded at the smaller scales.

## Finite positive test

Use the marked normalizer action. There are 61 cell orbits, 254 permutation orbits, and just 30 permissible permutation orbits in each of the four pools. The exact nonnegative problem is to sum their incidence columns to the scaled target. The coordinatewise upper bound on a variable is the minimum demand divided by a nonzero entry of its column, rounded down. Every bound in this search is smaller than 1009.

Eliminate modulo the prime 1009. This leaves five free variables on masks 17 and 34, and six on masks 80 and 96. Given the free variables within their exact upper bounds, each pivot has at most one possible integer value within its own interval. To prune, for each pivot equation and each remaining suffix of free variables compute the reachable residues of that pivot's allowable values plus all suffix contributions. A branch missing even one such set is impossible. At complete assignments test all integer equations. This is exhaustive because a true nonnegative integer solution passes all congruence filters, and acceptance uses exact integer equality. The four accepted certificates were separately expanded and checked in all 1,225 cells, with row totals 2691, 2691, 2145, 2145.

Mask 17, scale 69: 1234567:14, 1237465:5, 1237546:8, 1237564:2, 1254367:3, 1256437:10, 1257634:7, 1267354:9, 1327654:9, 1345267:1, 1367452:9, 1425736:2, 1452367:15, 1475623:6, 1523674:9, 1645723:4, 1725634:9, 2143576:12, 2153647:3, 2175634:11, 2415367:1, 2431576:18, 2574631:6, 2614735:9, 3215647:3, 3756124:8.

Mask 34, scale 69: 1234567:14, 1235764:6, 1236574:4, 1237564:1, 1254367:3, 1256437:10, 1257634:7, 1267354:9, 1273456:5, 1327654:9, 1345267:2, 1367452:9, 1375264:8, 1425673:2, 1452367:15, 1725634:9, 1745236:9, 2143576:12, 2145637:9, 2431576:18, 2475631:1, 2516374:11, 2574631:6, 2651734:3, 3215647:3, 3756124:8.

Mask 80, scale 55: 1234567:6, 1234657:5, 1237564:6, 1256437:5, 1257634:4, 1267354:8, 1345267:4, 1347562:14, 1367452:13, 1425736:5, 1425763:5, 1452367:11, 1475236:2, 1523674:3, 1725634:17, 2135647:7, 2135674:4, 2136547:1, 2143576:11, 2175634:4, 2431576:9, 2574631:4, 3215647:8, 3756124:11.

Mask 96, scale 55: 1234567:6, 1234657:5, 1237564:6, 1256437:5, 1257634:4, 1327654:8, 1345267:4, 1347256:14, 1367452:13, 1425673:5, 1425763:5, 1452367:11, 1475236:2, 1725634:17, 1745236:3, 2135647:7, 2135674:3, 2136547:2, 2143576:11, 2431576:9, 2516374:4, 2574631:4, 3215647:8, 3756124:11.

## Signed quotient cross-check

Averaging over this group takes a signed lift of D to one of 21D on the same support; 64D−3·21D=D, and 64D is available by eight copies of a minimum lift. So the normalizer quotient is exact for signed feasibility. Its rational rank is at most 25: the inclusion-block characters of the identity, fourteen elements of order 3 and six of order 7 are (1,6,14,14), (1,0,−1,2) and (1,−1,0,0). The sum of their squared norms, with multiplicities, divided by 21 gives 25. The source and target actions have the same block characters. A 512-bit two-adic test is more than enough for the exact signed quotient by Hadamard: columns have norm at most 21√35, with only 61 coordinates. Rechecking all source pools through size 490 gives the same four passes. On masks 17,34 the normalizer rank is 25 with all pivots odd; on 80,96 it is 24 with some even pivots but none divisible by 4 in Smith form.

## Archive transfers

- [Toeplitz square-peg positive scale](https://github.com/eliottcassidy2000/math/blob/fccea120f69b53b73a09312bef3b03ca25f3cddb/07-reflections/lrc14-toeplitz-square-peg-carrier-codex-s229.md): nondegeneracy cannot be dropped after a quotient; here the integral signed test does not substitute for nonnegative orbit counts.
- [Euler residual discriminant](https://github.com/eliottcassidy2000/math/blob/34fb07e4f54225047ebbc80972cfeb779e46c8c8/01-canon/theorems/THM-3820-universal-euler-mod-seven-residual-quadratic-discriminant.md): the archived low-degree residual isolates its collision coordinate. Here eliminate the orbit equations before enumerating the five or six remaining independent coordinates.
- [Toothpick extension grammar](https://github.com/eliottcassidy2000/math/blob/9fef90553e5c648af46adb87480d226adc2f9b4b/05-knowledge/results/toothpick_grammar_creators_20261116/GRAMMAR.md): curry the state and operator separately. Use the fixed orbit matrix as the operator and change the demand scale and coordinate bounds without rebuilding it.

## Replay

Use the minimum-lift census setup, then the order-seven signed-lift replay through the sorted list L (before its search). Append:

```js

const compose=(u,w)=>w.map(j=>u[j-1]);
const powers=[g];while(powers.length<7)powers.push(compose(g,powers.at(-1)));
const norm=GA.filter(([hInv])=>{const h=V.map(i=>hInv.indexOf(i)+1);const c=compose(h,compose(g,hInv)).join();return powers.some(u=>u.join()===c);});
const rowRep=[],SEEN=new Set();
for(let i=0;i<1225;i++)if(!SEEN.has(i)){rowRep.push(i);for(const a of norm)SEEN.add(cact(i,a));}
const RE=new Map(rowRep.map((j,i)=>[j,i]));const seen=new Set(),B=[];
for(const P of perms)if(!seen.has(P.join())){
 const orbit=[...new Map(norm.map(a=>{const q=act(P,a);return[q.join(),q];})).values()];
 orbit.forEach(q=>seen.add(q.join()));
 const col=Array(rowRep.length).fill(0);for(const q of orbit)for(const j of cells(q))if(RE.has(j))col[RE.get(j)]++;
 B.push({key:P.join(""),P,orbit,col});
}
const TT=rowRep.map(j=>desired[j]),XX=B.map(x=>[x.orbit.length,x.col]);

function bound(U,d){
const p=1009,n=U.length,A=TT.map((y,i)=>U.map(j=>XX[j][1][i]).concat(d*y));
const cap=U.map(j=>TT.reduce((m,y,i)=>XX[j][1][i]?Math.min(m,Math.floor(d*y/XX[j][1][i])):m,500));
const mod=x=>(x%p+p)%p, iv=x=>{let y=1;while(x*y%p!==1)y++;return y;};
const piv=[],free=[];let r=0;
for(const j of cap.map((_,i)=>i).sort((i,j)=>cap[j]-cap[i])){
const e=A.findIndex((b,k)=>k>=r&&b[j]);if(e<0){free.push(j);continue;}
[A[r],A[e]]=[A[e],A[r]];const y=iv(A[r][j]);A[r]=A[r].map(x=>x*y%p);
for(let i=0;i<A.length;i++)if(i!==r&&A[i][j]){const t=A[i][j];A[i]=A[i].map((x,k)=>mod(x-t*A[r][k]));}
piv.push(j);r++;
}
if(A.slice(r).some(b=>b[n]))return {nodes:0,sol:null};
free.sort((a,b)=>cap[b]-cap[a]);const F=free.length;
const M=(1n<<BigInt(p))-1n, bit=Array.from({length:p},(_,x)=>1n<<BigInt(x));
const ok=Array.from({length:F+1},()=>Array(r).fill(0n));
for(let i=0;i<r;i++)ok[F][i]=(1n<<BigInt(cap[piv[i]]+1))-1n;
for(let k=F-1;k>=0;k--)for(let i=0;i<r;i++){
 const y=ok[k+1][i],a=A[i][free[k]];let s=0n;
 for(let h=0;h<=cap[free[k]];h++){const j=BigInt(a*h%p);s|=((y<<j)|(y>>BigInt(p-Number(j))))&M;}
 ok[k][i]=s;
}
const x=Array(n).fill(0), v=A.slice(0,r).map(b=>b[n]);let nodes=0;
function f(k){
 nodes++;
 for(let i=0;i<r;i++)if(!(ok[k][i]&bit[mod(v[i])]))return null;
 if(k===F){for(let i=0;i<r;i++)x[piv[i]]=mod(v[i]);if(TT.every((a,i)=>d*a===U.reduce((s,u,k)=>s+x[k]*XX[u][1][i],0)))return x.map((h,k)=>[B[U[k]].key,h]).filter(q=>q[1]);return null;}
 const j=free[k],sv=v.slice();
 for(let h=0;h<=cap[j];h++){x[j]=h;const w=f(k+1);if(w)return w;for(let i=0;i<r;i++)v[i]-=A[i][j];}
 for(let i=0;i<r;i++)v[i]=sv[i];return null;
}
const sol=f(0);return {nodes,sol,r,F};
}
const rows=[];
for(const a of L.filter(a=>[17,34,80,96].includes(a.mask))){
const S=new Set(a.U),U=B.map((_,i)=>i).filter(i=>S.has(orbit7[lookup.get(B[i].P.join(""))]));for(let d=1;d<=69;d+=2){const t=bound(U,d);rows.push([a.mask,d,t]);if(t.sol)break;}
}
if(rows.filter(x=>x[2].sol).map(x=>x[0]+':'+x[1]).join()!=='17:69,34:69,80:55,96:55')throw Error('odd threshold');
console.log(rows.filter(x=>x[2].sol));
```
