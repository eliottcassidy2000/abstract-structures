# Fermat rung tests share a binary clock, then separate by CRT

For a fixed finite set of odd primes, use the same local square test and the stable power-of-two order hypothesis as the [single-prime rung theorem](https://github.com/eliottcassidy2000/math/blob/9c7a80478478f0886f9647b9b7fa60e5c746b913/research/heraclitus-fermat-power-two-order-odd-prime-rung-discrepancy.md). The trace coordinate y is fixed; it can be any fixed integer, or separate fixed local coordinates. Ignore primes where all sufficiently high rungs pass. A prime with no passing rung kills the joint test. Let S be the remaining eligible root-disk primes and write e_p=ord_p(2).

An eligible prime enforces a unique residue r_p of the rung index n modulo e_p, before testing further p-adic digits. Since all e_p are powers of 2, these initial restrictions are either incompatible, in which case the joint set is empty, or equivalent to one residue r modulo E=max e_p. In the compatible case the joint counting law in **every interval of J sufficiently high consecutive rungs** is

    pass count = (J/E) · product[p/(2(p+1)), p in S]
                 + O_S((1+log J)^|S|).

The error is uniform in the trace and the start. For S empty take E=1 and an empty product. It is incorrect to multiply the single-prime rung densities: the factors 1/e_p come from the *same* binary clock, not independent clocks.

**Proof.** Write n=r+Em. On this progression the least digit already agrees. The single-prime order calculation shows that the normalized rung values modulo every next p-power are parametrized bijectively by m modulo the corresponding p-power: E/e_p is a unit modulo p. Thus each first-difference digit i (numbering the first normalized digit by 0) with i≥1 determines (p−1)/2 passing index residues modulo p^i when i is odd, and none otherwise. The total density along the progression is Σ_{i≥1 odd} ((p−1)/2)p^(−i)=p/[2(p+1)]. The no-first-difference case is a singleton p-adic index, with no effect on density.

Truncate each local tree at K_p=max(1,ceil(log_p(J+1))). Anything unresolved lies in one residue modulo p^K_p and contributes at most one actual index per prime in the interval (the total discarded density times J is bounded as well). The truncated local pass set is a disjoint union of O_p(1+log J) congruence classes, each possibly with its own modulus p^i. Intersecting one class from each prime gives one class modulo the product by CRT, and the resulting intersections are disjoint. On an interval of progression indices each class differs from its expected count by less than one. Summing yields the uniform error and restores the full density.

For p=17 and 641, compatible eligible disks have joint density (17·641)/(64·36·1284)=10897/2958336, exactly **eight times** the product of the two separate root-disk frequencies. Incompatible eligible disks instead give zero. Either way, this is a local square-test statement and does not establish compositeness or a finite cutoff for Fermat primes.