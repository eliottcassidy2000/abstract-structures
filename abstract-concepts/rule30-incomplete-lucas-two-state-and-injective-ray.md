# Incomplete Rule 30 cut kernels: two states and one injective ray

The [moving center-cut formula](https://github.com/eliottcassidy2000/math/blob/a47b23aa7e64b665b48b1f2cf064a0f6c3231a40/research/rule30-moving-center-cuts-fibonacci-residue-kernel.md) gives a truncated Lucas read at each fixed nonlinear source cell. The [completed-cut boundary telescope](https://github.com/eliottcassidy2000/math/blob/c8a6337e519ad912f508f82eb245f8c79494dc7d/research/rule30-completed-cut-boundary-telescope.md) asks whether cut weights can match their incomplete reads while retaining a different completed boundary read. There is a sharp obstruction **at the source-coefficient level on one slab**, even after stripping a moving wing: a single interior ray already recovers every cut weight from incomplete reads alone. This does not assert independence of the actual Rule 30 source bits.

## Two-state dyadic decomposition

Work over F₂. Let `f(K,v) = binom(K−v,v) mod 2` for 0≤2v≤K, zero otherwise, and `P_K(w)=sum_v f(K,v)w^v`, with P_(−1)=0. Lucas' rule at the bottom bit gives

    P_(2m)   = P_m(w²) + w P_(m−1)(w²),
    P_(2m+1) = P_m(w²).

Equivalently, when stripping the bits of v and K, only the two current labels K and K−1 are ever needed. To sum f(K,v) on an aligned block v in [Bh,Bh+B−1] with B=2^a, write K=BH+r. Start with the row (1,0). Read the a low digits of r from least to most significant, multiplying by A for 0 or B₁ for 1:

    A  = [[1,1],[0,1]]
    B₁ = [[1,0],[1,1]].

The resulting row (x,y) gives the block's parity as `x f(H,h) + y f(H−1,h)`. For example if the low label is even, choosing an even low v keeps both coordinates, and choosing an odd low v sends the first to the second while killing the second. If the label is odd, the even choice sends both to the first and the odd choice keeps only the second. Their binary sums are the matrices above. An arbitrary interval uses its aligned dyadic cover; precompute (x,y) for every low-prefix length once. This takes O(log K) bitwise word operations for the interval, rather than scanning all its sites. For cut residues rather than raw parity, replace the odd-v transition at bit j by its product with w^(2^j) before summing; take w=z² for the cut coordinate and keep the outside phase z^(d₀+2Bh).

Neither binary matrix can send a nonzero row to zero. Over all 2^a choices of low word, the counts of the selectors (1,0), (0,1), (1,1) are respectively

    (2·2^a + 3 + (−1)^a)/6,
    (2·2^a − 3 + (−1)^a)/6,
    (2^a − (−1)^a)/3.

Indeed the count transition on these three states is the symmetric matrix with rows (1,0,1), (0,1,1), (1,1,0), with eigenvalues 2,1,−1. Both high channels really matter: at H=2 the blocks at h=0 and h=1 give the independent high columns (1,1) and (1,0); for every a≥1 the low selectors at r=0 and r=1 are independent. Thus the binary block read has rank exactly two in general, not a single digitwise parity.

## Why the incomplete reads cannot be made to cancel freely

Fix one Rule 90 slab of size M=2^k and a center shift interval [L,U] in (−M,0). Consider arbitrary weighted combinations over F₂ of subinterval reads; let w(d) be the resulting weight on each shift (zero outside [L,U]). Pick one nonnegative physical column i=M−1−K, with 0≤K<M, K≡2 mod3, and `2K+L+1>W` if removing sources of inward address at most W. These conditions hold for ordinary log-width wings and shift ranges when M is sufficiently large. At source time s=M+K+d₀, d₀ from L to U, the cell is inside the retained cone because s−i=2K+d₀+1>W. The completed coefficient for any subinterval that includes the entire eligible cut range is zero on this column: P_K(1)=0 for K≡2 mod3. Thus its entire weighted coefficient is an **incomplete** coefficient, equal to

    I(d₀) = w(d₀) + Σ_(v≥1) f(K,v) w(d₀+2v).

Ordered from U down to L, this map is unit triangular, hence rank U−L+1. In particular the last nonzero cut weight is visible at the same marked source address. So a linear combination cannot erase the incomplete coefficients for arbitrary source tapes and leave a nonzero completed read within this slab. The conclusion is not that no cancellation can occur on the fixed Rule 30 orbit. It is that a successful next argument must use relations among its nonlinear forcing cells (or an identified cross-slab relation), not just rewrite weights on shifts.

The bridge back to [Gilbreath's colored high-bit Rule 90](https://github.com/eliottcassidy2000/abstract-structures/blob/f2f6ab8518ba196157975b4d217138161c1d6a54/abstract-concepts/gilbreath-colored-high-bit-rule90-antipodal-borrows.md) is the marked linear coefficient after the nonlinear correction is kept, not a transfer of an actual prime or Rule 30 theorem.

## Replay

The replay compares against the direct Lucas condition and then checks 476 cut intervals of actual fixed-impulse Rule 30 through M=64.

```js
function coeff(k,v){return v>=0&&2*v<=k&&(v&(k-2*v))===0?1:0;}
function selector(k,a){
 let x=1,y=0;
 for(let j=0;j<a;j++)if((k>>j)&1)x^=y;else y^=x;
 return [x,y];
}
function block(k,a,h){
 const B=1<<a, H=k>>a,[x,y]=selector(k,a);
 return (x&coeff(H,h))^(y&coeff(H-1,h));
}
function interval(k,l,u){
 l=Math.max(0,l);u=Math.min(u,k>>1);
 let ans=0;
 while(l<=u){
   let a=0;
   while((l%(2**(a+1)))===0&&l+2**(a+1)-1<=u)++a;
   ans^=block(k,a,l>>a);l+=1<<a;
 }
 return ans;
}
let tests=0;
for(let k=0;k<1024;k++){
 for(let a=0;a<=8;a++)for(let h=0;h<=((k>>1)>>a)+1;h++){
  const n=1<<a;
  let t=0;for(let v=h*n;v<(h+1)*n;v++)t^=coeff(k,v);
  if(t!==block(k,a,h))throw Error([k,a,h]);tests++;
 }
 const pref=[0];for(let j=0;j<=k/2;j++)pref.push(pref.at(-1)^coeff(k,j));
 for(let l=0;l<=k/2;l+=5) for(let u=l;u<=k/2;u+=11){
  if(interval(k,l,u)!==(pref[u+1]^pref[l]))throw Error([k,l,u]);tests++;
 }
}
let counts=[];
for(let a=1;a<=12;a++){
 let n=[0,0,0,0];for(let k=0;k<2**a;k++){const [x,y]=selector(k,a);n[x+2*y]++;}
 const b=2**a,e=(-1)**a;
 if(n.join()!==[0,(2*b+3+e)/6,(2*b-3+e)/6,(b-e)/3].join())throw Error(a);
 counts.push(n.slice(1));tests+=2**a;
}
let actualTests=0;
for(const M of [4,8,16,32,64]){
 const N=2*M,S=N+1,U=[new Uint8Array(2*S+1)];U[0][S]=1;
 for(let t=1;t<=N;t++){
   const b=U.at(-1),a=new Uint8Array(b.length);
   for(let i=S-t;i<=S+t;i++)a[i]=b[i-1]^(b[i]|b[i+1]);
   U.push(a);
 }
 for(let l=1-M;l<=-1;l+=2)for(let u=l;u<=-1;u+=3){
   let x=0,y=0;
   for(let d=l;d<=u;d++)y^=U[2*M+d][S];
   for(let s=M+l;s<2*M+u;s++)for(let i=1-M;i<M;i++){
     if(!U[s][S+i]||U[s][S+i+1])continue;
     const k=M-1-Math.abs(i),d0=s-M-k;
     x^=interval(k,Math.ceil((l-d0)/2),Math.floor((u-d0)/2));
   }
   if(x!==y)throw Error([M,l,u,x,y]);
   actualTests++;
 }
}
console.log({tests,counts,actualTests});
```
