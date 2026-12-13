# A single binary 1 erases the current cap across one front

Start from [Hardy's submask cooling budget](https://github.com/eliottcassidy2000/math/blob/e5e732db07d57a93bf7cbc533ef6d8a76995f12a/research/hardy_gilbreath_binary_driver_cooling_submask_transport_20261213.md), the [top-cap extreme-run lemma](https://github.com/eliottcassidy2000/math/blob/f63a68d113a001e2a96c21fda7b75aded32ed8a6/research/gilbreath-top-cap-newton-barcode-and-random-clusters.md), and the [isolated cap-three pulse](https://github.com/eliottcassidy2000/abstract-structures/blob/6852acbeb20de853ba595e99821dcf4f219eca1e/abstract-concepts/gilbreath-cap-three-single-contact-dyadic-delay.md). Retain the entire extreme ancestry, not merely its parity.

**Theorem.** In a width-r strip capped at H≥2 with a binary right driver, **r(H−1) driver ones suffice** to make the entire strip permanently binary as long as that driver stays binary. This is sharp whenever r is a power of two, and for every width at caps 2 and 3. In particular, cap 5 at width 4 takes exactly **16**, replacing the earlier sufficient bound 37.

## The cap front

Restart at any row b where the driver is 1 and the interior is capped at M≥2. Then column j has permanently lost height M by row b+j. Proceed by induction on j. Its right neighbor no longer has height M at time b+j−1, by induction (for j=1 the neighbor is the driver 1). The only remaining way to create M one step later is that column j at time b+j−1 has height M and its neighbor is zero.

But just before the first influence of that boundary input reaches column j, the value at (j,b+j−1) was computed from the j consecutive initial heights at positions 1,…,j in row b, with no boundary input. Height M requires the whole causal base to consist of 0 and M. One proof of this local fact is induction: the parent M forces its overlapping base to be extreme; if the other parent's one extra endpoint were not divisible by M, its nonzero residue would survive, up to sign, along the unique outer edge and could not give that parent's required zero. In the pure extreme base, the boundary 1 walks on its leading diagonal through that block: at each step a height in {1,M−1} meets an untouched height in {0,M}, so the result is again in {1,M−1}. Thus at the critical neighbor the height is **not zero**. The current column cannot be M at b+j, and because both it and its right neighbor have permanently lost M it cannot return.

Each batch of r boundary ones gives at least r ticks from the first one through the end of the batch. Hence it retires one full unit of the cap; repeat H−1 times. Neither the ones' spacing nor the initial height profile is restricted. The previously observed cap-10 strip of width 13 near prime 11,649,731 therefore admits a certificate from its first **117 ones**, instead of 483. This is a bound on the observed binary window, not an attribution of the rest of the prime triangle to that packet.

## Sharpness

* **Dyadic width r, any H.** Set the first r−1 interior heights to zero and the last to H. Drive with constant 1. The first r−1 columns stay binary; the input to the final column at time t is binomial(t,r−1) mod 2 (for r=1 it is the boundary itself). For dyadic r this is 1 exactly when t≡r−1 mod r. The far column loses one unit exactly every r ticks, so the first binary row is r(H−1).
* **Any r, cap 2.** A last-column height 2 with all other initial heights zero survives until the first possible signal at row r, even with constant driver 1.
* **Any r, cap 3.** Keep the constant-1 driver. Choose the unique initial binary parity profile that produces the all-even interior parity row at time r, by inverting the triangular parity update r times. Lift each initial bit p to the extreme height 3p. The critical front is in {1,2}; all columns through r−1 have lost height 3 by row r−1. Inverting the parity update once from the even row at r gives all odd interior bits at r−1; consequently its first r−1 heights are 1. At row r these become zero, while the last height, lying on the front with even parity, is 2. That isolated 2 then survives another r−1 ticks before the new boundary signal can reach it.

## Exact finite transport prices beyond the sharp families

For a prescribed cap H and width r, make a graph of the (H+1)^r states with 0/1 labeled transitions; discard binary states. Start with all surviving states. To increase a survival requirement by one boundary one, take its one-edge predecessors and then their unrestricted zero-edge predecessor closure. The first empty set is the exact number of ones needed, even for arbitrarily long zero runs. A last reachable state supplies a certified sharp counterexample with one fewer one.

For widths 1 through 6 the exact rows for H=4,5,6,7 are
```
H=4: 3, 6, 7,12,13,14
H=5: 4, 8, 9,16,17,19
H=6: 5,10,11,20,21,22
H=7: 6,12,13,24,25,26
```
Thus the uniform bound is sometimes strict away from dyadic widths. This is an exact causal model with a binary driver; it does not assert perpetual binary driving on the primes.

```js
function exact(H,r){
 const b=H+1,N=b**r, rev=Array.from({length:N},()=>[]),d1=new Int32Array(N),valid=[];
 for(let z=0;z<N;z++){let x=z,s0=0,s1=0,prev=0,w=1,hot=false;for(let i=0;i<r;i++){let a=x%b;x=(x-a)/b;hot ||= a>=2;if(i===0){s0=a;s1=Math.abs(a-1);}else{s0+=w*Math.abs(a-prev);s1+=w*Math.abs(a-prev);}prev=a;w*=b;}if(hot){valid.push(z);rev[s0].push(z);d1[z]=s1;}}
 let live=new Uint8Array(N);for(const z of valid)live[z]=1;
 let T=0,counts=[valid.length];while(counts.at(-1)){
  let newL=new Uint8Array(N),q=[];for(const z of valid)if(live[d1[z]]){newL[z]=1;q.push(z);}
  for(let j=0;j<q.length;j++)for(const z of rev[q[j]])if(!newL[z]){newL[z]=1;q.push(z);}
  if(q.length===counts.at(-1)) throw Error('positive cycle');counts.push(q.length);live=newL;T++;
 }
 return {T,counts};
}
for(let h=2;h<=8;h++){
 const row=[];for(let r=1;r<=6;r++)row.push(exact(h,r).T);
 console.log(h,row);
}
```
