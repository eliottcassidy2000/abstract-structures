# Repeated positive-row Gilbreath tapes have two wheel exponents

Extend the [exact 56-sign comparison and short-return mandatory-prime law](https://github.com/eliottcassidy2000/math/blob/299ed65a15c548082831027a836e6ab54fa02ba7/research/heraclitus-gilbreath-short-return-forced-wheel-primes.md) to arbitrarily many repetitions. Keep the same 11Q baseline and alternating increments. Write M(r) for the product of odd primes that must divide Q; write U(r) for the least squarefree odd divisor that makes *every* odd multiple Q≥3 admissible. The actual minimum admissible wheel lies between these products, but optimizing it is a third problem.

| Period | Limit log M(r) / number of signs | Limit log U(r) / number of signs |
|---|---:|---:|
| Four signs | (0.4096, 0.4098) | (0.6856, 0.6858) |
| 56 signs | (0.0863, 0.0905) | (0.4330, 0.5578) |

Intervals are rigorous numerical enclosures for exact circle-extremum formulas below. Thus the long period strictly reduces **both** asymptotic wheel costs, not just the finite 56-sign example. This does not yet compare the actual minimum Q asymptotically: the relevant two enclosing intervals overlap.

## Proof

One word of length K gives physical starts 2(u_i Q+v_i), 0≤i<K, and then translates by 2TQ. The returned half-gap is 11Q. For these particular words, T is 42 or 552 and the final two positions of r whole repetitions contribute one extra site at the end of each of the first two rails. For p not dividing 2TQ, divide all residues by 2TQ. The starts are u_i/T + v_i/(TQ) in F_p; each rail is an interval of length r, except the two terminal extensions give length r+1. Intervals of length r cover if and only if r is at least the largest circular gap of all the starts. Therefore the two terminal extensions can shift the coverage threshold by at most one.

For each reduced residue class of p modulo T, put c=p^(-1) mod T. The normalized circle points in R/Z, at z=(TQ)^(-1) mod p divided by p, are

    -u_i c/T + v_i z + u_i/(Tp)  mod 1.

Let g_c(z) be the largest circular gap after dropping the last term. Put B=max(v_i)−min(v_i). Translating by the common midpoint velocity shows the point sets move by at most B|dz|/2 in Hausdorff distance; a largest empty interval changes in length by at most twice this distance. Thus g_c is B-Lipschitz. The dropped term perturbs the gaps by O(1/p), and the nonzero grid of available z approximates the circle within 1/p. Uniformly on the finitely many classes, the maximum and minimum gap over the nonzero phases are respectively p max_z g_c(z)+O(1) and p min_z g_c(z)+O(1), in integer residue units.

A prime must divide Q precisely when **every** nonzero phase saturates; the threshold in r is therefore p max g_c+O(1). Conversely a prime must be included in a wheel that tolerates **arbitrary** remaining phase precisely when **some** nonzero phase saturates, with threshold p min g_c+O(1). At primes dividing Q the residues reduce to the previously verified admissible carrier (four addresses for the short word, at most 29 with their union for the long word). The finitely many primes dividing 2T do not affect either limit. Including every potentially saturating odd prime is sufficient and necessary for the universal divisor U: if one is left out, CRT selects a bad nonzero phase there while keeping the odd multiplier of the proposed divisor. Similarly, CRT realizes all mandatory inclusions and optional exclusions simultaneously, so M describes the exact forced support, not just a necessary lower bound on that support.

The prime number theorem in the reduced classes of the fixed modulus T now gives the exact limits as

    C_mandatory = mean_c [1 / max_z g_c(z)] / K,
    C_universal = mean_c [1 / min_z g_c(z)] / K.

Indeed the included primes in each fixed class are sandwiched between cutoffs r / extremum ± O(1); weighting by log p and dividing by Kr gives the claimed averages. The two formulas select different extremizers. For the short period, the first agrees with the exact two-interval formula in the source.

## Reproducible rational enclosure

Sample the circle on the grid j/8192. Each unsampled value is within B/(2·8192) of a sampled value. We also have g_c≥1/K, because K starts divide the circle into no more than K gaps. The gap numerators and midpoint errors are integral on the common denominator T·8192 here. Sum outward-rounded reciprocals with integer arithmetic; c and −c have the same extrema by negating the phase and the circle. The last decimal display below has slack; the directed integer bounds are in the code.

```js
const short=[1,-1,-1,1],long=[7,-3,7,-22,7,-3,7].flatMap(x=>Array(Math.abs(x)).fill(Math.sign(x)));
function coeff(w){let [a,b,u,v]=[11,0,0,0];const A=[];for(let i=0;i<=w.length;i++){A.push([u,v]);if(i===w.length)break;u+=2*a;v+=2*b;a+=w[i]*(i%2);b+=w[i];}return [A.slice(0,-1),A.at(-1),[a,b]]}

const gcd=(a,b)=>b?gcd(b,a%b):a, mod=(x,b)=>(x%b+b)%b;
function certify(w,N=8192) {
  const [A0,[T0,V0],state]=coeff(w),T=T0/2,K=w.length;
  if(V0||String(state)!=="11,0")throw Error("not a return");
  const A=A0.map(([u,v])=>[u/2,v/2]),m=T*N;
  const B=Math.max(...A.map(x=>x[1]))-Math.min(...A.map(x=>x[1]));
  const E=T*B/2; // midpoint Lipschitz error in units of 1/m
  let ct=0, sums=[0n,0n,0n,0n];
  const scale=1000000000n,Z=BigInt(m)*scale;
  const floor=d=>Z/BigInt(d), ceil=d=>(Z+BigInt(d)-1n)/BigInt(d);
  for(let c=1;c<T/2;c++)if(gcd(c,T)===1){
    const U=A.map(([u])=>mod(-u*c,T)), V=A.map(x=>x[1]), L=new Int32Array(K);
    let lo=m,hi=0;
    for(let i=0;i<N;i++){
      for(let j=0;j<K;j++)L[j]=mod(U[j]*N+V[j]*T*i,m);
      L.sort();let d=L[0]+m-L[K-1];
      for(let j=1;j<K;j++)d=Math.max(d,L[j]-L[j-1]);
      lo=Math.min(lo,d);hi=Math.max(hi,d);
    }
    sums[0]+=floor(hi+E); sums[1]+=ceil(hi);
    sums[2]+=floor(lo); sums[3]+=ceil(Math.max(Math.floor(m/K),lo-E));
    ct++;
  }
  return [T,ct,sums.map(x=>Number(x)/(ct*K*Number(scale)))];
}
const S=certify(short), L=certify(long);
if(!(S[2][0]>.4096&&S[2][1]<.4098&&S[2][2]>.6856&&S[2][3]<.6858
&&L[2][0]>.0863&&L[2][1]<.0905&&L[2][2]>.4330&&L[2][3]<.5578))throw Error("bounds");
console.log(S,L);

```

## Archive transfer

- [Twin-Pythagorean arithmetic tags](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/twin_pythagorean_124_20261026/arithmetic/check_arithmetic.py): distinguish a tested finite arithmetic tag from the property of the underlying objects. Here prime-by-prime admissibility is distinct from consecutive-prime realization.
- [Petersen/metagraph quotient audit](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/04-computation/petersen_check_s20fd.py): equal coarse order does not identify active adjacency. Equal repeat length here does not identify the circular gap geometry.
- [Lonely Runner repeated-step rounding](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/04-computation/lrc14_repeated_step_rounding_exclusion_thm2431.py): a nearest-grid error bound and an exact circular test are complementary. Here the former encloses the continuum extremum rather than replacing it.

This prices the admissible model, not occurrence on consecutive primes or the prime-2 leading boundary. In particular it cannot remove the root-dependent gap and height obligations left by the [actual-prime anchored fence](https://github.com/eliottcassidy2000/math/blob/4c88dabf099dc34fc8a526c43155972a9c73d2fc/research/gilbreath-prime2-aligned-parity-rank-deep-driver-fence.md).
