# Exact finite and rare-event laws for Gilbreath ceiling cooling

Take an iid finite input tape in [0,H] for the simultaneous absolute-adjacent-difference triangle. Independently at each position, choose an endpoint with probability q in (0,1), with endpoints 0 and H equally likely conditional on an endpoint. Otherwise choose any value strictly between them. No model for actual primes is asserted.

The [maximum-apex endpoint theorem](https://github.com/eliottcassidy2000/math/blob/c2ce0d59e63dbc1f5dc16960154522464d8b441f/research/hardy_gilbreath_dyadic_cooling_max_apex_divisibility_20261214.md) upgrades to an exact cooling distribution. If A_(n,t) is the probability that row t of an n-site tape contains **no ceiling H**, counting a vanished row as safe, then for every t≥0,

    Σ_(n≥0) A_(n,t) z^n = R_t(z) / (1−(1−q)z R_t(z)),
    R_t(z) = Σ_(0≤l≤t) (qz)^l + (qz)^t (qz/2)/(1−qz/2).

In particular, if t→∞ with n q^(t+1)→s∈(0,∞), the probability that any H remains tends to

    1 − exp(− (1−q)s/(2−q)).

For the uniform ternary input {0,1,2}, the scaling is n(2/3)^(t+1) and the constant is 1/4. This is not the [moving cap-two sweep](https://github.com/eliottcassidy2000/math/blob/c2ce0d59e63dbc1f5dc16960154522464d8b441f/research/littlewood-gilbreath-cap-two-uniform-entrance-dyadic-cooling-window.md), whose boundary changes the scaling. No dyadic restriction on t is needed here.

## Run decomposition

A ceiling at depth t must have its whole t+1 ancestral interval in one endpoint run, and on that run the fold is scaled Rule 90. For an endpoint run of length l>t with fair labels, its l−t valid Pascal outputs are independent fair bits: as linear forms on the labels their first nonzero columns are distinct (each first coefficient is one). For l≤t there is nothing to check. Thus the weighted safe-run contribution to R_t is q^l z^l times 2^(-max(0,l−t)). Each non-endpoint separates two runs, regardless of its value, with factor (1−q)z. Empty runs between consecutive separators are allowed. Summing over the number of separators gives the exact formula.

In an infinite iid tape, successive endpoint runs terminated by one non-endpoint are iid. The complete-run length is geometric with P(L≥t+1)=q^(t+1); conditional on reaching that length, the number J=L−t of Pascal outputs has law P(J=j)=(1−q)q^(j−1). A full run has a ceiling hit with probability q^(t+1)(1−E 2^(-J))=q^(t+1)/(2−q). Among the first n sites the number of complete runs divided by n tends to 1−q in probability, by the law of large numbers for the separators. Sandwich the event of no marked complete run between the corresponding probabilities for deterministic counts (1−q±ε)n; no independence between the stopping count and the marks is needed. The final truncated run has probability at most q^(t+1) of being long enough to contribute. Sending ε to zero proves the limit. Because a fold cannot increase the global maximum, this also describes the first time the tape loses its initial ceiling.

The replay below checks all uniform ternary tapes through length 9 directly against the integer version of the generating function.

```js
const F=a=>{for(let t=a.length-1;t;t--)for(let i=0;i<t;i++)a[i]=Math.abs(a[i]-a[i+1]);return a[0];};
for(let n=0;n<=9;n++)for(let t=0;t<=n+1;t++){
 let exact=0;
 for(let w=0;w<3**n;w++){let x=w,a=Array.from({length:n},()=>{const z=x%3;x=x/3|0;return z;});
  if(a.every((_,i)=>i+t>=n||F(a.slice(i,i+t+1))!==2))exact++;
 }
 let R=Array.from({length:n+1},(_,l)=>2**Math.min(l,t)),B=[];
 for(let j=0;j<=n;j++){let z=R[j];for(let l=0;l<j;l++)z+=R[l]*B[j-1-l];B.push(z);}
 if(B[n]!==exact)throw Error([n,t,exact,B[n]]);
}
```

## Biased endpoints separate consecutive depth sequences

Now let the conditional probability of H at an endpoint be p in (0,1), not necessarily 1/2. Put h=2p(1−p) and D=1−q(1−h). If n q^(t+1)→s, then the no-ceiling limits along two successive types of depth are
$
egin{array}{ll}
t=2^k:& \exp[-(1-q)s\,h/D],\\
t=2^k-1:& \exp[-(1-q)s\,(1-(1-q)/(2D))].
\end{array}
$
They are distinct whenever p≠1/2. In the matched scaling, the depth just before a power of two retains ceilings more often. The difference between the conditional hot-run probabilities is (1−q)(1/2−h)/D.

For a fixed number J of available outputs in a run, at t=2^k each Pascal read uses just its two endpoints. When J≤t these pairs are disjoint, so the no-hit probability is (1−h)^J. At t=2^k−1 the first read uses the whole initial window, and consecutive parities differ by the XOR of one departing and one arriving bit. When J is fixed those increment pairs are disjoint and have probability h of a flip. The initial parity is asymptotically fair conditional on the increments because it includes t+1−(J−1) independent untouched bits, whose signed parity expectation tends to zero. Hence the no-hit probability tends to (1/2)(1−h)^(J−1). Average each over the geometric J (truncate the geometric tail before taking the limit), then use the same renewal sandwich as above. The fair case collapses back to the single constant.
