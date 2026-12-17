# Gilbreath's fourth moment can be tested on the changing even shore

The [separated four-gap target](https://github.com/eliottcassidy2000/math/blob/773126bbbb31cce0b17147c0a339a529540e691e/research/gilbreath-fourth-moment-equivalent-separated-prime-gap-correlation.md) retains eight distinct prime endpoints. A different grouping cancels before taking the fourth power. It gives a conditional arithmetic test based on only the **odd-index marks that sit above a change of even-index color**.

Let c_i=χ₄(p_i) (or any sign tape). Put e_j=c_(2j), o_j=c_(2j+1), and z_i=(−1)^i c_i c_(i+1). Exactly,
```
z_(2j)+z_(2j+1) = o_j(e_j−e_(j+1))
                 = 2·1_{e_j≠e_(j+1)} e_j o_j.
```
This formula also applies to a window started in either phase by renumbering and taking an overall sign. At most one unmatched boundary step changes the sum by at most one. The alternating gap sum on 2l gaps is therefore twice the signed sum of the odd marks on the selected even transitions. Two gap reports with different middle marks cancel identically if the neighboring even colors agree; no probabilistic or sieve premise is used.

## One conditional drift suffices; its centered part always has the needed moment

Take the empirical law of a uniformly sampled sliding window, with l pairs of gaps. Reveal its complete even shore, then reveal odd marks in order. Set m_j=E[o_j | even shore, earlier odd marks]. The weights a_j=1_{e_j≠e_(j+1)}e_j are known at the first reveal. The marked sum separates exactly as
```
Σ a_j o_j = M + B,
M = Σ a_j(o_j−m_j),       B = Σ a_j m_j.
```
The martingale term always has E|M|⁴=O(l²), uniformly in the tape or its law. Given the revealed even shore, each summand has conditional mean zero and range of length 2|a_j|. The conditional exponential-moment bound for a mean-zero bounded variable gives E[exp(tM)|even shore]≤exp(t²K/2), where K=Σ a_j² is the number of switches on the even shore. In particular E[|M|⁴|even shore]≤16K² by integrating the two-sided tail (and M=0 for K=0). Thus, by the triangle inequality in L⁴ in both directions,
```
E |Σ z_i|⁴ = O(l²)  if and only if  E |B|⁴ = O(l²).
```
Consequently it is sufficient to control just this predictable cumulative drift at dyadic gap lengths for the [crossing tail](https://github.com/eliottcassidy2000/abstract-structures/blob/01e6b4b4efed5cd0eaf4188db19a7758728942ac/abstract-concepts/gilbreath-crossing-tail-sliding-moment-test.md). For example the stronger uniform bound |m_j|≤C/sqrt(l) at active marks suffices. Neither this condition nor the weaker cumulative drift condition is known for prime windows from this argument. Conditioning on the whole even shore can expose much more than a short marginal, so a prime-side use must show that the actual conditional drift is small, not just that one mark is unbiased on its own.

## Exact obstruction to checking the two shores separately

In an abstract probability model take e_j independent fair signs and let o_j=e_j. Both shores individually are iid fair, but each marked contribution a_j o_j is then 1 on an even-shore switch. For l pairs the switch indicators are independent fair bits (the first sign and the successive XORs determine the whole even tape). The mismatch between the desired fourth moment and this surrogate is therefore of order l⁴, not l². In contrast, if o_j are independently fair even after revealing the even shore, B=0 identically. The obstruction lives on the seam between the shores, not within either one.

This is a conditional reduction of an actual-prime moment problem, not an assumption that primes behave like either surrogate or a proof of the integer Gilbreath wall.
