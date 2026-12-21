# Petersen slab: a parity proof, exact erasure banks, and the ten-coordinate lift

The data are a named coordinate atlas and one hidden gauge name; an optional extra bit globally complements the edge readings. This is not reconstruction of the named triangle register. [Hardy's triangle-only bound](https://github.com/eliottcassidy2000/math/blob/980d26bb18e8a399b020564ce33fa757066eff8e/research/hardy-five-cube-two-graph-gauge-and-reading-distance.md) and [Shannon's relative-gauge frame](https://github.com/eliottcassidy2000/math/blob/a04a0bdd8c8f0fe560151437249d77bbb8bb6a0f/research/shannon-petersen-regular-gauge-twelve-simplex-frames-rook-read-budget.md) address distinct measurements. [Littlewood](https://github.com/eliottcassidy2000/math/blob/d31a7ffde009ab8d22c1f99e822f5c9228f28ef8/research/littlewood-petersen-slab-hidden-coordinate-one-lie.md) showed that the six-coordinate edge questions are membership in pairs, each with three physical copies.

## Why eight fixed reads cannot tolerate a lie with unknown global sign

Represent a bank of eight reads by a multigraph on the six names. If d_i is the degree and m_ij the multiplicity, the ordinary distance is D_ij=d_i+d_j−2m_ij. Correcting one lie in the signed model requires 3≤D_ij≤5. Each edge query contributes eight separated pairs, so the sum of the distances is 64. The only even allowed distance is 4, and four excess units above 15·4 require cross-parity pairs. Because the sum of the six degrees is even, the degree-parity classes have sizes two and four.

Call the four-class A, with degree sum S. Every pair inside A has distance 4, so the internal degree of vertex i is d_i+S/2−6. Each i in A thus has cross degree x=6−S/2, and S=12−2x. The two-class has degree sum 4+2x and its internal edge has multiplicity x. Its four-x cross edges give the identity 4+2x=6x, so x=1 and the class degree sums are 10 and 6.

* If the four degrees are even, they are 2,2,2,4. The degree-four vertex needs an edge to both odd vertices (each degree is at least one, and any odd vertex of degree at least three forces an edge). If the odd degrees are 3,3, this contradicts its cross degree one. If they are 1,5, its distance to the degree-five vertex is at least 4+5−2=7.
* If the four degrees are odd, no two can be one (their distance would be at most two). They are 1,3,3,3, and the even degrees are 2,4 since each has the internal edge. The even degree-four vertex must use all three cross edges on the degree-three vertices. The degree-one vertex then meets degree two, giving distance one.

This proves the eight-read exclusion without examining any banks. Smaller banks could be extended to eight while retaining all distances of the signed code. The nine-read construction from Littlewood proves sharpness.

## One known erasure instead of one wrong response

Unsigned distance must be at least 2; signed distance must be in [2,q−2] for q reads. Unsigned q≤3 is ruled out by summing distances. At q=4 a zero-degree vertex forces all five other degrees ≥2, impossible. Otherwise there is a leaf and its neighbor must have degree ≥3. The sole possible degree sequence is (3,1,1,1,1,1), which cannot attach all five leaves to the hub. At five reads the only unsigned shapes, up to relabeling, are a star, two adjacent degree-three hubs each with two leaves, and a 5-cycle plus an isolated vertex. To see completeness, isolate a zero-degree vertex if one exists: the other degrees must all be two, and repeated edges are impossible. Otherwise all degree-one vertices attach to vertices of degree at least three. There can be two such vertices only with degrees (3,3,1,1,1,1), forcing the double star. With just one, degree three uses all its stubs on the three leaves and would force the two degree-two vertices to form a doubled edge. Degree four uses all its stubs on four leaves and leaves no neighbor for the remaining degree-two vertex. Degree five gives the star.

In the signed problem q=4 requires all 15 distances to be 2, but their sum is 32 rather than 30. At q=5 the distances are 2 or 3, so ten pairs must have odd distance (the sum is 40); two parity classes of six names yield at most nine cross pairs. Smaller banks could be extended to these lengths. A 6-cycle works. The complete multigraph enumeration below certifies four shapes at six reads: a 6-cycle, two disjoint triangles, a triangle with one leaf at each corner, and two triangles sharing one vertex plus an isolate. The labeled counts are 60, 10, 120, and 90. Multiplicities up to three are included in the enumeration.

## Why the next odd slab can read more than pairs

On the (2m−1)-cube slab choose m-subset representatives A,B of the two oppositions. When the hidden name i is outside a representative, complement it. For the pair sign (-1)^|A∩B|, this multiplies by (-1)^m per complement. For even m no name changes the sign at all; for odd m the name-dependent part is exactly membership in A△B. Thus every nonzero even subset of size <m can be tested: for a set of size 2d, split it into two d-sets and use a common (m−d)-subset of the complement to make A,B. A complementary query is equivalent to a known output inversion. With odd m and 2d<m the physical multiplicity is binom(2d,d)·binom(2m−2d,m−d)/4: each unordered pair of oppositions arises by swapping A,B or complementing both; complementing only one makes the symmetric difference larger than m. For m=3,d=1 this gives three; for m=5 the 2- and 4-subset queries have 35 and 30 copies. This is compatible with [Lagrange's triangle-distance reconstruction](https://github.com/eliottcassidy2000/math/blob/de31df06ae58227a48ac70156fa6807b9976adef/research/lagrange-hypersimplex-triangle-bias-reconstructs-folded-distance.md): gauges affect edge readings even though they leave every triangle product unchanged. Unknown measuring-device reversal is not a geometric reversing permutation.

At m=5, one erasure again takes exactly 5 unsigned or 6 signed fixed reads, despite the ten instead of six names. Indeed a distance-two binary q-code has size at most 2^(q−1) by pairing words differing in the last bit. There are ten or twenty codewords to distinguish. For upper bounds, the unsigned codewords as bit integers are (0,3,5,6,9,10,17,20,24,30); the signed bank uses (63,60,5,6,9,10,17,20,24,30) and their complements. Each labeled column has even weight, either two or four in the unsigned bank and two, four, or six in the signed bank. A weight-six column is read by querying its complement and inverting the answer. The unsigned words are distinct all-even words, as are the signed words including complements. Hence distance at least two. No single physical edge is reused.

## Transfer and replay

The [half-rail parity split](https://github.com/eliottcassidy2000/math/blob/5da4cc3a7bd465232cb4996ccaf4b751e2d5767b/05-knowledge/results/absolute_dyadic_completion_moore_half_rails_20261209.md) suggests exposing the parity classes before searching. The [Goldbach divisor board](https://github.com/eliottcassidy2000/math/blob/f21c05b3360aedb5b9ca8a42c7187a606cee3a7c/05-knowledge/results/residue_290_transport_20261102/README.md) is a separate example of rows with restrictions at the level of the individual pair. The [Gilbreath wrong-physical-read bank](https://github.com/eliottcassidy2000/math/blob/9dc4282355bae20321d38f4490eb52a6f85af36a/research/shannon-gilbreath-cap-three-one-wrong-physical-read.md) shares the requirement to distinguish legitimate new copies from rereading. These are finite exact budgets, not progress on Gilbreath's height bound.

```js
let E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push((1<<i)|(1<<j));
const pc=x=>{let n=0;while(x){n++;x&=x-1;}return n;};
let maps=[];function perms(a,b){if(!b.length){maps.push(E.map(x=>E.indexOf(a.reduce((s,y,i)=>s+((x>>i&1)<<y),0))));return;}for(let x of b)perms([...a,x],b.filter(y=>y!==x));}perms([],[0,1,2,3,4,5]);
let ds=E.map(x=>E.map(y=>+(pc(x&y)===1)));
for(let [q,s,expected] of [[5,0,'6,72,90'],[6,1,'10,60,90,120']]){
 let D=new Uint8Array(15),M=new Uint8Array(15),V=[],R=new Map();
 function g(k){if(V.length===q){if(!D.every(d=>d>=2&&(!s||d<=q-2)))return;let key=maps.map(t=>V.map(j=>t[j]).sort((a,b)=>a-b).join()).sort()[0];R.set(key,(R.get(key)??0)+1);return;}
 for(let j=k;j<15;j++)if(M[j]<3){M[j]++;V.push(j);for(let t=0;t<15;t++)D[t]+=ds[j][t];g(j);for(let t=0;t<15;t++)D[t]-=ds[j][t];V.pop();M[j]--;}}
 g(0);if([...R.values()].sort((a,b)=>a-b).join()!==expected)throw Error('census');
}
for(const [q,u] of [[5,[0,3,5,6,9,10,17,20,24,30]],[6,[63,60,5,6,9,10,17,20,24,30]]]){
 for(let j=0;j<q;j++)if(![2,4,6,8].includes(u.filter(x=>x>>j&1).length))throw Error('column');
 const w=q===5?u:[...u,...u.map(x=>x^63)];if(new Set(w).size!==w.length||w.some(x=>pc(x)%2))throw Error('code');
}
```
