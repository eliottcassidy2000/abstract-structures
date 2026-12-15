# Four-vertex XOR microcosm: what rolling tournaments add to Rule 90

Start with the [Hamilton-spine fiber atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/d1263b4a46cc5f2c6b0b86cb5521d4e9578bb4c1/abstract-concepts/twin-rail-overlap-and-four-packet-converse-lifts.md), the [literal 1,1,1,5 tiling census](./hamilton-spine-tiling-fibers-and-recursive-state.md), and the [quadratic Pascal register](./pascal-quadratic-pulse-rank.md). The link below uses the literal arc marks, an actual rolling overlap, and an exact inverse question. It is a finite construction, not a theorem about arbitrary graphs or about integer prime gaps.

## The elementary chart

Take four bits s₀,s₁,s₂,s₃, modulo simultaneous complement. Let a=s₀ XOR s₁, c=s₁ XOR s₂, b=s₂ XOR s₃. In the ordered tournament spine 0→1→2→3, reverse arcs 02, 03, 13 according to (a,c,b), respectively. The three differences give a bijection onto all eight marked tilings. Reversing the input window swaps a and b, which is tournament converse after reversing the spine order. Use Δ=1+shift, the sheared Rule 90 update. Then the position's third-row bit is **a XOR b** (the four-tap window Δ³). The overlap bit **ab** tells apart the two possibilities that give outer XOR zero.

The four unrooted classes are exact:
- c=0 and a=b=0: transitive.
- c=0 and a=1,b=0: a directed triangle with a sink.
- c=0 and a=0,b=1: a directed triangle with a source.
- c=1 or a=b=1: strong.

The last condition is **c OR (ab)**, not a linear XOR observable. The five makes sense directly: four masks have c=1 and one more is the canceled pair a=b=1,c=0. To see strength for c=1 use the cycle 0→1→2→3→0, independent of a,b. For c=0,a=b=1 use 0→3→1→2→0. Thus the three singleton states retain exact local differences, but the strong state also absorbs a specific overlap that vanished from the Rule 90 output. Rule 90's longer footprints still compose linearly; the nonlinearity here is *forgetting the marked spine*, not a new update rule.

## Close the windows into a cycle

Let g_i=s_i XOR s_(i+1) on N cyclic sites, N≥4. Window i uses (a,c,b)=(g_(i−1),g_i,g_(i+1)) and let D_i=g_(i−1) XOR g_(i+1) be its Rule 90 output. The cyclic g tape comes from signs exactly when its XOR is zero; it then has two sign lifts, related by global complement.

The strong/not-strong projection fills exactly the isolated zeros of g. For a feasible full **unrooted deck**, every nonstrong window fixes its triple. In a maximal run of L strong windows bordered by nonstrong centers, the end sites are forced ones. Interior zeros may be chosen as any independent set on the path of max(0,L−2) internal sites. Indeed a strong zero is precisely a zero surrounded by ones. Thus deck-only lifts have an exact weighted Fibonacci count: multiply those paths' independence polynomials and keep the parity of the internal-zero count that makes the whole g tape have even weight. For an all-strong deck replace the product by the independence polynomial of the N-cycle. This treats genuinely shared sites, rather than multiplying the local fiber sizes 1,1,1,5.

**Joint inverse theorem.** The pair (unrooted deck, D) uniquely recovers g unless N is divisible by four and every window is strong. Even then there are at most three lifts. More precisely, when N is divisible by four and all windows are strong:
- Zeros on both parity shores: one lift.
- A nonempty proper even subset of one shore as zeros, with the other shore all ones: two lifts, complementary on that shore.
- All ones or either alternating tape: the same three-lift class, with D=0.

Proof: two candidates with identical D differ by a period-two tape. Any nonstrong triple fixes both parities, so no difference remains. In an all-strong deck both candidates must have independent zero sets. For odd N only the all-site complement could differ, but both g and its complement can have independent zeros only on an even alternating cycle. For N≡2 mod 4, flipping a single parity shore violates the sign-lift parity, and a full flip could only exchange alternating tapes, both of odd weight. For N divisible by four, flipping just one shore is allowed exactly when the other shore is all ones. Flipping both is allowed exactly for the alternating tapes. The stated classification follows. In the exceptional case two adjacent named gradient bits always distinguish the candidates, and the three-lift case shows that one binary mark cannot suffice.

In particular N=8 already contains the sharp example: all ones and the two alternating gradient tapes produce the same unrooted deck and the same Rule 90 row, but carry different marked arc comparisons. The cycle's length mod four is the obstruction, not an arbitrary choice of a preferred drawing. This parallels the [different four-node equivariant cutoff](https://github.com/eliottcassidy2000/math/blob/5f99e643b01f96db1ed78f73c2eeeb5c7b7d917a/research/bott-tiling-packets-converse-equivariant-free-gluing-four-copy-cutoff.md) in its insistence on the marked overlap; it does not identify the two problems.

### Exhaustive replay
```js
function type(a,c,b){return c||a&&b?3:a?1:b?2:0;}
function read(g){
 let N=g.length;return {T:g.map((c,i)=>type(g[(i+N-1)%N],c,g[(i+1)%N])).join(""),D:g.map((_,i)=>g[(i+N-1)%N]^g[(i+1)%N]).join("")};
}
function replay(N){
 const M=new Map();
 for(let w=0;w<2**N;w++){
 const g=Array.from({length:N},(_,i)=>w>>i&1);
 if(g.reduce((a,b)=>a^b,0))continue;
 const {T,D}=read(g),k=T+":"+D;
 if(!M.has(k))M.set(k,[]);
 M.get(k).push(g);
 }
 let max=0;
 for(const [k,L] of M){max=Math.max(max,L.length);
 const g=L[0];if(k.split(":")[0].includes("0")||k.split(":")[0].includes("1")||k.split(":")[0].includes("2")){
 if(L.length!==1)throw Error(k);continue;
 }
 const zero=[false,false];g.forEach((v,i)=>{if(!v)zero[i%2]=true;});
 const num0=g.filter(v=>!v).length;
 const want=N%4?1:(!num0||num0===N/2)?3:(zero[0]&&zero[1])?1:2;
 if(want!==L.length)throw Error([N,k,L.length,want]);}
 if(max!==(N%4===0?3:1))throw Error(N);
 return [N,max];
}
for(let N=4;N<=16;N++)console.log(replay(N));
```
