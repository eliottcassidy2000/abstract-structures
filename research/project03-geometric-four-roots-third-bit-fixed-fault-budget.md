# A third precision bit changes the four-geometric-root fault budget

Continue the [zero-through-two-bit frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90e9ce0c78b3adf6b3024841845aea39c0546eab/sources/project03-geometric-four-root-two-extra-bit-noise-frontier.md) for the known roots 1,g,g²,g³ with g≡1 mod 4. At **three extra precision bits**, let d=2e+h+1 denote the required distance. The exact minimum is the smallest N≥4 satisfying
```
 N − max(3, ceil(N/2) − floor(ceil(N/2)/4)) ≥ d.
```
The first ten budgets are 4,5,6,7,8,10,12,14,15,16. Consecutive times attain them. The asymptotic slope falls from 2d at two extra bits to 8d/5+O(1), though the one-wrong budget remains six.

## Classification of bad banks

The inherited Newton/Lagrange criterion is that a bank recover iff it contains four times for which each sum of three pairwise 2-adic valuations is at most 4. Cross-parity differences have zero cost. This gives exactly three types of successful four-set:
- **4+0:** all four residues mod 8 distinct. A mod-8 collision costs at least 3+1+1; if the four are distinct, the costs are exactly 2+1+1.
- **3+1:** the triple is distinct mod 16 and spans both of its parity's mod-4 classes. A mod-16 collision costs at least 4+1; if all three are in one mod-4 class, at least one pair coincides mod 8 and costs 3+2. Conversely a mixed-mod-4 triple meets the cap.
- **2+2:** both pairs are distinct mod 32 within their parity, because each node pays only for its one same-parity neighbor.

For parity i let T_i be the sum of its three largest mod-8 counts, H_i its largest mod-32 count, and W_i the larger of its top-two mod-16 sum and top-one mod-4 count. Then the maximum size of a nonrecovering subbank is exactly
```
 max(T_0,T_1,H_0+W_1,H_1+W_0).
```
Indeed a one-parity obstruction can use precisely three mod-8 classes. In a mixed obstruction, one parity has a singleton mod-32 class (otherwise the 2+2 type works); the other must block every allowed triple, so it lies in at most two mod-16 classes or in one mod-4 class. Either condition also rules out a 4+0 witness, so each listed obstruction can be attained. The maximum bad size is at least three for N≥4.

## Optimizing over all times

The majority parity has at least M=ceil(N/2) reads, so keeping its three largest mod-8 classes retains at least M−floor(M/4). Consecutive times give balanced counts at **all** the needed powers of two. For a parity with A≤M reads they give
```
 T=A−floor(A/4), H=ceil(A/16),
 W=max(ceil(A/2), 2 floor(A/8)+min(2,A mod 8)).
```
These functions are monotone. At M≥3, W(M)=ceil(M/2) and H(M)+W(M)≤M−floor(M/4): equality holds at M=3, and at M≥4 use ceil(M/16)≤floor(M/4). At N=4 both parities have A=2, so H+W=3. Thus consecutive times attain the general lower bound on bad size, giving the exact distance and mixed-fault budget. As a finite check, direct enumeration of every survivor for each consecutive bank of sizes 4 through 13 yields the same maximum bad size, using actual valuation sums for each four-set.

## Three archive translations

- [Carmichael root-change word fibers](https://github.com/eliottcassidy2000/math/blob/7dfbb3d01d46779a9318fbd364f612ed49a94b19/05-knowledge/hypotheses/HYP-2930-lrc14-farey-mediant-tournament-interface.md): a count changes only when one stops identifying a particular type of twin. Here the third bit changes the category of the obstruction: a whole parity can no longer be kept blindly.
- [Farey-mediant excess](https://github.com/eliottcassidy2000/math/blob/7dfbb3d01d46779a9318fbd364f612ed49a94b19/01-canon/theorems/THM-218-delannoy-identity.md): one unit of exact slack switches feasibility. Here increasing the valuation cap from 3 to 4 opens an entirely new 4+0 witness, not just longer examples of old witness types.
- [Delannoy diagonal steps and tournament energy](https://github.com/eliottcassidy2000/math/blob/7dfbb3d01d46779a9318fbd364f612ed49a94b19/01-canon/theorems/THM-4904-root-change-word-fibers-carmichael-chamber-parity-law-sqrt-density.md): the diagonal step contributes independently of horizontal and vertical counts. Here the parity profile similarly does not determine the witness: the mod-4 test is additional within the 3+1 profile.

This is fixed time selection in the four-geometric-root model; it is neither a theorem for arbitrary four-root lists nor a finite Lean-deobfuscation result.
