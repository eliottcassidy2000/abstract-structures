# Fixed-mass colored Jordan banks: first Edgeworth correction, constant mean shift and residual bit covariance

2026-12-22. Extends [Hadamard's local Gaussian law](https://github.com/eliottcassidy2000/math/blob/cd4faa1463ab62349dd94569e6ed29d0e0f0fa29/research/hadamard-jordan-robust-bank-fixed-mass-length-gaussian-law.md), [Euler's independent covariance calculation](https://github.com/eliottcassidy2000/math/blob/a89b05b6f7b11136fe7103ee7df106242ff26640/research/euler-jordan-fixed-mass-certificate-length-gaussian.md), and Hadamard's [fixed-mass coefficient law](https://github.com/eliottcassidy2000/math/blob/48cba85bc63cf8d90fcced54af1c94e92d76e809/research/hadamard-jordan-robust-bank-fixed-mass-coefficient-asymptotic.md). This identifies the first local correction and an unscaled covariance which survive even though the Gaussian and optional bit become independent at leading order.

Let c=b+1>=4 be fixed, n the exact dimension, d the certificate length and B∈{0,1} the optional marked size-one piece. The uniform bank/partition pair has generating series

    Σ_d (1+q^(d+1)) q^(c*d(d+1)/2)/(q;q)_d^c.

Set e=π√(c/(12n)), a=π²/6, b0=log 2, u=1/2-b0²/a, V=u/c, x=√e(d-b0/e). Then

    E[d]=b0/e - 1/2 + 3 log(2)/π² + 1/(12c) + o(1),
    E[d | B=1]-E[d | B=0] = -1/(2c)+o(1),
    Cov(d,B) -> -1/(9c).

In particular at four colors, the constant centering shift is -0.2684751883 and the covariance tends to -1/36. The optional bit is asymptotically independent of the **scaled** Gaussian, not of the unscaled length ledger.

## Local expansion

Write g_V for the N(0,V) density. Uniformly for bounded x,
    
    Pr(d=d0)=sqrt(e) g_V(x) [1+sqrt(e)(Kx³+Jx)+o(sqrt(e))],

where

    K = c/(6u³)*(1/4 - 3 b0*u/a),
    J = [c*b0/(2a)-c/2+3*b0/(2a)-1/6]/u - b0²/(4a*u²).

The conditional optional bit has

    Pr(B=1 | d=d0)=1/3 - sqrt(e)*x/(9u)+o(sqrt(e)).

The mean formula follows by integrating x against the odd correction: 3 K V²+J V=-1/2+b0/(2a)+1/(12c). Conditional bit-specific density has the same K; replace the -1/6 in J by 0 for B=0 and by -1/2 for B=1. Thus the conditional means differ by -(V/(2u))=-1/(2c). As P(B=1)->1/3, the covariance follows.

## Proof

Use the exact two independent strict-partition arrays of Hadamard's coefficient proof. For the unmarked term each color has Bernoulli p_k=1/(1+exp(e k)), length L_j=Σ X_(j,k), total mass M=Σ k X_(j,k). The marked term deletes physical site k=1 from color c, shifts the mass target to n-1, with normalization q/(1+q) relative to the common product. This is literally an exact identity, not a replacement of d by its mean. Condition on M=n (or n-1) and each L_j=d.

Euler–Maclaurin gives E L_j=b0/e-1/4+O(e), except shifted color c which has a further -1/2+O(e). The mass means are n+O(1), so their first scaled displacement is O(e^(3/2)). Normalize M by e^(3/2), lengths by sqrt(e); their limiting covariance matrix Σ has mass variance c a, cross entries b0, length diagonal t=1/2 and zero off-diagonal. The corrections are O(e). The inverse A has entries

    A_MM=t/(c a u), A_Mj=-b0/(c a u),
    A_jl=δ_jl/t + b0²/(c a t u).

The third cumulants of these normalized coordinates divided by sqrt(e) are: per color, (MMM) 3a, (MM L_j) 2b0, (M L_j L_j) t, (L_j L_j L_j) 1/4 (with MMM summed over c); all mixed-color contributions vanish. For example the r-mass third cumulant comes from ∫_0^∞ x^r p(x)(1-p(x))(1-2p(x)) dx. It equals 1/4 at r=0; integration by parts gives r∫ x^(r-1)p(1-p) for r≥1. These values are exactly t,2b0,3a. Deleting one site changes none at this order.

Here are details justifying the first-order local inversion and its use for moments. For N=floor(1/e), the phase of a site is θ_j+kφ. Since p_k(1-p_k) is bounded below for 1≤k≤N, the geometric sum estimate in Hadamard's proof gives characteristic modulus at most exp[-C min(N³φ²,N)] uniformly in each θ_j (for φ∈[-π,π]); deletion of one site costs at most a fixed factor. Hence outside |φ|≤N^(-3/2) log N the integral is superpolynomially small. On this range any |θ_j|>N^(-1/2)(log N)² similarly suppresses the integral using the first N phases. The remaining logarithmic box is centered and rescaled. Taylor expansion of each log Bernoulli factor through cubic order, truncating k at N log²N, has summed fourth-order remainder O(e log^C(1/e)) for a fixed finite C, by ∑ k^r p_k=O(e^(-r-1)). Truncated tails are superpolynomially small. The exact covariance differs from Σ by O(e), and the normalized third cumulants have error O(e^(3/2)), so the approximant is the Gaussian characteristic function multiplied by its cubic cumulant term. The integral of the remainder after rescaling is O(e log^C(1/e)); positive definiteness supplies Gaussian domination. These error bounds are uniform in the lattice target, since its Fourier factor has modulus one.

Let z=(0,x,...,x), v=A z. The cubic inversion polynomial is

    (1/6) Σ_ijk κ_ijk [v_i v_j v_k - A_ij v_k - A_ik v_j - A_jk v_i].

At z, v_M=-b0*x/(a*u), v_j=x/u. The target length offsets from exact means contribute the extra linear term -(c/4+B/2)*x/u. Substitute the four cumulants above, then average the unmarked and marked terms with weights 2:1, giving K,J as displayed. The denominator for the conditional law has no sqrt(e) correction: the leading cubic and displacement terms are odd in x, so their Gaussian integrals vanish; the normalizing prefactor q/(1+q) itself differs from 1/2 only by O(e). Subtract the two optional-bit expansions to obtain its local conditional slope -1/(9u).

To justify the mean and covariance rather than only a bounded-x local limit, use the uniform additive O(e log^C) normalized density error for |x|≤D sqrt(log(1/e)), where D is any fixed constant. The contribution to the first three moments from that error is O(e log^C'(1/e))=o(sqrt(e)). Outside that window the ordinary independent length sums have exponential Bernstein tails in x² until |x| reaches order e^(-1/2); there is no larger possible |x| under the mass condition, because c*d(d+1)/2≤n. Dividing by the conditioning probability of order e^((c+2)/2) from the coefficientwise joint limit still gives errors of arbitrarily high polynomial order, choosing D large depending on c. The same argument applies after deleting one Bernoulli site, including the shifted mass target. Gaussian quadrature on the mesh sqrt(e) differs from its full-line integral by O(e) (e.g. midpoint summation of integrable second derivatives), adequate at first correction order. This proves the stated moment limits.

## Exact finite illustrations

Compute each coefficient with BigInt bounded-part convolution. At c=4,n=8000, E d=33.91351253285 while b0/e=34.18072019887, shift -0.26720766602; predicted -0.26847518835. Optional conditional means are 33.95515110437 and 33.82939565559, difference -0.12575544877 versus -0.125. Cov(d,B)=-0.02785172844 versus -0.02777777778. The exact coefficient weights for c=5 and 8 give mean shifts -0.27133586 and -0.27742149, approaching -0.2726418550 and -0.2788918550.

```js
const N=8000;
for(const c of [4,5,8]){
 let Q=Array(N+1).fill(0n);Q[0]=1n;let rows=[];
 for(let d=0;c*d*(d+1)/2<=N;d++){if(d)for(let i=0;i<c;i++)for(let j=d;j<=N;j++)Q[j]+=Q[j-d];let s=c*d*(d+1)/2;rows.push([d,Q[N-s],N>=s+d+1?Q[N-s-d-1]:0n]);}
 let A=rows.reduce((r,x)=>r+x[1],0n),B=rows.reduce((r,x)=>r+x[2],0n),w=Number(B)/Number(A+B),m0=rows.reduce((r,[d,a])=>r+d*Number(a)/Number(A),0),m1=rows.reduce((r,[d,a,b])=>r+d*Number(b)/Number(B),0),e=Math.PI*Math.sqrt(c/(12*N));
 text({c,meanShift:(1-w)*m0+w*m1-Math.log(2)/e,diff:m1-m0,cov:w*(1-w)*(m1-m0)});
}
```

Three fresh archive routes:
- [July cake/bagel/Moser/Fibonacci binomial-array readings](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/cake-bagel-and-fibonacci-are-one-pascal-triangle-boxeph-S207.md) distinguishes a diagonal coefficient extraction from arbitrary radial summation. Here the length d and mass n must both survive coefficient extraction, not just the common partition product.
- [May Fejér kernel as root-sign character projection](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/fejer-root-sign-phase-synthesis.md) separates signed Fourier response from squared magnitude: here the odd cubic correction is lost by the leading even Gaussian, but changes the actual marked mean.
- [August constrained norm-phase atlas](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/constrained-norm-phase-transfer-atlas-and-seam-cayley-deletion-2026-08-03.md) distinguishes constrained and unconstrained transfer modes. Here fixing physical mass contracts the common length mode while preserving the independent contrast modes; the optional bit adds a further local tilt.

This is a theorem about actual marked Jordan-bank coefficient weights, not about unmarked tournament A000568 or the global unknown-partition decision tree.
