# Disjoint-arc reads at all moduli: named vertex tests and one total test

The [binary four-phase law](https://github.com/eliottcassidy2000/abstract-structures/blob/4230459d45533153ee2792035fe662d0980381cb/abstract-concepts/tournament-disjoint-arc-kneser-parity-four-clock.md) extends integrally. The diagonal factors agree with the known [Kneser adjacency diagonal form](https://educ.jmu.edu/~duceyje/ducey_MWKE2024.pdf). The point here is the explicit named criterion for lifting particular data, not a new Smith-form theorem.

Let D act on labels x of unordered pairs of n>=4 names, summing the labels on pairs disjoint from the read pair. Set a=n-3, b=(n-2)(n-3)/2. Work modulo any integer M>=2. Given a proposed read y, write t for its total and v=By for its unsigned vertex sums. Then:

* First solve b s=t mod M.
* Solve a u_i=-v_i mod M at any n-1 named vertices.
* Set u_n=-(n-2)s-sum_(i<n) u_i. The lift is x_ij=y_ij+u_i+u_j+s.

These steps give all lifts without repetition. Thus the read is possible iff gcd(M,b) divides the total t and gcd(M,a) divides the unsigned vertex sum at each of any n-1 vertices. Each possible read has exactly gcd(M,b)*gcd(M,a)^(n-1) lifts. No need to search pair labels.

**Derivation.** Over the integers D=I-B^tB+J, since the unoriented incidence count for a pair against itself is 2. For a lift x put s=sum x and d=Bx. Then x=y+B^t d-s 1 and sum d=2s. Summing over all edges gives b s=t. Applying B and using BB^t=(n-2)I+J_vertex gives a(d-s1)=-v. Write u=d-s1 to obtain the two constraints and sum u=-(n-2)s. Conversely, that last equation makes the one omitted vertex constraint automatic because sum v=2t and a(n-2)=2b. Substitution into the explicit lift checks both its total and its named vertex sums, and then D x=y. This proves the claimed bijection.

Thus there are m-n unit diagonal slots and the remaining diagonal slots can be taken to be n-1 copies of a and one copy of b, with m=binom(n,2). When these numbers don't form a divisibility chain, this is a diagonal form rather than sorted Smith factors. The counts at every prime power also recover the Smith factors.

At size four the read is an opposite-pair permutation over every modulus. At five mod 27, the unsigned vertex tests disappear (a=2 is a unit), and the total alone must be divisible by 3. Each admissible output has exactly three lifts, differing by adding 0, 9, or 18 on every pair. In contrast the same five-name Petersen read mod 2 loses four cut coordinates. At n=27 mod 27 the total and 26 vertex sums each carry exactly one mod-3 test (a=24, b=300), and the nonempty fiber has 3^27 members. Thus the matching ranks of adjacent even/odd sizes mod 2 need not survive a 27-chart; already size 4 versus 5 breaks that pairing mod 3.

This uses arbitrary modular edge labels. It neither claims arbitrary nonbinary lifts are actual tournaments nor evaluates Hamilton paths.
