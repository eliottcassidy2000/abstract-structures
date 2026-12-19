# The exact height holes in the one-tag permutation tower

The [parallel arity-list carry rule](https://github.com/eliottcassidy2000/math/blob/39d1e9c17872de704eccb446199cf4c3a93c5fcc/research/marked-permutation-towers-exact-binary-after-first-step.md) applies to the canonical full automorphism tower of the marked tree family with one common symmetric tag S_k, k≥7. [The minimum-leaf theorem](https://github.com/eliottcassidy2000/math/blob/21cf7fd88a98ac4e7b59056b585d78b5c12dae8c/research/marked-permutation-tower-exact-height-spectrum-and-extremizers.md) showed that 2^h is the sharp least leaf count for h strict steps, and that a second tag can pad every excess. The exact result without a second tag is:

- Height 0 occurs for all L≥1, and height 1 for all L≥2.
- For h≥2, height h occurs at L≥2^h except at L=2^h+1, and except at L=2^h+2 when h≥3.
- In particular the one-tag height-2 spectrum starts 4,6,7,8,…, whereas height 3 starts 8,11,12,13,… .

These are exact holes in the marked construction, not obstructions to general finite automorphism towers.

## A criterion in the original marks

Let w(t) be the leaf weight of an arity list t, i.e. the product of its entries, with w(∅)=1. For each initially repeated type t of multiplicity m≥2, form the list u=(m,t). Its first-step merger can persist through h steps **if and only if** u,(2,u),…,(2,…,2,u) with h−2 leading twos are all initially present as singletons. For h=1 that test is empty. Taking the maximum over the repeated types gives the exact final height.

To prove necessity, every merger after the first is binary, and at least one input was created in the preceding step. The other must be parked from time zero: an arity type has one productive source, its unique suffix, and that source can fire at most once. The latter follows by induction on list length: a repeated initial type entirely merges immediately and can later be supplied at most once, whereas an initial singleton can fire only upon joining that unique later input. Conversely each of the parked types remains until its one possible source arrives, so the listed chain really runs. A chain requires at least 2^(h−1)m w(t) leaves in its marked supports.

## Why one and two spare leaves are different

If L<3·2^(h−1), necessarily m w(t)=2 for a height-h chain. Its initial marks are exactly the familiar binary spine: two empty lists, one (2), one (2,2), through (2,…,2) of length h−1, plus padding. Padding cannot add any copy of a spine type. One spare leaf forces another empty list. Two spare leaves force either two empty lists or a copy of (2). Both spoil the only possible spine. The height-2 exceptional case L=6 reaches the boundary 3·2^(h−1): three singleton marks and one (3) make a two-step tower. Every excess E≥3 is instead handled by appending the single type (E), which never meets the all-binary spine. Heights 0 and 1 have direct witnesses: one full L-leaf block or L singleton blocks.

More finely, for 0≤E<2^(h−1), every height-h multiset at L=2^h+E is the binary spine plus arbitrary padding not using a spine type. No padding in this band can raise the height to h+1, by the leaf bound. If a_n is the number of ordered factorizations of n into factors at least 2 (a_1=1), the number is the coefficient of z^E in the product of (1−z^n)^−(a_n−1{n is a power of two}) over 1≤n≤E. This counts named arity-type multisets, not isomorphism classes of all groups. At the next threshold 3·2^(h−1) a leading ternary carry becomes possible with no spare leaves: three singleton marks and one copy of each (3),(2,3),…,(2,…,2,3).

## Relation to the tournament and Collatz marks

The information that decides a carry is its complete ordered arity-list suffix and whether the destination starts parked. Leaf count alone does not retain either. Also a finite tournament's automorphism group contains no involution: a nontrivial permutation of order two exchanges the two ends of some directed edge, reversing it. Thus its automorphism group has odd order. The binary block-swaps driving this marked tower cannot literally occur as tournament automorphisms; a tournament analogy has to keep relabelings, external marks, or moves of a family separate from automorphisms of one board. The Collatz comparison is a test of what information a mark retains, not a conjugacy or a Collatz height bound. In this canonical marked model every strict stage increases finite group order, so it cannot loop.

The direct parallel carry and the initial-mark criterion agree on all 1,488 type multisets with at most 15 leaves. Their height spectra at L=4,…,11 are 0–2, 0–1, 0–2, 0–2, 0–3, 0–2, 0–2, 0–3.


## Two independent founders: first coexistence at 7·2^(h−1) leaves

The initial-mark criterion can count *how many different first-step mergers* have a descendant at round h, not just whether the tower reaches h. Call each such first-step merger a founder. For h≥2, two distinct founders have disjoint **arity-type supports**, including the seed and every parked type. An overlapping seed would have to be both repeated and parked, or have two different prescribed multiplicities. If parked parts overlap, their cores after stripping initial 2s agree. Their parked intervals then lie on the same chain. Unless the founders are identical, the higher interval starts at a positive chain level and its required repeated seed is its immediate predecessor, inside the lower parked interval. That is again a contradiction. Conversely a list of disjoint founder prescriptions can all be met, and each chain then runs by the original-mark criterion.

Consequently the least leaf budget on which two founders both last through round h is

    L = 7·2^(h−1)  (h≥2).

For the lower bound classify each first-step factor c=m w(t), not the full support weight 2^(h−1)c. The only c=2 founder requires the singleton type twice and parks (2). The only c=3 founder requires the singleton type three times, so it cannot coexist with c=2. The two c=4 possibilities are a fourfold singleton, which conflicts at the seed, and a twofold (2), which conflicts at a parked mark. No c=5 founder can coexist with c=2 either: c=5 forces five singleton marks, because 5 is prime. Two c=3 founders cannot be distinct. Thus sums below 7 are impossible; even at sum 7 the c=2 plus c=5 option is forbidden. Equality is attained only by c=3 plus the c=4 founder seeded at (2): three singleton marks park the ternary core and its binary successors, while two (2) marks park the separate pure-binary chain beginning at (2,2). Their supports are disjoint and fill the budget. This specifies the unique minimum multiset for two such founders, up to relabeling.

### Exact counting beyond the near-minimum interval

Use the ordinary generating series A(z)=∏_t(1−z^{w(t)})^(−1) for all arity-type multisets. For any possible founder i=(t,m), let S_i be its prescribed initial support and c_i=2^(h−1)m w(t). Write

    B_i(z)=z^{c_i} ∏_(a∈S_i) (1−z^{w(a)}).

The generating series for boards with tower height at least h is

    A(z) Σ_(∅≠I, pairwise disjoint supports) (−1)^(|I|+1) ∏_(i∈I) B_i(z).

Indeed intersections of founder events are zero for conflicting supports, while disjoint supports prescribe disjoint multiplicities and multiply. The series is coefficient-wise finite. In particular below 7·2^(h−1) the full answer is just A(z)Σ_i B_i(z); no inclusion-exclusion correction is needed. Exact-height counts come from subtracting the corresponding height-h+1 series. A scalar leaf count cannot detect the difference between colliding and disjoint marked support.

Independent contemporaneous proofs of the one-founder gaps are [Erdős's original rigidity argument](https://github.com/eliottcassidy2000/math/blob/21cf7fd88a98ac4e7b59056b585d78b5c12dae8c/research/marked-permutation-tower-exact-height-spectrum-and-extremizers.md) and [Ramanujan's one-tag padding census](https://github.com/eliottcassidy2000/math/blob/75228ab2d0fa048207cc09d9dcc746c738a99ab9/research/marked-permutation-tower-one-tag-padding-gaps.md). The two-founder threshold and the support-intersection count refine that common one-founder result.


## Exact thresholds for up to eight simultaneous founders

For each h≥2, the minimum leaf budget for r founders persisting through round h is 2^(h−1) times the following coefficient:

| r | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| coefficient | 2 | 7 | 14 | 23 | 33 | 44 | 57 | 71 |

Each minimum is unique as an arity-type multiset. For example, three founders start with four singletons, two copies of (2), and two copies of (3). Their first-step weights are 4,4,6; their parked rays are separate. This improves the simultaneous budgets, not the one-founder height bound. [Paley independently obtained the sharp two-founder result](https://github.com/eliottcassidy2000/math/blob/4fa941f5d7f88ae251e4a089aa35acff4d79867f/research/marked-permutation-tower-two-live-spines-exact-threshold.md).

The exact finite check below searches seed multiplicities with first-step weight ≤100 and disjoint path supports. At h=2 it proves the lower bounds and uniqueness for every h≥2 by restricting longer paths to their first two entries. At h=9 it supplies the same coefficient and unique witnesses. Those witnesses have disjoint supports for *all* higher h: an eventual conflict of two parked rays entails that one ray crosses the other's seed, as above. But every seed has weight at most 50, while every newly appended parked type after h=9 has weight at least 2^9. Thus additional length cannot introduce a new conflict. In general the scaled optimum for fixed r is nondecreasing in h, eventually constant: take r distinct odd one-entry seed types with multiplicity two to get a finite scaled upper budget B; the same finite-weight check stops detecting new conflicts once the next parked weight exceeds B.

~~~js
const B=100,types=[["",1]];
for(let i=0;i<types.length;i++){
 const [s,w]=types[i];
 for(let m=2;m*w<=B;m++)types.push([m+(s?","+s:""),m*w]);
}
function run(h,r){let id=new Map(),bit=x=>{if(!id.has(x))id.set(x,BigInt(id.size));return 1n<<id.get(x);};let c=[];
for(let [s,w] of types)for(let m=2;m*w<=B;m++){let u=m+(s?","+s:""),S=bit(s);for(let j=1;j<h;j++){S|=bit(u);u="2,"+u;}c.push({s,m,w:m*w,S});}
c.sort((a,b)=>a.w-b.w||a.s.localeCompare(b.s)||a.m-b.m);let opt=B+1,ways=0,ex=null;
function go(i,n,sum,mask,p){if(!n){if(sum<opt){opt=sum;ways=0;ex=p;}if(sum===opt)ways++;return;}for(let j=i;j<=c.length-n;j++){let v=c[j];if(sum+n*v.w>opt)break;if((mask&v.S)===0n)go(j+1,n-1,sum+v.w,mask|v.S,[...p,[v.s,v.m,v.w]]);}}
go(0,r,0,0n,[]);return [r,opt,ways,ex];}
const wanted=[2,7,14,23,33,44,57,71];
for(let r=1;r<=8;r++)for(const h of [2,9]){
 const [_,cost,ways]=run(h,r);
 if(cost!==wanted[r-1]||ways!==1)throw Error([h,r,cost,ways]);
}
~~~


## Weight-compressed recursion and the large-pack scale

To minimize total first-step weight at given founder count, retain a cost vector at each arity-list subtree. If no founder starts at its root, convolve the child cost vectors by minimum-plus convolution. If one starts there, choose its first child, charge that child's weight and one founder, and convolve the vectors of the branches **off** the rest of its parked path. This exhausts the alternatives by disjointness. For a fixed top cost B, discard lists of weight >B, since no such list can be a seed and no conflict can first occur there without one seed having weight >B/2. Subtrees of the same root weight have identical relative structure, even if their arity lists are distinct. Memoize one cost vector per weight, but convolve each distinct child position separately.

With B=2,000 the exact h=2 and h=20 vectors agree through all **65** feasible positive founder counts. The last minimum is **1,994·2^(h−1)** for 65 founders. Since the h=2 vector is a lower bound and the h=20 witnesses extend indefinitely (the next reserved weights exceed B, so cannot reach a second seed), these minima hold for every h≥2. The recursion tests equality of the minimum values, not equality of minimizer sets. [Cauchy's independent count](https://github.com/eliottcassidy2000/math/blob/fd40c5644578f5a4bcc4b5bfe852891c0da9b733/research/cauchy-marked-tower-three-to-ten-live-founders.md) also counts minimizers for nine and ten.

For large r the minimum has order **2^(h−1) r^(1+1/σ)** uniformly in h≥2, where ζ(σ)=2 and σ≈1.72865. In detail let A(x) count ordered arity lists of weight ≤x; the [Kalmár asymptotic as discussed by Hwang](https://www.sciencedirect.com/science/article/pii/S0022314X99924678) gives A(x)~a x^σ for a>0. Any r founders use r distinct seeds, and their first-step weights are at least twice their seed weights. For a uniform upper bound take the r lightest seeds **not** beginning with 2, including the empty seed, and use a twofold merger at each. Their parked rays are disjoint indefinitely and miss every seed. Those core types have counting function A(x)−A(x/2)~a(1−2^(−σ))x^σ. By summing the corresponding weight quantiles, the scaled mass M_r(h) lies between

    (c+o(1)) r^(1+1/σ) and (c(1−2^(−σ))^(−1/σ)+o(1)) r^(1+1/σ),
    c=2σ/((σ+1)a^(1/σ)).

This extremal pack scale is distinct from the square-root-logarithmic height of a random bank.

~~~js
const solve=(B,R)=>{
const Ch=Array.from({length:B+1},(_,i)=>i?Array.from({length:Math.floor(B/i)-1},(_,m)=>(m+2)*i):[]);
const comb=(P,Q)=>{const Z=new Array(Math.min(R+1,P.length+Q.length-1)).fill(Infinity);for(let i=0;i<P.length;i++)for(let j=0;j<Q.length&&i+j<Z.length;j++){const z=P[i]+Q[j];if(z<Z[i+j]&&z<=B)Z[i+j]=z;}while(Z.length>1&&!Number.isFinite(Z.at(-1)))Z.pop();return Z;};
const f=h=>{const dp=[];for(let i=B;i>=1;i--){let p=[0],C=Ch[i],k=C.length;
const left=[[0]],right=new Array(k+1);right[k]=[0];
for(let j=0;j<k;j++)left.push(comb(left[j],dp[C[j]]));
for(let j=k-1;j>=0;j--)right[j]=comb(dp[C[j]],right[j+1]);p=[...left[k]];
for(let j0=0;j0<k;j0++){let v=C[j0],a=comb([0,v],comb(left[j0],right[j0+1]));for(let j=1,x=v;j<h&&x!==undefined;j++){const y=j+1<h?Ch[x][0]:undefined;for(let u of Ch[x])if(u!==y)a=comb(a,dp[u]);x=y;}for(let j=1;j<a.length;j++)if(a[j]<(p[j]??Infinity))p[j]=a[j];}dp[i]=p;}return dp[1];};
return {two:f(2),long:f(20)};
};
const {two,long}=solve(2000,120);
if(two.length!==66||long.length!==66||long[65]!==1994||
   two.some((x,i)=>x!==long[i]))throw Error("all-depth table");
~~~
