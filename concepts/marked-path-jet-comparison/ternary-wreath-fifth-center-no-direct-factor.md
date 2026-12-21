# The doubled fifth center does not split

The [explicit fifth-rung calculation](./ternary-wreath-fifth-ordinary-aut-rung-221184.md) independently verifies [Gauss's fifth order and center](https://github.com/eliottcassidy2000/math/blob/d6fb0e8b4a8f823bd8d28c303bc6193ab27c9a44/research/gauss-ternary-wreath-fifth-ordinary-aut-rung.md). There is a stronger constraint than the order or center dimension: every element of its center is an actual square in the 512-element kernel. Thus *not one central line splits off*, in contrast to [the split center in the first ordinary rung](https://github.com/eliottcassidy2000/math/blob/b2764e61f91598885e2f60e579eded5e974660e6/research/euler-odd-prime-first-aut-rung-central-splitting.md).

Use the same five-bit f=(A,B,C,D,j) on (x,t,y,z) and twists h_i=t^j y^{r_i}z^{s_i} for i=a,b. Square a kernel automorphism with j=1. Its restriction maps x to (xz^A), t to (tz^C), and fixes y,z. Its two twists are
```
f(h_i)h_i = y^C z^(D+r_i).
```
These are precisely the central elements of the fifth rung with coordinates (B',D',s_a',s_b')=(A,C,D+r_a,D+r_b), which vary independently. When j=0, every such square is the identity. As the full fifth-rung center has exponent two, any nontrivial central direct factor would admit a nonzero projection onto C2. Every homomorphism to C2 kills squares, so such a projection cannot exist.

The unchanged complete quotient K acts on the kernel by only one involution: conjugation by its embedded generator a or b takes F to Inn(h_i^-1)F. Since the remaining factors of h_i are central in the fourth rung, this equals Inn(t)^j F, independently of which of a,b was used. P acts trivially. The formula is the identity for j=0 and adds the same central bit for j=1. It gives a concrete presentation input for the next rung, not a claim that the centers continue doubling.
