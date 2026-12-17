# The five-grid nine-mover bank has sharp separation 41/512

For the [fifth-grid clearance family](https://github.com/eliottcassidy2000/math/blob/a081152a4cd39bccf72b1c2adfebc856b95f69a5/research/lonely-runner-nine-mover-five-dyadic-grid-clearance.md), take fifteen moving speeds, none divisible by 32, exactly nine of valuation 0 or 1, at most three of valuation 2. Restrict to tuples that fail the initial odd-numerator grids over 32,64,128,256 at threshold 1/16. Then the worst, over these tuples, of the best separation attainable on the /512 grid is exactly **41/512**. In particular, the clearance has a guaranteed strict slack of **9/512**. This is a minimax statement inside the conditional grid family, not the unrestricted conjecture and not an upper bound on any tuple's true loneliness.

In the [height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md) terms, keep all fifteen speeds fixed in a slice before maximizing over a time. The former proof stopped at support (distance numerator at least 32); we keep the whole integer distance over 512.

## Reduction inherited, threshold checked exactly

The earlier proof, using the four-grid classification, reduces the joint failure to six marked seeds modulo 256. In each seed the last three repairs are forced by the three surviving sign classes modulo 32. Independent signs and common odd dilation do not change the multiset of distances: signs preserve each distance and the common odd dilation permutes time numerator pairs on each grid. Thus it suffices to test all 2^15 lifts of each of the six seeds. For margin d/512, label a time bad if any speed has circular distance numerator <d. Form this OR after choosing a common lift tuple. The minimum numbers of surviving sign pairs per seed at d=41 are **1,1,2,2,1,1**. At d=42 the minima are **0,1,2,2,1,0**; two lifts from each of the first and last seeds have no witness there. One explicit sharp tuple is
```
129,245,15,229,156,29,84,210,205,180,73,57,216,248,24.
```
Its best distance numerators on /32,/64,/128,/256,/512 are respectively 1,3,7,15,41. At /512 only the sign pair ±11 attains 41. At a witness t₀ for arbitrary speeds in the family, all times with |t−t₀|≤9/(512·max v) still satisfy the original threshold, by the Lipschitz bound for distance to the nearest integer.

## Integer replay

```js
const base=[1,11,15,27,28,29,44,46,51,52,55,57];
const circ=(x,m)=>{const y=((x%m)+m)%m;return Math.min(y,m-y);};
const odd=m=>Array.from({length:m/4},(_,i)=>2*i+1);
const score=(V,t,m)=>Math.min(...V.map(v=>circ(v*t,m)));
const seeds=[];
for(let k=0;k<4096;k++){
 const V=base.map((v,i)=>v+128*((k>>i)&1));
 const H=[...new Set(odd(256).filter(t=>score(V,t,256)>=16).map(t=>circ(t,32)))];
 if(H.length!==3)continue;
 const repair=H.map(a=>8*odd(64).find(b=>(a*b)%32===1||((a*b)%32)===31));
 // The inverse may be chosen up to sign; this leaves the same canonical seed.
 seeds.push(V.concat(repair).map(v=>circ(v,256)));
}
function minima(d){
 const times=odd(512), bad=[];
 for(let v=0;v<512;v++){
  const b=new Int32Array(4);
  times.forEach((t,i)=>{if(circ(t*v,512)<d)b[i>>5]|=1<<(i&31);});bad.push(b);
 }
 return seeds.map(S=>{
  let best=128,none=0;
  for(let k=0;k<32768;k++){
   let a=0,b=0,c=0,d=0;
   S.forEach((v,i)=>{const q=bad[v+256*((k>>i)&1)];a|=q[0];b|=q[1];c|=q[2];d|=q[3];});
   let good=0;
   for(let x of [a,b,c,d])for(x=~x;x;x&=x-1)good++;
   best=Math.min(best,good);none+=+(good===0);
  }
  return [best,none];
 });
}
const check=(x,y)=>{if(JSON.stringify(x)!==JSON.stringify(y))throw Error(JSON.stringify(x));};
check(minima(41),[[1,0],[1,0],[2,0],[2,0],[1,0],[1,0]]);
check(minima(42),[[0,2],[1,0],[2,0],[2,0],[1,0],[0,2]]);
const W=[129,245,15,229,156,29,84,210,205,180,73,57,216,248,24];
check([32,64,128,256,512].map(m=>Math.max(...odd(m).map(t=>score(W,t,m)))),[1,3,7,15,41]);
check(odd(512).filter(t=>score(W,t,512)===41),[11]);
```

Three archive lenses: [Heawood incidence repairs](https://github.com/eliottcassidy2000/math/blob/2a9924cedca1f7e1a2665d4363835eb446efb2ff/research/paley-heawood-nine-read-fano-incidence-census.md) separate marked banks from orbit types; here the six seeds are retained before any further quotient. [Kaprekar digit gaps](https://github.com/eliottcassidy2000/math/blob/2a9924cedca1f7e1a2665d4363835eb446efb2ff/05-knowledge/results/chanpak_kaprekar_decimal_20261123/KAPREKAR-IMAGES.md) keep the exact carry-sensitive distance instead of just a pass/fail threshold. [The dual Wronskian boundary](https://github.com/eliottcassidy2000/math/blob/2a9924cedca1f7e1a2665d4363835eb446efb2ff/01-canon/theorems/THM-3882-rational-dual-one-place-wronskian-projection-criterion.md) separates support at a single point from multiplicity and degree; similarly one surviving sign pair and its separation margin are independent summaries.
