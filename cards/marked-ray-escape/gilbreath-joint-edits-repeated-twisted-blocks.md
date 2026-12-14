# The joint decoder stays linear below the midpoint at every dyadic cutoff

Apply the [midpoint joint sign/gap law](https://github.com/eliottcassidy2000/math/blob/3d02a0cda9777902592c18dabe9ec3d73df56d70/research/gilbreath_joint_sign_gap_midpoint_pareto_20261214.md) and the [reversed-polynomial last-black decoder](gilbreath-last-black-minimum-edit-decoder.md). At dyadic input length N, and any dyadic B≤N/2, force the prime-sign wall to be white after s=B−1. The exact joint weighted edit minimum is computable in O(N), even when N/B grows without bound. The underlying constraint is a *single* repeated block, optionally alternating with its complement, not unrelated choices on each copy.

Proof: the reversed sign polynomial R must be divisible by (1+X)^(N−B−1), with valuation exactly that exponent to require s black. Write N=mB. At each halving of width 2H above 2B, the exponent is at least H, so the two halves agree and one factors out 1+X^H=(1+X)^H. After folding to width 2B the residual exponent is B−1. At that level the two halves agree or are complements, with a complement forced by exactness. Expanding back, the corrected signs have
```
  corrected[kB+i] = x_i XOR ((k mod 2) τ),
```
with the same twist τ in every repetition. Reversing the coordinates changes which member of a pair is the initial block, not the form of this constraint. The endpoint convention is that N signs observe wall depths through N−2.

Aggregate all weighted sign costs for each base bit x_i. Aggregate all induced weighted gap costs at interior base edges for the two possible XORs x_(i−1) XOR x_i; the copy sign cancels. Every seam across copies instead uses x_(B−1) XOR x_0 XOR τ. Pinning the first prime fixes x_0, so all seams together contribute a final unary cost. A two-state chain minimizes the result exactly for a fixed twist, and one compares the two twists for a merely white suffix. Each physical sign and gap enters the costs once. The joint constraints are literal four-vertex XOR comparisons on each pair of corresponding cells.

## Exact million-sign replay

Prices (1,0), (0,1), (1,1) respectively give the minima for sign count, induced gap count, and their sum **on one corrected board**. With N=2^20 actual odd-prime signs:

| B | twist zero | twist one (exact last black) |
|---:|---|---|
| 2^19 | (262040,258101,520142) | (262248,258101,520349) |
| 2^18 | (327350,321550,674726) | (327844,321550,675166) |
| 2^17 | (380454,372135,789801) | (381238,372135,790604) |

The triples are three different scalar optimizations, not three coordinates of one solution. At B=2^18 the sign and gap minima sum to 648900 in twist zero, but one common correction costs at least 674726 at equal prices. Thus the gap between separate and joint costs is not always localized to one *physical* gap, or even small, once more than two blocks are glued. It can also come from incompatible choices within columns across several repeats.

```js
function cert(B){let N=1<<20,L=17000000,z=new Uint8Array(L>>1),c=new Uint8Array(N),j=0;for(let p=3;p*p<L;p+=2)if(!z[p>>1])for(let i=p*p;i<L;i+=2*p)z[i>>1]=1;for(let p=3;p<L&&j<N;p+=2)if(!z[p>>1])c[j++]=(p>>1)&1;if(j!==N)throw Error(j);const m=N/B;
return [0,1].map(t=>[[1,0],[0,1],[1,1]].map(([a,b])=>{let D=[Infinity,Infinity];D[c[0]]=0;for(let i=0;i<B;i++){let s=0,g=0,k=0;for(let r=0;r<m;r++){const j=r*B+i;s+=c[j]^((r&1)*t);if(i)g+=c[j]^c[j-1];if(i===B-1&&r<m-1)k+=c[j]^c[j+1]^c[0]^t;}const E=[Infinity,Infinity];for(let y=0;y<2;y++){const base=a*(y?m-s:s)+b*(i===B-1?(y?m-1-k:k):0);if(!i){if(y===c[0])E[y]=base;}else for(let x=0;x<2;x++)E[y]=Math.min(E[y],D[x]+base+b*(x===y?g:m-g));}D=E;}return Math.min(...D);}));
}
for(const B of [1<<19,1<<18,1<<17]) console.log(B,cert(B));
```

The edit law concerns a hypothetical modification of prime residue bits, not substituting new actual consecutive primes or certifying integer wall heights. It provides a finite robustness witness at each of these dyadic cuts.
