# Sharp cap threshold for unbounded packing of ten marked templates

For the [ten mixed depth-37 templates](https://github.com/eliottcassidy2000/math/commit/9ed1dfda2caa2f2cb9904d7661f711ca55daa3b4), test every prime through 23. The exact packing capacity is **one** at half-gap cap **17**, **four** at caps **18 and 19**, and unbounded at cap **20**. Equivalently the physical gap caps are 34, 36–38, and 40. This is a fixed-wheel result, not actual prime realization. It extends the [exact two-mark threshold](https://github.com/eliottcassidy2000/math/commit/a21453740856442d94831a669315309344800556) to an arbitrarily long strip.

Enumerate all admissible template start phases and the wheel units over one period. The longest gap between adjacent units is 20, occurring at twelve starts. The 70, 14, and 12 unit gaps exceeding caps 17, 18, and 19 respectively cut the wheel into components. Every connector must stay inside one component; conversely join nonoverlapping marks in the same component by adding all intervening units, keeping only the prescribed sites inside each mark. Connector gaps then respect the cap and internal half-gaps ≤9. Because overlaps and abutments are forbidden, earliest-finish interval scheduling gives the exact capacity. It attains four at half-coordinate starts 105795748, 108115454, 114977306 and 117297014. At cap 20 all adjacent units can be used to connect a template to its wheel translate, then repeat.


```js
function rank(cap){
const W=["01012021012232212340134343210123210542","01012021012232216120134343210123210542","01012021012232212520134343210123210542","24501232101234343104321223221012021010","24501232101234343102161223221012021010","24501232101234343102521223221012021010","01013212232221202108701231012322212312","21013212232221202108701231012322212312","21321222321013210780120212223221231010","21321222321013210780120212223221231012"];
const primes=[3,5,7,11,13,17,19,23],Q=111546435;
const starts=W.flatMap((w,k)=>{let x=[0];for(const u of w)x.push(x.at(-1)+1+Number(u));let R=[0],M=1;for(const p of primes){const b=new Set(x.map(y=>(p-y%p)%p));R=R.flatMap(r=>Array.from({length:p},(_,i)=>r+i*M).filter(y=>!b.has(y%p)));M*=p;}return R.map(r=>[r,k,r+x.at(-1)]);}).sort((a,b)=>a[0]-b[0]);
const blocked=new Uint8Array(Q);for(const p of primes)for(let i=0;i<Q;i+=p)blocked[i]=1;
const barriers=[];let max=0;for(let j=1,old=1;j<=Q+1;j++)if(!blocked[j%Q]){const d=j-old;if(d>max)max=d;if(d>cap)barriers.push(old);old=j;}
const representative=[];for(const [start,k,end] of starts){let b;for(const [r,q] of starts)for(const off of [0,Q])if(r+off>end&&(!b||r+off<b[0]))b=[r+off,q];let barrier;for(const z of barriers)for(const off of [0,Q])if(z+off>=end&&z+off+20<=b[0]&&barrier===undefined)barrier=z+off;representative.push([start,k,end,...b,barrier]);}
const groups=barriers.map((z,i)=>{const l=z+(()=>{let i=1;while(blocked[(z+i)%Q])i++;return i;})(), r=barriers[i+1]??barriers[0]+Q;return [l,r,[...new Set(starts.flatMap(([s,k,e])=>[0,Q].flatMap(h=>s+h>=l&&e+h<=r?[s+h]:[])))]];});let best=0,witness=[];for(const [l,r] of groups){const w=starts.flatMap(([s,k,e])=>[0,Q].flatMap(h=>s+h>=l&&e+h<=r?[[s+h,e+h,k]]:[])).sort((a,b)=>a[1]-b[1]);let v=[];for(const x of w)if(!v.length||x[0]>v.at(-1)[1])v.push(x);if(v.length>best){best=v.length;witness=v;}}return [best,barriers.length,witness];
}
for(const [cap,want,n] of [[17,1,70],[18,4,14],[19,4,12]]){
 const [got,barriers,witness]=rank(cap);
 if(got!==want||barriers!==n)throw Error([cap,got,barriers]);
 console.log({cap,got,witness});
}
```
