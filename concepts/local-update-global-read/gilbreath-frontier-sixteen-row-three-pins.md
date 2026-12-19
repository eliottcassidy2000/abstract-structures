# Sparse readout of a Gilbreath difference-row inverse fiber

A [full row-three inverse run](https://github.com/eliottcassidy2000/math/blob/d544edc6d4e70baf7eaf049e96fd24b5d71ae49d/research/littlewood-gilbreath-row-three-inverse-wheel-seven.md) showed that only the two known orientations with site choice 78/82 reach the same fixed forward row, when input gaps are even and at most ten and offset lists pass the wheel through 7. This card sharpens the conditional readout: only sixteen of the 43 row-three entries need be pinned. The span is not supplied and still comes out 292 for both inputs.

Use zero-based pins:
```
1,3,7,10,12,14,15,18,19,23,25,27,31,34,38,42
```
Their local constraints examine the same four-letter input windows as the full run. Exactly 15,163 prefix states are visited and exactly two tapes result. The bank is inclusion-minimal: removing any one pin from this bank admits another tape. Cardinality optimality is unknown. Three pins, 3, 10, 42, are compulsory for **every** successful bank even if all the other 42 entries can be read. Dropping one of those pins from the full row gives respectively 4, 3, 6 inputs. No individual drop at any other position opens the full inverse fiber.

The reusable distinction is between a pin that is compulsory under *every* possible banking choice and one that is only compulsory in a given sparse bank. A greedy deletion check certifies the latter, never the minimum cardinality. The wheel is necessary for actual primes above 7 but is not a proof of consecutive-prime realization or a test deriving the pins from a hot apex alone.

```js
function replay(){
const offsets=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292];
const d=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
const W=d(d(d(offsets.slice(1).map((x,i)=>(x-offsets[i])/2))));
const P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47];
function run(primes,pins){
 const full=primes.map(p=>(1n<<BigInt(p))-1n);let nodes=0,found=[];
 function dfs(g,pos,s,masks){
  nodes++;if(g.length===46){found.push(pos.slice());return;}
  const r=45-g.length;
  for(let a=1;a<=5;a++){
   const s2=s+2*a;
   if(g.length>=3&&pins.includes(g.length-3)&&d(d(d([...g.slice(-3),a])))[0]!==W[g.length-3])continue;
   const next=masks.map((M,i)=>M|(1n<<BigInt(s2%primes[i])));if(next.some((m,i)=>m===full[i]))continue;
   g.push(a);pos.push(s2);dfs(g,pos,s2,next);pos.pop();g.pop();
  }
 }
 dfs([], [0],0,primes.map(()=>1n));return {nodes,found};
}
const all=W.map((_,i)=>i), B=[1,3,7,10,12,14,15,18,19,23,25,27,31,34,38,42];return {selected:run([3,5,7],B),single:all.map(i=>run([3,5,7],all.filter(j=>j!==i)).found.length),minimal:B.map(i=>run([3,5,7],B.filter(j=>j!==i)).found.length)};}
const a=replay();
console.log(a.selected.nodes, a.selected.found.length);
console.log(a.single.flatMap((n,i)=>n===2?[]:[[i,n]]));
console.log(a.minimal);
```
