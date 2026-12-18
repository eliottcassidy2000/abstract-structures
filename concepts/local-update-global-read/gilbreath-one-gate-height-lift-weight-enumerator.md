# The exact height-lift enumerator for a one-load Gilbreath tape

This refines the [cap-three all-length gate census](https://github.com/eliottcassidy2000/math/blob/4523ffc1c394c6761e6485cff887df948fb2f117/research/gilbreath-cap-three-exact-hot-lift-count-all-lengths.md): for each gate word and each prescribed initial height parity, count actual integer lifts, including the entire weight spectrum of their raised bits. This uses the [last-active-row criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/5888ce60b29d395411dd53621e08ee30d4d833f8/concepts/local-update-global-read/gilbreath-one-gate-exact-height-three-lift-test.md).

## Extremal rigidity for ordinary differences

If a length-(t+1) word of integers in [0,H], H>0, has order-t ordinary absolute-difference apex H, all its initial entries lie in {0,H}. This holds for every H, not just H=2 or 3. Induct on t. The two parents of the apex are H and zero, so induction gives the assertion on all but the opposite endpoint. In the zero parent's cone every source but that one endpoint is a multiple of H. Taking absolute differences preserves divisibility by H off the endpoint chain and preserves the endpoint residue up to sign on its chain. The apex zero therefore forces that endpoint to be a multiple of H also. Conversely a word in {0,H} is exactly binary XOR scaled by H, so its apex is H iff the Pascal parity is odd.

## Apply this to the named blocks

Let the tape have length T, last active row at t, and phase a modulo P, the least power of two strictly above t. For t=0 use phase a=0 and P=1. Put n=T−t and d=t+1. Only positions i ≡ a mod P on the last active row can attain height 3: they are exactly the positions with a full zero gate cone beneath them. Indeed a maximum-height trace requires every gate along it to be zero, which forces the entire length-t initial gate interval to be zero by nested Pascal checks. The zero interval has phase a, since t consecutive zeros determine the solution of Δ^t b=1 uniquely. The corresponding initial height blocks of length d are disjoint, since P≥d.

Fix initial parity p on the T+1 heights, with heights p_j+2q_j. If Δ^t p is not the all-one row, there are no hot lifts. Otherwise, restrict to the s eligible positions i that are also binary submasks of n. On each corresponding block, the rigidity lemma says there is **exactly one** choice of its d high bits that makes height 3: q agrees with p there, so the height word is 3p. Its Pascal parity is 1 by the requirement on p. Write w_j for the number of ones in p on block j. All other choices on that block miss, and the final apex is hot exactly when an odd number of block hits occurs.

Writing L=T+1, the generating function by raised-bit count is therefore
```
(1+z)^(L−ds) / 2 · [(1+z)^(ds) − ∏_{j=1}^s ((1+z)^d − 2 z^w_j)].
```
For s=0 this is zero. In particular the minimum number of raises is min_j w_j: every w_j>0, and the all-low choice on every other block is a miss. This also gives the exact minimum number of starting 3s, since the optimum raises only 1-valued parity sites in one lowest-weight block. The number of lifts at z=1 depends only on t and s, not on which allowed parity word was fixed.

For independent uniform original heights in {0,1,2,3}, the hot probability conditional on this tape is
```
2^(−(T+1−t)) · [1 − (1−2^(−t))^s] / 2.
```
The first factor is the fraction of allowed initial parity words; conditional on parity, each block has independent hit probability 2^(−d). For t=0 the bracket is interpreted as zero if s=0. Equivalently s is zero if a is not a submask of n mod P, and otherwise 2^popcount(floor(n/P)). This is for each nonzero one-load tape, not the separate all-zero tape.

## Exhaustive numeric replay through T=7

```js
function ht(a,b){
 while(b.length){let c=b.map((g,i)=>{let d=Math.abs(a[i]-a[i+1]);return d-2*(g&&d>=2&&!Math.min(a[i],a[i+1]));});a=c;b=b.slice(1).map((v,i)=>v^b[i]);}
 return a[0]>1;
}
for(let T=1;T<=7;T++)for(let t=0;t<T;t++){
 const P=2**Math.ceil(Math.log2(t+1)),n=T-t,d=t+1;
 for(let a=0;a<Math.min(P,n+1);a++){
  const b=Array.from({length:T},(_,i)=>(((i-a+P)&(P-1))&t)===t?1:0);
  const s=Array.from({length:n+1},(_,i)=>i).filter(i=>(i&n)===i&&i%P===a).length;
  const Z=1n<<BigInt(d),ex=s? Number(Z**BigInt(s)-(Z-2n)**BigInt(s))*2**(T+1-d*s-1+t):0;
  let found=0;for(let k=0;k<4**(T+1);k++)found+=+ht(Array.from({length:T+1},(_,i)=>k>>(2*i)&3),b);
  if(found!==ex)throw [T,t,a,s,found,ex];
 }
}
```

## Archive connections

- [The six-coordinate Sudoku ghost bank](https://github.com/eliottcassidy2000/math/blob/8ba6154e5b29ad58fe82a76e27d1d89206a0656a/research/sudoku-sixty-four-ghosts-one-lie.mjs) counts error choices in a named coordinate model. The cone spectrum likewise counts assignments, rather than just existence, but independence comes from disjoint source blocks instead of disjoint error transcripts.
- [The signed 9/8 Collatz reverse tree and aliquot joins](https://github.com/eliottcassidy2000/abstract-structures/blob/882aef47481bb01c90f2dc45a6411b8c7f7d96ab/concepts/guarded-computation/collatz-nine-eight-spill-stable-reverse-tree-and-aliquot.md) transfers branch legality using the unspent modular residue. The extremal proof here tracks the single endpoint residue through every absolute-value switch, not just through linear choices.
- [Even Mersenne centered packings](https://github.com/eliottcassidy2000/abstract-structures/blob/5a242a971b65ad88565717e24dbffe8cdd12e6d9/abstract-concepts/even-mersenne-centered-packings-affine-code-and-exact-defect-weight.md) first describe a parity code, then apply a scalar weight test. Here the exact repair uses the product of independent block weight polynomials, and remains sensitive to the specified height parities.

No independence claim for prime data is made. The formulas concern the named finite synthetic cones.
