# A finite product window and its truly liftable part have different counts

**Atlas intake.** The [singular product windows](https://github.com/eliottcassidy2000/abstract-structures/commit/db3a70544bb97c7c4e536751d30e4f70a32ed83c) and [unit-window measure](https://github.com/eliottcassidy2000/abstract-structures/commit/0e406fb10ebcc63e8f278f9db44dfe4d601e1ba8) give the exact local branches of the two square-contact factors. Use those branches to distinguish two sampling experiments: uniform finite root-factor records that pass one modular test, and the records that are actually reductions of exact p-adic solutions.

## Exact stable counts

Fix a prime p, D≠0 with h=v_p(D), and k≥2 named factors. Let N>h, and mark each factor modulo p^r with 0≤r≤N−h. Seek finite tuples satisfying
```
t₁···tₖ ≡ D  (mod pᴺ).
```
In each valuation branch write j_i=v_p(t_i), so Σj_i=h. Let α_i=max(r−j_i,0). A mark must first agree with the valuation: when j_i≥r it has to be zero; when j_i<r its unit part specifies one unit residue at depth α_i.

Put Φ(0)=1 and Φ(a)=φ(p^a) for a>0. The branch is nonempty iff the product of the known unit residues agrees with D/p^h modulo p^(min α_i), a vacuous test when some α_i=0. When it is nonempty its modular count is exactly
```
Φ(N)^(k−1) · Φ(min α_i) / ∏ Φ(α_i).
```
But the **fraction of those records that extend to p-adic factors with exact product D** is
```
p^(−h+max j_i).
```
In particular an unmarked product congruence gives the same number of modular records for each valuation composition, while exact-liftable records favor the valuations with one dominant factor valuation. For two factors the fraction is (p^{-min (j_1,j_2)}).

## One unnecessary-looking guard detects every false lift

For any given representatives of the finite tuple, exact liftability is equivalent to their product agreeing with D at the deeper modulus **p^(N+h−max j_i)**. The guard is well-defined on the observed records: changing one representative by a multiple of p^N changes the product by a multiple of p^(N+h−j_i). Conversely, if the guard passes, keep all but an index i of largest valuation unchanged and replace that factor by D divided by the product of the others. Its change is a multiple of p^N and its new product is D. When at least two factors are nonunits, the guard is strictly deeper than the modular test.

To count, write (t_i=p^{j_i}u_i) and (K=N−h). At depth K the unit records range over cosets of the congruence subgroups at depths α_i. The product of these cosets is one coset at depth min α_i because the congruence subgroups are nested. The multiplication map onto that coset has equal fibers, giving (Φ(K)^{k-1}Φ(min α_i)/∏Φ(α_i)) partial records for a valid product. Greater unit digits are free, contributing (p^{(k−1)h}). The guard extends the product requirement to unit depth L=N−max j_i. All unit factors are known to at least L, and stability ensures their newly required digits above K are free; hence exactly one in (p^{L-K}) passes.

For two factors both marked zero modulo p^r, with h≥2r, the h−2r+1 modular valuation classes are indeed equal in size, as the unit-window card suggests. Among genuine lifts they are weighted instead by (p^{-min (j,h-j)}). For example when p=3, r=2, h=6, the three valuations (2,3,4) have respective passing fractions (1/9,1/27,1/9), giving an overall **7/81**. A sampler that simply draws uniform modular witnesses produces mostly records that cannot lift while keeping all their observed digits.

The formula applies separately to the two disjoint dyadic parity windows of the square-root compiler; use their counts, not an unweighted mean of their passing fractions. This concerns local factor records, not positive-integer height bounds or several graph contacts with shared roots.

### Exact check

The replay enumerates 23,320 nonempty finite windows at p=2,3,5 and with two or three factors. It checks both the counts and the exact-lift fractions.

```js

const phi=(p,k)=>k===0?1:(p-1)*p**(k-1);
const ord=(x,p)=>{if(!x)return Infinity;let j=0;while(x%p===0){x/=p;j++;}return j;};
let checks=0;
for(const [p,N,k] of [[2,5,2],[2,4,3],[3,4,2],[3,3,3],[5,2,3]]) {
 const M=p**N;
 for(let D=1;D<M;D++) {
 const h=ord(D,p);if(N<=h)continue;
 for(let r=0;r<=N-h;r++) {
 const P=p**r,O=new Map();
 const rec=(a,z,js)=>{if(a.length===k){
   if((z-D)%M!==0)return;
   const b=h-Math.max(...js);
   const al=js.map(j=>Math.max(0,r-j)), id=js.join()+":"+a.map(x=>x%P).join();
   let g=O.get(id);if(!g){g={all:0,good:0,b,al};O.set(id,g);}
   g.all++;if((z-D)%p**(N+b)===0)g.good++;return;
 }
 for(let x=1;x<M;x++){const j=ord(x,p);if(j+js.reduce((u,v)=>u+v,0)<=h)rec(a.concat(x),z*x,js.concat(j));}};
 rec([],1,[]);
 for(const {all,good,b,al} of O.values()){
  const want=phi(p,N)**(k-1)*phi(p,Math.min(...al))/al.reduce((u,v)=>u*phi(p,v),1);
  if(all!==want||good*p**b!==all)throw Error([p,N,k,D,r,all,good,b,want]);
  checks++;
 }
 }
 }
}
if(!checks)throw Error("empty");

if(checks!==23320)throw Error(checks);
```
