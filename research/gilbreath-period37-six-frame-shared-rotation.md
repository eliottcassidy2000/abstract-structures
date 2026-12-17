# Six-frame period-37 read under shared drift and unknown frame origin

Continue [Fermat’s drift repair](https://github.com/eliottcassidy2000/math/blob/80500250766ef0fabad62333900c79188f96663d/research/fermat-period37-three-frames-correct-common-sheet-switch.md) and the [unnamed two-frame read](https://github.com/eliottcassidy2000/math/blob/a6393aa319e669766b723ae68481750ce47c9827/research/gilbreath-period37-equivariant-unnamed-two-frame-read.md). The lift bit is trusted separately; shared calibration drift changes signs by a vertex cut and leaves this bit invariant. At each color read the word of six signs modulo complement, so the shared drift disappears. Compare these words allowing an unknown cyclic rotation of the frame origin.

**Six frames are sharp for a Frobenius-stable bank.** The affine action on normalized gauges has 1 orbit of size 2, 5 of size 6, and 7280 of size 18. This follows by the fixed-gauge cycle test: powers 2, 6 and 18 fix 2, 32 and 131072 gauges, and odd powers fix none. The size-2 carrier misses 126 same-lift pairs. Four of the five size-6 orbits succeed (representatives 21183,21694,21746,29726); the one starting at 21235 misses 108 pairs. Four successful orbits also tolerate one whole-frame erasure if the remaining labels are trusted; no simultaneous unknown-rotation and erasure claim.

**Synchronization is the missing datum.** If each color loses its frame origin independently, all five six-frame banks miss exactly the same 108 same-lift pairs. In the four successful orbits, each tied pair demands shift 0 on two colors and shift 3 on the other two. They cannot agree under one *shared* origin. One adaptively selected synchronized color pair separates them. With fixed ranks in the four-color bag, two synchronized pairs are necessary and sufficient, with exactly 12 optimal choices: two incident edges in K4. Every balanced 2+2 cut occurs; two disjoint comparisons miss their own cut, and two incident comparisons intersect them all. The unsuccessful orbit allows shifts 0 and 3 on every color of every one of these pairs.

This is the same kind of distinction as the [Rule 30 seam pin](https://github.com/eliottcassidy2000/math/commit/830a3e0a544bacc63ea0ad4ff0d84c9bc95952f7), the [rooted tournament cut code](https://github.com/eliottcassidy2000/math/blob/4a4913a5531c24b8aa9029a97034142a98e39cfb/05-knowledge/results/kaczynski_rooted_fourth_trace_cut_code_20261212.md), and the [discrete determinant gate](https://github.com/eliottcassidy2000/abstract-structures/blob/2faeb7a9722f51c6f49546bc56b1de53648ab105/abstract-concepts/discrete-determinant-gate-for-rational-tangent-phases.md): preserve the shared coordinate, not all the local labels. This is a finite readout theorem, not global arithmetic descent.

## Replay

Run the JS field, bag construction and bit helper from the linked two-frame note first. Then:

```javascript

function F(g){let out=0;for(let i=1;i<=18;i++){const j=2*i%37,h=Math.min(j,37-j);if(((g>>(i-1))&1)^(j>18))out^=1<<(h-1)} if(out>>17)out^=(1<<18)-1;return out}
let os=new Map(), visited=new Set();
for(let g=0;g<1<<17;g++)if(!visited.has(g)){const o=[],a=g;do{o.push(g);visited.add(g);g=F(g)}while(g!==a);
if(!os.has(o.length))os.set(o.length,[]);os.get(o.length).push(o)
}
function loss(o) {
 return rows.filter(([x,y])=>{
 // Same per-color words under unrestricted independent edge drift iff the frame differences coincide (sufficient for shared vertex drift when lift parity agrees).
 if ((x.reduce((a,e)=>a^e[2],0)) !== (y.reduce((a,e)=>a^e[2],0)))return false;
 return o.slice(1).every(z=>{const g=z^o[0];return x.every((e,i)=>bit(g&(e[1]^y[i][1]))===0)});
 }).length
}

text([...os].map(([n,o])=>[n,o.length,n<=6?o.map(a=>[a[0],loss(a)]):null]));

for(const o of os.get(6)){
function rel(e,f){let M=0;for(let j=0;j<6;j++){let base=bit((o[0]&e)^(o[j]&f));if(o.every((z,k)=>bit((z&e)^(o[(j+k)%6]&f))===base))M|=1<<j}return M}
const csame=rows.filter(([x,y])=>x.reduce((s,e)=>s^e[2],0)===y.reduce((s,e)=>s^e[2],0)).map(([x,y])=>x.map((e,i)=>rel(e[1],y[i][1])));
const amb=csame.filter(a=>a.every(Boolean));
const good=amb.map(a=>{let m=0,k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++,k++)if(!(a[i]&a[j]))m|=1<<k;return m});
const banks=[];for(let m=0;m<64;m++)if(good.every(g=>g&m))banks.push(m);
text({o:o[0],indep:amb.length,global:amb.filter(a=>a.reduce((s,u)=>s&u,63)).length,pairNone:good.filter(a=>!a).length,best:banks.sort((a,b)=>a.toString(2).replaceAll("0","").length-b.toString(2).replaceAll("0","").length).slice(0,10),examples:amb.slice(0,2)})
}
for(const o of os.get(6))text([o[0],o.map((_,i)=>loss(o.filter((_,j)=>j!==i)))]);
```
