# Four through eight new quintic directions all first fit at 32 sites

Continue the [30-site three-direction star](https://github.com/eliottcassidy2000/math/blob/1f655ddfd5185bef5b0c57c922ae14d72900899d/research/gilbreath_odd_walsh_three_direction_star_gluing_20261214.md). Keep five marked seed bits, their nonzero quintic, and vanishing of every singleton and triple in the entire panel. As before directions are folded functions distinct up to sign, not signed copies of a seed. The fourth through eighth directions all have exact minimum **32 physical sites**.

## Why 30 or fewer cannot support four

Below 32 sites the normalized projection is the 16-point parity half plus at most seven antipodal pairs. The folded integer linear forms of odd coefficient sum have mean absolute value at most 30/16. By the absolute-moment estimates in the [rigidity theorem](https://github.com/eliottcassidy2000/math/blob/528d0cdf8d59740de7476282e324ffee72e9f9a5/research/gilbreath_odd_walsh_shell_minimal_rigidity_20261214.md), the only new possibilities are unit signed triples and unit signed quintuples. In the five-coefficient case, increasing any magnitude to at least two strictly increases the mean beyond 30/16 (for instance condition on the other four signs summing to zero, then use monotonicity). A triple needs one pair on each of its four agreement classes. Distinct triples have different supports. A quintuple needs two pairs on its fully aligned class and one on each of its five one-disagreement classes, represented on the parity half by distance four from its full-alignment point. Its cost is all seven available pairs and determines the signed quintuple up to sign. No triple agreement plane is contained in these six points: after translating the full-alignment point to zero the six vectors consist of zero and the five weight-four vectors. A sum of two distinct weight-four vectors has weight two; likewise two different pairs of weight-four vectors cannot have equal sum because their two zero positions determine the pair. So these six points contain no affine plane of size four.

For triples only, the following explicit small census is enough. The possible agreement supports are the forty masks obtained from a three-element subset of the five seed bits and two prescribed relative signs. Every subset of at most seven parity-half points contains at most three such masks. The maxima by size zero through seven are 0,0,0,0,1,1,2,3. This already rules out four directions without any extra mixed-moment restrictions.

## Eight simultaneous physical directions on 32 sites

Use the three leaves x₃,x₄,x₅ with **both** signs on each leaf, making folded forms x₁+x₂±x_j. On the parity half keep one row with the six extra entries given by those signed leaves. Whenever x₁=x₂=s, append a row with seed x and a row with seed −x, putting the same sign s in all six extra columns on both rows. There are eight appended pairs. The same construction also accepts the two signed leaves x₁ and x₂: their folded columns are 2x₁+x₂ and x₁+2x₂. Keep these as two more columns on the first row and use s for both on the appended rows. All eight folded directions are distinct.

To see the mixed moments, take k extra columns and a seed monomial so their total degree is odd and less than five. If k is even the two extra rows cancel, since the seed degree is odd; the retained row gives an odd seed monomial of degree at most the requested degree, even when the same leaf is used with both signs. If k is odd the extra rows give the seed monomial times x₁+x₂. The retained row again gives an odd seed monomial of degree at most the requested degree. All these average to zero on the parity half. The seed quintic remains 16. Dropping any subset of added columns supplies any case from four through seven without changing the physical site count.

```js
const wt=x=>x?1+wt(x&(x-1)):0;
const P=Array.from({length:32},(_,x)=>x).filter(x=>wt(x)%2===0);
const A=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)
 for(let s=0;s<4;s++)A.push(P.reduce((z,x,h)=>{const b=x>>i&1;
 return z|((+( !(b^(x>>j&1)^(s&1)) && !(b^(x>>k&1)^(s>>1)) ))<<h);},0));
const max=Array(8).fill(0);
for(let u=0;u<65536;u++)if(wt(u)<=7)
 max[wt(u)]=Math.max(max[wt(u)],A.filter(a=>(a&u)===a).length);
if(max.join()!=="0,0,0,0,1,1,2,3")throw max;
const rows=[];for(const x of P){const b=x&1,c=x>>1&1;let h=(b<<6)|(c<<7);
 for(let j=0;j<3;j++){const q=x>>(j+2)&1;h|=q<<(2*j);h|=(1-q)<<(2*j+1);}
 rows.push(x|h<<5);if(b===c){rows.push(x|(b?255:0)<<5);rows.push((31^x)|(b?255:0)<<5);}}
const mom=m=>rows.reduce((a,x)=>a+1-2*(wt(x&m)%2),0);
if(rows.length!==32||mom(31)!==16)throw Error("seed");
for(let m=0;m<8192;m++)if([1,3].includes(wt(m))&&mom(m))throw m;
```

Unlike the 28- and 30-site thresholds, this one is itself dyadic. It supplies a symbolic Lucas-cycle test panel, not evidence that actual prime signs realize it or a proof of the integer wall.
