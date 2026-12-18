# The marked-order Smith law at a partial ramification layer

The [whole-base-layer nonflat law](https://github.com/eliottcassidy2000/math/blob/1a8aa256b78f2b538467ca5e80d391af7d4dc123/research/absolute-shtuka-nonflat-ramified-norm-forces-marked-smith.md) treats R + π^c O. Here the conductor step can stop *between* base digits: B=R+𝔭^ℓ, where 𝔭 is the maximal ideal upstairs. The norm still determines every nonflat Smith factor, but the affected slots need not be the outer ones. The same calculation gives the precise extra read in the flat case. This is local marked interpolation, not absolute descent.

Write e and f for ramification and residue degrees and w=er+s for the valuation of α≠0 in B, with 0≤s<e. Put b_i=ceil((ℓ−i)/e) and d_i=ceil((ℓ+w−i)/e), for 0≤i<e. Take f copies of each exponent d_i−b_i, then replace **one** of the copies at i=0 by d_0 (the scalar slot). If s>0, replace **one** of the copies at i=s by r−b_s. Sort and discard zeros. When ℓ is a multiple of e, this gives the previous outer-slot formula.

For example over a totally ramified cubic with ℓ=2, w=4 gives (0,2,2); w=5 gives (1,1,3). In the normalized second example (1,2,2), it is a formerly **high** slot that drops, not one of the low slots.

## Proof via a single marked vector

Choose lifts u_1=1,u_2,...,u_f of a residue basis, and an upstairs uniformizer ϖ. The elements u_jϖ^i, 0≤i<e, are an R-basis of O: their reductions give bases for the e successive residue layers mod π. Moreover a coefficient at index i with valuation a contributes weight ea+i, with no cancellation between equal lowest digits of a residue basis. Hence 𝔭^ℓ and 𝔭^(ℓ+w) are diagonal lattices with weights b_i and d_i in this basis, while B frees just the (0,1) scalar coordinate.

Since α𝔭^ℓ=𝔭^(ℓ+w), the quotient B/αB is the diagonal module B/𝔭^(ℓ+w) modulo the single vector α. The order of that vector is precisely π^C, C=ceil(ℓ/e), because π^aα belongs to 𝔭^(ℓ+w) iff ea≥ℓ.

If s>0, the primitive nonscalar digit at i=s has coordinate valuation m=r−b_s on the B basis. It is a smallest coordinate valuation: coordinates at i<s have at least r+1 before the basis scale, while b_i differs from b_s by at most one; at i≥s one has b_i≤b_s. The pivot slot has length d_s−b_s=m+C. Every other coordinate has valuation ≥m and order ≤π^C, hence the ratio to the pivot has valuation at least max(0,length_other−length_pivot). That ratio defines an allowed homomorphism between the cyclic coordinates, so elementary shears kill every other component of the marked vector. Quotienting now replaces only the pivot's length by m, as claimed.

If s=0, write α=π^r u. Put δ=max(0, max over nonscalar coordinates of b_i−v_R(u_(i,j))). If δ=0, the list is flat at r. Otherwise it is (r−δ,r,...,r,r+δ). Indeed the diagonal module has one slot r+C and all other slots r. Integral changes among equal r-slots move the nonscalar part to one pivot of valuation r−δ. Its slot and the scalar slot give a two-generator module with smallest exponent r−δ and total length 2r after paying the exact marked-vector order C. If δ=0 the nonscalar part is zero in the diagonal module, and paying C in the scalar slot leaves r. A one-dimensional extension simply has the scalar exponent r.

The mechanism is a rank-one marked quotient, not a norm test for arbitrary intermediate orders or a test of whether a particular report glues. Like the [strict Gilbreath fold](./gilbreath-left-column-infinite-strict-fold-two-read-reset.md), it isolates precisely the coordinate where the lossy quotient requires one named read.

## Exact check

The replay constructs multiplication matrices in the ramified orders with ϖ^e=p and checks 2,480 nonflat matrices over p=2,3, e=2,...,6, including partial conductor layers. All computations are exact modulo p^18, above the possible pivot valuations in these tests.

```js

function vp(x,p){if(!x)return 99;let i=0;while(x%p===0n){x/=p;i++;}return i;}
function sm(A,p){
 const n=A.length, mod=p**18n, z=x=>(x%mod+mod)%mod;
 function inv(x){let a=x,b=mod,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}if(a!==1n)throw Error("pivot");return z(u);}
 let out=[];
 for(let k=0;k<n;k++){let m=99,x=-1,y=-1;for(let i=k;i<n;i++)for(let j=k;j<n;j++){let t=vp(A[i][j],p);if(t<m){m=t;x=i;y=j;}}
  out.push(m);[A[x],A[k]]=[A[k],A[x]];for(let row of A)[row[y],row[k]]=[row[k],row[y]];
  const g=p**BigInt(m), u=inv(A[k][k]/g);
  for(let i=k+1;i<n;i++){let b=z(A[i][k]/g*u);for(let j=k;j<n;j++)A[i][j]=z(A[i][j]-b*A[k][j]);}
 }return out;
}
let N=0;for(const p of [2n,3n])for(let e=2;e<=6;e++)for(let c=1;c<=2*e+1;c++)for(let s=1;s<e;s++)for(let q=0;q<8;q++){
 let b=i=>Math.ceil((c-i)/e),r=b(s)+(q%2),w=e*r+s;
 let B=Array.from({length:e},(_,i)=>i?b(i):0), d=i=>Math.ceil((c+w-i)/e);
 let a=Array.from({length:e},(_,i)=>p**BigInt(r+(i<s?1:0))*BigInt(i===s?1:((7*q+3*i+i*q)%6)));
 let U=Array.from({length:e},(_,i)=>Array.from({length:e},(_,j)=>{let k=(i-j+e)%e,x=a[k]*p**BigInt(B[j]+Math.floor((j+k)/e));if(x%p**BigInt(B[i]))throw Error("lattice");return x/p**BigInt(B[i]);}));
 let expected=Array.from({length:e},(_,i)=>i===s?r-b(s):d(i)-B[i]).sort((a,b)=>a-b);
 let seen=sm(U,p);if(seen.join()!==expected.join())throw Error([p,e,c,r,s,seen,expected]);N++;
}
if(N!==2480)throw Error(N);
console.log(N);

```
