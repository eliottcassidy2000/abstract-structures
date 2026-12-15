# Zeckendorf–Ferrers addresses and integral Hodge tests: which marked lines suffice?

Start with [Lagrange's three-bit split-line cube](https://github.com/eliottcassidy2000/math/blob/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e/research/eight-plane-zeckendorf-ferrers-marked-split-line-cube.md), the [actual Ferrers norm fibers](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md), and the [marked-family saturation proof](https://github.com/eliottcassidy2000/math/blob/6674c84c4755d4d10b42a69d128f5bc8fa1a793e/research/eight-plane-det-cover-complete-saturation-by-splitting-test-line.md). The two three-bit addresses have the same combinatorics: conjugating all three split prime factors complements the golden-ideal address, while deck exchange complements the three sheet incidences. The golden norm forgets the address; the Hodge pairing with the sum S retains only its Hamming layer. They are not a map from arithmetic seeds to curves on the pinned sextic.

## Replace the scalar pairing by a fault-aware integral test

Let x_i be the pairing, either zero or one, of a marked lifted line with C_i^+. Its pairing with H is one. Testing a formal pure-coordinate class aH + sum b_i C_i^+ therefore reads the affine form a+b·x at the marked cube point x. A rational class in this span is integral whenever the tests contain a unimodular four-row submatrix. The all-minus line and the three single-plus lines give one such set. All lines can be transported as integral test classes in the marked family; they need not coexist as splitting lines on the pinned surface.

There are 70 four-address banks: 56 are unimodular, 12 singular, and two have absolute determinant two. The latter are precisely the two same-parity tetrahedra. Thus their full rational rank can be deceptive: the even-integer-weight addresses give integral values on S/2, and the odd-weight addresses give integral values on (S−H)/2. Those are spurious possibilities from that choice of observer, not cohomological glues. The full cube is primitive by the unimodular test. Separately the **joint** coordinate-and-node saturation quotient is (Z/2)^3, as in the cited geometric proof; this calibration neither removes those mixed glues nor constructs the missing fourfold residue.

Over F2, a nonconstant affine form has support exactly four in the cube, while the nonzero constant has support eight. Consequently every bank of six addresses has distance exactly two (any two omitted addresses lie on the support of some affine form), any seven has distance three, and all eight have distance four. Five addresses always suffice noiselessly, but no bank of five can handle an erased address at 2, since any three omitted addresses lie in an affine plane. Thus **six** is the minimum for one known erasure at 2 and **seven** the minimum for one wrong read (or two known erasures). In contrast the five-address bank numbered 0,1,3,5,6 in little-endian binary tolerates one known erasure at every odd prime: its four-row determinants have absolute values 1,2,1,1,1. The full eight-address bank has distance four at every prime, since a nonzero slope gives four disjoint edge pairs with at least one nonzero read per pair. All 70 determinants and the dyadic distances can be replayed below.

## Two distinct limits of the comparison

1. **Thickened prime axis.** The golden norm 66671=11²·19·29 yields the formal affine-address bank {0,1,2}×{0,1}². Its minimum support is four mod 2, attained by x_1, because the first and last layers coincide mod 2. For any odd prime its distance is six: a nonzero binary-axis coefficient forces at least six nonzeros on the corresponding edge pairs; if only the ternary-axis slope is nonzero, each of its four columns has at least two nonzeros. These are probe budgets on the twelve arithmetic addresses, not twelve geometric sheet signs. Moving two conic zeros assigned to the same coordinate involution multiplies two signs and only retains parity. An actual ternary sheet analogue would need a further marked read.
2. **A fourth binary axis can hide a third.** On the four-cube choose the origin and the four addresses with exactly one zero coordinate. After the origin row, the matrix is J_4−I_4, with determinant −3. The selected bank is nonsingular at 2 but all its reads on the formal coordinate sum divided by three are integral (equivalently its kernel mod 3 contains the all-ones slope). A single weight-one address detects that direction. In the actual three-coordinate Hodge chart, the one-flip pairing S=2 already detects the proposed third, and the full cube's two-flip test S=1 detects every nontrivial denominator of S. The four-axis example is a falsifier to a blanket rule that a dyadic success proves integral saturation; it is not a prediction about extra nodes of this cover.

## Three old-corpus tests

- [The alternating-series ledger](https://github.com/eliottcassidy2000/math/blob/5e3e71e238361733c0bf2aebd12a432631801676/05-knowledge/results/ln2_deep_dive_s90i.out) separates odd from even coefficient channels before taking a limiting value. Likewise average Hodge counts must not erase the parity channel used by the integral tests.
- [The angle-defect spine](https://github.com/eliottcassidy2000/math/blob/0ff8cc2e092fad8aa11009db0707fed7619e29cc/07-reflections/the-angle-defect-spine-five-solids-five-lattices-and-the-seventh-prime.md) distinguishes order-six Euclidean closure from the order-seven hyperbolic case. Here moving from three to four binary coordinates is a different exact threshold: an odd-index subbank first becomes possible.
- [The Ford/Farey harmonic ledger](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/ford_farey_ferrers_harmonic_eleven_20261208.md) separates total divisor mass from the frequency readings that recover its sources. Pairing only with S is the analogous scalar projection here.

## Replay

```js
function det(a){return a.length===1?a[0][0]:a[0].reduce((s,x,j)=>s+x*(-1)**j*det(a.slice(1).map(r=>r.filter((_,i)=>i!==j))),0)}
const point=k=>[1,k&1,(k>>1)&1,(k>>2)&1];
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const counts=[0,0,0], d=new Map();
for(let m=0;m<256;m++){
  const v=Array.from({length:8},(_,k)=>k).filter(k=>m>>k&1);
  if(v.length===4)counts[Math.abs(det(v.map(point)))]++;
  if(v.length>=5){
    const dist=Math.min(...Array.from({length:15},(_,i)=>i+1).map(a=>v.filter(k=>pop((1|(k<<1))&a)%2).length));
    d.set(v.length,Math.max(d.get(v.length)??0,dist));
  }
}
if(counts.join()!=='12,56,2'||[5,6,7,8].map(k=>d.get(k)).join()!=='1,2,3,4')throw Error('check');
```
