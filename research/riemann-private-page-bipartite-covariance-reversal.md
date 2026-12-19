# The named-page covariance can reverse on a bipartite spine

Apply the [exact alternating-component formula](https://github.com/eliottcassidy2000/abstract-structures/blob/865cf0ac54beabf543647d90b039953402775f67/research/moonshine-named-page-covariance-exact-alternating-components.md). Its tree case has a fixed sign and its five-cycle example reverses sign. Odd cycles in the spine itself are not necessary: a square with a pendant edge already reverses under a common positive reward.

Let the square edges in cyclic order be b1=AB, b2=BC, b3=CD, b4=DA, and let e=AX be the pendant. The two names are e,b2. In the line graph they lie in exactly three connected induced bipartite sets:
- e,b1,b2, with positive sign;
- e,b1,b2,b3, again positive;
- e,b4,b3,b2, with negative sign.

All three closed neighborhoods are the whole graph. A set containing e,b1,b4 is forbidden by the triangle at A in the line graph. The signed covariance numerator after dropping strictly positive factors is therefore

    x_e x_b2 [ x_b1(1+x_b3) − x_b4 x_b3 ].

For the initial independent spine choices, let A choose e,b1,b4 with probabilities 1/4,1/4,1/2 respectively; let B,C,D choose each incident edge with probability 1/2 and X choose e. With common physical reward z>1, put t=z−1. Then x_b1=t/8 and x_b3=x_b4=t/4. The bracket becomes t/8−t²/32. Thus the named covariance is positive for 1<z<5, zero at 5, and negative beyond 5. At equal b1 and b4 activities the bracket stays positive, so the choice bias has a real role.

This is smallest by the number of spine vertices among simple bipartite examples: on four or fewer vertices a connected bipartite spine is a tree or C4. In C4 the line graph is C4, itself bipartite, and every induced bipartite witness uses the same parity between two given names. Forests already have fixed sign and independent components cannot help. The five-site example distinguishes bipartiteness of the spine from consistency of parity in its line graph. The two endpoints of the named edge BC can be entered through opposite parities even though the spine cycle has even length.
