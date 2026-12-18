# Mixed second-fold residues have a sharp common growth bound

**Proved:** for two inverse absolute-difference layers, the prime-3 wheel admits at most
```
C λ^m 4^s 2^z
```
lifts with fixed initial two gaps and start residue. Here the prescribed second row contains m entries nonzero mod 3, s positive multiples of 3, and z literal zeros; C is absolute, and λ=2.241896563… is the positive root of λ³−λ²−λ−4=0. The estimate is uniform over every interleaving. The product scale is attained up to an absolute factor by placing the s+z neutral entries first and choosing large positive seeds.

This extends the [pure-residue inverse-fold theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/410c54e60e1a5866ee9809c42047941d050d07f1/abstract-concepts/gilbreath-inverse-fold-prime-three-fibonacci-and-cubic-growth.md). It responds to the same loss-of-order distinction as the [signed-spacing comparison](https://github.com/eliottcassidy2000/math/blob/c4ceb934336936f9da94fd3bb5de56fc460ec5ff/research/heraclitus-gilbreath-signed-overlap-density-order-comparison.md), but is a different model, counting raw preimages rather than joined probe densities. The [raw cap-five wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/43e9404e50ca04b7dff302190f9409a6e078d6f4/abstract-concepts/gilbreath-cap-five-boundary-fiber-mod-three-wheel.md) projects states by residues but does not allow prescribing a second row.

## The obstruction to multiplying pure bounds

The two-fold model tracks the first-difference residue d and the raw pair (g,r), where g is the current half-gap and r is the scaled cumulative site residue in {1,2}. In the reflection quotient the type b (g=r) never occurs as a destination. Thus the continuing core is four-dimensional, ordered (a0,c0,a1,c1): a is g=0, c is g=−r, and the bit says whether d is nonzero mod 3. All upper bounds ignore positivity and can overcount the two signs of a zero intermediate difference.

On a backward column (x,y,z,w), divide the active operator by λ and the positive-neutral operator by 4. The normalized maps are
```
T(x,y,z,w)=(2w,2(z+w),2x+w,z+w)/λ
N(x,y,z,w)=(x,0,w/2,(z+w)/2).
```
A literal-zero entry has the same normalized N after dividing by 2, since the top sign no longer gives a choice. For a prescribed top entry nonzero modulo 3 both signs send d=0 to d≠0, while one moves d≠0 to d=0. Thus T is independent of which nonzero class was prescribed. For a positive top multiple of 3, both top signs retain d, and the two raw signs coincide in residue precisely on the d=0 branch. This gives the stated N.

The vector v=(2/λ,2,λ−1,1) has Tv=v. But Nv is **not** dominated by v: its last entry is λ/2>1. So a single Perron vector cannot justify the mixed bound.

## A closed five-vector bound

Let the five vectors be
```
v_0=v, v_1=Nv, v_2=TNv, v_3=NTNv, v_4=TNTNv.
```
Under T and N each vector is dominated coordinatewise by another listed vector, according to this table:
```
index   T   N
  0     0   1
  1     2   0
  2     0   3
  3     4   2
  4     0   3
```
Equality is literal wherever the label is given directly by the definitions or Tv=v. The remaining inequalities are verified below in Q(λ), using 2.241896<λ<2.241897. Nonnegative operators preserve coordinatewise domination. A constant times v dominates the terminal all-ones column, so induction on an arbitrary word in the two maps gives a uniform bound. If the initial pair happens to be in type b, just take its first step into the core; its bounded outgoing coefficients only enlarge the absolute constant.

For sharpness put all neutral entries before the active entries and start with d≡g≡0 and r=1. Each positive neutral entry then has four choices preserving that same residue state, and each true zero has two. Pick d greater than the sum of the whole prescribed row and choose the starting gaps large enough to keep all branches positive. The subsequent active block has the pure-residue count of order λ^m. This attains the stated product scale for every triple (m,s,z), without claiming equality in arbitrary order. Arbitrarily large seeds are essential to this construction, so it does not bound a prime-2 wall or assert consecutive-prime realizability.

## Exact replay
```js
const L=[0n,1n,0n],one=[1n,0n,0n],iv=[-1n,-1n,1n]; // iv=4/lambda
const add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(a,n)=>a.map(x=>x*n),sub=(a,b)=>add(a,sc(b,-1n));
function mul(a,b){const c=Array(5).fill(0n);for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[i+j]+=a[i]*b[j];for(let i=4;i>=3;i--){c[i-3]+=4n*c[i];c[i-2]+=c[i];c[i-1]+=c[i];}return c.slice(0,3);}
const v=[sc(iv,2n),sc(one,8n),sc(sub(L,one),4n),sc(one,4n)]; // 4v
const a=([x,y,z,w])=>[sc(w,2n),sc(add(z,w),2n),add(sc(x,2n),w),add(z,w)].map(x=>mul(x,iv)); // 4T
const b=([x,y,z,w])=>[sc(x,4n),sc(one,0n),sc(w,2n),sc(add(z,w),2n)]; // 4N
const P=[v,b(v),a(b(v)),b(a(b(v))),a(b(a(b(v))))],nextA=[0,2,0,4,0],nextB=[1,0,3,2,3]; // P[i] scaled by 4^(i+1)
const lo=2241896n,hi=2241897n,D=1000000n;
const poly=x=>x*x*x-D*x*x-D*D*x-4n*D*D*D;
if(poly(lo)>=0n||poly(hi)<=0n)throw Error("isolator");
for(let i=0;i<5;i++)for(const [F,j] of [[a,nextA[i]],[b,nextB[i]]]){
 const p=F(P[i]),q=P[j].map((x,k)=>sub(sc(x,4n**BigInt(Math.max(i+1-j,0))),sc(p[k],4n**BigInt(Math.max(j-i-1,0)))));
 for(const c of q){const lower=c.reduce((s,x,k)=>s+x*(x>=0n?lo:hi)**BigInt(k)*D**BigInt(2-k),0n);if(lower<0n)throw Error("failed row "+i);}
}
```
