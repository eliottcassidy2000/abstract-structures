# Independently amplify Egyptian representations at every named collision row

The [exact directed collision construction](https://github.com/eliottcassidy2000/math/commit/cfcc2cc550c421d6f594604a7038bac238ac4e8a) identifies rows by their smallest denominator; an edge comes from two templates giving the same smallest denominator. Those two templates give distinct representations. More strongly, every named row can be independently decorated with an arbitrarily large number of distinct representations, without altering the directed graph of built addresses. This uses only Dirichlet, not Dickson, and makes no claim about the least residual or the complete set of representations.

Fix any finite bank from the cited construction (or any finite bank of the same two divisor templates). Let M be the odd lcm of all its visible-plus-auxiliary products. Write R for its set of distinct named residuals, each 3 mod 4. Choose a different fresh prime q_r≡1 mod 4r for each r∈R, larger than 2max(R)+1 and outside M. For any prescribed integer e_r≥0, define X_r=(P+r)/4 and put
```
P ≡ 1 mod 8,   P ≡ −1 mod M;
P ≡ −r + 4 q_r^{e_r} mod q_r^{e_r+1}     when e_r≥1.
```
For e_r=0 one may omit the condition and optionally require P≡1 mod q_r, which ensures v_q(X_r)=0 by the size guard. CRT gives a reduced progression, because q_r∤r and the q_r are fresh. Dirichlet gives infinitely many prime P in it. Every named template still applies, and v_{q_r}(X_r)=e_r; also a chosen q_r cannot divide another X_s when e_r≥1 because r,s are distinct and smaller than q_r.

## Factor pairing at a fixed smallest denominator

Write X=X_r, q=q_r, e=e_r. The equation 4/P=1/X+1/Y+1/Z is equivalent to
```
(rY−PX)(rZ−PX)=(PX)^2.
```
A factor pair (F,G) yielding a representation obeys F,G≡−PX mod r and yields Y=(F+PX)/r, Z=(G+PX)/r. If P>r, then such positive Y,Z exceed X. The two templates give the following pairs:
```
direct row r:                    (X, P²X)
companion row r=2w+1:             (2w PX, PX/(2w)).
```
See the [original divisor identities](https://github.com/eliottcassidy2000/abstract-structures/commit/727758a17595b8146a4138d166b9b4e646d7393c). In each pair both q-adic valuations equal e, because q divides neither P nor 2w. Put F=q^e F₀, G=q^e G₀ and replace the pair by
```
(q^j F₀, q^(2e−j) G₀),      j=0,1,...,2e.
```
The factors remain positive, with the same product and congruence modulo r since q≡1 mod r. The unordered pairs are distinct for each template: its q-free parts F₀,G₀ are distinct, so they retain the labels when the powers are stripped.

At a cross-collision the two collections of q-free factor pairs are different. The smaller q-free factor of the direct template is X/q^e, whereas that of the companion is (P/(2w))X/q^e, strictly larger for P>r. Consequently at row r one obtains exactly (2e_r+1) supplied representations per named template (two at a collision, one otherwise), with no duplicate across the families. This is an exact count of the supplied representations, not of all possible representations at r.

This is a local refinement of graph labels into weighted Egyptian-fraction fibers. As all these congruences are imposed after the finite graph is built, arbitrary independent row weights of this form do not add or delete its named edges. New representations outside the named families may of course occur.
