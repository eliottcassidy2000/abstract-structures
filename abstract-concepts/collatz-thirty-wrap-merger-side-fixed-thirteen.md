# The 30-wrap Petersen placement needs exactly 13 fixed cells to read the merger side

**Different target:** two raw orders at each of ten actual merger scales are possible. Decide whether the hidden order is the smaller or larger member of its pair (equivalently the two break classes on this fixed rail), **not** which pentagon contains its scale. For the plus placement below, a fixed one-error bank needs exactly **13 distinct literal cells** at products below 31 times the smallest order. This holds along an infinite root progression. It does not assert an adaptive budget. In particular neither the [abstract one-triple class test](https://github.com/eliottcassidy2000/abstract-structures/blob/35e58fe029bfa5b462c5ae891264df7ca9ef5b9c/abstract-concepts/petersen-one-known-triple-sharp-adaptive-class-budget.md) nor the [raw pentagon-label banks](https://github.com/eliottcassidy2000/math/blob/ca14abc1ab3d38a2699bb80cd5cc447bb6c4db92/research/ramanujan_collatz_petersen_thirty_wrap_raw_class_decoder.md) are false or addressed by this lower bound.

## The shared-start calculation

Take the first placement of the [30-wrap third-strip sieve](https://github.com/eliottcassidy2000/math/blob/a9ba8957ee08017ea4ec5b79aad9880b48dec6c1/research/collatz-petersen-third-strip-exclusion-through-32.md), at root M=743647017. Each triple (a,b,d) specifies lower order (aM+d)/b; the paired order is twelve larger. All lower orders are 297 mod 1536. For integer product P the parity is P mod 2 XOR floor(P/m) mod 2, since m is odd. The common P bit can be dropped without losing Hamming distances. Sweep the events jm for 1≤j≤30 across all twenty orders; the 30-wrap cap is P<31M. This gives every possible raw column even before restricting P to products in an available table square.

In the sweep only four supports distinguish three scale pairs: {4,6,7}, {1,7,8}, {1,4,9}, {3,6,9}, in zero-based coordinates. There is no larger support. Exclude scale indices 1 and 6, which hit all four triples. A read now distinguishes at most two of the other eight scale pairs, and one error requires distance at least three inside each scale. This demands at least 12 reads. At equality, every selected column hits exactly two of these eight pairs, and every one of the eight gets exactly three hits. That leaves only 17 raw column types (up to common bit complement). The finite recursion below permits arbitrarily many physical copies of each type, and permits all integer products, so these are relaxations for the lower bound. It examines exactly 2,653 candidate multisets under the saturated degree constraints; every one leaves a smaller/larger cross-pair with distance at most two.

For 13, the explicit cells below are all in the common positive half-table. Direct residue checks give minimum Hamming distance three across all 100 smaller/larger pairs.

## Replay

```js
const M=743647017, coeff=[[1,1,0],[21,11,102],[26,11,153],[27,22,51],[126,121,51],[156,121,357],[216,121,969],[336,121,2193],[16,11,51],[36,11,255]], cells=[[65,285923535],[65,349462098],[64,354922444],[66,292951858],[65,162250260],[64,164785420],[65,308899531],[64,228164428],[65,224654206],[66,305057305],[65,262096574],[66,180278066],[64,22182653]];
const lower=coeff.map(([a,b,d])=>(a*M+d)/b), m=lower.flatMap(x=>[x,x+12]);
if(lower.some(x=>x%1536!==297))throw Error("wrong progression");
const ev=new Map([[31*M,0]]), mask=(1<<20)-1, T=1023^(1<<1)^(1<<6);
for(let i=0;i<20;i++)for(let j=1;j<=30;j++){
  const p=j*m[i];if(p<31*M)ev.set(p,(ev.get(p)||0)^(1<<i));
}
function support(x){let s=0;for(let i=0;i<10;i++)s|=(((x>>(2*i))^(x>>(2*i+1)))&1)<<i;return s;}
const pc=x=>{let a=0;for(;x;x&=x-1)a++;return a;};
let x=0;const by=new Map();
for(const p of [...ev.keys()].sort((a,b)=>a-b)){
  if(p>=31*M)break;x^=ev.get(p);
  const s=support(x)&T;if(pc(s)>2)throw Error("protected triple");
  if(pc(s)===2){if(!by.has(s))by.set(s,new Set());by.get(s).add(Math.min(x,mask^x));}
}
if([...by.values()].reduce((a,v)=>a+v.size,0)!==17)throw Error("raw count");
function distance(q,a,b){return q.reduce((d,z)=>d+(((z>>a)^(z>>b))&1),0);}
let tried=0;
function choices(spec,i,q){
  if(i===spec.length){
    tried++;for(let a=0;a<20;a+=2)for(let b=1;b<20;b+=2)if(distance(q,a,b)<3)return;
    throw Error("unexpected 12-read bank");
  }
  const [edge,n]=spec[i], t=[...by.get(edge)];
  function choose(j,start,tail){
    if(j===n){choices(spec,i+1,q.concat(tail));return;}
    for(let k=start;k<t.length;k++)choose(j+1,k,tail.concat(t[k]));
  }
  choose(0,0,[]);
}
function degrees(free,d,spec){
  let h=d.findIndex(v=>v>0);if(h<0){choices(spec,0,[]);return;}
  const hit=free.filter(s=>s>>h&1), rest=free.filter(s=>!(s>>h&1));
  function place(i,left,tmp,s){
    if(i===hit.length){if(!left){tmp[h]=0;degrees(rest,tmp,s);}return;}
    const e=hit[i], j=31-Math.clz32(e^(1<<h));
    for(let k=0;k<=Math.min(left,tmp[j]);k++){
      const z=tmp.slice();z[j]-=k;place(i+1,left-k,z,k?s.concat([[e,k]]):s);
    }
  }
  place(0,d[h],d.slice(),spec);
}
degrees([...by.keys()],Array.from({length:10},(_,i)=>T>>i&1?3:0),[]);
if(tried!==2653)throw Error(tried);
const bank=cells.map(([a,b])=>{
  if(a*b>=31*M||Math.max(a,b)>(M-1)/2)throw Error("not in the common square");
  return m.reduce((z,v,i)=>z|(((a*b%v)&1)<<i),0);
});
for(let a=0;a<20;a+=2)for(let b=1;b<20;b+=2)if(distance(bank,a,b)<3)throw Error("physical failure");
```

## Infinite common progression

The event slopes are the fractions ja/b, with offsets j(d/b+u) for u=0 or 12; include the cap event with slope 31. Sorting by slope and then offset agrees with sorting by position at M=743647017 (all comparisons are rational, and can be checked by cross multiplication). Thus their order remains valid for larger M. For each listed product choose the slope of the last event at or before it, and transport the product by that slope times the change in M. It stays in the same quotient interval. Take the root step **265,774,080**, a multiple of the original root progression step 371,712. For the thirteen cells in order, the divisibility requirements for the product increment by its first factor are respectively 7865, 715, 44, 33, 55, 176, 65, 88, 715, 1331, 715, 33, 704 dividing the root step. These are obtained by reducing the preceding event slope divided by the first factor; they all divide the stated root step. Therefore all second factors stay integral, and increase at rate at most 31/64<1/2 with respect to M, so the products remain cells of the common positive half-table. Distinct cells remain distinct. Along these roots the same column words, up to common complements, prove both the lower and upper bounds.
