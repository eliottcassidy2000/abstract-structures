# Unequal Pascal rounding: more exact weighted radii
[Euclid's reduction](https://github.com/eliottcassidy2000/math/blob/dfc98d25cba3741ac33271c04f4ae4144c0943e3/research/euclid-gilbreath-pascal-rounding-sharp-worst-defect.md) and [Gauss's zero-comparison extremality](https://github.com/eliottcassidy2000/math/blob/70014ad520a486b46eafec44da083de8cfdc5ca5/research/gauss-gilbreath-binary-dyadic-chain-exact-slack.md) identify the sharp rounding loss with a weighted covering radius. [Lagrange's endpoint formulas](https://github.com/eliottcassidy2000/math/blob/2b9332b5816fb0c0e00f57ea6cd4107bfae7e965/research/lagrange-gilbreath-unequal-pascal-phase-radius-endpoints.md) give the first nonconstant endpoint. The formula here covers every residual dimension that is a power of two or one less, including additional intermediate thresholds.

Let j be the number of layers, Q the least power of two at least j, h=Q-j>0 and r the least power of two at least h. The lifted word has N=LQ+t positions, 0<=t<Q, and N>=Q. Put e=max(0,t-Q+r). After keeping the cheapest representative among congruent phase generators, the r weights are L+1 on the first e addresses and L on the rest: an address stays heavy iff its last representative in the Q-block is before t. The remaining homogeneous word has length r and satisfies Delta^c z=0 where c=r-h. Axial order of the Q chains is the ordinary consecutive one.

Suppose c=p or c=p-1 with p a power of two, and exclude c=0 (the known zero-code case). Put
```
W_i = (r/p)L + floor(e/p) + [i < e mod p],    0<=i<p.
```
The exact sharp loss is
```
c = p:      sum_i floor(W_i/2)
c = p-1:    sum_i floor(W_i/2) + [every W_i is odd].
```
In particular, the extra unit for c=p-1 occurs exactly at e divisible by p with e/p odd, since r/p is even. For a sample interior threshold r=16, h=13, L=2, e=4, the four class weights are 9 and the sharp loss is 17, not the complementary-half lower bound 16. When c=p-1 and p=r/2 the formula specializes to Lagrange's first endpoint.

## Proof
In characteristic 2, Delta^p is the two-tap operator 1+S^p. Hence the kernel for c=p consists of all p-periodic words. For c=p-1 its words are also p-periodic, with even parity on one period since Delta^(p-1)=1+S+...+S^(p-1). Collapse identical phase coordinates to their p residue classes. In class i let the target have weight v_i. Choosing the homogeneous bit 0 costs v_i, and choosing 1 costs W_i-v_i.

Both nearest-half integer weights are attainable in each class: take half its r/p positions, of which floor(half of the heavy count) are heavy, or take the complementary subset. The class size is even and both counts are feasible. If the period bits are independent this proves the first formula.

For the even-parity restriction put delta_i=|W_i-2v_i|, epsilon_i=W_i mod 2 and B=sum floor(W_i/2). The unconstrained nearest cost is B minus sum (delta_i-epsilon_i)/2. If the preferred bits have odd parity, correcting it costs min delta_i (and ties may be flipped free). If some W_i is even and m=min delta_i>0, that class and any other class together already lose at least m from B: for even m both losses are at least m/2; for odd m their losses are at least (m+1)/2 and (m-1)/2. Therefore parity never raises the worst value above B, which nearest-half targets attain. If all W_i are odd, two classes together lose at least m-1 from B, so the maximum is at most B+1. Choose all classes nearest-half and orient their preferred bits to odd parity to attain B+1. This uses p>=2 in the even-parity case. The worst weighted syndrome is realizable with rounded cost zero by the prior reduction, so these are exact losses and not just upper estimates.

## Archive transfers
- [Rooted quotient cuts](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d): divide a distance certificate into the cheap independent directions and the surviving named parity direction.
- [Aliquot binary landing](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c): a binary landing test splits into independent arithmetic checks; here the mass partition and the one parity correction are separate.
- [Petersen marked double cover](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd): lifting to two sheets can retain one orientation bit even when the base costs are already minimized. Here the extra unit appears only when no class has a free reversible tie.

This is a binary mass calculation, not an estimate on how consecutive primes replenish the mass.

## Replay (Node)
```js
function exact(r,h,L,e){
 const n=1<<r,pop=new Uint8Array(n);
 for(let m=1;m<n;m++)pop[m]=pop[m>>1]+(m&1);
 let g=0;for(let i=0;i<=h;i++)if((i&h)===i)g|=1<<i;
 let C=[0];for(let i=0;i<r-h;i++)C=C.concat(C.map(x=>x^(g<<i)));
 const thick=(1<<e)-1;let best=0;
 for(let v=0;v<n;v++){let m=Infinity;for(const c of C){const z=v^c;m=Math.min(m,L*pop[z]+pop[z&thick]);}best=Math.max(best,m);}
 return best;
}
function formula(r,h,L,e){
 const c=r-h;
 let p=1;while(p<c)p*=2;
 if(c!==p&&c!==p-1)return null;
 const W=Array.from({length:p},(_,i)=>(r/p)*L+Math.floor(e/p)+(i<e%p?1:0));
 return W.reduce((x,w)=>x+Math.floor(w/2),0)+Number(c===p-1 && W.every(w=>w&1));
}
let count=0;
for(const r of [4,8,16])for(let h=r/2+1;h<r;h++)for(let L=1;L<=2;L++)for(let e=0;e<r;e++){
 const f=formula(r,h,L,e);if(f===null)continue;
 if(f!==exact(r,h,L,e))throw Error(JSON.stringify({r,h,L,e,f}));
 count++;
}
console.log(count);
```
