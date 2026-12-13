# At five types, triangle-compatible random reads usually do not glue

Start from the [four-to-five chronology census](https://github.com/eliottcassidy2000/math/blob/ade2ec59f5444314a426adeedd0557351ec01684/research/gauss_gilbreath_repeated_amplitude_trace_census_20261213.md) and the [four-type local-to-global test](https://github.com/eliottcassidy2000/abstract-structures/blob/ddbd9bb2c7ec42168588a05f8cf9250275d4be39/concepts/guarded-computation/gilbreath-chronology-four-type-local-to-global.md). They show that triangle compatibility can miss a directed four-cycle. Here is its exact frequency when the five types have balanced multiplicities.

For r copies of each of five consecutive hot types, choose every dependent-pair interleaving independently and uniformly, then condition on all triangle projections gluing. The probability that the whole board glues is exactly
```
P_r = S_r / binom(2r,r)^4,
```
where S_r is the trace count for the dependency square K_(2,2). In particular P_1=7/8, P_2=131/216≈0.60648, P_10≈0.007983. As r tends to infinity,
```
P_r ~ C sqrt(r) λ^r,
λ = (4(1−1/sqrt(2)))^(−4) = 0.5307900429…,
C = sqrt(π/[2(1−q)])/[2q(1+q)] = 1.397722557…,
q = sqrt(2)−1.
```
Thus even after the triangle passes, its missing four-cycle information is exponentially costly. This is a random observation model, not a distribution of orders on prime diagonals.

## The shared edge separates exactly

Number types 1,…,5. The triangle is 1–3–5–1, and the square is the complete bipartite graph between {1,2} and {4,5}. They share only the dependent edge 1–5. Once its two-type word is fixed, the triangle extensions are precisely insertions of the copies of type 3 among that word; their count is binom(n_1+n_3+n_5,n_3), independent of the edge word. A gluing on the square and a gluing on the triangle sharing the edge word combine by interleaving their other labels inside the gaps of this shared order. This works at arbitrary multiplicities and factors the valid class count. It also means that conditioning on the triangle does not bias the shared edge word or the three other square edges. Before the square is checked those four projections are still independent uniforms. Distinct valid square classes give distinct projection families, proving the probability formula.

## Exact block sum and Gaussian asymptotic

In a square class, adjacent blocks alternate between the two shores. A block is a nonempty pair of multiplicities, since types on one shore commute. Edges between shores do not commute, so the block sequence and its per-block counts are unique. Let b_(r,k) be the number of k successive nonempty blocks on one shore containing r copies of each of its two types in total. Its generating series is the k-th power of 1/((1-x)(1-y))−1. For r≥1,
```
S_r = 2 Σ_(k≥1) (b_(r,k)^2 + b_(r,k)b_(r,k+1)).
```
The two terms describe equal block counts and a difference of one, with either starting shore.

Set z=1−1/sqrt(2). Give a nonzero pair (I,J) of nonnegative integers probability z^(I+J); the probabilities sum to one. Its two means equal μ=2q, its two variances equal 2q, and its covariance is −2q² (equivalently use two independent geometric coordinates conditioned not both zero). Write Σ for its covariance matrix and e=(1,1). Then b_(r,k)=z^(−2r) p_(r,k), where p_(r,k) is the probability that the k-block sum is (r,r).

For k_0=r/μ and |k−k_0|=O(sqrt(r)), Fourier inversion and the Gaussian expansion of the centered characteristic function give uniformly
```
p_(r,k) ~ exp(− μ²(k−k_0)^2 e^TΣ^(-1)e / (2k))
          / (2πk sqrt(det Σ)).
```
The distribution is aperiodic on the full lattice: its support includes (1,0),(0,1),(1,1), whose differences generate it. The Gaussian tail is summably dominated: for k comparable to r and discrepancy o(r), tilt by the same small parameter on both coordinates to center their common mean at r/k. The tilt costs exp(−c(k−k_0)^2/r), and Fourier inversion under the tilt bounds each lattice atom by C/k uniformly on a fixed small tilt interval. For larger discrepancies a fixed tilt gives exponential decay (including k far from the central scale); k never exceeds 2r. This justifies the squared Gaussian Riemann sum and also shows that replacing one p_(r,k) by p_(r,k+1) has no leading effect.

It follows that S_r is asymptotic to
```
z^(−4r) / [π^(3/2) k_0^(3/2) det(Σ) μ sqrt(e^TΣ^(-1)e)].
```
The eigenvalues of Σ are 2q(1−q) along e and 2q(1+q) on the other diagonal. Dividing by the Stirling estimate for binom(2r,r)^4 gives C and λ above. The polynomial factor sqrt(r) is genuine.

## Exact replay

```js
function b(kmax,r){
 const N=r+1;let grid=Array(N*N).fill(0n),out=[0n];grid[0]=1n;
 for(let k=1;k<=kmax;k++){let p=Array(N*N).fill(0n),a=Array(N*N).fill(0n);
  for(let x=0;x<N;x++)for(let y=0;y<N;y++){let j=x*N+y;p[j]=grid[j]+(x?p[j-N]:0n)+(y?p[j-1]:0n)-(x&&y?p[j-N-1]:0n);a[j]=p[j]-grid[j];}
  grid=a;out.push(a.at(-1));
 }return out;
}
function one(r){
 const z=1-Math.SQRT1_2,q=Math.SQRT2-1,lambda=(1/(4*z))**4,K=Math.sqrt(Math.PI/(2*(1-q)))/(2*q*(1+q));
 const v=b(2*r,r);let s=0n;for(let k=1;k<=2*r;k++)s+=2n*v[k]*(v[k]+(v[k+1]??0n));
 let c=1n;for(let j=1;j<=r;j++)c=c*BigInt(r+j)/BigInt(j);
 const frac=Number(s)/Number(c**4n);
 return {r,s:s.toString(),frac,lambda,K,rnorm:frac/(K*Math.sqrt(r)*lambda**r)};
}
for(const r of [1,2,3,5,10,20,40,70])console.log(one(r));
```
