# Two defect probes recover the interval seam; a cut path gives optimal repair

Input: the [cap-three interval polynomial](https://github.com/eliottcassidy2000/math/commit/9a52b512f075feb833733ab4338f4708ae21315d). With top parity fixed and known marks substituted, the target high bit is a Boolean function
`f(z)=c_empty XOR XOR_{l<=r} c(l,r) prod_{j=l}^r z_j`
on the ordered free marks, indexed 1 through n. Treat the coefficients as an unknown atlas of interval interactions if only apex reports are available.

## Measure from both ends simultaneously

Use the all-one word as the reference. Let F(i,i) be the difference between the reference output and its output after zeroing i. For i<j let F(i,j) be the XOR of the outputs at the reference, the two single zeros, and the two zeros together. Then
`F(i,j)=XOR_{l<=i, r>=j} c(l,r)`.
An interval containing both points contributes once to the second differential; all other intervals contribute zero. For i=j, use the first differential, which reads all intervals through i. The formula also shows why the two-defect reading sees a whole interval hull, not merely two endpoint slots.

Put F(0,j)=F(i,n+1)=0. The individual seam is recovered by the rectangle difference
`c(i,j)=F(i,j) XOR F(i-1,j) XOR F(i,j+1) XOR F(i-1,j+1)`.
The reference output then recovers c_empty. Baseline plus all one- and two-zero readings uses exactly 1+n(n+1)/2 observations, information-theoretically optimal for an arbitrary interval polynomial (not asserted optimal for the narrower Gilbreath family). Without confinement to intervals, higher-order products are not determined by these derivatives.

Literal Gilbreath witness: top parity `01010` gives high-bit polynomial
`z1*z2 XOR z2*z3 XOR z3*z4 XOR z4*z5`, with 1-based marks. On input (0,3,0,3,0) the apex is 0. Changing just 0→2 at site 3, or 3→1 at site 4, individually leaves the apex 0. Changing both, giving (0,3,2,1,0), yields apex 2. Thus an actual cap-three cone, not just an abstract polynomial, has a mixed second response invisible to those individual probes.

## Use its cut geometry for nearest unsafe or safe completion

An interval product equals one iff its interval is wholly contained in a maximal run of ones. Write the zeros of z, including the sentinels, as `0=i_0<i_1<...<i_m=n+1`. Then
`f(z)=c_empty XOR XOR_{k=0}^{m-1} W(i_k,i_{k+1})`,
where `W(i,j)=XOR_{i<l<=r<j} c(l,r)`. This is a path in the ordered cut graph. The state is the last cut and the accumulated parity. To respect forced zeros, never jump across one; to respect forced ones, forbid stopping there. Give each edge the sum of the local costs for setting its interior to one and its ending cut to zero (no cost at the sentinel). This accounts for every coordinate once. A shortest path in the resulting acyclic two-sheet graph finds the cheapest completion for either output, maintains the shared marks without independent ancestor choices, and reconstructs the exact completion by backtracking. A sum over the same paths counts completions by output; polynomial weights count them by number or cost of repairs. Prefix sums of costs and a two-dimensional XOR prefix table for the triangular coefficient array give O(n²) arithmetic across all transitions.

The construction concerns costs within a fixed-parity cap-three model. It does not certify that a prime cone enters the model. Its point is distinguish recovery of the whole seam by fixed tests from finding the cheapest witness for one chosen output, using the same cut graph.
