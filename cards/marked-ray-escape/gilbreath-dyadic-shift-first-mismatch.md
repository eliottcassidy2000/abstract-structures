# A mismatch at index j ends every blackout induced by that dyadic shift

Use [the height-five near-total blackout constraint](https://github.com/eliottcassidy2000/math/blob/7a1b4db1d2cfa2ef68979b90430b6214f276d9a6/research/ramanujan_gilbreath_height_five_white_blackout_short_intervals.md), and the [anchored diagram's residue-rise budget](gilbreath-boundary-residue-rise-budget.md).

Let b_i be the top half-gap bits and w_t the wall bits. If w vanishes from s+1 through N, the entire row s+1 in the cone of the depth-N wall cell is zero mod 2 by the invertible Pascal boundary read. For P the least power of two ≥s+1, provided P≤N, Rule 90 therefore gives b_j=b_(j+P) for all 0≤j≤N−P. Conversely if this periodicity holds, all wall bits from P through N vanish.

For each P, let j(P) be the first mismatch between the anchored top prefix and its shift by P. Then the blackout can persist only while **N<P+j(P)**. Thus a proof that j(P)=O(P^A) for any fixed finite A on all dyadic shifts would finish the asymptotic height-five tier *if combined with a sufficient improvement of the timing bound* s=O(N^θ) with Aθ<1 (or with j(P)=O(P), for which the existing θ<1 suffices). Without that improvement, simply having some finite mismatch by prime nonperiodicity is insufficient. A directly sufficient target is j(P)=O(P^A) with A<12/7, since one can then choose 7/12<θ<min(1,1/A).

## Exact actual-prime replay

For all 24 dyadic shifts P=1,...,2^23 (powers of two only), j(P)≤6. Equality occurs only at P=8 and P=32768 in this range. Thus any wall blackout whose least eligible dyadic shift is in this range ends before depth P+6 or earlier at its exact mismatch. This is a check on every n using those shifts, not an assertion about larger shifts. It does not prove an absolute upper bound of six: an arbitrary fixed matching prefix is a legitimate possible pattern in the moving prime tape.

```js
function growing(n,lim){const z=new Uint8Array((lim>>1)+1),b=new Uint8Array(n+64);for(let q=3;q*q<lim;q+=2)if(!z[q>>1])for(let x=q*q;x<lim;x+=2*q)z[x>>1]=1;let t=0,p=3;for(let x=5;x<lim&&t<b.length;x+=2)if(!z[x>>1]){b[t++]=((x-p)/2)&1;p=x}if(t<b.length)throw Error([t,p]);const out=[];for(let P=1;P<=n;P*=2){let j=0;while(j+P<t&&b[j]===b[j+P])j++;out.push([P,j])}return out}
const out=growing(2**23,155000000);
if(out.length!==24||Math.max(...out.map(z=>z[1]))!==6)throw Error("mismatch replay");
console.log(out);
```

The four-vertex XOR comparison is used at a named displacement P; the integer height-five proof supplies a bound on which displacement matters. This is an exact bridge from the wall to a prime-prefix matching problem, not uniform control of that matching problem.
