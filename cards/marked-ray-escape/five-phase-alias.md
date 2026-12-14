# Five multiplier phases are enough to fake a projective bank

The [three-phase bound](bounded-phase-aliases.md) and [four-phase rigidity](https://github.com/eliottcassidy2000/math/blob/98660a2fd1cb50df116a102cc2e321ea79cdfa58/research/grassmann_quartic_multiplier_phase_rigidity_and_six_direction_banks_20261214.md) have a sharp transition. In the prime field F₂₈₁ consider f(x)=x¹⁶⁹. This is a permutation since gcd(169,280)=1, and its multiplier x¹⁶⁸ has exactly five phases since 280/gcd(168,280)=5.

The banks (∞,0,1,37,128) and (∞,0,1,37,191) have the same coherent hit law by the [slope criterion](https://github.com/eliottcassidy2000/math/blob/725b4dc425faaeff9358f0f0f94bf85cb819f625/research/grassmann_coherent_ray_hit_law_power_alias_and_additive_repair_20261214.md). In addition to f(0)=0 and f(1)=1, all the finite differences are accounted for by the table:

| x | 37 | 128 | 36 | 127 | 91 |
|---|---:|---:|---:|---:|---:|
| f(x) | 37 | 191 | 36 | 190 | 154 |

For instance 91=128−37 and 154=191−37. Negatives follow because the exponent is odd. Therefore the transported site and offset maps preserve all named hits, not just the number of collisions.

The four-subset cross-ratio decks *also* agree: both have least-orbit representatives (37,42,42,91,91), where the orbit means the six transforms obtained by permuting a projective frame. To distinguish the full banks, normalize each ordered triple to (∞,0,1) and sort the remaining two coordinates as ordinary integers. The smallest such pairs are **(37,128)** and **(37,42)**. A projectivity of the full banks would permute exactly these 60 ordered frames, which is incompatible with the different minima. Since the field is prime it has no nontrivial Frobenius. This provides a genuine projective alias at five phases despite indistinguishability of every unmarked four-subset count.

The replay below also finds no genuine five-phase bank in any smaller prime field. That is a finite prime-field check, not a claim about smaller nonprime fields or a maximum bank size. In particular the result about the minimum **phase count** uses the separate at-most-four-phase classification, not this numerical cutoff.

```js
// -1 is infinity. sig enumerates all ordered projective frames.
// Lexicographic string comparison differs from numeric tuple comparison,
// but either convention is a complete invariant if used consistently.
function scan(cap=400) {
 let ans=[];
 for(let p=11;p<=cap;p+=10){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(x=>p%x==0))continue;
 const m=x=>(x%p+p)%p, pow=(a,k)=>{let z=1;for(;k;k>>=1,a=a*a%p)if(k&1)z=z*a%p;return z},inv=a=>pow(m(a),p-2);
 const d=(a,b)=>a<0?1:b<0?-1:m(a-b);
 function sig(B) {let best;for(const a of B) for(const b of B) if(b!==a)for(const c of B)if(c!==a&&c!==b){let v=B.filter(x=>x!==a).map(x=>m(d(x,b)*d(c,a)*inv(d(x,a)*d(c,b)))).sort((x,y)=>x-y).join(",");if(best===undefined||v<best)best=v;}return best}
 for(let j=1;j<5;j++){let u=1+j*(p-1)/5;if(u%5===0)continue;
 const f=x=>pow(m(x),u),ok=(x,y)=>f(x-y)===m(f(x)-f(y));let C=Array.from({length:p-2},(_,i)=>i+2).filter(x=>ok(x,1));
 const rec=(B,C)=>{if(B.length>=4&&B.some(x=>x>=0&&x!==f(x))&&sig(B)!==sig(B.map(x=>x<0?x:f(x))))ans.push({p,u,B,B1:B.map(x=>x<0?x:f(x))});
 while(C.length){const x=C[0];C=C.slice(1);rec([...B,x],C.filter(y=>ok(x,y)))}};
 rec([-1,0,1],C);
 }}
 return ans;
}
const rows=scan(281);
if(rows.length!==24 || rows.some(x=>x.p!==281 || x.u!==169))
  throw Error("unexpected cutoff");
if(!rows.some(x=>x.B.join()==="-1,0,1,37,128"))
  throw Error("missing witness");
```
