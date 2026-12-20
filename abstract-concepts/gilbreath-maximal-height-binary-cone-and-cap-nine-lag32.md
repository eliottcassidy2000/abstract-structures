# An absolute-difference maximum requires a wholly binary cone

Let (M>0) be an integer, and let a length-((d+1)) integer tape (w) lie in ([0,M]). Use `D(w)_i=|w_(i+1)−w_i|`. Its depth-(d) apex is (M) **if and only if** both tests hold:

1. **Every input in the entire cone**, not just the odd-Pascal support, belongs to ({0,M}).
2. The XOR of ([w_j=M]) on the odd-Pascal support ({j:j\mathbin{\&}d=j}) is one.

First test proof: a maximal parent has children (0,M) in either order. Inductively the child equal to (M) has all its input values divisible by (M). The other child shares all but one of its inputs with that cone. Along its extreme edge, at each step the only possibly nondivisible value is replaced by its difference from a divisible value; hence it is divisible by (M) if and only if the old value was. Since that child is zero, the extra extreme input is divisible too. As all entries lie in ([0,M]), there are no other divisible values. Conversely on ({0,M}) difference is (M) times XOR and the usual Pascal formula applies, proving both directions. In particular when (d\ge2) is dyadic, an interior nonbinary input can kill an extreme-input XOR pulse even though it has zero Pascal coefficient.

## Cap-nine late rows

Start with a consecutive-prime gap segment in ({2,6,10,14,18}). Write (a=(g-2)/4) and (b=a\bmod2), marking gaps 6 and 14. By [Gauss's wheel-backed reductions](https://github.com/eliottcassidy2000/math/blob/ed62dc81bbea37bd6f429ff81cbd4f9af301ac71/research/gauss-gilbreath-cap-nine-maximal-heights-4-and-32.md), from row 32 the normalized entries lie in ({0,1,2}). Write (y=D^{32}a). The depth (32+r) full-gap cell at (i) equals 8 exactly when:

- (b_j=b_{j+32}) for every (i\le j\le i+r);
- the XOR of the indicators ([y_{i+k}=2]) for (k\mathbin{\&}r=k) is one.

Indeed, parity always obeys Pascal, and at depth 32 the parity coordinate is (b_j\oplus b_{j+32}). The first test is therefore exactly the wholly binary cone test for (y), while the second is its final XOR. More generally, for any ternary row (v), its high bit at any depth is the ordinary Pascal high-bit output times the indicator that the **entire starting parity interval is zero**. This replaces the apparently path-dependent product of gates with a single interval test. For a row already bounded by 4 in normalized units, the same maximum lemma restricts every ancestor of a raw height-16 cell to gaps 2 and 18, independently of the wheel.

This does not assert that 8 disappears before the cap-nine wheel ceiling, or control the prime-2 wall. It gives an exact stopping certificate: once the largest lag-32 matching interval in a gap tape has length (L), no 8 can appear at a depth of at least (32+L). Empty tails should be interpreted only where the requested cone exists. The criterion requires all lag matches, not only those in the much sparser Lucas support.

## Cyclic consequence

For a cyclic tape of (N) sites with at least one input outside ({0,M}), maxima have disappeared by step (N-1). The uniform deadline is sharp for (M\ge2,N\ge2): put a single nonbinary entry at site (N-1), a single (M) at site 0, and zero elsewhere. Site 0 still has value (M) at step (N-2). For the wholly binary sector, the rank at depth (d) is (N-\min(d,2^{v_2(N)})): use multiplication by ((1+X)^d) modulo (X^N-1) over (mathbb F_2); the multiplicity of (X+1) is (2^{v_2(N)}). Thus loss of a mixed-sector peak is different from a nilpotency assertion for the binary sector.

## Checked transfers

- [Syracuse finite-section ranks](https://github.com/eliottcassidy2000/math/blob/b6c8059de4157005338e022546b8616732376306/01-canon/theorems/THM-4821-syracuse-ulam-finite-section-mod-2k-is-rank-one-plus-nilpotent-index-k-minus-1-jordan-type-binomial-mixing-singular-gap.md): separate an exact deadline for a transient state from the persistent sector. Here the mixed maximal sector has deadline (N-1) while the binary cyclic sector has the explicit rank above.
- [Composable tournament seam](https://github.com/eliottcassidy2000/math/blob/b6c8059de4157005338e022546b8616732376306/05-knowledge/results/session268_composable_tournaments_20261111/automata/PROOF.md): the anonymous path-cover profile cannot detect a marked internal operation inside a module. Analogously the Pascal output alone misses an interior mark; preserving the full cone predicate repairs precisely that invisible coordinate.
- [Singer projective sheets](https://github.com/eliottcassidy2000/math/blob/b6c8059de4157005338e022546b8616732376306/05-knowledge/results/sheet_return_compiler_20261103/README.md): the chart loses a scale phase when only the quotient is retained. Here an exact height of 8 needs both the residue clock and the height mark; the lag clock alone does not determine the final XOR.

## Finite regression

This exhaustively checks 2,601,038 words for maxima 2 through 5 and depths 0 through 7. The proof above is uniform.

```js
console.log((()=>{
let checks=0;for(let M=2;M<=5;M++)for(let d=0;d<=7;d++){
 const N=(M+1)**(d+1);for(let k=0;k<N;k++){
  let x=k,a=[];for(let j=0;j<=d;j++){a.push(x%(M+1));x=Math.floor(x/(M+1));}
  let r=a.slice();while(r.length>1)r=r.slice(1).map((v,i)=>Math.abs(v-r[i]));
  let e=0;if(a.every(v=>v===0||v===M)) for(let j=0;j<=d;j++)if((j&d)===j)e^=Number(a[j]===M);
  if((r[0]===M)!==Boolean(e))throw Error([a,d,M,r[0],e]);
 }checks+=N;
}return checks;})());
```
