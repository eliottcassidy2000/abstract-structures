# A two-phase front attains the sharp cap-eight and cap-nine dyadic lifetime

Use the [cap-three pulse at 2P−2](https://github.com/eliottcassidy2000/math/blob/e1c8ad374a21efdf41c817b45c7050cb27050941/research/gilbreath_cap_three_gated_second_color_and_sharp_dyadic_lifetime_20261214.md), the [cap-four and cap-five repairs](https://github.com/eliottcassidy2000/math/blob/8d1c29b974925d50b7f35bba2750fbd2503699db/research/gilbreath_caps_four_five_sharp_dyadic_lifetime_20261214.md), and the [top-cap shielding lemma](https://github.com/eliottcassidy2000/math/blob/e9ebbe64cc6e27f7b91f08e998b179d37936bcac/research/gilbreath_arbitrary_cap_maximum_runs_truncated_mergers_20261214.md). For integer cyclic tapes of dyadic length P≥8:

**The sharp lifetime for each of caps 8 and 9 is 3P−3.** In both cases a witness is (8,4,4,2,1,0,…,0). Its initial front alternates between two marked shapes, rather than traveling rigidly. After the first wrap it hands off exactly the cap-three sharp witness.

## A cap-halving bound with the endpoint exception removed

Write L(M) for the sharp time to zero at cap M, at the fixed length P. At row P−1 every site has the total top parity. When that parity is zero the sites already have common parity at row P−2, by the two alternating-class Pascal sums. Removing a common parity and dividing by two starts the next absolute-difference clock.

For even cap M=2k≥4 and odd total parity, the odd row P−1 is at most 2k−1; the new cap is at most k−1. For even total parity and at least two entries strictly between 0 and M, every ancestor interval at depth P−2 meets at least one of them, so M is forbidden. The common-parity row there again reduces to cap at most k−1. If there are at most one such entry and parity is even, the whole initial tape is even and can be divided by two immediately. Thus

    L(2k) ≤ max(L(k), P−1+L(k−1)).

For odd cap 2k+1 and odd total parity, either the top tape is scaled binary (lifetime at most P), or there is an intermediate input and the top color is forbidden at every cell of row P−1. Its common odd parity leaves cap at most k−1 after dividing as above. For even total parity the entire row P−2 reduces to cap at most k. This gives

    L(2k+1) ≤ max(P, P−1+L(k−1), P−2+L(k)).

At k=4, the known cap-three and cap-four lifetimes give the stated common upper bound 3P−3. These are upper recurrences, not claims of equality at all caps.

## Traveling front and wrap

On the zero-padded infinite tape, at time t use the moving index j=i+t. For even t the first five values at j=0,…,4 are (8,4,4,2,1); for odd t they are (8,4,0,2,1). Everything at j<0 is zero, and everything at j>4 is binary. To update in moving coordinates the new entry is the absolute difference of entries j−1 and j. This exchanges the two five-cell fronts; the binary tail stays binary. In ordinary coordinates the support lies in [−t,4].

Until t=P−5 the translates of this support for neighboring periods are disjoint and evolve independently: at the previous step a zero still separates the supports. At t=P−5 (odd), the front starts at site 5 modulo P. Away from the exceptional front values, the row is its Pascal parity, which is 1 exactly at residues 1,2,3,4 mod 8: the original sole odd input is at site 4 and the bit of weight four is the sole unset bit of P−5. This accounts for the whole wrapping row, not only the front. Now four local updates give the following complete lists of values above one (all other values determined by the known Pascal parity):

| Row | Pairs (position,value), positions modulo P |
|---|---|
| P−5 | (5,8), (6,4), (8,2) |
| P−4 | (4,7), (5,4), (6,4), (7,2) |
| P−3 | (3,7), (4,3), (6,2) |
| P−2 | (2,7), (3,4), (4,3), (5,2) |
| P−1 | (1,7), (2,3) |

At row P−1 all sites are odd, so subtracting one and halving gives (3,1,0,…,0) up to translation. The cited cap-three witness has lifetime exactly 2P−2. This gives (P−1)+(2P−2)=3P−3 and proves sharpness. Since that witness has a full row of 2 after scaling at its deepest nonzero depth, the cap-eight witness has a full row of 4 at depth 3P−4. A palette retaining only the original maximum would miss the deepest full band.

The handoff and the cap-halving bound require a cyclic dyadic tape. They provide neither a cap on the actual prime-gap array nor a proof of Gilbreath. The cap-seven case is genuinely separate: the published length-eight witness already outlasts 2P−1.
