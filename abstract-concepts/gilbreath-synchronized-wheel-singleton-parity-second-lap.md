# Full synchronized-wheel coverage needs nearly two laps

**Finite wheel theorem.** On the synchronized 15,015-wheel an actual-prime block that visits every unit class incurs at least **14,969** excess quotient units above floor(L/2), where L is its number of gaps. At modulus 255,255 the corresponding bound is **255,171**. Only full coverage is assumed; equal class frequencies are not. This is not a new explicit location cutoff. It strengthens the single-coverage charge, not the [stronger histogram tariff](https://github.com/eliottcassidy2000/math/blob/a2fafe393a18f65f6b1b451a204036b5dfe7f2e5/research/ramanujan_gilbreath_wheel_directed_transport_prime_class_tariff.md) when equidistribution is available.

## The lifted walk remembers parity

Suppose all primes in the block exceed the wheel primes and consecutive gaps are \(2(1+Ht_j)\), \(t_j\ge0\), with \(3\mid W\) and \(H\equiv-2\bmod W\). Lift the signed normalized residues \(-p_j/2\bmod W\) to an integer walk \(z_j\), with successive changes exactly \(2t_j-1\). All visited positions are units mod W. The allowed backward steps are only −1 and stay inside a connected component of the unit graph with adjacent integer positions; every other step is positive odd. Since 3 divides W, each component is a singleton or a pair. Hence the component order is nondecreasing.

Call two consecutive units on the lifted line an **even conflict** if they are both singleton components and their distance is even. The walk cannot visit both of their *specific lifts*: its component order would require a direct single jump between them (no unit in between, and no other site in either component); that jump would be even. This differs from counting total high gaps in the [cheap matching](https://github.com/eliottcassidy2000/math/blob/d1fa88f1df4769b25de474992b42865f8396cb24/research/gilbreath-synchronized-wheel-individual-gap-coverage-charge.md).

## Why the second lap is forced

Let D=max z_j−min z_j be the span of the lift. If D<W and every unit class is visited, there is only one lift of each unit inside the span. At most one consecutive-unit conflict can cross the cut between the last and first class; all others would be forced to appear as a literal even conflict inside the span. Thus D≥W whenever the wheel has at least two conflicts.

If D≥2W the desired bounds are automatic. Otherwise the central interval of **single-copy positions** is
\[
[\max z_j-W+1,\ \min z_j+W-1],
\]
of cardinality \(2W-D-1\). Every unit in that interval has its only possible lift there, so the interval cannot contain both endpoints of an even conflict. Let A be the maximum cardinality of an integer interval containing no complete conflict. Every full covering walk therefore satisfies \(D\ge2W-1-A\). This is nearly two laps when conflicts recur frequently. The formula also gives a partial-coverage obstruction: in the single-copy interval the omitted unit labels must hit every complete conflict, so disjoint conflicts give independent required omissions without a histogram.

At each end the walk can move away from its terminal coordinate by at most one inside a cheap component: \(\min z_j\ge z_0-1\) and \(\max z_j\le z_L+1\). Since \(z_L-z_0=2\sum t_j-L\), the excess above floor(L/2) is at least \(\lceil(2W-3-A)/2\rceil\). The bound is necessary; nothing here asserts an optimal walk attains that span.

## Exact replay

If the conflicting pairs on one period are \([l_i,r_i]\), in increasing order, an interval maximizing A can start immediately after one \(l_{i-1}\) and end immediately before the next \(r_i\). The right endpoints occur in increasing order as well because they are consecutive-unit pairs. Thus \(A=\max_i(r_i-l_{i-1}-1)\), with the last left endpoint shifted by −W before the first.

    for(const [ps,expected] of [
      [[3,5,7,11,13],[816,89,14969]],
      [[3,5,7,11,13,17],[14676,166,255171]]
    ]){
      const W=ps.reduce((a,b)=>a*b,1),ok=x=>ps.every(p=>x%p!==0);
      const U=Array.from({length:W},(_,x)=>x).filter(ok);
      const u=i=>U[((i%U.length)+U.length)%U.length]+W*Math.floor(i/U.length);
      const C=[];
      for(let i=0;i<U.length;i++){
        const x=u(i),y=u(i+1);
        if(x-u(i-1)>1&&u(i+2)-y>1&&(y-x)%2===0) C.push([x,y]);
      }
      let A=0;
      for(let i=0;i<C.length;i++)
        A=Math.max(A,C[i][1]-(i?C[i-1][0]:C.at(-1)[0]-W)-1);
      const excess=Math.ceil((2*W-3-A)/2);
      if([C.length,A,excess].join()!==expected.join())throw [W,C.length,A,excess];
    }

For actual-prime use, the [fixed-wheel full-coverage argument](https://github.com/eliottcassidy2000/each-problem/blob/587e09ce7ba8485c05542ccdeae9fb0bc5de04a9/gilbreath/synchronized-pair-repair-covering-tariff.md) can supply a visit to every class in suitable subblocks. The exact finite lemma above requires no asymptotic prime distribution and can also be applied to any independently verified visit list. No such visits were established in the specific finite endpoint range here.

## Three archive comparisons

- [Vitali atom recovery](https://github.com/eliottcassidy2000/math/blob/13c0a810fc470787db7a1ed27445fbe78da095bd/05-knowledge/results/vitali_atom_recovery_20261011.md): an answer descends exactly when constant on the observation fibre. Here a residue can have two lifts with different options; restrict to the single-copy interval to remove that ambiguity.
- [Indexed path-block tournament twins](https://github.com/eliottcassidy2000/math/blob/13c0a810fc470787db7a1ed27445fbe78da095bd/05-knowledge/results/fermat_full_indexed_tournament_quartet_prime_twins_20261212.md): exact position data, not just multiset counts, are needed to express a junction. Here adjoining singleton components give the actual forbidden junction despite their two individually allowed labels.
- [Even-graph labeled and orbit counts](https://github.com/eliottcassidy2000/math/blob/13c0a810fc470787db7a1ed27445fbe78da095bd/07-reflections/even-graph-equinumerosity-one-cube-four-faces-eight-wild-lines-kps.md): an equality before forgetting a marking need not survive the quotient. Here projecting the integer coordinate modulo an odd W forgets the parity of the lift, which is exactly what a second lap can change.
