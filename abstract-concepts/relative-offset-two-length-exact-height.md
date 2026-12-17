# Two path lengths: exact offset conditioning and the marked-cycle surcharge

The [n and n+4 example](https://github.com/eliottcassidy2000/math/blob/33c8b243c1fa3a00d41f3c7ac7e73ad4c6c2021a/research/relative-perimeter-offset-sharp-integral-recovery-height.md) has a uniform extension to any two distinct coprime odd lengths m,n. The physical read at endpoint edge e is l_e a+(b_u+b_v)/2 in R/Z, with a a common offset and b vertex bits. The quantity to recover is 2a. Suppose both lengths occur and all endpoint edges join opposite shores.

Put S=m+n and let k be a shortest signed representative of m^(-1) modulo S. Define
```
B = min over j in Z of |2k−jS|.
```
Every valid decoder, even nonlinear, has global Lipschitz constant at least B (max circle distance on reports, circle distance on output). If one pair of endpoints has parallel physical routes of the two lengths, the exact optimal constant is B, and a two-probe integral decoder attains it. Thus conditioning is controlled by a centered modular inverse, not merely by the gcd.

## Exact metric witness

In one input state set all values to zero; in the other set all vertex bits to zero and a=k/S. Every report of length m or n is respectively +1/S or −1/S on the circle, since n≡−m modulo S. The output 2a has distance B/S. This gives B for every possible decoder, independently of the multiplicities or endpoint graph. This is a global stability bound: the two report tapes are O(1/S) apart, but for badly conditioned length pairs the outputs need not be infinitesimally close.

For the upper bound choose the least-absolute integer t≡2k modulo S and solve
```
c−d=t,     mc+nd=2.
```
The solution is integral since m t≡2 modulo S. Its coefficients have the same parity, since m,n are odd. Also |c|+|d|=|t|: nonzero coefficients cannot have the same sign, since m,n are distinct positive odd lengths and their sum is at least four. If one coefficient is zero the identity holds as well. On a common endpoint pair these two coefficients cancel the binary endpoint term. The circle triangle inequality gives Lipschitz constant at most B. For n=m+4, m≡1 mod 4, this recovers the sharp value m+1.

## The cost of having no parallel routes

For any bank, the precise optimum *among integer linear recovery formulas* is as follows. Minimize over integers C,D with mC+nD=2:
```
C,D even:  |C|+|D|.
C,D odd:   min over odd-mark cycles Z of max(|C|,m_Z)+max(|D|,n_Z).
```
Here an odd-mark cycle has an odd count of each path length; m_Z and n_Z denote its two counts. A parallel pair counts as a cycle. If there is no such cycle, the odd case is unavailable. This formula need not give the optimal nonlinear Lipschitz constant for a general bank.

Indeed reducing the recovery coefficients modulo two must produce an even edge set, to annihilate the endpoint potentials. If its length-group totals are both odd, the even edge set contains an odd-mark simple cycle: split it into edge-disjoint cycles and use that all cycles have even length on the bipartite endpoint graph. Hence both cardinalities are at least those of the selected cycle, giving the lower bound. Conversely, place unit coefficients of chosen signs along one such cycle and zero elsewhere. Within each length group any target total of the same parity and magnitude at most the cycle count is attained with these unit choices. A larger magnitude is attained by putting an additional even coefficient on one of the cycle edges, at exact extra cost. In the even case choose a single edge of each length and use the proposed even totals there.

For a concrete separation, take lengths m=3 and n=5 on an endpoint tree. The pair (C,D)=(-1,1) costs 2 but is unavailable on the tree. The least even solution is (4,-2), of cost 6: after dividing by two, the solutions of 3u+5v=1 are (2+5j,-1−3j), minimized in absolute sum at j=0. This tree cost is also optimal among nonlinear circle decoders. More generally on any endpoint tree the exact constant is 2|k|: the even Bézout pair gives the upper bound, and for the lower bound take a=k/(2S). The reports can all be brought to distance 1/(2S) from zero by selecting their endpoint half-bits independently along the tree; the doubled offset has distance |k|/S. The even decoder is twice the least inverse pair for the equation m c+n d=1. A single parallel 3/5 pair instead costs exactly 2. The deciding mark is parity of the minimizing Bézout pair, not merely the gcd.

This compares a recoverable circle phase with the height of recovering it in the original named reads. A tractable finite calibration alone says nothing about the missing arithmetic height estimate or fixed-prime cancellation.
