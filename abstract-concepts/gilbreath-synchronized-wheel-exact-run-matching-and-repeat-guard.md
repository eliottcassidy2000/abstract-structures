# Sharp coverage spans and a repeat guard for synchronized Gilbreath wheels

The [shared-phase same-parity bound](https://github.com/eliottcassidy2000/math/blob/3954dc152e9eec529ac8ddc7bdf2ba1209a7fb92/research/gilbreath-synchronized-wheel-simultaneous-chain-envelope_20261215.md), building on the atlas's [second-lap parity test](https://github.com/eliottcassidy2000/abstract-structures/blob/d2b9c6515b6896e9a34323651acaf66a184937f4/abstract-concepts/gilbreath-synchronized-wheel-singleton-parity-second-lap.md) and [partial coverage](https://github.com/eliottcassidy2000/abstract-structures/blob/fc27d59c4dda7ea546e89c57d855fde80c32a24a/switching-cut-legality/nine-clock-seam-integral-permutahedron.md), left attainability open. **The exact least spans for full coverage in the unit-wheel model are 78944 and 1514798, at moduli 15015 and 255255 respectively.** Thus coverage and legal steps alone cannot raise those span bounds. Neither witness is a consecutive-prime block.

## An exact matching for singleton endpoints

The normalized gaps 2(1+Ht_j), with synchronization H≡−2 mod W, give steps 2t_j−1 in the lift of −p/2 mod W. The only negative step is −1, inside a pair of adjacent units. Since 3 divides W, unit components are singleton sites or adjacent pairs, and component order never decreases. Split blocks of successive singleton components into maximal same-parity runs. A walk can meet at most one site of a run in any translated copy. Therefore to cover all the original sites, match them to distinct translated copies of their run that contain the sites in [A,B].

Conversely, suppose [A,B] has singleton endpoints, span at least W+1, and every run admits that matching. Fill every intersected unassigned copy with any site of its intersection. In each translated singleton block this uses one site of every intersected run; clipping a contiguous interval cannot skip an intervening run, so the sites alternate parity. Between successive blocks, use complete adjacent unit pairs as adapters. Enter a pair at the site of opposite parity to the previous visit, and leave by the site of opposite parity to the next selected singleton. If entry and exit use the same site, take a bounce to cover both. Between successive pairs the next entry parity is free. Every unit pair has a complete occurrence since the endpoints cannot cut one and the span exceeds a wheel. This constructs the walk. Reusing the same residue across copies is allowed and sometimes necessary.

The witness intervals are [5573,84517] and [127394,1642192], with respectively 29524 and 522138 legal steps. The companion minimizing phase at 255255 is [144593,1659391]. In all minimizing phases both endpoints are singleton sites. At the minimum the net displacement equals the span; otherwise net is at least span−2. Since the two minima are even, rounding with the parity of the step count gives the exact charges **39472** and **757399** above floor(L/2) for S=∑t_j−floor(L/2) in this wheel model. One can add any even number of steps by bounces without increasing span. This does not verify a prime histogram or an explicit prime location cutoff.

## Four named residues reveal required reuse

At W=255255 the singleton subintervals [20906,20936] and [234319,234349] each contain nine sites of one parity and two of the other. The minority residues are {20921,20929} and {234326,234334}. An alternating subsequence in one copy contributes at most one toward the majority-minus-minority visit count. If either interval has at most six copies, meeting its nine majority classes requires at least three minority visits, so at least one of those two minority residues **repeats**.

The shared-phase calculation for seven copies of both intervals gives span 1573342. Therefore below that span a full-coverage walk must repeat at least one of the four named classes (for prime labels use p≡−2z mod W). This is a necessary disjunction on marked counts, not an assertion that actual primes do or do not pass it. It complements the [proper-wheel blindness example](https://github.com/eliottcassidy2000/math/blob/4dd774611c0b89c342007abcd00ab46bfb6f84ab/research/gilbreath-full-conductor-blind-spot-in-proper-wheel-margins.md) and does not supersede the separate [mod-15 transport obstruction](https://github.com/eliottcassidy2000/each-problem/blob/60635dc1cc0d83d373f6138214d41e949bec7d5a/gilbreath/three-loss-proper-wheel-route-cuts-and-full-conductor-blindness.md).

## Replay

```js
const verify=(W,A,B)=>{
 const mod=x=>(x%W+W)%W;
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
 const u=[];for(let i=1;i<W;i++)if(gcd(i,W)===1)u.push(i);
 const N=u.length,at=i=>u[(i%N+N)%N]+W*Math.floor(i/N),solo=i=>at(i)-at(i-1)>1&&at(i+1)-at(i)>1;
 const runs=[],picks=[],res=new Uint8Array(W);let max=0,repeat=0;
 for(let i=0;i<N;i++){
  if(at(i+1)-at(i)===1){let a=at(i);for(let t=Math.ceil((A-a)/W);a+1+t*W<=B;t++)picks.push([a+t*W,1]);}
  if(!solo(i)||(solo(i-1)&&((at(i)-at(i-1))%2===0)))continue;
  let j=i;while(solo(j+1)&&(at(j+1)-at(j))%2===0)j++;
  const R=Array.from({length:j-i+1},(_,z)=>at(i+z));runs.push(R);max=Math.max(max,R.length);
  const lo=Math.ceil((A-R.at(-1))/W),hi=Math.floor((B-R[0])/W);
  const T=Array.from({length:Math.max(0,hi-lo+1)},(_,i)=>i+lo);
  const v=Array(T.length).fill(-1);
  const legal=(x,t)=>A<=x+t*W&&x+t*W<=B;
  const augment=(j,seen)=>T.some((t,k)=>{
   if(seen.has(k)||!legal(R[j],t))return false;seen.add(k);
   if(v[k]!==-1&&!augment(v[k],seen))return false;v[k]=j;return true;
  });
  for(let j=0;j<R.length;j++)if(!augment(j,new Set()))throw Error('no cover '+R);
  for(let k=0;k<T.length;k++){if(v[k]===-1){repeat++;v[k]=R.findIndex(x=>legal(x,T[k]));}
   picks.push([R[v[k]]+T[k]*W,0]);
  }
 }
 picks.sort((a,b)=>a[0]-b[0]);let last=null,steps=0,maxStep=0;
 const add=v=>{if(last!==null){const d=v-last;if((d!==-1&&d<=0)||d%2===0)throw Error(JSON.stringify([last,v,d]));steps++;maxStep=Math.max(maxStep,d);}
  last=v;res[mod(v)]=1;};
 for(let i=0;i<picks.length;i++){
  const [a,pair]=picks[i];if(!pair){add(a);continue;}
  const entry=last===null?a:a+((a-last)%2===0?1:0);
  const next=picks[i+1];const exit=next&&!next[1]?a+((next[0]-a)%2===0?1:0):a;
  add(entry);add(2*a+1-entry);if(exit===entry)add(entry);
 }
 if(res.reduce((a,b)=>a+b,0)!==N||picks[0][0]!==A||last!==B)throw Error('incomplete');
 return {W,A,B,steps,maxStep,runs:runs.length,repeat,max,N};
};
function phase(W,I){
 const endMap=new Map();let live=-Infinity;
 for(const [a,b,k] of I){
  const s=Math.floor(b/W),e=b-s*W,c=a+(k-1-s)*W;
  live=Math.max(live,c);endMap.set(e,Math.max(endMap.get(e)??-Infinity,c+W));
 }
 let min=Infinity,ends=[];
 for(const A of [...new Set([...endMap.keys(),W-1])].sort((a,b)=>a-b)){
  if(live-A<min){min=live-A;ends=[];}if(live-A===min)ends.push([A,live]);
  live=Math.max(live,endMap.get(A)??-Infinity);
 }
 return [min,ends];
}
const assert=b=>{if(!b)throw Error('certificate failure')};
for(const [W,A,B,L] of [[15015,5573,84517,29524],[255255,127394,1642192,522138]]){
 const r=verify(W,A,B);assert(r.steps===L);
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
 const u=[];for(let a=1;a<W;a++)if(gcd(a,W)===1)u.push(a);
 const N=u.length,at=i=>u[(i%N+N)%N]+W*Math.floor(i/N);
 const solo=i=>at(i)-at(i-1)>1&&at(i+1)-at(i)>1, I=[];
 for(let i=0;i<N;i++)if(solo(i)&&!(solo(i-1)&&(at(i)-at(i-1))%2===0)){
  let j=i;while(solo(j+1)&&(at(j+1)-at(j))%2===0)j++;
  if(j-i+1===r.max)I.push([at(i),at(j),r.max]);
 }
 const [s,w]=phase(W,I);
 assert(s===B-A&&w.some(([a,b])=>a===A&&b===B)&&w.length===(W===15015?1:2));
 for(const [a,b] of w)assert(solo(u.indexOf(a%W))&&solo(u.indexOf(b%W)));
 if(W===255255){
  const J=[[20906,20936,7],[234319,234349,7]];
  for(const [a,b] of J){
   const l=u.indexOf(a),h=u.indexOf(b);assert(l>=0&&h-l===10);
   for(let j=l;j<=h;j++)assert(solo(j));
   assert(u.slice(l,h+1).filter(v=>v%2!==a%2).join(',')===(a===20906?'20921,20929':'234326,234334'));
  }
  assert(phase(W,J)[0]===1573342);
 }
}
```

Three independent archive links:
- [Two deletion histories and the fixed-point decoder](https://github.com/eliottcassidy2000/math/blob/ee99e85d7c0b76015b346202392fe7348b956b86/05-knowledge/results/two_history_tournament_abc_fixed_point_20261130/README.md): retain boundary contacts to see a seam bit that pooled summaries lose. The four marked residue counts similarly expose one visit hidden by coverage.
- [The March tournament-spectrum register](https://github.com/eliottcassidy2000/math/blob/6dc877c13cfa8451d6b2a4c6612cb46fcbe4102a/04-computation/new_object.py): the scalar trace and the named Fourier levels are separate data. Here even the exact scalar span has discarded the multiplicities.
- [The September Hankel/depth audit](https://github.com/eliottcassidy2000/math/blob/8140c2fe297460caf091e106f25bcce0230b8121/05-knowledge/results/collatz_depth_layers_zeta5_preprints_20260927.md): checking the stated support exposed an empty prime range. The matching here likewise uses only translated copies that actually intersect the window.
