# Exact local radius for two-clock Rule 90 / Rule 150 gluing

On the full binary line write X for shift, A=X+X^(-1) for Rule 90 and B=1+A for Rule 150. Observe rows A^t f and B^s f with t,s>=1. To recover the original central bit for every bi-infinite input, the least required symmetric radius of the first row is

 r_90=max{j:0<=j<s and j & (t-1)=0},

and of the second is

 r_150=max{j:0<=j<t and j & (s-1)=0}.

Both minima are achievable simultaneously. The lower bound permits arbitrary decoding of the indicated finite observations, not just XOR formulas.

Proof. All observations are linear, so exact recovery implies the target linear form is in their span (otherwise choose a kernel vector with target 1, using the finite input interval containing all relevant coordinates). Thus recovery is a Laurent Bezout identity A^t U(X)+B^s V(X)=1 with U,V supported in their respective symmetric radii.

Regard the Laurent ring as free over F2[A] with basis 1,X, via X^2+AX+1=0. Independence follows by applying X -> X^(-1) to a putative relation u(A)+Xv(A)=0 and subtracting, giving Av(A)=0. For each Laurent monomial X^i the coefficient of 1 in this basis has degree at most |i|: iterate X^2=AX+1 for positive powers and X^(-1)=A+X for negative powers. Project the identity onto its 1-coordinate. Thus Laurent radius r cannot produce a polynomial Bezout coefficient of degree greater than r. Conversely a degree-r polynomial in A is directly implementable using shifts of distance at most r.

The canonical first coefficient is the truncated expansion of (1+B)^(-t) modulo B^s, whose B^j coefficient is binom(t+j-1,j) mod 2, odd iff the addition of j and t-1 has no binary carry. Likewise the canonical second coefficient is (1+A)^(-s) modulo A^t. They form an exact Bezout identity by degree and divisibility; every other choice adds B^s times a polynomial to the first and A^t times the same polynomial to the second, so neither degree can improve. For example (t,s)=(5,7) gives radii (3,1), while t=s=2^k gives (0,0), recovering by direct XOR at one site.

This is an infinite-line local observation statement for additive binary rules, not an integer Gilbreath difference or prime-gap result. Finite tori can have extra identifications because X has finite order.
