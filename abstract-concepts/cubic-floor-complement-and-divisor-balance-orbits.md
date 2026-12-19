# Cubic floor complements, zero-product orbits, and F=U+S

Write n>=2 for the modulus and M=(n-1)(n-2). Let A,B,C be the three sums in the question, substituting n for p. Let Z_3 count 1<=k<n with n dividing k^3, and Z_2 count ordered pairs 1<=i,j<n with n dividing ij. Then the exact all-moduli identities are

    A = (n-2)(n-1)(n+1)/4 + Z_3/2,
    B = (n-2)(n-1)^2/4     + Z_2/2,
    C = (3n-5)(n-2)(n-1)/4 + Z_3/2.

For A pair k with n-k, which negates the cube residue; nonzero remainders in each complementary read sum to n, while zeros remain zeros. Subtract the resulting remainder sum from the standard sum of cubes divided by n. For B replace j by n-j and use the same pairing against the sum of products. Fixed points are harmless because a nonzero self-complementary remainder is n/2.

For C use the other direction of the staircase: for n>=3, (n-2)^3<=nM<(n-1)^3. A height j=1,...,n-2 contributes M-floor((j^3-1)/n), by counting the integer points k with nk>=j^3. Also floor((n-1)^3/n)=M and n does not divide (n-1)^3. Thus C=(n-1)M-A+Z_3, including the boundary once on each count. The displayed formula also holds directly at n=2. In particular A and C have the same correction; their difference is a boundary-free polynomial even for composite n. The uncorrected cubic and cube-root formulas hold exactly for squarefree n (by the exponent test below), while the uncorrected product formula holds exactly for primes.

## The unit quotient keeps the divisor diagram

For 0<k<n the orbit under multiplication by units is indexed by d=gcd(k,n) and has size phi(n/d). Restrict to proper nontrivial divisors P, since unit orbits never participate in cubic-zero or zero-product incidences within the nonzero residues. The cubic boundary marks d if n divides d^3. The pair boundary joins an ordered pair d,e if n divides de. The raw floor corrections count these already-identified orbits with weights phi(n/d), or products of two such weights.

Forget the multiplicity but keep the divisor labels. The ordered pair matrix is L_(d,e)=1[n divides de]. Relabel its row d by n/d. It is now exactly the divisibility zeta matrix on P. In any linear extension it is triangular with ones on the diagonal, and its inverse is the Möbius matrix. With the bottom element 1 adjoined to the poset, the inverse bottom row reads mu(d). Its zeros on P mark the nonsquarefree proper divisors. Its covers from 1 mark the primes. This gives a concrete recoding of the [archived F=U+S balance](https://github.com/eliottcassidy2000/math/blob/56f8a14a941a45e863d58b1a79ad7a06f50e39b9/05-knowledge/results/duck_primes_20260925.md): the number of Möbius zeros equals the number of prime covers. It does not make U and S a disjoint partition.

## Two small seam counts recover the three balanced shapes

For exponent vector (a_i), the cubic orbit count H and ordered pair orbit count J are

    H = product_i (a_i-ceil(a_i/3)+1)-1,
    J = product_i ((a_i+1)(a_i+2)/2) - 2 product_i(a_i+1) + 1.

For H choose each gcd exponent at least ceil(a_i/3) and remove d=n. For J choose two exponents with sum at least a_i on each prime, then remove the two lines with d=n or e=n, adding their common corner back once. The unfurled Z_3 is product_i p_i^(a_i-ceil(a_i/3))-1, explaining the squarefree criterion above.

The three balanced shapes give disjoint signatures:

    prime           (H,J)=(0,0)
    prime cube      (H,J)=(2,3)
    p^2 q r         (H,J)=(1,31), with all three primes distinct.

Each signature also forces the indicated shape. H=0 forces a squarefree exponent vector, and J=0 then forces a single prime. H=2 forces one exponent 3 or 4 with the rest 1; J=3 forces exponent 3 alone. H=1 forces one exponent 2 with the rest 1; for r additional primes the value J=6·3^r-6·2^r+1 grows strictly, and J=31 means r=2. The abstract counts remain unchanged when the primes are replaced by other distinct primes.

To picture the count equality without subtracting: in the prime-cube case pair the nonsquarefree divisor p² with p. In the mixed case pair p²,p²q,p²r with p,q,r respectively. The prime case has no marks on either side. This is a named repair at the same divisor quotient, not a new factor-recovery or primality algorithm. All three floor identities were checked by direct finite sums for 2<=n<=150.
