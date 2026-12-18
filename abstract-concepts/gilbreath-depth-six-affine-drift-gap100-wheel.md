# The depth-six drifting gap-100 wheel stops at 24 gaps

Continue the [affine-drift quadratic wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/4f7e50b092bbced5563a15eb84fcc99d8161f084/abstract-concepts/gilbreath-affine-drift-quadratic-wheel-and-mod-three-cap.md) and the [constant-clock depth-six bound](gilbreath-depth-six-gap100-full-phase-wheel-cap.md). Consider full physical even gaps u or v in the first block, and add a nonzero common even drift a per eight-phase return, keeping every displayed gap in [2,100]. The periodic binary mask must have sixth cyclic XOR difference 1. Any such actual prime run starting above 23 has at most **24 gaps**, with exactly two residue-admissible 24-gap tapes, reverses of each other. The calculation is not a result about arbitrary two-cluster or near-range offsets.

If p does not divide a, scale the proposed prime residues and gaps by a^(-1) modulo p. The common drift is then one, and the finite check below gives sharp individual wheel maxima **9 gaps modulo 3** and **23 modulo 5**. It examines all 64 masks, all two-height residue assignments including equal residues, and all nonzero start residues. Switching residue labels corresponds to complementing the mask (the defining masks are closed under complement). In particular 24 surviving gaps require 30|a, since parity already forces 2|a. The first three full blocks use both heights, so the cap forces 2|a|≤98. Hence only a=±30 needs to be tested. Prefix-sum residue exclusion through prime 23 then leaves exactly the tapes (a,u,v,mask)=(30,24,36,83) and (−30,84,96,202) for 24 gaps, and none for 25. The two survivors pass every prime modulus (there are 25 prime sites); their 25th gaps would violate the height cap.

```js
const masks = Array.from({length:256}, (_,b)=>b).filter(b=>
  Array.from({length:8}, (_,i)=>[0,2,4,6].reduce((s,j)=>s^((b>>((i+j)%8))&1),0)).every(x=>x===1));
if (masks.length!==64) throw Error('mask set');
const gap=(u,v,b,i)=>((b>>(i%8))&1)?v:u;
for(const [p,expected] of [[3,9],[5,23]]) {
  let best=0;
  for(const b of masks) for(let u=0;u<p;u++) for(let v=u;v<p;v++) for(let x=1;x<p;x++){
    let s=x,g=0;
    while(g<8*p && (s=(s+gap(u,v,b,g)+(g>>3))%p)!==0) ++g;
    best=Math.max(g,best);
  }
  if(best!==expected) throw Error([p,best]);
}
const W=[3,5,7,11,13,17,19,23], hits=[];
for(const a of [-30,30]) for(const b of masks)
  for(let u=2;u<=100;u+=2) for(let v=u+2;v<=100;v+=2){
    const seen=W.map(()=>1);let s=0,g=0;
    for(let i=0;i<25;i++){
      const x=gap(u,v,b,i)+a*(i>>3);
      if(x<2||x>100)break;
      s+=x;let good=true;
      for(let j=0;j<W.length;j++){
        const p=W[j];seen[j]|=1<<(s%p);
        if(seen[j]===(1<<p)-1)good=false;
      }
      if(!good)break;
      ++g;
    }
    if(g===25)throw Error('cap violated');
    if(g===24)hits.push([a,u,v,b].join(','));
  }
if(hits.sort().join(';')!=='-30,84,96,202;30,24,36,83')throw Error(hits);
```

For comparison the modulo-three bound of nine also follows without enumeration: at d=6 the exact Pascal mask cannot complete a block with two distinct residue heights, by the linked sharp mod-three test. If both heights give a common nonzero residue, even the first block fails; when they are both zero the next block is a fixed nonzero step, allowing at most one gap.

Archive lenses: [moving wedges](moving-diagonal-mark-first-hit-and-late-join.md) keep a phase mark throughout a return; [coprime clocks](coprime-clock-positive-semigroup.md) separate individual wheels from their joint demand; [inverse-lift wheel tests](gilbreath-inverse-lift-finite-wheel-first-hits.md) distinguish periodic labels from actual gap sizes. No 24-gap actual prime occurrence is claimed.
