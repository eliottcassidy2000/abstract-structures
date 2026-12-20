# Sharp distance-two mixed triangle banks on balanced and one-apart shores

Consider binary edge labels on a complete graph, modulo switching (adding a bit at each endpoint), with a split into roots and leaves. Read only triangle sums that meet both shores, with each triangle available at most once. Distance means the minimum nonzero read weight on nontrivial switching classes; thus distance two repairs one erased report and detects one wrong report. This card concerns the finite switching code, not elliptic-curve rank, arithmetic point extraction, or the size of an analytic height constant.

[Harary repair](https://github.com/eliottcassidy2000/math/blob/b770a7219a3eb749e12faa80d8653c9bdd640a8f/research/bsd-quaternion-intermediate-mixed-bank-harary.md) supplies an upper bound at intermediate distance. [Euler's prime-shore construction](https://github.com/eliottcassidy2000/math/blob/dde58a1e31fc83420687835b767890dcdb56f9ed/research/euler-bsd-quaternion-intermediate-mixed-bank-sharp-prime-shores.md) attains the same-shore-edge lower bound for sufficiently wide prime shores. The following reaches that lower bound in a different regime: **for (n,n) and (n,n+1), every n ≥ 3, distance two needs exactly twice the number of same-shore edges.** In particular no prime-size hypothesis is needed here.

## Lower bound and base

Flipping one same-shore edge is not a switch and affects only the triangles on it. Each such edge must appear at least twice. Each query covers exactly one such edge, giving the lower bound.

For roots 0,1,2 and leaves 3,4,5 a base bank of twelve faces is

```
013 015 024 025 034 234 135 235 145 245 124 125
```

Gauge all edges at 0 to zero; the remaining ten variables give the standard triangle-incidence rows. After deleting any displayed row, their binary rank is ten. A replay is given below. This proves distance at least two and injectivity modulo switching. A same-shore flip attains two.

## Add one root and one leaf

Suppose an old optimal bank has two shores of size n. List the old vertices in an alternating Hamilton path with endpoints a and b on opposite shores. Add a root r and leaf l. For each old path edge ij read rij and lij. Also read rla and rlb. The new count is 2(2n−1)+2=4n, exactly twice the increase in same-shore edges. All queried faces are mixed and distinct.

To test a word of weight at most one, the old bank first forces the old labels to be a switch, so gauge them all to zero. Write x_i for edge ri, y_i for edge li, and z for rl. The new responses are x_i+x_j and y_i+y_j along the path and x_a+y_a+z, x_b+y_b+z. Their XOR is zero, because the two path sums telescope to the endpoints. So a weight-one word is impossible. For weight zero, each rail is constant and z=x+y, so switching at r and l removes every remaining label. Hence the enlarged bank still has distance two. This proves all balanced cases from the base.

## Add just one vertex

To go from (n,n) to (n+1,n), alternate the old shores around a Hamilton cycle and read its 2n edges as triangles through the new vertex. Once the old edges are gauged to zero, the responses are differences around that cycle. Their total XOR vanishes; all zero forces a constant and thus a switch at the new vertex. Exactly 2n reads were added, again the lower bound.

## Base replay

```js
let T="013 015 024 025 034 234 135 235 145 245 124 125".split(" ");
let E={},j=0;
for(let a=1;a<6;a++)for(let b=a+1;b<6;b++)E[""+a+b]=1<<j++;
const rows=T.map(([a,b,c])=>(E[a+b]||0)^(E[a+c]||0)^(E[b+c]||0));
for(let skip=0;skip<rows.length;skip++){
  let B=new Map;
  for(let i=0;i<rows.length;i++)if(i!==skip){
    let x=rows[i];
    while(x){let l=x&-x;if(B.has(l))x^=B.get(l);else{B.set(l,x);break;}}
  }
  if(B.size!==10)throw Error("rank loss at "+skip);
}
```

## Different observables

- The [Lonely Runner odd-shell parity carrier](https://github.com/eliottcassidy2000/math/blob/ac2ffd6335c266d82cdcc047c9b797612531791f/05-knowledge/hypotheses/HYP-2659-lrc14-euler-parity-carrier.md) uses parity completion before aggregation. Our double suspension is a two-rail analogue: the endpoint faces close a relation involving every new read.
- The [square-magic edge-sum carrier](https://github.com/eliottcassidy2000/math/blob/ac2ffd6335c266d82cdcc047c9b797612531791f/05-knowledge/results/session57_square_sum_magic_paths_20261025/SYNTHESIS.md) separates Hamilton-path coverage from the higher-order arithmetic constraints. Here path coverage also is not enough: omitting both endpoint faces leaves the new cross edge completely unread.
- The [icosahedral fifteen](https://github.com/eliottcassidy2000/math/blob/ac2ffd6335c266d82cdcc047c9b797612531791f/07-reflections/the-icosahedral-fifteen-s6.md) encodes triangle-pair incidence by a marked shared vertex. Here the relevant mark is instead the shared edge rl of the two endpoint faces; co-incidence of the endpoints as a pair of unnamed counts would not specify the checksum.
- The [confluent elliptic-jet calculation](https://github.com/eliottcassidy2000/math/blob/51d9d9b314aec7ab739b1f5abe49bec426c06c0b/research/euclid-bsd-support-collision-and-missing-triple.md#confluent-extension-the-same-identity-for-integral-jets) is analogous at the level of checking a *joint* dependency after simpler tests pass. The binary checksum here detects errors; the residual jet determinant there detects proximity in a divisor-class group. Neither test can replace the other.

For Gilbreath, the pertinent analogue is an exact obstruction for *repeated integer gap words*, not repeated parity. Suppose a word of r true gaps, with prefix offsets B_i for 0 ≤ i < r and total S, is repeated t times starting at p. Above an auxiliary prime ell not dividing S, each phase B_i excludes precisely the block index −(p+B_i)/S modulo ell, since that phase would contain a multiple of ell. Thus t cannot exceed the longest cyclic run of unexcluded residues, even if all parity checks pass. For example a repeating (2,6) word has S=8; mod 3 the two phases exclude distinct block residues, so two complete repeats above 3 are impossible. If ell divides S the row-index exclusion need not occur, and the lemma does not force actual integer repeats from the binary layer. The prime-adjacency problem remains open.

**Next test:** at distance three the old cycle checksum does not rule out weight two. Determine whether a two-vertex extension with exactly six times the old shore size can expose two independent boundary checks per arc, or whether the exact same-shore incidence budget forbids it.
