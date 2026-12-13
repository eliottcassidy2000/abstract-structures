# A cap-three pulse can miss the first arrival by an unbounded time

Start with the [marked K4, cap-two first-contact theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/ac0a2cdfb616e31c7989ec2b631e2ab70a6e9c7f/abstract-concepts/gilbreath-marked-k4-contact-reset.md), the [cap-three odd-strand/interior-injection ledger](https://github.com/eliottcassidy2000/abstract-structures/commit/b744b5381eba6689346d638b4fd40d78682e3269), and the [dyadic cap-two inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/37d2053dff357de76e1c29bc5491c8eb5ec07354/abstract-concepts/gilbreath-four-vertex-all-width-contact-inverse.md). A marked XOR formula at cap two cannot simply be extended into a first-arrival bound at cap three.

## Exact infinite tape

For width r≥2 take the ordinary one-sided top row `1^(r−1),0,3,3,3,…`, with column r the first 3. This boundary column is zero at every later time. The left wall starts at 1. Write x_j(t) for column r−j, the distance left from the boundary. The recurrence on these coordinates propagates toward increasing j; one can extend the initial prefix of ones indefinitely to the left without changing the strip. The first nonbinary wall entry is **a 2 at t=r+P−2**, where P is the least power of two at least r. For width 3 the first possible contact at row 3 is masked and the first failure is row 5; at width 9 it is row 23.

At time 1 the reversed tape is `0,3,1,0,0,…`. For all t≥1, x_1(t)=3; x_2(t) alternates 1 and 2. No later column can ever acquire height 3, by induction, since x_2(t)≤2. The parity at index 1+d at time t is binomial(t,d) mod 2 for all d≥0: at time 1 this is exactly the parity of the displayed tape, and the recurrence mod 2 is Pascal. In particular, every power of two q≥2 gives the exact row
```
t=q−1:  0,3, [1 at indices 2 through q], 0,0,…
t=q:    0,3,2, [0 at indices 3 through q], 1,0,…
```
At time q the region at indices q+1 and higher is binary, and the first possible signal from the nonbinary region arrives there no sooner than q−1 steps later. At exactly that time the whole region is binary again by the formula for time 2q−1. Hence for each q no index larger than q is nonbinary anywhere in the time block q,…,2q−1. The initial times 0 and 1 are binary at every index ≥2.

Now consider r with P/2<r≤P: those earlier dyadic blocks cannot contain a failure at r. At time P, x_2=2 and indices 3 through r are zero. The leading 2 moves right by one per step in this vacuum, ahead of all signals from behind it. The binary impulse at P+1 cannot move to the left. Thus column r receives that 2 precisely at time P+r−2.

The same construction changes exactly one top-row cell of the width-r strip compared with a binary reference, and the boundary traces agree from time 1 onward (the reference continuation is all 1s). The extra delay is caused by interior contacts, not another nonbinary boundary pulse. These tapes are not prime-gap data.

## Sharpness evidence and next question

For widths 1–11 I allowed every binary initial interior word, a single boundary 3 at row zero, and **arbitrary binary boundary forcing thereafter**. The latest *finite* first failure is respectively 1,2,5,6,11,12,13,14,23,24,25. These are exact finite-state computations; for r≥2 the ordinary all-ones-prefix tape above attains them. This suggests a sharp all-width upper bound in the single-contact problem. It does not furnish an upper bound with repeated contacts or any actual-prime cap or cancellation estimate.

Replay: enumerate all strip states reachable before failure, stopping the branch on the first nonbinary left cell. Every state has just two successors, one per binary boundary digit. Retain only states that can reach failure by reverse search. A directed cycle in that retained part would allow arbitrarily delayed finite failure. Otherwise, topologically compute longest distance to failure. This distinguishes finite delay from branches that never fail.

```js
function solve(r){
const mask=(1<<(2*(r+1)))-1;
function next(x,z){let y=z<<(2*r);for(let i=0;i<r;i++)y|=Math.abs(((x>>(2*i))&3)-((x>>(2*i+2))&3))<<(2*i);return y;}
const g=new Map(), q=[], end=new Set(), roots=[];
for(let m=0;m<1<<r;m++){let x=3<<(2*r);for(let i=0;i<r;i++)x|=((m>>i)&1)<<(2*i);q.push(x);roots.push(x);}
const rev=new Map();
for(let j=0;j<q.length;j++){let x=q[j];if(g.has(x))continue;
const ys=(x&3)>=2?[]:[next(x,0),next(x,1)];g.set(x,ys);if(!ys.length)end.add(x);
for(const y of ys){if(!rev.has(y))rev.set(y,[]);rev.get(y).push(x);if(!g.has(y))q.push(y);}}
const good=new Set(end),todo=[...end];for(let j=0;j<todo.length;j++)for(const x of rev.get(todo[j])??[]){if(!good.has(x)){good.add(x);todo.push(x);}}
const remaining=new Map(),best=new Map(),pick=new Map(),t=[...end];
for(const x of good)remaining.set(x,g.get(x).filter(y=>good.has(y)).length);
for(const x of end)best.set(x,0);
for(let j=0;j<t.length;j++){const y=t[j];for(const x of rev.get(y)??[]){if(!good.has(x))continue;const score=best.get(y)+1;if(score>(best.get(x)??-1)){best.set(x,score);pick.set(x,y);}
const d=remaining.get(x)-1;remaining.set(x,d);if(d===0)t.push(x);}}
if(t.length<good.size)return {r,infinite:true,states:g.size,good:good.size,cycle:good.size-t.length};
let root=roots.reduce((x,y)=>(best.get(y)??-1)>(best.get(x)??-1)?y:x);
const top=Array.from({length:r+1},(_,i)=>(root>>(2*i))&3).join("");
let trace="";for(let x=root;pick.has(x);){x=pick.get(x);trace+=(x>>(2*r))&3;}
let earliest=Number.POSITIVE_INFINITY;const q2=roots.map(x=>[x,0]),v=new Set(roots);
for(let j=0;j<q2.length;j++){const [x,d]=q2[j];if((x&3)>=2&&d>r){earliest=d;break;}for(const y of g.get(x)){if(!good.has(y))continue;const k=d<=r? y+(d+1)*(mask+1):y+(r+1)*(mask+1);if(!v.has(k)){v.add(k);q2.push([y,d+1]);}}}
return {r,states:g.size,good:good.size,horizon:best.get(root),top,trace,earliest};
}
for (let r=1;r<=11;r++) console.log(solve(r));
```
