# Common phase + parking deficit + named capacities

**Proved:** For m≥4, the exact universal binary margin-realization threshold with m+1 named rows, both margin lists prescribed modulo m, is m(m−1)/2 columns. At m=3 it is 4 (exhaustive 4×4 census 2187/2187 compatible pairs). Compatibility is equality of row and column total residues. More columns can be filled first. [Proof and lower obstruction](https://github.com/eliottcassidy2000/math/blob/7c734d4f90f7bb1a429a0ae9bc0e1e0fac6c0f3b/research/shannon-asymmetric-modular-margins-sharp-triangular-full-closure.md).

## Transferable structure
- **Common circular phase:** cyclic sorted residues minus the uniform grid have periodic centered displacement; start after its minimum cumulative sum. One cut simultaneously bounds every top-i lift excess by m i(u−i)/(2u), rather than selecting a different local phase on each cut.
- **Parking increment:** retain the minimum sum of coefficient residues under common shifts. On each interior column, choose a real subset of its complement size to decrement coefficients, improving the deficit by at least one up to m−2. This is a repair using actual support, not a fictitious independent adjustment.
- **Named sign capacities:** central activation prefers zero columns to one columns. Near the common phase, unused opposite-side capacity pays all higher Gale–Ryser cut deficits. Integer strict subunit slack pays the endpoint rounding residue.

Related exact structures: [cycle-lemma majorization](https://github.com/eliottcassidy2000/math/commit/64dc7b3f96542e5ae0f10f70972167d3ab775ade), [few-flexible closure](https://github.com/eliottcassidy2000/math/commit/c528e1c0af31051cc8eb8d7bd582c434a40b9eb6), [parking increment](https://github.com/eliottcassidy2000/math/commit/2b0e064970ec604dc15a627698cf4076d5b01d7e), [all-flexible Catalan boundary](https://github.com/eliottcassidy2000/math/commit/0d552e09ee91000eee188b544d2540637aee0fb6).

The structural connection to shtuka gluing is a *common phase paying all cuts*, then physically realizable defect repairs. It is a finite matrix theorem, not arithmetic descent or a global shtuka. The tournament interpretation is named row/column information across paired triangular matrices; it does not settle Hamiltonian path counts. Intermediate short sides remain a distinct problem. Supersedes earlier partial arbitrary-mixture sectors.
