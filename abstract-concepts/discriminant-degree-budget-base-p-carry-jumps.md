# Degree jumps in the sharp primewise discriminant budget

Let B_p(d) denote the [exact degree-only discriminant exponent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3577b04851e22cc445e373aa9ed6b640756f2306/sources/class-groups-discriminant-marked-trace-sharp-base-p-digit-budget.md). For d≥1 put k=v_p(d+1), and let b be the base-p digit of d at position k, so 0≤b≤p−2. Then
```
B_p(d+1)−B_p(d) = 1 + k + Σ_{j=1}^k p^j − [b=0].
```
In the weighted digit sum, the carry removes k trailing digits p−1 and inserts p^k at weight k. The difference is k p^k−(p−1)Σ_{j<k}j p^j=Σ_{j=1}^k p^j. The number of nonzero digits loses k and gains precisely [b=0]. This is the exact discontinuity of the optimized local ramification budget, not a claimed change in the discriminant of any fixed field.

At degree d=p^k−1 the increase is k+p+⋯+p^k. At degree d≡0 mod p it is zero: adding one to the degree adds the possible unramified degree-one factor, not a new ramification cost. For example B_2(56)=B_2(57)=301, with optimal totally ramified degrees 32,16,8 and an extra degree-one factor at 57. In particular B_2(F_n)=B_2(F_n−1) for every Fermat number F_n=2^(2^n)+1, regardless of whether it is prime. This is a justified link to the binary degree pattern, not a Fermat primality test.

The budget also has a digit-tree form:
```
B_p(d)=d−#{nonzero digits} + Σ_{j≥1}p^j floor(d/p^j).
```
Each term is the mass above one cut of the base-p carry tree. The source trace probe distinguishes e from ef; the carry tree only starts after those local labels have been separated. Neither step supplies unmarked global shtuka descent.
