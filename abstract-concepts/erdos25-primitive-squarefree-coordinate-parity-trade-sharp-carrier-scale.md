# Primitive congruence-cylinder realization of quenched parity trades

**Exact abstract ordered-law construction, not an arithmetic counterexample to Erdős #25.** It answers the structural question at the end of [Littlewood's parity trade](https://github.com/eliottcassidy2000/math/blob/82d641c4c3d0ec893097276c3703f82c12887847/research/littlewood-erdos25-quenched-parity-union-moment-alias-tv.md): distinct modulus cylinders do not exclude those high-order aliases, even when the moduli form a divisibility antichain. But the total carrier measure has a sharp logarithmic price.

## Exact realization by literal congruences

Let n>=2, p_1,...,p_n the first n odd primes, and L=2^n prod p_i. For each named carrier i take the single CRT cylinder E_i with x=0 mod 2^n, x=1 mod p_i, x=0 mod p_j for j!=i. The cells are disjoint and all have Haar measure 1/L.

For every nonempty subset T of [n] define the physical mark as the multiples cylinder with modulus

    q_T=2^|T| prod_{j notin T} p_j.

These are distinct moduli >=2, all divide L. They form a primitive set (no one divides another): if q_T divides q_U, the odd-prime components force U subset T, while the dyadic exponent forces |T|<=|U|, hence equality. On carrier E_i, divisibility by q_T is equivalent to i in T.

Take the nonempty even subsets for one bank and all odd subsets for the other. Both have W_i=2^(n-2) on E_i, and all proper named union sizes match; the full union count differs by one, by the original parity argument. Define the two abstract ordered graph laws by V=W+1_E, E=union E_i, and no delayed excess outside E. Each uses ordinary Haar, actual distinct primitive congruence rows, and finite W. Their normalized quenched excess on E has exactly the earlier all-order-alias law, up to the common scaling n/L: all mixed moments of order <n agree, and TV of the scalar normalized-excess distributions reaches (1-1/M)^(M-1) at p=1/M, M=2^(n-1). TV is unaffected by the common nonzero scaling. But its absolute amplitude is only n/L, and the unnormalized excess is bounded by p n/L.

The proof needs no independence of the physical congruence events under Haar (the marks themselves are independent). No activation or empirical-limit realization of V has been shown. In particular this does NOT contradict #25: all the rows used here are finite families, and an artificial extra delayed hit cannot be claimed to arise from finite activation.

## Sharp exponent of the carrier measure

More generally suppose the two parity banks are realized by any distinct-modulus residue cylinders, with n disjoint measurable carriers E_i of possibly unequal measure, on each of which all the prescribed W=2^(n-2) original hits hold. For each i their intersection, if compatible, is a single coset modulo M_i=lcm of those W distinct moduli. Thus mu(E_i)<=1/M_i and tau(M_i)>=W.

The elementary divisor bound
    log tau(N) <= (log 2+o(1)) log N/log log N
suffices here. To prove the needed upper bound, fix 0<epsilon<1 and split prime factors at y=(log N)^(1-epsilon). Small primes contribute at most y log(1+log N/log 2)=o(log N/log log N). Large primes use log(e+1)<=e log 2 and sum e<=log N/log y. Take limsup then epsilon down to zero. Therefore tau(M_i)>=2^(n-2) forces log M_i>=(1-o(1))n log n (uniformly because the lower bound tends to infinity). The total carrier measure satisfies

    mu(E)<= n exp(-(1-o(1))n log n).

Conversely our elementary primitive construction has L=2^n prod p_i and log L=(1+o(1)) n log n by the classical prime number theorem (even p_n=O(n log n) suffices). Consequently the supremal possible total carrier mass for an exact named parity trade has

    -log sup mu(E) = (1+o(1)) n log n.

The same holds whether the moduli are merely distinct or required to be primitive. The upper bound applies to any realization of the named top parity difference of multiplicity >=1 since every carrier has at least W hits. This separates a distributional obstruction (constant TV on exact values) from an absolute arithmetic-mass obstruction (tiny carrier). It does not prohibit pooling many overlapping trades or a genuinely delayed mismatch supported on a different incidence pattern.

## Exact finite construction replay

```js
let ps=[3n,5n,7n,11n,13n,17n,19n,23n];let checks=0;
function bit(t){let n=0;while(t){n+=t&1;t>>=1}return n}
function inv(a,m){for(let x=1n;x<m;x++)if(a*x%m===1n)return x;throw Error("inverse")}
for(let n=2;n<=8;n++){
 let P=ps.slice(0,n),D=2n**BigInt(n)*P.reduce((a,b)=>a*b,1n),xs=P.map(p=>(D/p)*inv(D/p%p,p)%D);
 let Q=[];for(let t=1;t<1<<n;t++){let q=2n**BigInt(bit(t));P.forEach((p,i)=>{if(!(t>>i&1))q*=p});Q.push([t,q]);}
 for(let [t,q] of Q)for(let i=0;i<n;i++){if((xs[i]%q===0n)!==Boolean(t>>i&1))throw Error("incidence");checks++}
 for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){if(Q[i][1]%Q[j][1]===0n||Q[j][1]%Q[i][1]===0n)throw Error("primitive");checks++}
 for(let j=1;j<(1<<n)-1;j++){let e=0,o=0;for(let [t] of Q)if(t&j){if(bit(t)%2)e++;else o++}if(e!==o)throw Error("union");checks++}
}
```

## Three archival transfers

- [June S551 bounded-denominator completeness obstruction](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-n14-sieve-has-no-finite-completeness-witness-denominator-unbounded-s551.md) realizes a large collection of local divisibility predicates by one LCM. The exact intersection here is one coset modulo that LCM; it imposes the measure penalty.
- [May forbidden-H arithmetic density and Pascal thresholds](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/forbidden-h-arithmetic-density.md) identifies the exponential budget of completing a hereditary Boolean face. Here the parity trade requires exponentially many named incidences, not just a degree threshold.
- [July Fibonacci boxes and K4 matching coordinates](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/fibonacci-boxes-farey-and-the-k4-matching-triple-opus-20260728.md) retains the named pairing rather than only its quadratic output. The coordinate primes here retain the names of the carriers, while the extra dyadic exponent makes moduli incomparable. No false modular-free-factor analogy is imported.

Thus the #25 arithmetic step must rule out actual empirical delayed mass, not merely invoke distinctness or primitivity of modulus labels.
