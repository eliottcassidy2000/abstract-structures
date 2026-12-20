# Four unflagged field reads recover the genus-three zeta numerator up to twist

[Hadamard's genus-two result](https://github.com/eliottcassidy2000/math/blob/78f3fe0627c22cd253a23cfcc39f8d0794678290/research/projective-paley-two-field-genus-two-zeta-up-to-twist.md) uses the even coefficient at q and q². In genus three, for a **prime q≡3 mod 4, q≥7**, reading the second coefficient over degrees 1, 2, 3 and 4 suffices, without a branch flag. Apply this to the auxiliary cover of eight named split test sites in the [mixed correlation generating function](https://github.com/eliottcassidy2000/math/blob/867fee9a104cb66af96ab89071ff350c37093b92/research/gauss-projective-paley-mixed-correlations-anchor-zeta.md): its unflagged mixed generating function determines the even coefficients at each field. This does not assert the same cutoff in arbitrary prime-power fields.

Write the base zeta numerator as
     
    1−aT+bT²−cT³+qbT⁴−q²aT⁵+q³T⁶.
     
For each n, write a_n,b_n,c_n for the first three elementary symmetric polynomials of the Frobenius eigenvalues raised to n. Set u=a², v=c², w=ac. The b_2 read gives w via
     
    b_2 = b² + 2qb − 2w.
     
Using Newton identities on b_3=(p_3²−p_6)/2, where p_i is the ith Frobenius power sum, gives
     
    b_3 = b³−3qb²+3q³−3bw + 3[v+q(b−q)u].
     
Thus h=q(b−q) and J=v+hu are known, as is uv=w². Now use b_4 to recover a_2 c_2 via the same b_2 identity with the base field q². Multiplying the numerator by its value at −T gives
     
    a_2 = u−2b,
    c_2 = v+2q²u−2q³−2qb².
     
So the fourth read distinguishes the remaining candidates except possibly as follows.

- If h<0, nonnegative solutions of uv=w² and v+hu=J are unique: the two functions v=J−hu and v=w²/u have opposite strict monotonicity on u>0, and the axes cannot give two solutions (their possible J signs differ). If h=0 and v>0, u is already determined.
- If h=0 and v=0, then b=q and a_2c_2=2q²(u−2q)². Two distinct possible squares u would sum to 4q, impossible for q≡3 mod 4 and q≥7: q dividing a sum of two integer squares divides both integers, and then q² divides the sum.
- If h>0 and two candidates u₁≠u₂ survive the first three reads, their sum is J/h and v₁=h u₂, v₂=h u₁, including the axis case. Both u and v must be integer squares. At least one u is nonzero, so h is a positive integer square. For prime q this forces h=q²t², hence b=q(1+t²). The Weil bound |b|≤15q (sum of 15 products of roots of magnitude √q) gives t≤3. On the two candidates, the difference of a_2c_2 is
     
    (u₁−u₂) · 2q²(u₁+u₂−q−3b).
     
Thus ambiguity after the fourth read would force u₁+u₂=q(4+3t²). The same sum-of-two-squares argument requires q to divide 4+3t², leaving only (q,t)=(7,1) or (31,3). In both cases u₁+u₂=q² and the distinct allowable squares must be 0 and q². The candidate with a=q (choosing twist sign) has c=0. Write the three real conjugate-pair traces as r_i, each in [−2√q,2√q]. Then ∑r_i=a, ∑_{i<j}r_i r_j=b−3q, and r₁r₂r₃=c−2qa. For q=31,b=310, their sum of squares would be 527>12q. For q=7,b=14, their cubic would be X³−7X²−7X+98 with discriminant −34643, impossible for three real r_i. Thus neither exception survives.

Hence u,v,w are uniquely recovered; the pair (a,c) is determined up to simultaneous sign, which is exactly the quadratic twist (including cases where one coefficient is zero). This is a local zeta identity; it does not give a global rank algorithm.
