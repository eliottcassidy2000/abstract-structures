# Entropy and the sharp parity likelihood under fair shorter words

The [checkerboard drift result](https://github.com/eliottcassidy2000/math/blob/79e1a9a1c8380492bfce436b6b3ac7eeddb46ad2/research/ramanujan-gilbreath-fair-short-word-exact-drift-checkerboards.md) treats total absolute conditional bias. Entropy distinguishes how that bias is distributed. Put m=2^(b−2), and normalize each checkerboard coordinate as t_u=2^b δ_u∈[−1,1], with u the interior word. For stationary (b−1)-step Markov tapes with fair (b−1)-words, the absolute bias is ε=m^(-1)Σ |t_u|, and the entropy rate in bits is

    h=m^(-1) Σ H₂((1+|t_u|)/2).

For arbitrary stationary processes realizing the same b-word law, conditioning on the full past can only reduce this entropy. The Markov tape attains the upper bound; it also minimizes the absolute bias for those frequencies.

**Exact entropy range in the Markov class.** Write mε=k+r with k integer, 0≤r<1. The maximum is H₂((1+ε)/2), by strict concavity, attained precisely by equal magnitudes. The minimum is 1−(k+1−H₂((1+r)/2))/m, with the same expression applying at r=0, including ε=1. Concavity makes the minimizing allocation concentrate on k full-bias interiors, at most one fractional interior, and unbiased elsewhere: shifting mass between two interior coordinates to an endpoint cannot raise the minimum. Thus at the same drift budget the least entropy deficit can be quadratic, 1−H₂((1+ε)/2)∼ε²/(2 ln 2), whereas the greatest is linear at the grid points mε integer. In particular two banks with the same mean drift can have different likelihood costs.

**Full-parity tilt, with or without the short-word constraint.** For a prescribed odd fraction p on consecutive b-bit windows, any stationary tape has entropy rate at most H₂(p). Indeed, with the past known, a new raw bit is bijective to the newly completed window parity, so its conditional entropy is at most H₂(p). The upper bound is attained by drawing iid Bernoulli(p) parities and reconstructing the raw tape successively from a uniform initial (b−1)-bit state. Every context then stays exactly uniform: for each target context its two predecessor probabilities add to one. For 0<p<1 this chain is irreducible, and equality forces the next parity to be independent of the full past, so the stationary entropy maximizer is unique. The corresponding checkerboard has uniform magnitude ε=|2p−1|; no extra entropy is lost by requiring fair shorter words.

On a finite tape of n≥b sites the raw-to-(initial context, successive parities) map is a bijection. Under the fair tape the n−b+1 parity bits are exactly iid fair despite the overlapping windows. The log-likelihood ratio (base two) of the tilted maximizer against the fair tape is therefore exactly

    J log₂(2p)+(n−b+1−J) log₂(2(1−p)),

where J is the number of odd windows. The KL divergence is (n−b+1)(1−H₂(p)). This is a solvable *consecutive-window* benchmark, not a corresponding independence or entropy bound for named prime-gap cubes.

Archive parallels: [Bernoulli resultant corner constants](https://github.com/eliottcassidy2000/math/blob/4212bbf7010b652dacd7517b2f0a240b790e0765/01-canon/theorems/THM-3030-eighth-resultant-jet-and-corner-constant-closed-forms.md) distinguish a closed finite slice from its conjectural continuation; [cycle-count Walsh audit](https://github.com/eliottcassidy2000/math/blob/8575fd37bd6689e8903fc1047efb097417d28ca9/05-knowledge/results/cycle_walsh_decomposition.out) isolates a parity-visible component from a hidden one; [safe Mahler codes](https://github.com/eliottcassidy2000/math/blob/49de77788cf3c8152627b53df41b59a14a3097cc/01-canon/theorems/THM-4654-safe-mahler-codes-contract-collatz-logarithmic-memory-and-complexity-approximation.md) keep a short follower state so that a long chronological tape can be reconstructed. Here the exact parity-context bijection is the proof mechanism.

Finite replay: exhaustive inversion-multiplicity check for 70 (b,n) pairs.

```js
let tested=0;for(let b=2;b<=8;b++)for(let n=b;n<=14;n++){const h=new Uint32Array(1<<(n-b+1));for(let x=0;x<1<<n;x++){let word=0;for(let j=0;j<=n-b;j++){let u=(x>>j)&((1<<b)-1),p=0;while(u){p^=1;u&=u-1}word|=p<<j}h[word]++}if(h.some(i=>i!==(1<<(b-1))))throw Error([b,n]);tested++}console.log(tested);
```
