# Four unreadable cells, and the exact one-error bank at every binary depth

Let `N=2^k q`, k≥2, q≥5 odd prime, `n=2^k`, and `H=N/4`. Exactly **four** full projective cells have no primitive normal at height H. In slope coordinates for normals they are
```
q-slope 0:      binary slope n/2;
q-slope ∞:      the coordinate swap of the preceding binary slope;
q-slope +1:     binary slope 1+n/2;
q-slope −1:     binary slope −1+n/2.
```
Consequently, with `m=2^(k−2), g=3m, b=q+1`, the exact minimum count of fixed masks correcting one error is **(g+4)b+3g−9**, attained at the sharp height H, for **every k≥2 and q≥5**, with no large-q condition. This combines the [deep binary branch construction](https://github.com/eliottcassidy2000/abstract-structures/blob/af5be561286dc375c0d8bf7868222f6187d74b86/research/project03-one-error-deep-binary-times-large-odd-prime-exact-count.md) with a lower bound not requiring any branch to have a simple column.

## The four missing cells: a lattice argument

Use the target normal lattice Λ in Z², including nonunit multiples of the desired residue. Its index is N and a primitive representative exists without the height restriction. Let w be a shortest nonzero L∞ vector of Λ, h its length. A pigeonhole box gives h≤sqrt N, and w, primitive as a lattice vector, extends to a basis (w,z). Reflect or exchange coordinates so its first component is h. If w is primitive modulo N and N≥64, it already fits H.

Otherwise w vanishes modulo at least one of 2 and q. At that prime z cannot vanish, and at the other prime at most one residue for t can make z+tw vanish. Thus a real interval of length at least two in t suffices. Write the coordinates of z+tw as x and y, with
```
y = θx ± N/h,    |θ|≤1.
```
For h≥8, restricting |x|≤N/4−N/h suffices, and the t interval has length `N(h−4)/(2h²)≥sqrt(N)/2−2≥2`. For h=4 or 6 use the half of [−H,H] where θx opposes the determinant offset; both coordinate bounds hold and the t interval has length N/(4h)>2. If h is odd below eight and w is nonprimitive, h=q∈{5,7}, and w is axial or diagonal. In the axial case the t interval has length N/(2h). In the diagonal case its length is `(N/2−N/h)/h`; this too is >2 for N≥64. Lengths one and three cannot be nonprimitive. The only remaining case is h=2.

An axial shortest vector (2,0) forces q-slope 0 and binary slope n/2 (binary slope zero would make (1,0) available). Any primitive normal then has y≡N/2 mod N, so cannot fit. Coordinate swap supplies the other axis. For (2,2), the analogous binary slope is 1+n/2, with q-slope 1. Any primitive normal satisfies y−x≡N/2 mod N. At height H equality would put both coordinates at ±N/4, which makes both divisible by q. The other diagonal works by reflection. This also proves these four cells are missing regardless of shortest-vector choices. Below N=64 the only cases with k≥2 and q≥5 are (n,q)=(4,5),(4,7),(4,11),(4,13),(8,5),(8,7); the finite replay verifies precisely the same list. This is a half-height classification, distinct from the [full-height extremizer theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2d43a5886cff3fd768685b7af35588e08b0095c0/sources/project03-affine-mark-height-all-composite-moduli.md).

Every branch can therefore take two columns with both child choices in every one of its panels. Assign normal slope pairs **(4,5), (2,3), (0,1)** to the even finite-slope branch, the odd finite-slope branch, and the vertical branch respectively (at q=5 the slope 5 means ∞). No missing cell lies on the assigned branch in either of its columns. The known branch construction uses those pairs, and at least one child per panel-column elsewhere by the [sharp parent-height theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c1297a1a0d5fb8892c82d8720dcc3828d2d75d48/sources/hardy-project03-dyadic-odd-height-one-error.md), and attains the stated count.

## Lower bound: the laminar bill replaces the simple-column cutoff

Consider one mod-2 branch with m sister panels. Let t of its panels select only one pure leaf (then both mixed cells are compulsory). Every other panel selects both pure leaves and at least one mixed cell per column. Use the compulsory baseline of m+t mixed cells per column and 2m−t pure leaves in this branch. For comparison in one column choose a representative leaf in each panel with precisely one baseline hit: a leaf missing its mixed cell in an ordinary panel, or the leaf missing its pure probe in an exceptional panel. Extra cells, if present, are not part of this baseline. The two representatives in distinct panels have baseline distance exactly two.

Let r be the number of selected pure proper dyadic ancestors in the branch that can separate panels. In any column with z extra mixed probes above baseline, the r+z masks must separate one representative per panel. They are laminar sets in this one binary register. Their signatures number at most r+z+1. Thus if r≤m−1 we need `z≥m−1−r` **in every column**. Let p be the number of selected pure columns. We show the combined bill for pure leaves, pure panel labels, and mixed reads in this branch is at least
```
(2m) + (m−1) + (m+2)b − p − 2.
```

* If r≤m−3, put j=m−1−r≥2. With ≥j extras per column, the difference of the bound paid from the required bill is `(j−2)(b−1)+p+t(b−1)≥0`.
* If r=m−2, at least one extra is needed in every column. In a column missing its pure probe, an extra count of exactly one cannot use the whole top branch (it would not distinguish the equal-label panel representatives). At most m+t−1 of the baseline occupied cells can then be lifted to two mixed hits, so at least m−t+1 rows are deficient there (a row is deficient if its pure-column and mixed hits total ≤1). Each row can be deficient in at most one column. If t=0 this means at most one such sparing column. If t≥1 we can use the weaker bound of b such columns, compensated by the additional t compulsory cells in every column and the loss of only t pure leaves: `t(b−1)≥b−1`. Both give the required bill.
* If r≥m−1 and c=m−t>0, track deficient rows only in the c ordinary panels. Without a pure column, zero extras leave 2c deficient and one extra leaves at least c deficient; with a pure column, zero extras leave c deficient. Thus z≥2−P−d/c, with P the pure-column bit and d the local deficiency count. Summing gives at least 2b−p−2 extras. If c=0, all 2m cells are already compulsory, and their bill meets the claimed bound for m≥2. The m=1 case is [the established depth-two theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/584090591e603c6c7b249289bd53f232f587eccb/research/project03-one-error-mod-four-times-odd-prime-sharp-height-and-budget.md).

Adding the three branch bills and the p pure columns yields at least `(g+6)b+3g−9−2p≥(g+4)b+3g−9`. Thus the ancestor budget can be paid either by pure labels or by repeated mixed separation, but it cannot disappear even on a very small odd register. This is the same distinction as the [marked physical-overlap ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) and the [doubled shared path](https://github.com/eliottcassidy2000/math/blob/e518e2d3695a0e7a28d5a9e6c66d6a6e14f8a660/research/lonely-runner-fixed-sixteenth-physical-primitive-bank-no-unit-minor.md), now with a laminar signature count rather than a graph winding.

## Small exact replay

```js
const mod=(x,n)=>(x%n+n)%n;
const inv=(a,n)=>{for(let i=1;i<n;i++)if(a*i%n===1)return i;throw Error("unit");};
for(const [n,q]of [[4,5],[4,7],[4,11],[4,13],[8,5],[8,7]]){
 const H=n*q/4,S=new Set();
 for(let x=-H;x<=H;x++)for(let y=-H;y<=H;y++){
  if(!(x&1)&&!(y&1))continue;
  const X=mod(x,q),Y=mod(y,q);if(!X&&!Y)continue;
  const i=(x&1)?mod(y*inv(mod(x,n),n),n):n+mod(x*inv(mod(y,n),n),n)/2;
  const j=X?mod(Y*inv(X,q),q):q;S.add(i*(q+1)+j);
 }
 const missing=[];
 for(let i=0;i<3*n/2;i++)for(let j=0;j<=q;j++)if(!S.has(i*(q+1)+j))missing.push([i,j]);
 const expected=[[n/2-1,q-1],[n/2,0],[n/2+1,1],[5*n/4,q]];
 if(JSON.stringify(missing)!==JSON.stringify(expected))throw Error([n,q,missing]);
}
```

This classifies a physical finite gate bank, not the actual rotation or a global height theorem.
