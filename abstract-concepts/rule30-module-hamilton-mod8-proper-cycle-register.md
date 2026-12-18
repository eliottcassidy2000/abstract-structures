# The first extra Hamilton-path register for a tournament module

Start with the [transitive Rule 30 twin module](./rule30-twin-module-hamilton-sharp-dyadic-period.md). Replace one marked vertex of a fixed tournament T by an arbitrary k-vertex tournament U, keeping identical adjacency to every exterior vertex. Write Tr_k for a transitive k-vertex tournament, H for Hamilton-path count, and c(U) for the parity of directed odd cycles of length at least three that do *not* span U. Let A₂ be the number of two-visit skeleton words at the portal (equivalently [H(T[Tr₂])−H(T)]/2). Then for k≥2:
```
H(T[U]) − H(T[Tr_k]) ≡ H(T)(H(U)−1) + 4 A₂ c(U)   (mod 8).
```
Modulo four this reduces to H(U)−1 because H(T) is odd and H(U)−1 is even. Arbitrary distinct module substitutions consequently contribute additively mod four relative to the corresponding all-transitive sizes. Modulo eight a second register can be indispensable.

**Proof.** With r marked visits, let F_r(U) count ordered covers of U by r nonempty directed paths, each using a disjoint vertex set. Then the exact expansion is Σ A_r F_r(U). The excursion permutation from the first card gives divisibility (r−1)!|A_r; permuting paths gives r!|F_r. Thus r≥4 terms vanish mod eight. For r=3, each unordered partition contributes an odd number of fillings, by Rédei on each of its parts. Hence F₃(U)−F₃(Tr_k) is divisible by four, and its product with the even A₃ vanishes mod eight. For r=2, divide out the two orders. By [Grinberg–Stanley's modulo-four odd-cycle formula](https://arxiv.org/abs/2307.05569), each bipartition's path-count product minus one is twice the number of odd cycles sitting entirely in one part, mod four. A nonspanning odd cycle on l vertices appears in exactly 2^(k−l)−1 unordered bipartitions, an odd count; a spanning cycle appears in none. This gives F₂(U)−F₂(Tr_k)≡4c(U) mod eight. Finally F₁(U)=H(U) and A₁=H(T).

**Sharp obstruction.** There are two five-vertex modules with the same exact H(U)=15 but distinct c(U). Encode their edge bits in lexicographic order i<j, least significant bit first, with 1 meaning i→j. The masks are 76 and 69. Their unordered two-path cover counts are 45 and 39, respectively. Insert them into a marked vertex of a directed triangle. The whole counts are 135 and 123, differing mod eight. So knowing the complete internal path count *and size* alone need not suffice. Exhaustive enumeration through size four finds no such equal-count alias.

```js
function board(n,z){let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=z&1;A[j][i]=1-(z&1);z>>=1;}return A}
function ledger(A){const n=A.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0)),H=[1];for(let s=1;s<N;s++){let h=0;for(let v=0;v<n;v++)if(s>>v&1){if(s===1<<v)D[s][v]=1;else for(let u=0;u<n;u++)if(s>>u&1&&A[u][v])D[s][v]+=D[s^(1<<v)][u];h+=D[s][v];}H.push(h);}let p=0;for(let s=1;s<(N>>1);s++)p+=H[s]*H[(N-1)^s];return [H.at(-1),p];}
function blow(A,B){const n=A.length,m=B.length,V=Array.from({length:m+n-1},(_,i)=>i<m?0:i-m+1);return V.map((x,i)=>V.map((y,j)=>x===0&&y===0?B[i][j]:A[x][y]));}
const A=board(3,5), U=board(5,76), V=board(5,69);
if(JSON.stringify([ledger(U),ledger(V),ledger(blow(A,U))[0],ledger(blow(A,V))[0]])
 !=="[[15,45],[15,39],135,123]")throw Error("module alias");
for(let n=2;n<5;n++){
 const seen=new Map();
 for(let j=0;j<2**(n*(n-1)/2);j++){
   const [h,p]=ledger(board(n,j)), c=((p-((1<<(n-1))-1))/2)&1;
   if(seen.has(h)&&seen.get(h)!==c)throw Error("smaller alias");
   seen.set(h,c);
 }
}
```

**What this changes.** The transitive stretch retains the module shape needed in the earlier mod-four Rule 30 observation. Arbitrary replacements break that invariance in a fully priced way. This is a finite path count identity, not a result about actual Rule 30 time or Chan–Pak density.
