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

### Sharp onset of the wide-window formula

The actual threshold is **k=3P**, where P is the largest power of two at most T. The formula holds at every width k≥3P. At the immediately preceding width 3P−1 its value exceeds the true count by one if j<P/2, and by two otherwise. This also verifies sharpness of the threshold as a uniform half-line statement.

First, for a dyadic P≥2, the longest nonzero period-three segment of the 110 type in any row t≤P−1 has length exactly P+1. The base P=2 is read from rows zero and one. Even-time rows cannot contain such a segment of length four. At odd time t=2u+1, a length-k segment inverts to a segment of the same type of length at least floor(k/2)+1. The preceding dyadic bound P/2+1 therefore gives k≤P+1. Equality occurs in row P−1: in polynomial coordinates its coefficients up to degree P−1 agree with 110 repeated, and the exterior zero immediately to their left lies on the same cycle.

For T∈[P,2P−1], both coarse time horizons E and O are at most P−1. At width k≥3P−1 with P≥4, at least one odd-phase inverse has width at least 3P/2+1, which is greater than P+1. The preceding paragraph therefore forces R(k,O)=0. The same is true at width k≥6 for P=2 by using the bound P+1=3. By induction at k≥3P every coarse width is at least 3P/2 and hence satisfies the affine law at its respective smaller time horizon, so substituting into the count recurrence proves the affine formula with the already-computed intercept. At k=3P−1, precisely one coarse branch falls below that threshold: the even-time branch of width 3P/2−1 and horizon floor(T/2), whose leading dyadic scale is P/2. The other three branches and the collision correction are unchanged from the affine computation. Thus the shortfall exactly propagates from that one branch. The bases are T=1 at k=2 (shortfall one), and T=2,3 at k=5 (shortfalls one and two, respectively, from the short-width table). Halving retains the second-highest binary digit until that base, proving the stated one/two split.

### Sharp-threshold replay

Append to the existing code:

~~~js

for(let t=1;t<=128;t++){
 let P=1;while(2*P<=t)P*=2;
 const j=t-P,b=(P*P-3*P+5)/3+j*(j+1), h=3*P;
 for(const k of [h,h+1,2*h,4*t+1])
  if(count(k,t)!==(t+1)*k+b)throw Error([k,t]);
 if((t+1)*(h-1)+b-count(h-1,t)!==(2*j<P?1:2))throw Error([t,h]);
}
~~~

### Exact deficits one and two rows into a dyadic scale

At the first two times of the dyadic block (T=P and T=P+1, P≥4), the approach to the affine width threshold is explicit throughout 2P≤k≤3P. Write d=3P−k and let D(k,T) be the affine formula minus the actual count. Then

    D(3P−d,P)   = d              for 0≤d≤P,
    D(3P−d,P+1) = d              for d=0,1,
                  2d−2           for 2≤d≤P.

Thus advancing just one row doubles the shortfall's slope across the whole width band, but does not change the affine threshold.

At these two times the odd-phase coarse horizon is at most P/2. Up to row P/2−1 its longest 110 segment is P/2+1, and row P/2 is even, so adds no longer segment. In the width band 2P≤k≤3P the larger odd inverse width is at least P+1. Consequently R=0. With zero overlap correction, subtracting the count recurrence from the affine identity shows that D is the sum of the four coarse deficits at the indicated widths and times.

For T=P the even-time horizon is P/2 and the odd-time horizon P/2−1. Both odd branches are already affine: their widths are at least P, exceeding the sharp threshold 3P/4 at that horizon (for P≥4). The two even branches have offsets floor(d/2), ceil(d/2) from the threshold 3P/2, and those offsets sum to d. The initial scale P=2, for 0≤d≤2, follows directly from the short-width table and the sharp threshold. This proves the first formula. For T=P+1 both horizons equal P/2. At d=2s the four offsets are s,s,s−1,s−1. At d=2s+1 they are s+1,s,s,s−1. Apply the first formula in the smaller block, treating offsets ≤0 as zero. All positive offsets are at most P/2. This yields the second formula.

Append to the cumulative replay:

~~~js

const D=(k,T)=>{
 let P=1;while(2*P<=T)P*=2;
 const j=T-P;
 return (T+1)*k+(P*P-3*P+5)/3+j*(j+1)-count(k,T);
};
for(let P=4;P<=256;P*=2)for(let d=0;d<=P;d++){
 const k=3*P-d;
 if(D(k,P)!==d||D(k,P+1)!==(d<=1?d:2*d-2))throw Error([P,d]);
}

~~~
