# A203069 prime-query blindness at fourth order

[Ramanujan's third-order expansion](https://github.com/eliottcassidy2000/math/blob/847a7d68f4891368e42f3d7f8a8a7eea814aca96/05-knowledge/results/ramanujan_a203069_prime_query_blind_spot_20261213.md) counts the primes that A203069 never tests by recording nearby pairs and triples. The next term has a clean sign: **exactly four admissible ordered gap triples contribute to the fourth-order hidden-prime count, each with coefficient +1**.

Let H(Y) be the number of unqueried odd primes up to Y, and U(Y) the number of unqueried odd sums from 3 through Y. Let a tuple count use first prime at most Y, with specified successive gaps; it does not require consecutiveness in the full list of primes. In Ramanujan's notation P is a prime-pair count, T a triple count, and write Q for a quadruple count. The expansions with remainder O(Y/log⁵Y) are:
```
H(Y) = P6 - T(2,4) - T(4,2) - T(6,6)
       + Q(4,2,6) + Q(6,2,4) + Q(6,4,2) + Q(6,6,6).

U(Y) = π(Y) - P4 - P6 + T(4,2) + T(6,4) + T(6,6)
       - Q(2,4,6) - Q(2,4,8) - Q(4,2,6) - Q(6,4,2)
       - Q(6,6,4) - Q(6,6,6).
```
In particular (6,2,4) reappears in H but cancels in U. All statements are upper-sieve-controlled identities with remainders; no infinitude of prime tuples is assumed.

## Why the extension works

Use the [width-eight certificate](https://github.com/eliottcassidy2000/math/blob/d8dd131d0782519de8222ce4be5daaf051701f2d/05-knowledge/results/a203069-sharp-window-and-isolated-prime-displacements.md) and partition the primes into clusters of consecutive gaps at most 128, as in Ramanujan's proof. To see why the separation is generous, at step n the first available number of its parity is at most n. The previous output is at most n+7, and every unused candidate is at least n−8. Thus inside a long blocker-free window the first query lies between 2n−17 and 2n+7 and is accepted. Sixteen consecutive steps that simply take the least available number of the required parity restore the natural frontier: at the beginning of such a run, all used numbers are within eight places of the frontier, so eight least choices of each parity fill the deficit and consume the remaining natural places. A 128-wide gap between blockers supplies ample room, including the displacement margins.

For a finite blocker set A, replay from the natural frontier just before its first blocker and count F(A)=(H(A),U(A)), relative to an all-composite feed with no missing sums. If A splits at a gap greater than 128, contributions add. For the finite sets of size at most four used here, the replay also checks this reset directly: after max(A)/2+32 the state is natural and the greatest tested sum is still below max(A)+128. For any finite subset S define the Boolean-subset coefficient c(S)=Σ_{D⊆S}(−1)^(|S|−|D|)F(D). This vanishes for a subset split into independent clusters, and F(A)=Σ_{S⊆A}c(S). Thus no possibly nonzero four-point coefficient is missed by looping over successive gaps 2,4,...,128. Compute it by subtracting four triple profiles, adding six pair profiles, and subtracting four singleton profiles. Of the 17 nonzero coefficient vectors, only seven are admissible, because an inadmissible quadruple covers all residue classes modulo 3 (the other possible small prime obstructions are excluded by parity or by cardinality). Each inadmissible shape contributes O(1) prime tuples.

Clusters of at least five contribute O(Y/log⁵Y): each of their primes lies in a consecutive five-tuple of diameter at most 512; there are finitely many possible tuples of offsets. The [Selberg upper-bound sieve](https://www.numdam.org/article/JTNB_2006__18_1_147_0.pdf#page=5) bounds each admissible five-tuple count by O(Y/log⁵Y), and inadmissible types contribute O(1). The possible missing/tested sums in such clusters are O(1) per prime by the width bound and separation. Each prime also lies in only O(1) instances of the fixed motifs counted here, so dropping these instances consumes the same remainder. Small clusters crossing the endpoint affect O(1) terms, and large endpoint clusters are charged to the same five-tuple bound. The argument extends to every fixed expansion order by computing one more layer of subset coefficients and using the next sieve bound.

## Exact replay

Coordinate zero in the program is the first blocker; all coordinates are even relative shifts of actual odd sums. The arrays store tested sums, used outputs, and blockers separately.
```js
function p(A) {const max=A.at(-1),end=(max>>1)+32;
 const used=new Uint8Array(end+64),seen=new Uint8Array(2*end+64),blocked=new Uint8Array(max+1);
 A.forEach(x=>blocked[x]=1); let x=-1,peak=0,maxY=0;const low=[0,1];
 for(let i=0;i<=end;i++)for(let y=low[i&1];; y+=2)if(!used[y]){
  const s=x+y+1; seen[s]=1;peak=Math.max(peak,s);
  if(!blocked[s]){used[y]=1;x=y;maxY=Math.max(maxY,y);while(used[low[i&1]])low[i&1]+=2;break;}
 }
 if(x!==end||maxY>end||peak>=max+128)throw Error('reset '+A);
 let H=0,U=0;for(const a of A)H+=!seen[a];for(let j=0;j<=2*end;j+=2)U+=!seen[j];return [H,U];}
const tri=[],pairs=[];for(let a=2;a<=384;a+=2){pairs[a]=p([0,a]);tri[a]=[];}
function t(a,b){return tri[a][b]??=(p([0,a,a+b]));}
const out=[];for(let a=2;a<=128;a+=2)for(let b=2;b<=128;b+=2)for(let c=2;c<=128;c+=2){
 const A=[0,a,a+b,a+b+c];
 const [h,u]=p(A),T=[t(a,b),t(a,b+c),t(a+b,c),t(b,c)],P=[a,b,c,a+b,b+c,a+b+c].map(a=>pairs[a]);
 const H=h-T.reduce((s,x)=>s+x[0],0)+P.reduce((s,x)=>s+x[0],0);
 const U=u-T.reduce((s,x)=>s+x[1],0)+P.reduce((s,x)=>s+x[1],0)-4;
 if(H||U)out.push([a,b,c,H,U,[3,5].every(j=>new Set(A.map(x=>x%j)).size<j)]);
}
const expected=[[2,4,6,0,-1,true],[2,4,8,0,-1,true],[4,2,6,1,-1,true],
 [6,2,4,1,0,true],[6,4,2,1,-1,true],[6,6,4,0,-1,true],[6,6,6,1,-1,true]];
if(out.length!==17||JSON.stringify(out.filter(row=>row[5]))!==JSON.stringify(expected))
 throw Error(JSON.stringify(out));
```
