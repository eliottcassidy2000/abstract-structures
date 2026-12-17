# The Petersen full-block law generalizes to every odd color register

This extends the [Petersen repeated-circuit cost law](https://github.com/eliottcassidy2000/abstract-structures/blob/48b751a278f372960079d61bcc5a1da6c8cf07bd/abstract-concepts/petersen-closed-circuit-sharp-all-distances.md) to an abstract mark register. There are n≥5 odd colors in an arbitrary additive abelian group, with x_1+⋯+x_n=0. Allowed reports are x_i (cost eight) and x_i+x_j (cost six). At every distance d divisible by 2(n−1), repeating the full bank is simultaneously optimal for report count and traversal cost among banks universal in the coefficient group. Per full block:
```
distance = 2(n−1)
reports = n(n+1)/2
cost = n(3n+5).
```
For n=5 this is (8,15,100). This is a theorem for the abstract reports, not a claim that a larger Petersen-type graph realizes all of them.

## The full bank has distance 2(n−1) over every group

If the nonzero marks have support size s with 2≤s≤n−1, singleton reads and pairs between the support and its complement produce s(n+1−s) hits. This is at least 2(n−1), with equality possible only at the endpoints. At s=2 opposite marks attain the bound. At s=n−1 saturation requires all sums among the nonzero marks to vanish, so these marks are one fixed nonzero element killed by two. Support size one is impossible.

For full support, the graph of zero pair sums is a union of complete bipartite components of opposite values and complete cliques of self-inverse values. A clique of size ≥n−1 is impossible: n−1 is even, so n−1 identical order-two values have sum zero and the last would have to vanish. If a component has size n, it is therefore bipartite, and its nonzero pairs number at least binom(floor(n/2),2)+binom(ceil(n/2),2)>n−2. A component of size n−1 already leaves n−1 nonzero pairs to the outside. If all components have size at most n−2, their within-component capacities sum to at most binom(n−2,2)+1: convexity maximizes the sum by filling a component of size n−2 and then a component of size two. Thus there are at least 2(n−2)>n−2 nonzero cross pairs. Including the n singleton hits proves the claim and rules out full support among the lightest words.

## Two binary test orbits give the weighted lower bound

For a universal bank it suffices to test the group of two elements. Write S and P for its number of singleton and pair reports. In the support-size-two test each singleton is seen by n−1 test words and each pair by 2(n−2). Testing each of the n words of support size n−1 gives (n−1)S+2P≥nd. These two tests are available precisely because the two support sizes are even. Their exact inequalities are
```
(n−1)S + 2(n−2)P ≥ binom(n,2)d,
(n−1)S + 2P ≥ nd.
```
For the report bound, choose α,β>0 with (n−1)(α+β)=1 and 2(n−2)α+2β=1. They are positive because 2<n−1<2(n−2). This gives S+P≥n(n+1)d/[4(n−1)]. For traversal, choose α,β>0 with (n−1)(α+β)=8 and 2(n−2)α+2β=6. They are positive for n≥5, since 2< 3(n−1)/4<2(n−2). This yields 8S+6P≥n(3n+5)d/[2(n−1)]. In either case the minimum occurs where both tests are tight, at (S,P)=(n,binom(n,2))·d/[2(n−1)]. The balanced full bank realizes those counts whenever d is a multiple of its distance.

Equivalently, adjoin a sixth (in general, an (n+1)-st) vertex of fixed mark zero to interpret every report as a pair. The binary lightest tests are exactly the two-vertex cuts in this enlarged complete graph. The weighted problem splits their orbit by whether the distinguished vertex is inside the cut. This is a literal parent-plus-children mark rather than a numerical analogy. The result concerns finite readouts, not prime cancellation.
