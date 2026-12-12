# Pair opposite odd sizes to realize prime-conductor phase fields cheaply

The [common-filter phase construction](https://github.com/eliottcassidy2000/math/commit/6dc1f7fc26a1008fce0da55ce063b34a2ab74f1d) uses an lcm of phase representatives. There is a uniform alternative when the reduced conductor is an odd prime p: for every desired real subfield with signed stabilizer of size h, the visible mass need be no more than 2p²h. The conductor-19 cubic attains this alternative bound exactly, in contrast to the cheaper conductor-13 cubic.

Use the phase and size rule of that construction. An original odd size pg reducing to p contributes g units of mass after dividing by p, and its signed phase is the signed class of aG/g (a the common inverse-phase factor). Thus phases are a fixed unit multiple of the inverse of signed classes of g. For each chosen signed class, choose its odd representative t with 1≤t<p. Take the two odd sizes pt and p(2p−t), once each. Their marks g=t and g=2p−t have the same signed class and sum to 2p. Use as common growing block size G the lcm of all these marks. Every mark is coprime to p and divides G, so gcd(pg,G)=g. The blocks really reduce to p and the common filter is admissible; choose the dyadic reading with a=1 as before. Multiplying an inverse orbit by the common unit G does not change its stabilizer. The size multiplicities give equal weight 2p² on each phase. This construction uses a larger filter if required, but its bound is on visible fixed mass, not on G.

## Conductor 19: exact cubic price 2,166

The signed cubic stabilizer consists of {1,7,8} after choosing each class in [1,9], from the ordinary subgroup {±1,±7,±8}. It has three signed cosets. The construction gives visible mass 2·19²·3=2166. For a lower bound consider a reduced conductor k divisible by 19, which must occur by ramification. Its occupied phase orbit has size φ(k)/6, as in the conductor-13 lower bound. If k>19 is odd, its orbit size h_k is at least 6: for k=19^a m coprime factor m, φ(k)=18·19^(a−1)φ(m), and either a≥2 or m≥3. Each distinct phase requires a distinct positive odd reduction mark g; at most ceil(L/2) such marks fit under common weight L (in units of k). Thus total mass at that conductor is at least k h_k (2h_k−1) ≥57·6·11=3762. Other conductors cannot compensate by negative mass.

For k=19 suppose one occupied orbit costs less than 2166. Each common weight L is then below 38 in units of 19. Each signed class of marks has just two positive odd possibilities below 38, namely t and 38−t. Both cannot occur together at weight L<38, so L must be divisible by one of these two representatives for each class. In the three signed cosets the lists of *smaller odd representatives* are:
```
(1,7,11)
(3,5,17)
(9,13,15)
``
The larger representative 38−t can divide L<38 only when L=38−t (it is >19). Any such candidate is odd, and still must be divisible by the two smaller marks from the other classes unless their larger marks agree, which they do not. With no large mark, the lcm of each displayed triple already exceeds 37. With a large mark, direct check of the nine values 38−t verifies that none is divisible by the corresponding two other small marks. (Equivalently one can loop L=1,…,37 over the three triples and test each t or 38−t for divisibility.) Hence every orbit has common weight at least 38. The minimum 2166 is therefore global among the physical heat marks of this model.

The distinction is not that 19 first appears on some phase clock: its signed cubic cosets cannot share a cheaper common weight, whereas conductor 13 can do so by using the ordinary divisibility relation 1|5.
