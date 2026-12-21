# Exact sevenfold-pair steering is sparse in height

The [all-moduli paired theorem](https://github.com/eliottcassidy2000/math/blob/0d63d7992520c84a91ac89ddeacc8424d4dfcbe2/research/nemenyi-chan-pak-sevenfold-pair-family-all-moduli.md) supplies strong tournaments with counts P and 7P in every compatible residue. **In the actual steering grammar used for that theorem, only O(X^(13/20)) distinct lower counts P lie below X.** In particular there are odd residues modulo each sufficiently large M whose smallest witness from this grammar has size at least a constant times M^(20/13). This restricts the steering grammar, not the [paired compiler on arbitrary seeds](https://github.com/eliottcassidy2000/math/blob/49256ebbbef23ceafe7955fb9c2a328f37493545/research/nemenyi-chan-pak-four-register-lock-escape-sevenfold-compiler.md).

## A positive weighted register

Start with the four seeds (9,10), (155,186), (5,6), (279,310) from the [dyadic setup](https://github.com/eliottcassidy2000/math/blob/0bfc6e1901c6428ae4ad631a5d9719ceecc3ba22/research/lagrange-chan-pak-marked-tower-all-moduli.md). Enlarge the steering language to arbitrary words in the physical macros A_x=[[1,x],[2,x]] for x=2^j, j≥2. Put d=k-h and W=h+(7/10)d. Initially d≥0 and after every step d'=h. Direct calculation gives
```
W'=(x+1.7)h+xd ≥ (x+1.7)W,
```
since x−0.7(x+1.7)≥0.01 when x≥4. The final read P=9h+22k is at least W. For s=13/20 the sum S=Σ_{j≥2}(2^j+1.7)^(-s) is less than 1. This makes the sum of P^(-s) over all words finite: bound the contribution of words of length m by the sum of the four initial W^(-s) times S^m. Every word yielding P≤X contributes at least X^(-s). At least M/2 residue classes are compatible; putting fewer than M/2 witnesses below X proves the overshoot claim. With a locked dyadic width r≥3, the same argument holds with any s>0 satisfying Σ_{j≥r}(2^j+1.7)^(-s)<1, and bounds the count relative to the incoming W. A simple sufficient test is 2^(-rs)/(1−2^(-s))<1.

## The full pair has a forced reverse

The same four seeds have v₂(k)=1, and this holds after every physical macro. Given the outgoing pair (H,K), a nonempty word has immediate predecessor
```
h=K−H,     x=2^(v₂(2H−K)−1),     k=(2H−K)/x.
```
This uses K=H+h, and 2H−K=xk. Test positivity, x≥4, integrality and the odd/even pattern, then recurse until hitting a seed, rejecting a failed branch. There is no choice of last physical letter; this is different from taking arbitrary positive powers to simulate inverse steps modulo M. For the scalar P alone, the lost datum is the preceding h: P=31H+22h, so h is fixed modulo 31 but need not be uniquely determined. The sparse read bound does not assume this projection is injective.

Integer check for the pressure bound:
```js
const q=[322613,228349,154461,101635,65855,42325,27088,17300,11037,7038,4486,2860];
for(let i=0;i<q.length;i++)
  if(BigInt(q[i])**20n*(10n*(1n<<BigInt(i+2))+17n)**13n<10n**133n) throw Error(i);
if(q.reduce((a,b)=>a+b,0)!==985047) throw Error("sum");
if(638n**20n*2n**13n<1000n**20n) throw Error("base");
if(638n**14n>=2172n*1000n**12n) throw Error("tail");
```
The first twelve terms are at most 0.985047; the remaining geometric tail is below 0.006.

Three archive parallels: [stable automorphism retract](https://github.com/eliottcassidy2000/math/blob/3e0623e56f136ff0f37728b4561f2cfc7c8fe65a/research/collatz-automorphism-loop-stable-retract-and-affine-obstructions.md) separates quotient reversibility from reaching a physical rung; [bilateral length marking](https://github.com/eliottcassidy2000/math/blob/a189682ad0c04aa0c3ed2915dad05676d05b995b/research/heraclitus-chan-pak-bilateral-carry-collision-and-reversible-length.md) likewise restores reverse decoding by retaining a missing datum; [physical graft content](https://github.com/eliottcassidy2000/math/blob/982aa4ff7dd88790aaad96ab0bf1cd4edc1aa95c/01-canon/theorems/THM-5107-physical-graft-content-excludes-cofactor-seven.md) shows why modular normalization cannot replace a height bound on actual realizations.
