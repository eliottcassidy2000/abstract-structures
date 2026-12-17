# Orbit-selective CRT repair: a four-direction code over every prime

The [two-direction conflict coloring](https://github.com/eliottcassidy2000/math/blob/6b2cbea10575b414a084577f1dc70af7edec1946/research/ramanujan-joined-crt-complement-repair-conflict-coloring.md) assigns a binary column to each named orbit. A read selects the orbits marked 1 in its row. After each orbit generator is normalized, the bank works exactly when, for each prime p, the columns indexed by orders divisible by p are independent over F_p. This is the [marked-lattice](../concepts/marked-integral-lattice/README.md) distinction between rational and integral recovery. Read selection is algebraic, not physical realizability by a speed.

## Transfer from binary to integral, and its first failure

If every column is marked 1 in the same row, any surviving set of at most four columns that is independent mod 2 has a unit minor over the integers. The shared row is nonzero on that set, so extend it to a row basis mod 2. Subtract the first chosen column from the rest and expand along the shared row. Each remaining row has entries all in {0,1} or all in {0,-1}; change signs to obtain a 0/1 determinant of order at most three. A 3 by 3 binary determinant has magnitude at most 2: a determinant of magnitude 3 would require all three terms of one sign and none of the other, but the three permutations of either sign already cover all entries. The chosen determinant is odd, hence is ±1.

Both qualifications matter. Without the shared mark, J_4-I_4 has determinant -3: the four columns are independent mod 2 and indiscernible as a full rank test mod 3, although all triples have unit minors by the same size-three determinant bound. With the shared mark, five columns already suffice for failure: take one column (1,0,0,0,0) and the four columns obtained by putting a 1 above J_4-I_4. The determinant is again -3. These examples are exact finite obstructions to using a binary check by itself at higher ranks.

## Sharp universal bank on up to eleven named orbits

Fix n named orbits and require the bank to work for **every** later order assignment with at most four orbits at any one prime. This is stronger than asking for a bank customized to one order assignment. It is equivalent to requiring every quartet of columns to have full rank over every prime (for n<4 use all the columns). In particular, every quartet must be independent mod 2. The zero syndrome, singleton syndromes, and pair syndromes must be distinct, giving 2^k ≥ 1+n+binom(n,2) for k rows. This is the syndrome-packing argument from [Hamming's original paper](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x).

For n=4 through 11 the sharp budgets are **4,4,5,6,6,7,7,7**. Two cases need more than the packing bound:
- At n=7 and k=5 the kernel contains two independent weight-at-least-five binary words. Their XOR has weight at most four, since their union has size at most seven, a contradiction.
- At n=9 and k=6 take a three-dimensional kernel subspace. Its seven nonzero words have total weight at least 35 and at most 36; this total is divisible by four because each active coordinate contributes four. Thus six words weigh five and one weighs six. But parity is a linear functional, so the number of odd words is either zero or four, not six.

For upper bounds take the k identity columns followed by the given extra bit-mask columns (the first coordinate is the low bit):
    
| n | k | extras |
|---:|---:|:---|
|4|4|none|
|5|4|15|
|6|5|31|
|7|6|63|
|8|6|15,51|
|9|7|15,51|
|10|7|15,51,85|
|11|7|15,51,85,106|

The following exhaustive determinant replay directly checks a unit minor for each of the 792 quartets across the eight banks. No field sampling is used. The same proof shows why the bank can be chosen without the order tuple, but does not show that a physical clock realizes the read rows. The next test is to intersect this finite certificate with the set of rows realizable in one physical clock.

```js
function* choose(xs,k,i=0,a=[]){
  if(!k){yield a;return;} 
  for(;i<=xs.length-k;i++)yield*choose(xs,k-1,i+1,[...a,xs[i]]);
}
function det(A){
  if(!A.length)return 1;
  return A[0].reduce((s,x,j)=>s+(-1)**j*x*
    det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);
}
let checked=0;
for(const [k,X] of [[4,[]],[4,[15]],[5,[31]],[6,[63]],[6,[15,51]],
                    [7,[15,51]],[7,[15,51,85]],[7,[15,51,85,106]]]){
  const R=Array.from({length:k},(_,i)=>i), C=R.map(i=>1<<i).concat(X);
  for(const cs of choose(C,4)){
    if(![...choose(R,4)].some(rs=>Math.abs(det(rs.map(r=>
      cs.map(c=>c>>r&1))))===1))throw Error("no unit minor");
    checked++;
  }
}
if(checked!==792)throw Error("count");
```

## Cross-field archive tests

- [Tournament Walsh–Hadamard expansion](https://github.com/eliottcassidy2000/math/blob/7407895d7f47dc0672da6cb15a5a06939833825a/01-canon/theorems/THM-163-H-walsh-hadamard-structure.md): reversal annihilates every odd coefficient, while the quadratic part only sees the score variance. Here nullity mod 2 is a different lossy observation: the determinant-3 board explicitly passes it. Keep the marked four-column witness, not just the pair summary.
- [Aliquot prime-port inversion](https://github.com/eliottcassidy2000/math/blob/7407895d7f47dc0672da6cb15a5a06939833825a/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/session69-aliquot/source/aliquot_fibers.py): the historical inversion splits off an exponent-one factor through the single relation s(ap)=s(a)p+σ(a) for p∤a. That elimination works only with the named coprime core; likewise the unit-minor proof needs the same all-ones row in the retained submatrix, not independent choices of a row at each prime.
- [Neményi–Mac Lane compressed pentagon](https://github.com/eliottcassidy2000/math/blob/7407895d7f47dc0672da6cb15a5a06939833825a/research/nemenyi-mac-lane-prime-power-closed-pentagon.md): marked transport is coherent but some eliminators are not units at p=3. The J-I test gives a separate four-direction model of that characteristic-three obstruction; in the CRT bank one can replace a determinant of size three by a unit minor without changing the requested four orbit coordinates.
