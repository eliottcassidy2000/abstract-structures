# Prime-wheel censorship of Gilbreath first-cooling tomography

## Setup

For a nonnegative front x=(x₀,…,xₙ₋₁), append a **positive** half-gap h. Put y₀=h and yᵢ₊₁=|yᵢ−xᵢ|. The observation Fₓ(h) is the least i with xᵢ≥2 and yᵢ₊₁≤1, or ∞ if there is none. The named parity row of x is known. The [unrestricted right-endpoint inverse](https://github.com/eliottcassidy2000/math/blob/a4395a2627ff18978338adbbcee60df5fee28958/research/fermat-gilbreath-first-cooling-right-endpoint-inverse.md) and the [single-parity inverse](https://github.com/eliottcassidy2000/math/blob/f9b6d97c34c6ba2027c9233e1ec2628fb0086367/research/gilbreath-first-cooling-right-edge-tomography.md) reconstruct the front. This note asks what happens when candidate next primes are screened instead. It extends the [reflection-alias example](https://github.com/eliottcassidy2000/math/blob/d532a3906adbe6b6664485d30ebca8f353c6f126/research/hardy-gilbreath-one-site-mod4-cooling-alias.md) in a different direction.

## Adjacent-pair theorem

Let H be the allowed subset of the positive half-gaps. If H meets every consecutive pair, the whole restricted function Fₓ on H and the named parity row recover x. More generally we only need H to meet {Sᵢ,Sᵢ+1} for each actual hot site, where Sᵢ=Σ_(j≤i) xⱼ.

For a hot i, at h=Sᵢ and h=Sᵢ+1 the affine branch remains nonnegative through the site. At every earlier site the remaining mass is at least xᵢ≥2, and at i the output is 0 or 1. For h>Sᵢ+1 no site through i cools. Thus every hot site appears in the image of the restricted oracle, and the maximal h giving i is either Sᵢ or Sᵢ+1. The parity row tells which by giving Sᵢ modulo 2. Recovered cumulative sums give hot heights by subtraction; at every other site the parity bit is its height. In particular, excluding one fixed residue class modulo any m≥2 preserves reconstruction. For a prime base p>3, the screen 3 ∤ p+2h therefore preserves it.

There is an almost converse for arbitrary H: every forbidden pair {k+7,k+8}, k≥0, gives an alias between the length k+3 fronts
```
A = (1 repeated k times, 3, 2, 0),
B = (1 repeated k times, 3, 2, 2).
```
They have identical named parity. If h≤k the cold prefix sends h to 0 or 1; otherwise it strips k. Call the result u. Beyond the common 3 and 2, the final 2 in B first cools iff |u−3|=4 or 5, i.e. u=7 or 8 (the branch near zero cannot reach 4). No other read can distinguish A and B. Both fronts are realizable by positive half-gap tapes: invert one append by taking the predecessor cells xᵢ+xᵢ₊₁ and the last gap x₀; after one inversion these witnesses have strictly positive entries.

## The wheel 3×5 already breaks injectivity

For p=11 and k=0, A and B disagree only at h=7,8, yielding 25 and 27. Thus they agree on *all* h with gcd(11+2h,15)=1. In particular the aliases even agree on *all* candidate h for which 11+2h is prime, not just the next one. The common finite profile is (h,depth)=(1,1),(3,0),(4,0),(6,1).

A stronger pair, (9,6,3,2,4,0) and (9,6,3,4,2,0), also agrees on every allowed h at p=11. Parity, histogram, hot mask, maximum, and old apex all coincide. The unrestricted responses differ exactly at h=20,22,23, giving 51,55,57. To verify, the full finite-difference table is
```
 h |    20       22       23
 A |     3        ∞        4
 B |     4        3        3
```
All h>25 have ∞ in both fronts by the total mass bound. Both tapes again have positive predecessors. This proves the information loss under genuine primality censorship in the *probe alphabet*. It does not claim that these starting fronts come from consecutive primes. The next prime is only one member of the hypothetical bank; even a modulo-3 reconstruction with the full bank cannot be applied to the untouched prime-2 wall without a new input.

## Exact replay

```js
const first=(a,h)=>a.findIndex(x=>{h=Math.abs(h-x);return x>=2&&h<=1});
const diff=(a,b)=>Array.from({length:1+Math.max(
  a.reduce((u,v)=>u+v,0),b.reduce((u,v)=>u+v,0))},(_,j)=>j+1)
  .filter(h=>first(a,h)!==first(b,h));
if(diff([3,2,0],[3,2,2]).join()!=="7,8") throw Error("small");
if(diff([9,6,3,2,4,0],[9,6,3,4,2,0]).join()!=="20,22,23") throw Error("marked");
for(let k=0;k<200;k++) {
  const s=Array(k).fill(1);
  if(diff([...s,3,2,0],[...s,3,2,2]).join()!==[k+7,k+8].join())
    throw Error("adjacent");
}
```
The modulo-3 inverse was additionally checked on 39,214 front/residue-class cases: lengths 1 through 5, heights 0 through 6, and both nonzero classes of p modulo 3.

## Three separate archive tests

- [Lonely-runner resonance ladder](https://github.com/eliottcassidy2000/math/blob/657c77846415430de603e501a042642a7e9a09c2/07-reflections/the-resonance-ladder-is-the-spectrum-mechanism-kps-S36.md): what matters is an allowed rung in a *particular* short interval. The two near-edge points in this proof are the finite analogue; adding a second modulus can erase both.
- [Tournament cut-vertex transfer](https://github.com/eliottcassidy2000/math/blob/93231731e67cc8b3120462763f5e04da15472fb2/01-canon/theorems/THM-4655-strong-tournament-balance-lemmas.md): carry the seam state rather than just total path count. Here a prefix of k binary ones is an exact seam transfer: an affine decrement above k, a parity state below.
- [Paley block designs and cycle covers](https://github.com/eliottcassidy2000/math/blob/08b02f8fe62ddd8b01cc547d4ebe79dba1f23793/07-reflections/barvinok-bibd-qr-triangle.md): the useful question is joint incidence, not the marginal strength of the observer. Each of the 3 and 5 filters alone keeps tomography; their intersection fails. Use the balanced-incidence discussion from that note, not its incidental claim that all directed tournament cycles have odd length.
