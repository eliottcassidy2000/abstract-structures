# All 256 elementary rules have exactly 143 public singleton orbits

Compare the **entire space-time diagram** from one 1 in a zero background, keeping the origin, time, and background values. Two elementary rules give identical diagrams forever if and only if they agree through **time 4**. There are exactly **143** equivalence classes:

| rules per class | 1 | 2 | 4 | 8 | 16 |
|---|---:|---:|---:|---:|---:|
| number of classes | 118 | 13 | 4 | 4 | 4 |

Keeping rows through times 0,1,2,3,4 gives respectively 1,16,112,136,143 classes. Time 4 is necessary: Rule 30 and Rule 62 agree through time 3, then disagree. This extends the [Rule 90 singleton class](https://github.com/eliottcassidy2000/abstract-structures/blob/2ff257efcd3008c9f97a896704ba76b6cce2e642/abstract-concepts/ca-periodic-sample-lift-versus-singleton-parity.md), and is distinct from the [moving-edge eligibility census](https://github.com/eliottcassidy2000/math/blob/f982b4e39759fb7db1d554dd50b1a127a422d83f/research/hardy-all-elementary-rules-singleton-frontier-eligibility.md).

## Why four steps suffice forever

At input rows 0,…,3 record S, the mask of all visited triples including the uniform outside bit, and the truth-table values on S. Matching diagrams through output row 4 is equivalent to matching that pair. It remains to show that each representative future reads only S; then all its peers reproduce it by induction. The replay classifies the representatives:

- 118 read all eight triples, so no future check is necessary.
- 17 others repeat the same finite disturbance shape and outside bit by tick 3, possibly translated. Translation commutes with the rule, so no new triple can appear later.
- The final eight use these invariant descriptions:

| representative | S | invariant |
|---|---:|---|
| 18, 50 | 55 | only one checkerboard parity can be occupied each tick |
| 28, 70 | 127 | inputs avoiding 111 give outputs avoiding 111 |
| 129 | 223 | inputs avoiding 101 give outputs avoiding 101 |
| 206, 220, 222 | 223 | the live set is one interval: on this language the rules equal middle OR right, left OR middle, or OR of all three, respectively |

In the parity cases the update vanishes on 000 and 010, so activity can only move to the other parity. The forbidden-triple cases are certified by the exact 5-bit test below, valid on all arrays, not just a finite board. Each interval comparison differs on at most 101, which no interval has.

## Smallest additional input for identifying the truth table

The single width-five seed `11101` (or its reflection `10111`), with zeros outside, contains all eight triples and identifies all 256 rules in one update. Width five is necessary even if one may observe arbitrarily many updates and also keep the singleton experiment. In fact the all-zero rule and the rule firing only on 111 cannot be separated unless the added input itself has 111, since otherwise both immediately clear. The analogous pair for 101 shows the seed must also have 101. No width-four word can contain both, even with zero padding. For Gilbreath, duplicating a singleton orbit is not evidence that two rules agree on a prime-gap row.

~~~js
function trace(rule,T=3){
 let A=[1], b=0, S=0, P=false;
 const seen=new Set(), history=[b+":"+A.join("")];
 for(let t=0;t<=T;t++){
  const key=b+":"+A.map(x=>x^b).join("").replace(/^0+/,"").replace(/0+$/,"");
  if(seen.has(key))P=true;seen.add(key);
  const B=[];
  for(let i=-1;i<=A.length;i++){
   const j=4*(A[i-1]??b)+2*(A[i]??b)+(A[i+1]??b);
   S|=1<<j;B.push((rule>>j)&1);
  }
  S|=1<<(b?7:0);
  A=B;b=(rule>>(b?7:0))&1;history.push(b+":"+A.join(""));
 }
 return {S,P,history};
}
const C=new Map();
for(let r=0;r<256;r++){
 const {S}=trace(r), key=S+":"+(r&S);
 if(!C.has(key))C.set(key,[]);
 C.get(key).push(r);
}
const counts={}, split={full:0,repeat:0,inv:[]};
for(const v of C.values()){
 const u=v[0],{S,P}=trace(u);
 counts[v.length]=(counts[v.length]??0)+1;
 if(S===255){split.full++;continue;}
 if(P){split.repeat++;continue;}
 split.inv.push(u);
 if([28,70,129].includes(u)){
  for(let x=0;x<32;x++){
   let y=0,ok=true;
   for(let j=0;j<3;j++){
    const w=(x>>(2-j))&7;ok&&=!!(S&(1<<w));
    y=(y<<1)|((u>>w)&1);
   }
   if(ok&&!(S&(1<<y)))throw Error("forbidden triple");
  }
 }else if([18,50].includes(u)){
  if(u&5)throw Error("parity");
 }else{
  const a={206:238,220:252,222:254}[u];
  if(a===undefined||((u^a)&S))throw Error("interval");
 }
}
if(JSON.stringify(counts)!=='{"1":118,"2":13,"4":4,"8":4,"16":4}'||
 JSON.stringify(split)!=='{"full":118,"repeat":17,"inv":[18,28,50,70,129,206,220,222]}')throw Error(JSON.stringify({counts,split}));
const sizes=[1];
for(let t=0;t<=3;t++)sizes.push(new Set(Array.from({length:256},(_,r)=>trace(r,t).history.join("/"))).size);
if(sizes.join()!=="1,16,112,136,143")throw Error("horizon");
~~~
