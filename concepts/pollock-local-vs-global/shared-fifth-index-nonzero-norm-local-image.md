# Allowing the marked norm clears every odd shared-target obstruction

This complements the [shared-index zero-norm fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/011696a6e7c43062dbfad014c68a0b0074445767/concepts/pollock-local-vs-global/shared-fifth-index-joint-target-fibers.md). Use the *same* five shifted indices for tetrahedral and octahedral totals T,O. Allow the quartet norm to vary. For a fixed registered sum h=O−4T, the joint local image is all T at every odd prime power; at 2 it is exactly one parity, namely T≡(h³−h)/6 mod 2 for fixed h. This is a local congruence result, not joint representation at prescribed integer height.

Put f(t)=(t³−t)/6 and N=Q/4, an Eisenstein norm. The quartet has sum 8a and the singleton is t=h−8a. Thus the tetrahedral total is
`G_h(a,N) = (14a³−2a)/3 + 2aN + f(h−8a)`.
The octahedral total follows from O=4T+h. The binary norm is N=m²+mn+n², equivalently Q=x²+3y² with x,y of the same parity.

**p≥5.** Every unit is a norm modulo any p-power: in the split algebra it is a product, in the inert algebra the finite-field norm is surjective; a nonsingular pair lifts since the form has discriminant −3. To demand a unit N as well as a unit a, choose a mod p nonzero outside the roots of G_h(a,0)−T. This is a nonzero polynomial of degree at most three, and there are at least four nonzero choices. Its cubic coefficient is −242/3; the only relevant prime where this vanishes is 11, where the quadratic coefficient 32h or (if h=0) the linear coefficient 2/3 is nonzero. Lift the chosen a arbitrarily, solve the linear equation for the unit N and represent that norm.

**p=3.** Even the fixed norm N=1 works. On any fixed class a mod 3, replacing a by a+3^j changes G by 3^(j−1) times a unit congruent to 2 mod 3, for every j≥1. This follows by expanding 3G, whose derivative is 42a²−12(h−8a)²+2+6N. The higher-order terms vanish at the relevant digit. Successive digits of a therefore hit every prescribed ternary target.

**p=2.** The baseline (14a³−2a)/3 is even and f(h−8a)−f(h) is divisible by 4, so G has the required parity. Put P=(G−f(h))/2, a polynomial over the 2-adic integers. Mod 2, P≡aN, and its derivative is (21a²−6(h−8a)²+1)/3+N. On odd a with N=1 the derivative is odd and P is odd; on even a with N=4 it is odd and P is even. Together the two ordinary Hensel lifts fill all possible P.

For fixed integer h the binary parity means T odd exactly when h≡2 mod 4. If only a joint mod-2 pair is registered, h may be lifted mod 4: the forbidden pair is then (T,O)=(1,1), while at 2^e with e≥2 the full condition is visible. Separate local choices glue by CRT in the marked variables a,m,n,t, taking enough extra powers to handle the denominators of f. For a congruence certificate, positivity and distinctness can then be imposed by taking a and t large in their residue classes and selecting finite marked offsets; this does not match the exact integer value of h or T.
