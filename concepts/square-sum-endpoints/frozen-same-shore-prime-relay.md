# Frozen prime ports on the same shore: a linear middle relay

The [conditional moving-port compiler](https://github.com/eliottcassidy2000/math/commit/4aa8bf07f2007012b7ad3ae16fb23b7f9f1b14ac) and [three-edge integer relay](https://github.com/eliottcassidy2000/math/commit/91f3822f0a3562f2aec359e05434d1bc6428d019) leave a distinct fixed-port problem. For the two original first-25 ports 43 and 67, a **four-edge** prime-only relay exists inside the graph with that entire bank frozen. The three moving labels can tend to infinity simultaneously under Schinzel H.

Use the three polynomials in an even root variable k:
    
    x=k²−43,     y=4k+47,     z=(k−6)²−67.

Then (43+x,x+y,y+z,z+67)=(k²,(k+2)²,(k−4)²,(k−6)²). The relation comes from choosing increments +2 and −2 in the two squares through the middle variable; equating their two linear expressions fixes the difference of the outer roots at six. This is the same-shore repair of the three-edge relay, not a relabeling of the bank. At k=168 the path is
    
    43 — 28181 — 719 — 26177 — 67,

with successive square roots 168,170,164,162. The three new labels are prime (trial division to their square roots). Direct square tests with each prime ≤97 give contact sets {43}, empty, {67}, respectively. The two outer new vertices are on the same mod-four shore and nonadjacent. No unintended old edge changes.

For conditional iteration, let k=6u. All three resulting polynomials are irreducible, of positive leading coefficient, and their values at zero are −43,47,−31. Thus a fixed prime divisor of their product would be 31,43 or 47. At u=1 the three values are −7,71,−67, none divisible by any of those three primes. Schinzel H gives infinitely many simultaneous prime values. For large u, the finite shared-exit cutoff protects x and z from every unintended old port. The middle variable y has residue 3 mod 4, so its possible old odd neighbors have residue 1 mod 4. For each such old port b, force y+b to be a nonsquare modulo a different fresh prime ≧7, also preventing zeros of all three prime polynomials: each of the latter polynomials excludes at most five u values in total, so use a prime >11, avoiding leading coefficients. More precisely choose primes ≥13, so the nonsquare condition leaves (p−1)/2≥6 options. Include the port 2 in the same guard. Restrict u by CRT. No newly fixed prime divisor is introduced, since at the primes put into the modulus all three values are nonzero, and at every other prime the substitution is a bijection. These constructions still need Schinzel H for infinitely many relays, not for the displayed witness.
