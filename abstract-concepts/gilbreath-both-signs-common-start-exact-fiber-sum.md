# Exact joint wheel count for a common start under both impulse signs

The [common-start obstruction](https://github.com/eliottcassidy2000/math/blob/02edc63635b8bc3eae065eaf8a874c8746ee083d/research/riemann-gilbreath-both-signs-common-start-obstruction.md) counts phases fiber by fiber. The [gap-only density theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/fb742b55d70ef594c5277c8a76bdcc95535050b8/abstract-concepts/gilbreath-two-sign-wheel-forced-primorial-density.md) lets the two phases differ. Here is a closed sum for the stricter observer, including primes above 2L where the three arcs can still interact.

Each arm has L positions and repeated half-gap b; use either exception b+e or b-e. For an odd prime p>L not dividing e, count pairs (b,start) over F_p for which neither sign hits zero at any position, using the same start. The zero-gap fiber contributes p-3. Write h=p-L and G(s)=floor((s+2)^2/4) for s>=0, with G(s)=0 for negative s. The total over nonzero b is exactly

    sum_(j=1,2,3) [G(jp-2)-2G(jp-2-h)+2G(jp-2-3h)-G(jp-2-4h)]
    - max(0,2h-p).

For L<p<=2L this simplifies to F(3p-4L)-2F(2p-3L), where F(s)=floor(s^2/4) for s>=0 and zero otherwise. At L=8 this yields 0 nonzero-gap pairs and 8 zero-gap pairs at p=11, then 10 of each at p=13.

**Proof.** For nonzero b divide all positions by 2b and write the common left start x in [1,h], exactly the phases that keep the first length-L arc away from zero. The right starts are y±w modulo p, with y=x+L=x-h mod p and w=e/b running bijectively over the nonzero residues. Both right starts must lie in [1,h]. Let u,v be their representatives and let t=h-x. This is a bijection to triples u,v in [1,h], t in [0,h-1], u≠v, with u+v+2t=0 mod p; recover w=(u-v)/2. The positive sum is less than 4p. Subtract one from u and v; the generating series for the bounded triples before excluding equality is

    (1-z^h)^2 (1-z^(2h))/((1-z)^2(1-z^2)).

Its denominator's coefficient at s is G(s). Equal u=v forces u+t=p and contributes max(0,2h-p). This proves the formula. If p<=2L then 4h-2<2p, so only j=1 contributes and there are no diagonal solutions. Using the complementary variables h-u,h-v gives the shorter F formula. At b=0 only the start phases 0 and ±2e are forbidden.

Exact integer replay compared the full formula to direct phase enumeration for all primes L<p<=4L with 2<=L<=22 (191 cases). For p<=L all nonzero b are rejected by the shared first arm. In particular at p=3, when 3 does not divide e and L>=3, zero gap also has zero phases. This theorem quantifies what one can still retain away from that obstruction; it asserts no common actual prime start.
