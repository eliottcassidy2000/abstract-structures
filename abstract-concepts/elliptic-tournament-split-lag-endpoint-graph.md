# A path and cycles in the split elliptic-tournament lag atlas

Let p>7, p≡7 mod 8. Keep the rational **trace-zero** lags from the [Paley covariance dictionary](https://github.com/eliottcassidy2000/math/blob/0fa2e7d84a26491a3d8b926d532ff658737e7a53/research/fermat-elliptic-tournament-lag-correlation.md), with w=(h−1/h)² and j(w)=256(w+1)³/w. Make a multigraph on their j-values. For each generic fully split quotient B=w+16/w, put one undirected edge between j(w) and j(16/w), counting any loop twice in the degree. Ignore the exceptional quotient B=8; B=−8 has no rational lag in this congruence class.

**The graph consists of a unique path with endpoints j=1728 and j=8000 and a disjoint union of cycles**, allowing loops and two-edge cycles. At p=47 the path is 36—44—10 and both generic split quotients lie on it. At p=431 it is 4—19—234—242, only three of the ten generic split quotients. So the class-number count is an edge budget, not the length of the distinguished path.

## Proof by retained marks

A rational Legendre parameter λ with trace zero yields a rational lag iff 1−λ is square. On its six-element generic j-fiber exactly four parameters satisfy that condition, by the [square-sign argument](https://github.com/eliottcassidy2000/abstract-structures/blob/d2b90f3604f846cd739678657181945ac271032a/abstract-concepts/elliptic-tournament-centered-zero-lag-fibers.md). The coordinate w=λ²/(1−λ) identifies exactly the pair λ and λ/(λ−1), since its inverse equation is quadratic and its two roots are these two generic parameters. Both have the same square sign for 1−λ. Thus each generic vertex has two distinct w marks. There is no trace-zero rational j=0 Legendre fiber in this class. At j=1728, the parameters are −1, 2, 1/2; the two liftable ones −1 and 1/2 both give w=1/2, leaving only one mark.

By [the signed tournament symmetry](https://github.com/eliottcassidy2000/math/blob/733a8572db7a538089d5da1e05b701627822bb33/research/gauss-elliptic-tournament-lag-dihedral-isogeny.md), h↦(h+1)/(h−1) preserves the trace-zero lags and exchanges w and 16/w. Hence every nonfixed mark participates in exactly one undirected edge; its partner is a rational mark in the census. There are an odd number of marks (one at 1728 and two per generic vertex). Therefore the involution has a fixed mark. It must be w=4: the other possibility w=−4 is a nonsquare while all marks w=(h−1/h)² are squares. At w=4 one gets j=8000, distinct from 1728 for p>7. Dropping this fixed mark lowers that vertex's degree from two to one. All remaining vertices have degree two. A finite multigraph with these degrees has one path joining the two degree-one vertices and only cycles elsewhere. This also explains why merely retaining B as a scalar cannot tell which two marked j-incidences are used.

The degree count gives an elementary tournament-lag view of the special endpoints; compare the established endpoint connectivity in [Adventures in Supersingularland](https://www.tandfonline.com/doi/full/10.1080/10586458.2021.1926009). The theorem here describes the specific retained-mark graph. It does not infer a global rank, address BSD, or assert a new general connectivity theorem.

By [the local class-number census](https://github.com/eliottcassidy2000/math/blob/c024c5e2f31449e1e5d197d8240a6c52f9902a9b/research/weil-elliptic-lag-octet-class-number-full-fricke-census.md) there are (h(−p)−1)/2 edges and therefore (h(−p)+1)/2 vertices. Direct finite point counts checked the degree rule and path for 25 primes in the class below 550. Sample rows (p, mark count, ordered j-values of the distinguished path):
```
[23,3,[3,19]]
[31,3,[23,2]]
[47,5,[36,44,10]]
[71,7,[24,17,40,48]]
[239,15,[55,218,215,225,217,235,105,113]]
[431,21,[4,19,234,242]]
```

## Three archive comparisons

- [Belyi–Keller completion](https://github.com/eliottcassidy2000/math/blob/549f0f65451ec4d886b21e4a8653c2fb0dc3b6ed/01-canon/theorems/THM-3576-higher-exponent-belyi-keller-collision-tower.md): an exceptional fiber changes what survives completion. Here the two exceptional branch values are not interchangeable; only one removes a rational mark.
- [Moore two-pin hexagons](https://github.com/eliottcassidy2000/math/blob/549f0f65451ec4d886b21e4a8653c2fb0dc3b6ed/research/moore-ferrers-two-move-hexagons-from-distance-two-cover.md): record the degree effect of a named deletion before counting cycles. Here it identifies the path endpoints without finding the cycles one by one.
- [Doubled windmill](https://github.com/eliottcassidy2000/math/blob/549f0f65451ec4d886b21e4a8653c2fb0dc3b6ed/research/erdos600-doubled-triangle-windmill-rewiring-bound.md): the local ledger distinguishes a shared incidence from a private one. Here two w marks at one j remain distinct incidences, even if they make a loop.
