# A dyadic Gilbreath mod-4 test without a common sign chamber

The [same-chamber prime-switch test](https://github.com/eliottcassidy2000/abstract-structures/blob/bf03aade78cbe6c0307336de527ddbb93d2f9a00/abstract-concepts/staircase-five-fixed-exact-interval-certificate.md) has an exact extension to different chambers. Let p be any increasing odd list of length d+2, and g=(p_{i+1}−p_i)/2. Form absolute differences from g. With D=shift−1, let e_{t,i}=1 exactly where the difference in row t at i is **negative and odd**, and put it to zero otherwise. The apex satisfies

    apex = (D^(d+1) p)_0 / 2
           + 2 Σ_(t=0)^(d−1) Σ_(i subset d−1−t) e_(t,i)       (mod 4).

Here “subset” means submask of the binary digits. Indeed |z|≡z+2[negative odd] mod 4. Iterate the difference recurrence with this additive source and reduce each remaining binomial coefficient modulo 2. This is a forced Rule 90 cone written on the tilted triangular lattice; exactly 3^k−2^k slots are read at d=2^k−1, regardless of the list. The count is Σ_(m=0)^(2^k−2) 2^popcount(m).

Now take two lists with pointwise equal residues mod 4 and equal span. At d=2^k−1 their linear contributions agree mod 4: write the list difference as 4z and use D^(2^k)=shift^(2^k)+1 mod 2, with equal z at the two endpoints. Also the two triangles have identical parity everywhere. Thus at these depths their apices differ by 2 mod 4 **iff an odd number of the named, odd-valued folds reverse comparison sign**. Sign reversals at even differences and reversals outside the Lucas cone do not count. A zero comparison cannot occur at an odd-valued site.

This does not assume that the two lists inhabit a common chamber. It applies to actual consecutive-prime windows above 2 as well as synthetic odd lists, but does not control which comparison reversals actual prime adjacency permits, or the prime-2 wall.

## Consecutive-prime witness at depth three

The windows (23,29,31,37,41) and (179,181,191,193,197) both span 18 and have mod-4 marks (3,1,3,1,1). Their half-gap apices are 1 and 3, respectively. In the first window the marked negative-odd differences have addresses (0,2),(1,1), in the second only (1,1), indexing both coordinates from zero. There is therefore exactly one changed sign in the marked cone. These windows can be certified as consecutive by trial division of the intervening odd numbers by primes through 13.
