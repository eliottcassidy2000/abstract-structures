# From seven sheets onward, the Smith period has no missing early multiples

In the stock-lattice orientation model with s sheets (s−1 relative bits), write P_(s−1) for the lcm of the largest Smith factors of augmented cube bases one sheet lower. **For every s≥7 the universal multipliers are exactly the positive multiples of P_(s−1).** This says there are no small exceptions at any such sheet count. It neither evaluates that lcm in every dimension nor asserts that these sheets exist geometrically.

Inputs: [seven sheets, exact multiples of 60](deck-orientation-seven-sheet-sharp-universal-sixty.md); [the quotient-walk cutoff](deck-orientation-eight-sheet-sharp-2520.md); [Hardy's eventual period and explicit eleven-sheet check](https://github.com/eliottcassidy2000/math/blob/cd5362fe02626df4ba56f858e81a53933406be0a/research/deck-orientation-finite-quotient-repair-exact-eight-sheet-multiplier.md); [the small Smith table of Živković](https://arxiv.org/pdf/math/0511636#page=35). The new step is an all-dimension lower bound on the period, not a further analysis of capacity walls.

## Binary register: every integer through 2^(k+1)−1 in 3k+2 binary variables

For N>0 let 1 b₁ … b_k be its binary expansion. Use a base generator z and a reserved generator y with relation y+z=0. Set x₀=z. For each digit bᵢ introduce three fresh generators uᵢ, vᵢ, xᵢ and integer relations

    uᵢ + x_(i−1) = 0,
    vᵢ + x_(i−1) = 0,
    xᵢ + uᵢ + vᵢ + bᵢ y = 0.

Finally impose x_k=0. Every row coefficient is zero or one; when bᵢ=1 the reserved generator y is distinct from the two constructed negative copies. There are exactly 3k+2 equations and generators, also when k=0. All relations except the last eliminate one fresh variable with unit coefficient. They implement xᵢ=2x_(i−1)+bᵢz, hence the last relation is Nz=0. The square binary presentation matrix has abs(det)=N and cyclic Smith factor N. Adding the zero cube word converts it to an augmented basis of size 3k+3. Pad with an identity block (equivalently add fresh coordinate words) when a larger basis is required.

Thus when s≥3k+4, P_(s−1) is divisible by lcm(1,…,2^(k+1)−1). This is an exact lower-sheet period certificate: all these determinants are cyclic, not just large.

## The register beats the Hadamard cutoff

Let N=2^(k+1)−1. Every binomial coefficient binom(N,i) divides lcm(1,…,N): in the p-adic valuation formula each power of p contributes at most one, and no power larger than N contributes. Therefore the lcm is at least 2^N/(N+1). For 3k+4≤s≤3k+6 it suffices even to beat the weaker determinant cutoff s^s, because D_s²≤s^s/4^(s−1) by Hadamard on the augmented sign matrix.

For k=6, N=127 and 2^N/(N+1)=2^120>24^24, since 24<32. This covers s=22,23,24. Increasing k by one changes N to 2N+1; the lcm lower bound at least squares. Meanwhile, for a block endpoint s≥24, (s+3)^(s+3)<(s^s)^2: use s+3<2s and 2^(s+3)<s^(s−3). Induction covers every s≥22.

## The finite bridge

The normalized Smith tables give P_7=2520, P_8=12,252,240 and P_9=lcm(1,…,40)=5,342,931,457,063,200 (the additional factor 42 in the list already divides this lcm). The first two beat the corresponding Hadamard squared bounds at 8 and 9. The periods are divisibility-monotone by the identity-block embedding. P_9 alone beats the squared bound for all 10≤s≤21: the upper bound s^s/4^(s−1) is increasing there, and the exact comparison is

    21^21 < 4^20 · 5,342,931,457,063,200.

So in all s≥8 the necessary period exceeds D_s(D_s−1), and every multiple packs by the quotient-walk proof. The s=7 endpoint uses the separate cyclic-residue proof at scale 60 rather than this deliberately loose universal cutoff.

### Exact replay for the register and bridge

```js
function register(N) {
  const rows=[[0,1]]; let size=2,current=0;
  for(const bit of N.toString(2).slice(1)){
    const u=size++,v=size++,next=size++;
    rows.push([current,u],[current,v],[next,u,v,...(bit==="1"?[1]:[])]);
    current=next;
  }
  rows.push([current]); return rows.map(r=>Array.from({length:size},(_,i)=>+r.includes(i)));
}
function det(A){
  A=A.map(r=>r.map(BigInt)); let sign=1n,prev=1n;
  for(let k=0;k<A.length-1;k++){
    let z=k; while(z<A.length&&!A[z][k])z++;
    if(z===A.length)return 0n;
    if(z!==k){sign=-sign;[A[k],A[z]]=[A[z],A[k]];}
    const p=A[k][k];
    for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++)
      A[i][j]=(A[i][j]*p-A[i][k]*A[k][j])/prev;
    prev=p;
  }
  return sign*A.at(-1).at(-1);
}
for(let N=1;N<512;N++) if(![BigInt(N),-BigInt(N)].includes(det(register(N)))) throw N;
if(!(21n**21n < 4n**20n*5342931457063200n && 24n**24n < 2n**120n)) throw Error("bridge");
```

The [exact Fibonacci scaling register](https://github.com/eliottcassidy2000/math/blob/c891e467f6b29a0cbe610b464c6b103970d7eb9c/research/deck-orientation-arbitrary-exact-scaling-denominator.md) forces one rapidly growing denominator along a chosen recurrence. The binary register instead fills an entire consecutive interval, allowing the lcm to beat a worst-case determinant bound simultaneously.
