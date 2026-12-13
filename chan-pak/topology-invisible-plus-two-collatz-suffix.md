# One topology-invisible +2 edit carries arbitrary Collatz suffixes

The [constant +2 module lift](https://github.com/eliottcassidy2000/math/blob/ff073492637e195585b8971d717a9dd7c5546326/research/chanpak_constant_two_module_lift_20261213/README.md) builds strong tournaments differing in one arc, with identical full directed cut functions after relabeling. Thus the complete robust-reachability topology agrees. With the substituted transitive chain of size r their Hamilton counts are
```
h_r = 12·3^r + 9·2^r − 11,       x_r = h_r+2.
```
These explicit counts give a deterministic topology-invisible separation: for r>=2, h_r first drops below its starting value at shortcut Collatz step two. Along the odd r branch, x_r realizes **every finite parity suffix after 11011**, infinitely often. In particular x_r can remain above its start for arbitrarily long while its immediate +2 partner drops at step two. This concerns finite prefixes, not either conjecture.

## The two dyadic branches

For r>=2, h_r≡1 mod 4. Its first two shortcut steps give (3h_r+1)/4<h_r after an initial increase. To study x_r modulo 2^L, take r>=L and drop 9·2^r:
```
x_r ≡ 4·3^(r+1) − 9  (mod 2^L).
```
For odd r, 3^(r+1) ranges over exactly the classes 1 mod 8 at the reduced modulus 2^(L−2): it is a power of 9, of order 2^(L−5) for L>=5. This order follows by repeated squaring from v2(9−1)=3. Thus x_r ranges over exactly the classes 27 mod 32, for arbitrarily large odd r. For even r it similarly ranges over 3 mod 32, using 3 times the same subgroup.

The residue 27 mod 32 has parity word 11011 and is carried after five steps by
```
x = 27+32u  ⇒  T^5(x) = 71 + 81u.
```
Modulo 2^m the value on the right sweeps all classes because 81 is odd. A shortcut parity word of length m is determined bijectively by the starting residue modulo 2^m: one fixes the parity at the first step, then on either fixed branch changing the start by 2 shifts the update by an odd multiple. Induction gives the bijection. Choosing L=m+5 now prescribes any desired parity suffix. If the suffix is all ones, each of those m moves increases. The first five partial multiplicative factors 3^(number of odd steps)/2^t for 11011 are all greater than one, and the additive terms are nonnegative, so no earlier drop occurs. The even-r branch has prefix 1100, with first drop exactly at step four for these counts.

The same strong pair still differs in just one arc; its cut-based topology is not an arithmetic state variable capable of detecting these finite parity choices. The construction may require exponentially large r in the requested parity length, and is a sparse carrier rather than coverage of all Hamilton counts.
