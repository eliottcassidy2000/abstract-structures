# Markov Pascal cooling: all depth subsequences and a compressed collision matrix

The [two dyadic Markov cases](https://github.com/eliottcassidy2000/math/blob/571583678ed38e0942256e46c09d993a4bae6a9f/research/hadamard-gilbreath-markov-endpoint-dyadic-cooling.md) extend to **all** depth subsequences. Keep the iid endpoint mask of density q∈(0,1), but give each run an independent stationary binary Markov chain with a strictly positive transition matrix P. The endpoint labels in a run are no longer independent. This is a control model, not a statement about prime gaps.

## Every subsequential packet

Along t→∞ extract a 2-adic limit α, and when necessary extract a finite or divergent binary digit count. For a positive integer L, write W_L for the coordinatewise XOR of L independent copies of a stationary P-word. This process generally is not iid.

- If α=d≥0, put k=lim popcount(t−d). For finite k the packet is the order-d Pascal transform of W_(2^k). For k infinite the output is iid fair.
- If α=−d for d>0, put k=lim popcount(t+d). For finite k the first min(d,J) outputs of a J-packet are iid fair, independent of the J−d order-d differences when J>d. Those differences have the law of W_(2^k), not in general independent bits. If k is infinite the entire packet is iid fair.
- If α has infinitely many ones and zeros in its 2-adic digits, all output bits in a fixed packet converge jointly to iid fair.

### Why this holds without iid labels

A Walsh test A (binary polynomial of degree less than J) is the signed parity on the support of (1+X)^t A. In any support of size w, select a set of mutually nonadjacent internal sites of size at least max(0,floor((w−2)/2)). Given the labels at every other site, the selected labels are independent and each has conditional signed mean of modulus at most

    ρ = max_{a,b} |P[a,0]P[0,b]−P[a,1]P[1,b]| /
                   (P[a,0]P[0,b]+P[a,1]P[1,b]) < 1.

So a test whose support grows has vanishing signed mean. The [exact two-block identity](https://github.com/eliottcassidy2000/abstract-structures/blob/f47d6d75a97475a22f1dc1d52e31b53e716ee772/abstract-concepts/gilbreath-pascal-cooling-arbitrary-dyadic-subsequences.md) proves precisely that the rejected tests in the three branches have growing support. This half-support estimate need not be a sharp rate.

For the remaining tests in the nonnegative branch, split (1+X)^t A=(1+X)^(t−d)(1+X)^d A. In the negative branch the surviving tests have A divisible by (1+X)^d, so split off (1+X)^(t+d) and keep A/(1+X)^d. In either case the high polynomial has exactly 2^k nonzero coefficients, and its distinct exponents grow arbitrarily far apart since they are multiples of 2^ν₂(t∓d). Thus the test consists of 2^k translates of one fixed probe, on asymptotically independent stationary P-blocks by Markov mixing. The moment is the 2^k-th power of that probe's one-block moment. Walsh inversion gives the packet laws; the change from initial coordinates to forward order-d differences is triangular and invertible.

## A (2^k+1)-state negative-branch cooling constant

Set L=2^k. Track only the number K of ones among the L independent Markov lanes, rather than all 2^L labeled states. This is an exact quotient because conditional on K=i the next occupancy is the sum of independent Bin(i,P[1,1]) and Bin(L−i,P[0,1]) variables, regardless of identities. The initial distribution α_L is Bin(L,π_1), with π stationary, and let T be that occupancy transition matrix. Let D project onto the even occupancies. Then

    c_j(L) = α_L D (T D)^(j−1) 1     (j≥1)

is the probability that W_L is zero for j times. In the negative branch, a J-output packet is all zero with probability 2^(−min(J,d)) times c_(J−d)(L) if J>d, with the factor after the power of two taken as one otherwise. Geometric averaging gives

    S(d,L) = (1−q)/(2−q) · (1−(q/2)^d)
             + (1−q)(q/2)^d α_L D (I−q T D)^(-1) 1.

The inverse is the absolutely convergent series since q<1. The probability of no ceiling tends to exp(−(1−q)s(1−S)) at matched scaling n q^(t+1)→s, by the usual independent renewal-run argument. The nonnegative branches likewise use the packet's all-zero probability averaged over a geometric J, without asserting the same occupancy formula for a nonzero Pascal filter.

For L even and P not iid fair, S decreases strictly with L among powers of two. Indeed c_j(L)=2^(−j) times the sum of L-th powers of the j-word Walsh moments. All nonempty-test magnitudes are less than one by strict positivity; at least one moment at length one or two is nonzero unless the chain is iid fair. This also shows that the unweighted one-letter marginal can miss the split.

## Historical transfers

- [March run-length codec benchmark](https://github.com/eliottcassidy2000/math/blob/9c4608d693d4049024e442353b68708a01e4b2c4/05-knowledge/results/tic_all_bench.out): the reported variants have the same lossless round-trip result but different costs. Here count occupancy preserves the stated parity observable but *not* the labeled path, a cheaper quotient than a lossless record.
- [June Fejér packet certificates](https://github.com/eliottcassidy2000/math/blob/dccb1dd7666a783ab3b3bbb4eaa30b883e3d19b3/07-reflections/lrc14-robbins-robin-interval-fejer-packet-certificates-codex-s162.md): a scalar route clock is not enough to verify a labeled local packet. Here use the small all-zero run resolvent for cooling, while retaining Walsh tests when asking whether the underlying packet laws coincide.
- [September Fargues–Scholze E8 finite-level audit](https://github.com/eliottcassidy2000/math/blob/5016d031e5271944106880e3a0dbe0c654371c4d/05-knowledge/results/fs_e8_finiteness_20260917.md): finite coverage needs a sufficient level. Here the sufficient level for separated blocks is the exact trailing-zero depth of t−d or t+d, not merely the total high digit count.

## Exact replay

Unnormalized rational probabilities are represented by integers with common positive denominators. The code checks the labeled chain and its occupancy quotient at every step, with even projection after each step.

```js
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const C=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;
for(let j=1;j<=k;j++)a=a*BigInt(n+1-j)/BigInt(j);return a;};
let checks=0;
for(const W of [[[3n,1n],[2n,2n]],[[2n,2n],[2n,2n]],[[1n,3n],[2n,2n]]])
 for(const L of [2,4,8]){
 const f=BigInt(L),u=W[1][0],v=W[0][1];
 const T=Array.from({length:L+1},(_,k)=>Array.from({length:L+1},(_,l)=>{
  let c=0n;
  for(let r=0;r<=k;r++)if(l-r>=0&&l-r<=L-k)
   c+=C(k,r)*W[1][1]**BigInt(r)*W[1][0]**BigInt(k-r)
    *C(L-k,l-r)*W[0][1]**BigInt(l-r)*W[0][0]**BigInt(L-k-l+r);
  return c;
 }));
 for(const row of T)if(row.reduce((a,b)=>a+b,0n)!==4n**f)throw Error("row sum");
 let pool=Array.from({length:L+1},(_,k)=>k%2?0n:C(L,k)*u**BigInt(L-k)*v**BigInt(k));
 let raw=Array.from({length:2**L},(_,a)=>pop(a)%2?0n:u**BigInt(L-pop(a))*v**BigInt(pop(a)));
 for(let J=1;J<=5;J++){
  const counts=Array(L+1).fill(0n);
  for(let a=0;a<raw.length;a++)counts[pop(a)]+=raw[a];
  if(pool.some((w,k)=>w!==counts[k]))throw Error("count mismatch");
  checks++;
  pool=pool.map((_,l)=>l%2?0n:pool.reduce((s,x,k)=>s+x*T[k][l],0n));
  raw=raw.map((_,b)=>{
   if(pop(b)%2)return 0n;
   let s=0n;for(let a=0;a<raw.length;a++)if(raw[a]){
    let x=raw[a];for(let i=0;i<L;i++)x*=W[(a>>i)&1][(b>>i)&1];s+=x;
   }return s;
  });
 }
}
if(checks!==45)throw Error(checks);
console.log({checks});
```
