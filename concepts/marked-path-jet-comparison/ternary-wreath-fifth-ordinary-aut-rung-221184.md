# The fifth ordinary ternary-wreath rung: order 221,184, center C2^4

In [Gauss's fourth rung](https://github.com/eliottcassidy2000/math/blob/c4143ed5f3e254b70a5c9b3797147831f7790906/research/gauss-ternary-wreath-fourth-ordinary-aut-rung.md), the complete quotient is K=P⋊S (P Heisenberg of order 27; S=<a,b | a^8=b²=1, bab=a³>). Rewrite the fourth rung as H⋊K where H=<x,t,y,z> is D8 × C2: x,t,y,z are involutions, y,z central, [t,x]=z. Here x is the cocycle with d(a)=d(b) off the fixed line, y the fixed-line cocycle with d(a) nonzero, d(b)=0, z the fixed-line cocycle with both nonzero, and t the coefficient involution J. Both a and b act by θ:x↦xy fixing t,y,z; this is the coboundary of d(a) or d(b) in Gauss's formula. P acts trivially.

P is the unique Sylow 3-subgroup; its centralizer is H×Z(P) by faithfulness on P/Z(P). H is therefore characteristic. The map Aut(H⋊K)→Aut(K)≅K splits via conjugation by K. A kernel element consists of f∈Aut(H) and two twists h_a,h_b for the lifts a↦h_a a and b↦h_b b. It fixes P pointwise (the twist is a homomorphism P→H). The compatibility is fθf⁻¹=Inn(h_a)θ=Inn(h_b)θ.

On H/<z>, compatibility forces f to commute with θ's nontrivial transvection and hence to fix the x-coordinate functional. In H, f(z)=z, f(y)=y z^j. Since any element with both x- and t-coordinate nonzero has square z, the involution f(x) has t-coordinate zero. Invertibility forces f(t) to have t-coordinate one. The form is exactly
```
f(x)=x y^A z^B, f(t)=t y^C z^D, f(y)=y z^j, f(z)=z.
```
Every five-bit choice is an automorphism of H, with fθf⁻¹=Inn(t^j)θ. Thus h_a,h_b each range independently over t^j Z(H). These choices satisfy the S relations: θ fixes both coefficients, which commute and square to one, so bab and a³ both have coefficient h_a. The relations with P are unchanged. We get 32·4²=512 kernel elements and 512·432=221184 ordinary automorphisms.

A central element belongs to the kernel as K is centerless. Commuting with the inner copy of K requires h_a,h_b∈Z(H), hence j=0. Write h_a=y^r_a z^s_a and h_b=y^r_b z^s_b. Comparing composition on x,t with a kernel element having j'=1 forces A=C=0. Then f fixes y,z and sends t to tz^D, so comparing composition on the two lifts gives r_a=r_b=D. These conditions suffice by the same calculation on the generators. The free bits B,D,s_a,s_b give sixteen central elements, all of exponent two. The fifth rung is not complete.

## Independent finite check

```javascript
function check() {
const H=Array.from({length:16},(_,i)=>i);
const mul=(a,b)=>a^b^((a&8)&&(b&1)?4:0);
const inv=a=>mul(a&8,mul(a&4,mul(a&2,a&1)));
const theta=a=>a^((a&1)?2:0);
const comm=(a,b)=>mul(mul(a,b),mul(inv(a),inv(b)));
let aut=[];
for(const x of H)for(const y of H)for(const t of H){
 if(mul(x,x)||mul(y,y)||mul(t,t)||comm(x,y)||comm(y,t))continue;
 const z=comm(t,x);
 const f=H.map(i=>mul(i&1?x:0,mul(i&2?y:0,mul(i&4?z:0,i&8?t:0))));
 if(new Set(f).size!==16)continue;
 if(!H.every(a=>H.every(b=>f[mul(a,b)]===mul(f[a],f[b]))))throw Error("map");
 aut.push(f);
}
const ext=(a,b)=>[mul(a[0],a[1]?theta(b[0]):b[0]),a[1]^b[1]],pwr=(a,n)=>{let b=[0,0];while(n--)b=ext(b,a);return b;};
let ks=[];
for(const f of aut){
 const good=H.filter(h=>H.every(i=>f[theta(i)]===mul(mul(h,theta(f[i])),inv(h))));
 for(const u of good)for(const v of good){
 const a=[u,1],b=[v,1];
 if(!pwr(a,8)[0]&&!pwr(b,2)[0]&&ext(ext(b,a),b)[0]===pwr(a,3)[0]) ks.push({f,u,v});
 }
}
const centers=ks.filter(({f,u,v})=>!(u&9)&&!(v&9)).filter(a=>ks.every(b=>H.every(i=>a.f[b.f[i]]===b.f[a.f[i]])&&mul(a.f[b.u],a.u)===mul(b.f[a.u],b.u)&&mul(a.f[b.v],a.v)===mul(b.f[a.v],b.v)));
const ord=a=>{let b={f:H,u:0,v:0},n=0;do{b={f:b.f.map(i=>a.f[i]),u:mul(a.f[b.u],a.u),v:mul(a.f[b.v],a.v)};n++;}while(b.u||b.v||b.f.some((x,i)=>x!==i));return n;};
const hist=rows=>rows.reduce((r,a)=>{const k=ord(a);r[k]=(r[k]||0)+1;return r;},{});
return {hAut:aut.length,kernel:ks.length,fCount:new Set(ks.map(a=>a.f.join(","))).size,center:centers.length,centerOrders:hist(centers),kernelOrders:hist(ks),groupOrder:ks.length*432};

}
const r=check();
if(r.kernel!==512 || r.center!==16 || r.centerOrders[2]!==15 || r.groupOrder!==221184) throw r;
```

## Three archive links

- [Golden-geodesic refinement](https://github.com/eliottcassidy2000/math/blob/329b0c1fb0e15599065d8e90e43b14b980f0106f/research/golden-geodesic-exact-local-inverse-symmetry-and-orientation-tags.md) checks an equivariant refinement lift against the stabilizer. Here θ intertwining is the lift constraint.
- [Catalan heptagon vs. affine group](https://github.com/eliottcassidy2000/math/blob/329b0c1fb0e15599065d8e90e43b14b980f0106f/research/first-forty-two-catalan-fano-affine-symmetry-obstruction.md) distinguishes cardinalities from compatible actions. Here the two size-four lift cosets must share their t-bit.
- [Degree-22 pole-divisor sidecar](https://github.com/eliottcassidy2000/math/blob/329b0c1fb0e15599065d8e90e43b14b980f0106f/01-canon/theorems/THM-2411-degree-twenty-two-first-flux-pole-divisor-square-class-reduction.md) keeps a fixed constant coefficient through projection. Here the central y-bits are necessary to see r_a=r_b=D.
