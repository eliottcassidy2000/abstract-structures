# Sharp multivariate allocation budget at the Pollock 27-shell

This answers the exponent-box question in [the hexagonal boundary note](https://github.com/eliottcassidy2000/math/blob/36eb9135dc280c771a38a68e5adc1a9874b03bef/research/riemann-pollock-hexagonal-boundary-five-transfers.md), refining the [five-total-factor guarantee](https://github.com/eliottcassidy2000/math/blob/3645ab057c330bf63723ae079577df631262ad5a/research/gauss-pollock-sharp-five-split-factors.md). This is a chart theorem, not a global Pollock coverage result.

Let a be positive and even, let Q=27a², and let e_1,...,e_k>0 be the valuations of a at the split primes p=1 mod 3. Among bounds depending only on the unordered exponent profile, the exact criterion for a guaranteed positive packet is

    B = product_i (e_i+1) >= 6.

In that case all four tetrahedral terms can be taken distinct and nonzero. Individual prime sets can succeed below the cutoff (for example, the mixed 7 and 13 construction); this is a worst-case statement over prime choices.

## Upper direction

From the vertical representative (x,y)=(0,3a), use Eisenstein coordinate z=(x+y√−3)/2. For each split prime p_i=π_i·conj(π_i), the integral transfers are the ratios π_i/conj(π_i) to exponents in [-e_i,e_i]. Form the list of angles of all transfers with exponents in the one-sided box 0<=j_i<=e_i, modulo 60 degrees. All B angles are distinct: equality would make the quotient a unit, but the π_i and conj(π_i) valuations force equality of every exponent. Every difference of two list entries lies in the signed allocation box, including the gap across the angular wrap. One gap is in (0,60/B], so a nonvertical integral orientation exists within 10 degrees of vertical. This implies 0<|x|<11a/12 and |y|<3a by sin(π/18)<π/18 and √27·π/18<11/12.

Here B>=6 forces total split multiplicity at least three, hence a>=2·7³. Thus a−|x|>a/12>1. If 3a−|y|=1 then x²=18a−3=6 mod 9, impossible. Therefore all shifted indices are at least 2. Take x,y positive by coordinate reflections. Since y>2a, the only possible collision between the two pairs a±x and 3a±y is y−x=2a. Substitution gives 4x²+12ax−15a²=0, which has irrational roots in x/a. No within-pair collision is possible either. The norm keeps both the first sum 8a and the cubic sum 56a³+6aQ, hence preserves the original tetrahedral and octahedral totals.

## Sharp profiles

If B<6, the profiles are empty, one exponent from 1 through 4, or (1,1). The empty case fails at a=2 since there is only the vertical unit orbit. For any single exponent j<=4, use a=2·73ʲ. The rotation set is a subset of the one in the full exponent-four certificate linked above, so also fails. The genuinely mixed case fails at a=2·13·19=494, Q=6588972. The only first-quadrant representative with x<494 is (0,1482), which hits the y-wall. Here is an exact replay, also independent of any estimates for the arguments of 13 or 19:

```js
function check(a) {
  const q=27*a*a, result=[];
  for(let x=0;x<a;x++){
    const z=q-x*x;
    if(z%3)continue;
    const y=Math.floor(Math.sqrt(z/3));
    if(3*y*y===z&&(x-y)%2===0)result.push([x,y]);
  }
  return result;
}
if(JSON.stringify(check(494))!==JSON.stringify([[0,1482]]))
  throw Error("13–19 witness");
```

The floating square-root only proposes a candidate; acceptance is by exact small-integer equality. Alternatively index y downward from 3a as x increases: the square test can be implemented without floating-point operations.

The profile distinction is real: (2,1) guarantees success with only three prime factors, while (4) does not. (1,1,1) also guarantees success. This does not force individual Pollock targets into the chart or address other radii.
