# Positive divisible runs at depth two: a three-prime wheel

Extend the [first-row wheel bound](https://github.com/eliottcassidy2000/math/blob/ef6635564cb07af403983e4c193bf6d2eefee04e/research/littlewood-gilbreath-divisible-rail-sharp-wheel-cutoffs.md) without assuming the top gaps have a common residue. For consecutive odd primes write g_i=(p_{i+1}−p_i)/2, d_i=|g_{i+1}−g_i| and D_i=|d_{i+1}−d_i|. Depth is measured from the half-gap row. If every D_i in a block is a positive multiple of 3, successive d values have one shared residue r and alternate between distinct values within that residue class; they need not alternate between only two values if the alphabet has three. This is different from looking for zeros or allowing zeros inside the run.

For starts above 7, the following are unconditional upper bounds on the number of positive depth-two cells, from wheel 105. The last column is actual observed length through 30 million, with starts above 31.

| Max half-gap | r=0 | r=1 | r=2 | Largest observed |
|---:|---:|---:|---:|---:|
|4|0|0|0|0|
|5|0|2|0|2|
|6|3|3|1|3|
|7|3|8|2|6|
|8|3|14|3|7|
|9|16|16|3|7|

The cap-five maximum is attained at the consecutive primes 2137, 2141, 2143, 2153, 2161, with half-gaps (2,1,5,4) and D=(3,3). Cap six attains three, in two residue branches: (3,6,6,3,3) at 128431–128473, and (6,2,1,5,4) at 220861–220897. At cap nine the mixed residue r=1 wheel bound 16 has an all-prime-admissible witness (9,2,3,7,6,2,3,7,8,4,5,1,8,4,5,1,2,9); test its 19 sites up to prime 19, after which cardinality suffices. No actual realization of 16 is asserted.

## Why it works

Above 3 two successive half-gaps cannot be congruent to the same nonzero residue mod 3: the three prime sites then cover all classes. At H=4 or 5 this eliminates d=3, leaving the only possible distinct congruent pair d=1,4 at cap five. The d=4 edge uses 1↔5; a d=1 edge leaving 1 or 5 reaches 2 or 4, so 4,1,4 is impossible. Any alternating string of four d-values contains it, proving the sharp cap-five bound using only the mod-3 gate. At cap four there is no distinct congruent pair after removing d=3.

For the full table keep state (x,g,d): current prime-site residue x mod 105, latest half-gap g, and latest first difference d. Initialize only states with two legal preceding steps. Append h if x+2h is a wheel unit, e=|h−g|≡r mod 3, and e≠d; move to (x+2h,h,e). Each edge is one positive depth-two cell. Exact longest paths give the table (all reachable graphs here are acyclic). Conversely any wheel walk lifts to a candidate sequence with the required bounded gaps, not necessarily a consecutive-prime sequence. Enlarging the wheel to 15015 did not lower any entry. The observer cannot be reduced to g alone: to require strict positivity it must distinguish whether the new first difference equals the old one.

## Reproduction

```js
const walk=(H,ps,r,positive=true)=>{const W=ps.reduce((a,b)=>a*b,1),U=new Uint8Array(W).fill(1);for(const p of ps)for(let x=0;x<W;x+=p)U[x]=0;
const L=new Map,M=new Map;let best=-1,cyc=false;const id=(x,g,d)=>(x*H+g-1)*H+d;
function go(x,g,d){const i=id(x,g,d),a=L.get(i);if(a===-1){cyc=true;return 0}if(a)return a;L.set(i,-1);let z=1;for(let h=1;h<=H;h++){const y=(x+2*h)%W,e=Math.abs(h-g);if(U[y]&&e%3===r&&(!positive||e!==d)){const v=1+go(y,h,e);if(cyc)return 0;if(v>z){z=v;M.set(i,h)}}}L.set(i,z);return z}
for(let x=0;x<W&&!cyc;x++)if(U[x])for(let g=1;g<=H&&!cyc;g++){const y=(x-2*g+W)%W;if(!U[y])continue;for(let h=1;h<=H&&!cyc;h++){const d=Math.abs(g-h);if(d%3!==r||!U[(y-2*h+W)%W])continue;const z=go(x,g,d),i=id(x,g,d);if(!cyc&&(best===-1||z>L.get(best)))best=i;}}
if(cyc)return {H,r,W,cycle:true};if(best<0)return {H,r,W,cells:0,gaps:[]};let i=best,x=Math.floor(i/H/H),g=Math.floor(i/H)%H+1,d=i%H,y=(x-2*g+W)%W;let j=[g-d,g+d].find(h=>h>=1&&h<=H&&U[(y-2*h+W)%W]);const first=(y-2*j+W)%W,gaps=[j,g];while(M.has(i)){const h=M.get(i);d=Math.abs(g-h);x=(x+2*h)%W;i=id(x,h,d);g=h;gaps.push(h);}return {H,r,W,cells:gaps.length-2,first,gaps};};
for(let h=4;h<=9;h++) console.log(h,[0,1,2].map(r=>walk(h,[3,5,7],r).cells));
```

The actual-run census was an ordinary Eratosthenes sieve through 30,000,000 (1,857,858 odd primes), scanning in prime rank, resetting whenever any of the last three half-gaps exceeded the cap, the two first differences had different residues, or they were equal. The exact upper bounds use the wheel, not the observed lengths.

## Three old tests to carry forward

- [May Zeckendorf path exclusion](https://github.com/eliottcassidy2000/math/blob/1e985a80bc144fab0babaa912de816cd0342fd6e/04-computation/lrc_zeckendorf_bridge_s451.py): here the forbidden adjacent pair is repeated first-difference letters, except it must be imposed *inside a fixed congruence class*. Test the resulting path count before composing with the wheel.
- [October frieze and Collatz reset](https://github.com/eliottcassidy2000/math/blob/1e985a80bc144fab0babaa912de816cd0342fd6e/05-knowledge/results/frieze_collatz_reset2_20261007.md): the wall reset has a separate prefix-carry guard. Here the gap word is legal only when the running prime-site residue survives at every prefix; checking the final site alone cannot detect a missed factor of 3.
- [December Paley Pasch exits](https://github.com/eliottcassidy2000/math/blob/1e985a80bc144fab0babaa912de816cd0342fd6e/05-knowledge/results/hardy_paley_cross_orbit_pasch_minus_two_20261211.md): keep a boundary state to test whether a permitted interior swap preserves the continuation. Compare substitutions preserving the beginning and end triple (x,g,d), not just total span.

This is a depth-two bounded-gap result, not a bound at arbitrary depth and not a proof of Gilbreath.
