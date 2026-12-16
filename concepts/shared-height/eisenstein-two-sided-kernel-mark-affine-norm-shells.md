# A two-sided Eisenstein matrix is a norm shell with a marked coset

Take the [two-sided image/kernel chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aaaef1534925d54868741a80e74428854a5f737b/sources/three-point-eisenstein-two-sided-jets-height-dichotomy.md) and the quadratic kernel mark k=(2ω,1). Put τ=1+2ω, b=1−ω, O=Z[ω], Λ=Z+2ωZ. Let A be multiplication by Δ in the chart's ψ-basis and N=Norm(Δ). A two-sided matrix is A U. Writing v_1,v_2 as the entries of Uk, these form a signed integral basis of Λ. The source's test is F=bv_1+v_2=Δμ. In particular F cannot vanish for a basis.

## Exact norm and coset dictionary

Write det for ordinary oriented area in the (1,ω) basis. Then det(v,bv)=−Norm(v), and direct expansion gives

    Norm(τv+F) = 3[Norm(v)+det(v,F)] + Norm(F).
    det(v_1,v_2) = Norm(v_1)+det(v_1,F) = ±2.

Hence for each μ and F=Δμ, admissible bases are in bijection with W satisfying

    Norm(W)=N Norm(μ) ± 6,
    v=(W−F)/τ ∈ Λ,
    F−bv ∈ Λ.

Necessity follows from the identity. Conversely the two recovered entries belong to Λ and have determinant ±2, so they are a basis, not merely a matching mod N. The coset checks must stay: a represented shifted norm alone is not a basis. For a different fixed rank-two coordinate lattice in O of index d, the same argument gives ±3d.

## A sharp example: minimum shell nine, minimum height eighteen eighty-five

At depths (4,0), Δ=−16−55ω and N=2401. The possible positive norms of μ below nine are 1,3,4,7. Both signs in each shifted norm are excluded: for those four norms, respective inert primes occurring to odd valuation (negative sign, positive sign) can be chosen as (5,29), (2399,89), (2,2), (53,17). For example the plus norm for shell three is 7209=3^4·89. These eight exclusions persist on an infinite arithmetic subrail: take n≡4 and m≡0 modulo a common Euler period for the squares of those inert primes. This proves a minimum-shell lower bound of nine there, not equality there.

At (4,0) the first feasible shell is nine, witnessed by U=[[-31,-57],[-25,-46]], F=−165−117ω and W=−98−169ω. But the least matrix height is **1885** and uses shell **13**. A minimizing witness is U=[[-85,49],[144,-83]], giving A U=[[-1885,1086],[-489,283]]. For each potential competitor of max-entry height at most 1885, use U=adj(A)M/N to bound the possible shell. The positive quadratic Norm(NF) is convex as a function of the four entries of M, so checking the sixteen corners bounds it by 418033368025. Since Norm(F)=N Norm(μ), this bounds Norm(μ) by 30. Exact replay below checks those 30 shells and their named cosets. Thus minimizing the obstruction norm is not the same as minimizing entry height. This is the marked two-sided lattice chart, not the proof release's general absolute shtuka.

```js
const norm=([x,y])=>x*x-x*y+y*y;
const mul=([x,y],[a,b])=>[x*a-y*b,x*b+y*a-y*b];
function list(T){
 const R=[],B=Math.floor(Math.sqrt(4*T/3));
 for(let y=-B;y<=B;y++){
  const t=4*T-3*y*y,r=Math.floor(Math.sqrt(t));
  if(r*r!==t)continue;
  for(const x of new Set([(y+r)/2,(y-r)/2]))
   if(Number.isInteger(x))R.push([x,y]);
 }
 return R;
}
const N=2401, H=1885, D=[-16,-55]; let max=0;
for(let mask=0;mask<16;mask++){
 const [a,b,c,d]=Array.from({length:4},(_,i)=>mask>>i&1?H:-H);
 const [u,v,w,z]=[94*a+55*c,94*b+55*d,-165*a-71*c,-165*b-71*d];
 max=Math.max(max,norm([2*u+v+z,4*u-v+2*w]));
}
if(max!==418033368025)throw Error("corners");
let height=Infinity, first=Infinity, winning=new Set();
for(let h=1;h<=Math.floor(max/N**3);h++)for(const mu of list(h)){
 const F=mul(D,mu);
 for(const t of [N*h-6,N*h+6])for(const W of list(t)){
  const a=W[0]-F[0], b=W[1]-F[1],y=(b-2*a)/3,x=a+2*y;
  if(!Number.isInteger(y)||y%2)continue;
  const [c,d]=mul([1,-1],[x,y]), z=F[0]-c,w=F[1]-d;
  if(w%2)continue;
  const [i,j,k,l]=[y/2,x,w/2,z];
  if(Math.abs(i*l-j*k)!==1)throw Error("basis");
  const m=[-71*i-55*k,-71*j-55*l,165*i+94*k,165*j+94*l];
  const hh=Math.max(...m.map(Math.abs));first=Math.min(first,h);
  if(hh<height){height=hh;winning=new Set()}
  if(hh===height)winning.add(h);
 }
}
if(first!==9||height!==1885||[...winning].join()!=="13")throw Error("optimum");
```
