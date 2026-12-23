# Three-core exact two-sided inverse

S216 binary formula: f(2^d u+v)=f(u)+f(v)+u rev_d(v)+(u mod2)first_d(v). Prefix parity stripping reduces each branch to unique positive candidate; suffix high/low split gives <=3 high candidates when low digits span sqrt((B+h)2^b/h). Choosing methods at 2^b=N^(3/4) makes complete all-length inversion O(N^(3/4) log N) integer operations, as opposed to balanced-band heuristic. Exact 190 full recipe-set controls. No occupancy theorem.

[Proof](https://github.com/eliottcassidy2000/each-problem/commit/072608466cbb5c578f2bb9b1b67a1a0b0cca5a21).
