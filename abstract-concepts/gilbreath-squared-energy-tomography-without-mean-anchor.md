# Squared fold-energy tomography usually needs no first-moment anchor

[Shannon's sparse tomography](https://github.com/eliottcassidy2000/math/blob/2aaf5998d70ebbdb2e62dcd172d50d1a34373a03/research/gilbreath_fold_squared_pair_energy_exact_sparse_tomography_20261214.md) uses one known signed first moment to invert the quadratic loss. With fractional driver observations, that anchor is needed only in the exact two-support exception. Integer drivers on the original undilated tape are genuinely insufficient.

Let X be a finite labeled integer batch of known size, normalized to a probability measure, and write D(t)=4 E[(t−X)_+] E[(X−t)_+]. Thus D is the normalized squared pair energy loss across a driver t. Independent copies of the batch are assumed. In the integer-tape model one can read thirds by first dilating the underlying tape by three, reading an integer driver, and dividing the squared loss by nine; absolute differences commute with this positive dilation. There is no corresponding permission to program the next actual prime.

## Recover the missing mean from four near-endpoint reads

For a batch with two or more occupied values let a<c be its support endpoints; D is positive exactly on the open interval (a,c). Put p=Pr(X=a), q=Pr(X=c), and write β for the mean conditioned on X>a and α for the mean conditioned on X<c. On the first support gap and last support gap, respectively,
```
D(t)=4p(1−p)(t−a)(β−t),
D(t)=4q(1−q)(t−α)(c−t).
```
If c−a≥1, read at a+1/3,a+2/3 and c−1/3,c−2/3. The respective endpoint value is zero, so each pair determines its exact quadratic and hence β,α,p(1−p),q(1−q). (The first and last support gaps are at least one unit.) Hence p has two candidates p and 1−p, and q likewise. The same mean must satisfy
```
μ = p a + (1−p)β = (1−q)α + q c.
```

If at least three sites are occupied, β<c and p+q<1. Two different candidate solutions would have to flip *both* weights: changing a single weight alters just one side of the displayed mean equation (unless the flip does nothing). But then the flipped weights sum to 2−(p+q)>1, impossible. Thus the unique valid mean is recovered without observing a signed moment. Once μ is known the unweighted absolute-moment curve is sqrt((t−μ)^2+D(t)); its discrete second differences give multiplicities, exactly as in the anchored algorithm.

If β=c, there are exactly two support points and the product p(1−p), not the choice of endpoint weight, is determined. Swapping weights gives exactly the same loss at every real driver and is the only ambiguity (which vanishes for equal weights). A singleton has zero loss everywhere and its position is never recovered from the loss alone.

## Query costs and the integer-only obstruction

With exact support endpoints, the mean recovery costs four fractional probes. With just one positive read and a bounding integer interval of width W, positivity of D on either side of that read allows two binary searches for the endpoints, costing O(log W) integer probes (or thirds to bracket a noninteger positive read). The subsequent convex subdivision uses Shannon’s O(k(1+log((W+1)/k))) exact integer reads for k occupied sites. If not even a positive read is known, when k≥2 is known a grid with mesh less than k−1 finds one in O(1+W/k) trials, using one-third-offset grid points at k=2. This search overhead is necessary in the worst case up to constants: place k adjacent distinct sites in any of order W/k disjoint windows; each unsuccessful probe rules out at most one window.

Without fractional probes or dilation, even three sites can remain ambiguous. Batches (0,0,1,2) and (0,1,2,2) have the same initial squared pair energy and the same drop at every integer driver (the only nonzero drop is 8 at driver 1). Their means and multiplicities differ. The fractional endpoint information, not merely another integer sample, resolves this.
