# Rule 150 cumulative first sightings: a count recurrence without listing the words

Let C(k,T) be the number of distinct spatial words of width k seen by and including row T of the public Rule 150 singleton. The [per-word first-birth recursion](https://github.com/eliottcassidy2000/math/blob/941db85f0b008ee334a4fabaad3629a3303e000a/research/rule150-singleton-first-birth-of-any-spatial-word.md) can be summed without traversing the inventory. Only three marked words can create time-dependent overlap corrections.

For T≥1 and k≥6 put m=floor(k/2), j=k mod 2, E=floor(T/2), O=floor((T−1)/2). Then

    C(k,T) = C(m,E) + C(m+j,E)
           + C(m+1,O) + C(m+1+j,O) − 5 − R(k,O).

Here R(k,O) is between zero and three. For each rotation of the width-k segment of 110110…, invert it in the two odd-time window phases. Count that rotation once in R iff **both** shorter periodic words occur by row O.

## Why this counts births

In the [all-width inventory proof](https://github.com/eliottcassidy2000/abstract-structures/blob/26f8658d55c29ddde9455ffa32b5f59a892f3f5a/abstract-concepts/rule150-singleton-all-width-spatial-word-inventory.md), the four phase maps were injective on their individual coarse word lists. Up to time T the lists are exactly the coarse inventories through E for the two even-time maps and O for the two odd-time maps. The exterior zero belongs to all four inventories from the outset and costs three duplicates. Each of the two boundary singleton words occurs in its even map at time zero and in its odd map at time one, costing two more. The three period-three words are the only remaining possible collisions. None appears in the even-time maps at this width; each costs one duplicate precisely when both of its odd-time preimages have appeared. This proves the correction, including partial exposure before saturation.

At T=0 there are k+1 words. At widths 1 through 5 the complete cumulative rows, starting with T=0 and stopping at their first stable value, are:

    1: 2
    2: 3,4
    3: 4,7,8
    4: 5,9,11,14
    5: 6,11,15,21,22,25

For a width of at least four, any rotation of the periodic triple segment has adjacent ones, hence can only be born on an odd row. Its birth is twice the minimum of its two odd-phase inverse births, plus one. Each inverse is again a segment of the same period-three word, because decimation and regeneration of the boundary XORs preserve the period-three relation. The inverse widths strictly decrease; at widths 1,2,3 consult the actual first three singleton rows. The replay computes these tiny phase transitions directly using the words, but their lengths and phases alone suffice for the recurrence. No search of arbitrary width-k patterns is required.

Consequently the number of width-k truth tables still agreeing with the public trajectory through update T+1 (odd k≥3) is exactly 2^(2^k−C(k,T)). This is a count of functions consistent with the observed local inputs of the additive Rule 150 orbit, not a result about Rule 30.

## Replay

Checks every width 1–48 and time 0–149 against direct cumulative expansion.

~~~js

const W=(k,s)=>Array.from({length:k},(_,i)=>Number((i+s)%3!==2));
function inverse(w,r){
 const a=new Map();
 for(let j=0;j<w.length;j++)if((j+r)%2)a.set((j+r-1)/2,w[j]);
 for(let j=0;j<w.length;j++)if((j+r)%2===0){
  const i=(j+r)/2;
  if(!a.has(i-1))a.set(i-1,w[j]^a.get(i));
  else if(!a.has(i))a.set(i,w[j]^a.get(i-1));
  else if((a.get(i)^a.get(i-1))!==w[j])throw Error("invalid odd inverse");
 }
 const z=[...a.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const phase=[0,1,2].find(s=>String(W(z.length,s))===String(z));
 if(phase===undefined)throw Error("not periodic");return [z.length,phase];
}
const bm=new Map(),am=new Map();
function birth(k,s){
 const key=3*k+s;if(bm.has(key))return bm.get(key);
 const w=W(k,s),d=k===1?0:k===2?(w[0]&&w[1]?1:0):k===3?(s===1?2:1):
 Math.min(...[0,1].map(r=>2*birth(...inverse(w,r))+1));
 bm.set(key,d);return d;
}
function count(k,T){
 const key=k+":"+T;if(am.has(key))return am.get(key);
 let n;
 if(T===0)n=k+1;
 else if(k<6)n=[[0],[2],[4],[7,8],[9,11,14],[11,15,21,22,25]][k][Math.min(T-1,[0,0,0,1,2,4][k])];
 else {
  const m=k>>1,E=T>>1,O=(T-1)>>1;
  let C=0;for(let s=0;s<3;s++)if([0,1].every(r=>birth(...inverse(W(k,s),r))<=O))C++;
  n=count(m,E)+count(m+k%2,E)+count(m+1,O)+count(m+1+k%2,O)-5-C;
 }
 am.set(key,n);return n;
}
const result=[];
for(let k=1;k<=48;k++){
 let P=1n,mask=(1n<<BigInt(k))-1n, seen=new Set([0n]);
 for(let t=0;t<150;t++){
  let Q=P<<BigInt(k-1);
  while(Q){seen.add(Q&mask);Q>>=1n;}
  if(count(k,t)!==seen.size){result.push([k,t,count(k,t),seen.size]);break;}
  P=P^(P<<1n)^(P<<2n);
 }
}
if(result.length)throw Error(JSON.stringify(result));
console.log(Array.from({length:6},(_,i)=>[18+i,count(18+i,23),count(18+i,47)]));
~~~

## Closed formula in the wide-window regime

For T≥1, write T=P+j with P dyadic and 0≤j<P. For every k≥4T+1,

    C(k,T) = (T+1)k + (P²−3P+5)/3 + j(j+1).

The T=0 formula is C(k,0)=k+1.

Each row through T has a one at either end of its support and exact support width 2t+1. A window at width k≥4T+1 shows a whole support or clips it at just one end. A whole support contributes all placements of its nonzero core; these cores are distinct across rows by width, so increasing k adds exactly T+1 full placements. Each clipped realization is a nonzero core whose offset from its clipped end is fixed as k varies. That offset plus the core width is at most 2T. Clipped realizations anchored at the same end have coincidences independent of k. Opposite-end clips cannot coincide, since the two offsets plus their common core width would have to sum to k and that sum is less than 4T+1. A clipped core coincides with a full placement iff it is one of the full cores, independent of k. So C(k,T)=(T+1)k+b(T) in this range.

For fixed T use large even k in the count recurrence, so both coarse inventories are already affine and the repeating-110 term is zero. (A nonzero three-cycle word in any fixed row must fit inside the occupied support plus at most one exterior zero on each side.) Comparing intercepts yields

    b(0)=1,
    b(T)=2b(floor(T/2))+2b(floor((T−1)/2))+2(floor((T−1)/2)+1)−5.

For Δ(T)=b(T)−b(T−1), subtraction gives Δ(1)=0, Δ(2u)=2Δ(u), and Δ(2u+1)=2Δ(u)+2 for u≥1. Hence Δ(P+j)=2j. Summing within the dyadic block gives b(P+j)=b(P)+j(j+1); summing over the earlier complete blocks gives b(P)=(P²−3P+5)/3.

To verify against the cumulative recurrence, append:

~~~js

for(let t=1;t<=128;t++){
 let P=1;while(2*P<=t)P*=2;
 const j=t-P,b=(P*P-3*P+5)/3+j*(j+1);
 for(const k of [4*t+1,4*t+2,8*t+10])
  if(count(k,t)!==(t+1)*k+b)throw Error([k,t,count(k,t),(t+1)*k+b]);
}
~~~
