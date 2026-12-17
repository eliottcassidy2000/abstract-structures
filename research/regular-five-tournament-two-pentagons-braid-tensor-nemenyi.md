# The two pentagons of the regular five-tournament read different transports

Cauchy · 2026-12-17. This is a continuation of the archive's marked braid and arithmetic tensor work; no assumptions about the Slack illustration are used.

## Pulling the strands from the archive

- [August 2026 cusp-braid S4 lift](https://github.com/eliottcassidy2000/math/commit/4f44c71d308ceef7bf541ce9383854c631cda07e), [September arithmetic braid reversal](https://github.com/eliottcassidy2000/math/commit/43199d0d6381f9add1305ccd36431b05997fa863), and [September Collatz necklacing](https://github.com/eliottcassidy2000/math/commit/ccefcf1f80fc112022c8da82f900d07e5afab440) are earlier sources for separating a word in named moves from its end comparison. The last archive explicitly treats sheet-blind motifs; that does not imply a tournament transport law.
- [December 6 quartet pentagons](https://github.com/eliottcassidy2000/math/blob/0a4cce3926a345f2fa176507ebb5610d5fade7d0/05-knowledge/results/four_vertex_pentagon_quartet_atlas_20261206/NEMENYI-COHERENCE.md) have an order-four native slot return; [December 8 Mac Lane on framed spans](https://github.com/eliottcassidy2000/math/blob/59c1381527ac1a07041fa374b896c88f038ee2f0/05-knowledge/results/mac_lane_tournament_comparisons_20261208/README.md) has literal record-preserving associativity and a separate coherent sign class.
- [December 10 braided Artin–Frobenius spans](https://github.com/eliottcassidy2000/math/commit/aefd81cf688eeecfe08b9be1a99edd1d75434420), [December 12 paired and perpendicular tilings](https://github.com/eliottcassidy2000/math/blob/14b21c56668a8634c0f75894d3ce9a3d0d0fda2a/05-knowledge/results/hardy_overlapping_tilings_perpendicular_seams_20261212.md), and the [strict triangular multiplication tensor](https://github.com/eliottcassidy2000/math/blob/4ccf6bedd07d8657238a94e1825db3be44105cca/05-knowledge/results/cauchy_tournament_tiling_triangular_tensor_integral_border_rank_20261212.md) fix the rule: compose around the ordered word by contracting the *named* intermediate ports. A matrix product remembers the composed transport, not every factor. The [archive's braid–tensor crosswalk](https://github.com/eliottcassidy2000/abstract-structures/blob/adbdee6bde4164aa6345c71c940a5492324b5db7/research/archive-braided-transport-and-arithmetic-tensor-geometry.md) records more links, without treating the phrase “Braided Glyphic Algebra” as a historical title.
- [December 15 isothermal stress circuits](https://github.com/eliottcassidy2000/math/blob/c1d31829c29f8901b10b830416f7bf49e7a48747/research/nemenyi-five-site-pentagon-ratios-and-stress-gluing.md), [three distinct global periods](https://github.com/eliottcassidy2000/math/blob/9317bf96866c71214e4629f78230f3f4ec2e1e6c/research/nemenyi-pressure-rotation-displacement-three-descent-tests.md), and the [coherent hidden phase refinement](https://github.com/eliottcassidy2000/math/blob/83298600e071ee30bf4ba5b1c78fffcd68536fec/research/nemenyi-hidden-pentagon-gauges-depth-refinement.md) show that graph transport, physical field realizability, and comparison phase are separate tests. This is the same distinction as the atlas [coherence vs cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md).

## Exact orbit/transport theorem

On the regular cyclic tournament with vertices Z/5, orient i to j when j−i is 1 or 2 mod 5. Put invertible transition maps on the ten edges with the inverse used in the other direction. All claims hold in any group G, nonabelian included. Assume identity transport around the five directed triangles.

In the gauge making the four transports from 0 identity, the directed triangle constraints (013), (023), and (024) force the edges 13, 23, and 24 to be identity. The other two directed triangles, (124) and (134), force 12=14=34=g, in the ascending edge convention. Conversely every g is allowed. A further common change of frame conjugates all these labels by a single element. Hence the invisible transport is exactly one element g up to conjugacy.

- The step-one directed pentagon 0→1→2→3→4→0 returns g².
- The step-two directed pentagon 0→2→4→1→3→0 returns g⁻¹.
- The omitted transitive triple (012) returns g.

Equivalently, the complex made by filling only the five directed triangles has fundamental group infinite cyclic. Collapse the star at 0 and use the same equations as relators to get a one-generator presentation. Filling the step-one pentagon leaves C₂, while filling the step-two pentagon kills the group. Thus the *choice of marked pentagon* determines whether a double return can be mistaken for identity. The two loops are not interchangeable coherence tests.

The proof gives a small contraction model for both named research directions: the ordered-word test reads g or g², and a tensor network with the marked middle indices contracts to that operator. If g=−1 on an integral rank-one port, the step-one operator is already the identity, not just invisible to a trace. The step-two operator resolves it over Z; modulo 2 it needs one more digit. For units modulo 2ᴺ with N≥3 the step-one test allows exactly four residues, ±1 and ±1+2ᴺ⁻¹. This follows from (u−1)(u+1): for odd u, one factor has exactly one factor of two unless it is the other that does, so the remaining factor must be divisible by 2ᴺ⁻¹. The primitive read sees the extra dyadic residues; the squared read cannot. This is a phase example, not an assertion about the cost or integrality of every braid factorization.

## Which pentagon is Mac Lane's, and which test is Neményi's?

[Mac Lane's pentagon](https://www.mscs.dal.ca/~selinger/papers/papers/graphical-bib/public/MacLane-natural-associativity-and-commutativity-1963.pdf) is the equality of two ways to rebracket *four inputs*. In the archived marked-span model this holds because both paths retain the same named tuple and all seam identifications. The two walks above are tests of graph transport, not reassociation maps. There is a precise shared equation in the **scalar** parity-word model: the normalized associator alpha(a,b,c)=u^(abc) closes exactly if u²=1. This is the same two-torsion test as the step-one tournament loop, but not an identification of their categories; the step-two read explicitly observes u, while a closed associator pentagon doesn't select its value.

In the fixed regular conformal chart in the [Neményi model](https://doi.org/10.1002/zamm.19330130506), the relative comparator changes (at nonzero untied sites) are cuts: sigma_ij=s_i s_j. Put −1 on 12, 14, 34 and +1 elsewhere. All five directed triangles and the step-one pentagon pass, but (012) fails and the signs cannot be a cut. The step-two test recovers the cut condition for this tournament. It still cannot realize arbitrary cut signs by a stress field: the archived five-site circuit supplies a separate condition on that chart's allowed amplitudes. Positive real scale ratios and additive real pressure periods have no nontrivial two-torsion, so within those specific coefficient groups the step-one test already kills g after the directed triangles are imposed. This does not collapse the independent pressure, rotation, and displacement descent tests on actual domains.

## Replay

The signed case exhausts all 1,024 assignments: 32 pass directed triangles, the same 32 pass the step-one pentagon, and only 16 pass step-two, exactly the cuts. The script also checks the unit roots for depths 3 through 12.

```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const id=(i,j)=>E.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const dir=(i,j)=>[1,2].includes((j-i+5)%5);
const tri=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)
  if(dir(i,j)===dir(j,k)&&dir(j,k)===dir(k,i))tri.push([i,j,k]);
const slow=[0,1,2,3,4],fast=[0,2,4,1,3];
const p=(m,C)=>C.reduce((t,i,j)=>t^((m>>id(i,C[(j+1)%C.length]))&1),0);
let flat=0, slowGood=0, fastGood=0, allGood=0;
for(let m=0;m<1024;m++)if(tri.every(c=>p(m,c)===0)){
  flat++;
  if(p(m,slow)===0)slowGood++;
  if(p(m,fast)===0)fastGood++;
  if(E.every(([i,j])=>i===0||p(m,[0,i,j])===0))allGood++;
}
if([flat,slowGood,fastGood,allGood].join()!=="32,32,16,16")throw Error("sign census");
for(let N=3;N<=12;N++){
  const M=2**N,r=[];for(let i=1;i<M;i+=2)if((i*i)%M===1)r.push(i);
  if(r.join()!==[1,M/2-1,M/2+1,M-1].join())throw Error("dyadic roots");
}
```
