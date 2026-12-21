# Shifted tournament twin marks: exact heights, fewer pooled comparisons, and a leading-wall test

**Proved local decoder and finite conditional certificates.** Neither the height caps nor an infinite Gilbreath assertion is proved.

Write U(2p)=A000568(2p)/2^p. The [four ordinary bits](https://github.com/eliottcassidy2000/abstract-structures/blob/ec8faa5836a979be2908bc14e52a9d0fa271952e/concepts/marked-path-jet-comparison/a000568-doubled-prime-four-bit-gilbreath-bridge.md) recover p mod 32. [Euclid's sector-opening formula](https://github.com/eliottcassidy2000/math/blob/f21c05b3360aedb5b9ca8a42c7187a606cee3a7c/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md) says that at order 2p the lowest possible bits of the six- and ten-cycle contributions are the leading normalized full-count bits at orders 2p−4 and 2p−8 respectively. For p≥11 they mark whether p−2 or p−4 is a power of a prime 3 mod 4. These are **not** bits of the undecomposed U(2p) at the corresponding sector positions.

Reject proper powers (exact integer roots suffice). The surviving marks certify a twin gap ending at p≡1 mod 4 or a gap of 4 ending at p≡3 mod 4. For the latter, the odd midpoint of two prime endpoints >3 is a multiple of 3. Off the informative phase a zero mark gives no exclusion.

For consecutive primes a<b<c above 7 put g=(b−a)/2, h=(c−b)/2 and d=|g−h|. If one gap is 2, its half-gap is strictly smaller: two successive gaps of 2 would hit a multiple of 3. The larger half-gap is not 1 mod 3, by the same three-prime test, so d is positive and not a multiple of 3. The ordinary bits now read d mod 16 with no sign ambiguity.
* Immediately **before** a marked twin gap, c≡1 and b≡3 mod 4. The guarded gap-4 mark at b distinguishes d=1. Otherwise in [2,19] the only duplicate residue pairs are (2,18) and (3,19), each containing an excluded multiple of 3. Omit flagged proper-power cases.
* Immediately **after** a marked twin gap, b≡1 mod 4; a following gap of 4 would end at c≡1 mod 4, where its mark is blind. The interval [1,16] is decoded exactly.

Sharp real collisions: (8209,8219,8221) vs. (78737,78779,78781) give 4 vs. 20 on the before side; (3671,3673,3677) vs. (29879,29881,29917) give 1 vs. 17 after. Both pairs have matching endpoint residues, guarded marks and wheel bits. A sieve through two million independently checks 7,275/7,029 in-cap windows, including 1,216/975 above the earlier cap ten.

## What these reads buy for a full row

Use [Gauss's wheel decoder](https://github.com/eliottcassidy2000/math/blob/9adbd85671b93f2dfed1ba5ea40d09cf61cabf29/research/gauss-a000568-gilbreath-curvature-wheel-decoder.md) under cap 15. Here d is divisible by 3 exactly when all three prime residues mod 3 agree (above prime 3); this follows by listing the two nonzero residues. A signed residue of the difference up to sign yields at most two values, a|16−a. In [Euler's pooled ambiguity graph](https://github.com/eliottcassidy2000/math/blob/dc6babdcf3982d9242d7fea908b763d8ec6ad1ed/research/euler-a000568-gilbreath-curvature-xor-components.md), the next row reads edge XORs and unary anchors, with known midpoint 8 blind. Pinning k>0 vertices by new evidence saves exactly k pooled reads in an originally anchored component, or k−1 in an originally unanchored component. Indeed each remaining subcomponent of a touched component is adjacent to a pin or already anchored. Its edge map therefore has full column rank even if it is now an isolated vertex. This is the exact budget in the independent register, not necessarily the smallest among actual prime tapes.

Split the observed tape through two million at d>15 (these splits and the cap are supplied; the decoder does not prove them). Baseline 41,543 pooled read bits for one further row drop by 4,871 after 4,980 ambiguous sites are pinned. For a longer local test, propagate each candidate set by all pairwise absolute differences, deliberately forgetting overlap correlations so the certificate is sound. At width 16 starting curvature cells, 2,692 local apices are forced into {0,1} before the new marks and 4,216 after; at width 32, 252 and 514. These are local apices, not the prime-2 wall.

The true leading tests are different. If the wall has stayed at 1, its next entry is 1 exactly when the neighboring doubled half-gap height is 0 or 1. Under the same cap on the curvature tape, with the first two small exceptions at 3 and 5 supplied exactly, the plain set test checks the first seven widths and first stalls at width eight. The twin anchors do not improve that first break. Preserve the absolute prime address instead: if the current half-gap is g, the next h is in [max(1,g−15),g+15] and has a known residue mod 16. There are at most two candidate addresses. Trial division by 3 removes the first alias 63 against 31, giving 22 decoded curvature cells; the wheel {3,5,7} gives 28 and then cannot exclude the real prime 163 in place of 131. The latter alias skips 131, so this is an adjacency issue, not merely a residue issue. When two addresses survive, test the smaller for primality: a positive answer forces it by adjacency, a negative one forces the larger by the cap. A wheel through 31 plus 35 such tests reconstructs the full 1,180-cell initial cap-15 prefix, with no reduction from the twin marks. These inputs include known rank order, positions of the cap breaks, nibble reads, and the wheel equality bits; this is not a shortcut to those inputs or to the infinite conjecture.

The old [Goldbach midpoint chart](https://github.com/eliottcassidy2000/math/blob/f21c05b3360aedb5b9ca8a42c7187a606cee3a7c/05-knowledge/results/residue_290_transport_20261102/README.md) is the exact adjacency guard for the two short gaps. The [Moore half-rail gluing](https://github.com/eliottcassidy2000/math/blob/5da4cc3a7bd465232cb4996ccaf4b751e2d5767b/05-knowledge/results/absolute_dyadic_completion_moore_half_rails_20261209.md) is an analogy for a one-bit ambiguity that persists across dyadic levels until a named read resolves it, not a prime theorem. The [Fifth-bit Gram detector](https://github.com/eliottcassidy2000/math/blob/00b6c1f46861d4ea9555fd10187c701b4c850c2b/research/a000568-fifth-bit-k4-pair-gram-gilbreath-curvature.md) is a different way to spend information at wider caps.

## Reproduction

The replay uses prime residues in place of their equivalent tournament nibbles and fills the first two small curvature cells exactly for the leading test. The ambiguity/prefix inputs are finite.

```js
function check(N){
const C=new Uint8Array(N+1), P=new Uint8Array(N+1), p=[];
for(let k=2;k<=N;k++)if(!C[k]){p.push(k);for(let j=k*k;j<=N;j+=k)C[j]=1;for(let j=k*k;j<=N;j*=k)P[j]=1;}
const m=(x)=>(x%16+16)%16, mark=x=>x>=3&&x%4===3&&!C[x], B=[],A=[],H=[], counts=[0,0,0,0];
for(let i=1;i+2<p.length;i++){
 const [a,b,c]=[p[i],p[i+1],p[i+2]], g=(b-a)/2,h=(c-b)/2,d=Math.abs(h-g), f=c>=11&&mark(c-2)&&!P[b-4], t=b>=11&&mark(b-2), e=mark(b-4);
 let mask=0;for(let v=0;v<=15;v++)if((v===m(h-g)||v===m(g-h))&&(v%3===0)===(a%3===b%3&&b%3===c%3))mask|=1<<v;
 if(f&&d<=19){let L=[];for(let v=1;v<=19;v++)if(v%16===m(g-h)&&v%3!==0&&(v===1)===e)L.push(v);if(L.join()!==String(d))throw Error(JSON.stringify({a,b,c,L,d}));counts[0]++;counts[2]+=+(d>10);}
 if(t&&d<=16){let L=[];for(let v=1;v<=16;v++)if(v%16===m(h-g))L.push(v);if(L.join()!==String(d))throw Error(JSON.stringify({a,b,c,L,d}));counts[1]++;counts[3]+=+(d>10);}
 if(a<7)mask=1<<d; B.push(d<=15?mask:0);A.push(d<=15?(f||t?1<<d:mask):0);H.push(d<=15?1<<d:0);
}
const cache=new Map(),F=(a,b)=>{if(!(a&&b))return 0;let u=Math.min(a,b),v=Math.max(a,b),k=u*65536+v;if(cache.has(k))return cache.get(k);let s=0;for(let i=a;i;i&=i-1)for(let j=b;j;j&=j-1)s|=1<<Math.abs(Math.clz32(i&-i)-Math.clz32(j&-j));cache.set(k,s);return s;};
const lift=(D,Q,retry=false)=>{let a=p[1],b=p[2],i=0,tie=null,queries=0;
for(;i<D.length&&D[i];i++){
 const g=(b-a)/2,res=m((p[i+3]-p[i+2])/2),L=[];
 for(let h=Math.max(1,g-15);h<=g+15;h++)if(h%16===res&&(D[i]>>Math.abs(h-g)&1)){let c=b+2*h;if(Q.every(q=>c===q||c%q))L.push(c);}
 if(retry&&L.length===2){queries++; L.splice(C[L[0]]?0:1,1);}
 if(L.length!==1){tie=[p[i+1],p[i+2],p[i+3],L];break;}
 a=b;b=L[0];if(b!==p[i+3])throw Error("wrong lift");
}return [i,tie,queries];};const lifts=[[],[3],[3,5],[3,5,7],[3,5,7,11],[3,5,7,11,13],[3,5,7,11,13,17,19,23,29,31]].map(Q=>[Q,lift(B,Q),lift(A,Q)]);const qwheel=[3,5,7,11,13,17,19,23,29,31];const adaptive=[lift(B,qwheel,true),lift(A,qwheel,true)];const read=(l,r)=>{let total=0,save=0,ns=0;for(let i=l;i<r;){if(!(B[i]&(B[i]-1))){i++;continue;}let j=i,k=0;while(j<r&&(B[j]&(B[j]-1))){k+=+(A[j]!==B[j]);j++;}const pin=(i>l&&B[i-1]!==256)||(j<r&&B[j]!==256);total+=j-i-(pin?0:1);save+=k-(!pin&&k?1:0);ns+=k;i=j;}return [total,save,ns];};let budget=[0,0,0];for(let i=0;i<B.length;){if(!B[i]){i++;continue;}let j=i+1;while(j<B.length&&B[j])j++;read(i,j).forEach((v,k)=>budget[k]+=v);i=j;}const prefixBudget=read(0,B.indexOf(0));const initial=[B.slice(0,100),A.slice(0,100),H.slice(0,100),p.slice(1,103)];const pref=B.indexOf(0), stat=[], lead=[];
for(let w=1;w<=32;w++){
 let n=0,c=0,b=0,a=0,first=null;
 for(let i=0;i<B.length-w+1;i++)if(H[i]){n++;if(!(H[i]&~3)){c++;if(!(B[i]&~3))b++;if(!(A[i]&~3)){a++;if(B[i]&~3&&first===null)first=p[i+1];}}}
 stat.push([w,n,c,b,a,first]);if(H[0])lead.push([w,B[0],A[0],H[0]]);
 for(let i=0;i<B.length-w;i++){B[i]=F(B[i],B[i+1]);A[i]=F(A[i],A[i+1]);H[i]=F(H[i],H[i+1]);}
}
const collisions=[[8209,8219,8221],[78737,78779,78781],[3671,3673,3677],[29879,29881,29917]];
 for(let j=0;j<collisions.length;j+=2){const sig=xyz=>xyz.map(x=>{let i=p.indexOf(x);if(i<0||i!==p.indexOf(xyz[0])+xyz.indexOf(x))throw Error("not consecutive");return [x%32,mark(x-2),mark(x-4),P[x-2],P[x-4]];});if(JSON.stringify(sig(collisions[j]))!==JSON.stringify(sig(collisions[j+1])))throw Error("collision");}
 return {counts,pref,failed:p[pref+1],lead,stat,initial,budget,prefixBudget,lifts,adaptive};
}
const r=check(2000000);
console.log(r.counts,r.budget,r.pref,r.adaptive);
console.log(r.stat.filter(x=>[16,32].includes(x[0])));
```
