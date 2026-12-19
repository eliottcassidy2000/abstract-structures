# Sharp width for the affine cumulative Rule 150 inventory

Let C(k,T) count distinct width-k words seen through row T of the Rule 150 singleton. Write T=P+j with P dyadic and 0≤j<P. The [known wide-window formula](https://github.com/eliottcassidy2000/abstract-structures/blob/4b7421d65e761cea2b706b0c8187887f6f9dd827/abstract-concepts/rule150-singleton-cumulative-word-birth-counts.md#closed-formula-in-the-wide-window-regime) is

    A(k,T) = (T+1)k + (P²−3P+5)/3 + j(j+1).

**Its exact eventual-width threshold is 3P**, constant across a whole dyadic time block. At the width immediately below the threshold,

    A(3P−1,T) − C(3P−1,T) = 1 if 2j<P, and 2 if 2j≥P.

Thus the older condition k≥4T+1 can be replaced everywhere by k≥3P, and cannot be further decreased as a uniform threshold at any fixed T≥1.

## Short periodic words control the boundary

Let F(P) be the longest word following a rotation of 110 that occurs by row P−1. Then F(P)≤P+1. For P=1 the singleton row has periodic pieces of length at most two. An even row has no adjacent ones, so such a piece has length at most three. For an odd row a piece of length k≥4 inverts to a shorter periodic piece of length at least floor(k/2)+1 by either possible odd chart. The old time is at most P/2−1. With F(P/2)≤P/2+1 this gives k≤P+1. This argument only needs the upper bound, not equality.

Use the [four-term cumulative recurrence](https://github.com/eliottcassidy2000/abstract-structures/blob/4b7421d65e761cea2b706b0c8187887f6f9dd827/abstract-concepts/rule150-singleton-cumulative-word-birth-counts.md). When k≥3P, the width of every child is at least 3P/2, enough for the affine formula at both old times E=floor(T/2) and O=floor((T−1)/2), including O=0 by C(k,0)=k+1. For k≥6 the overlap correction R is zero: its periodic inverse widths are at least floor(k/2)+1>P+1, whereas O≤P−1. Therefore substituting the child affine formulas reproduces A(k,T). The affine intercept identity follows by applying the same recurrence at arbitrarily large width, where it was already known. The time-one base is C(k,1)=2k+1 at k≥3 (the only new nonzero words are the placements of 111 and its two clipped 11s).

At k=3P−1 and P≥4 the only child below its own threshold is the even chart of width floor(k/2)=3P/2−1 at time E. Both odd inverse widths are at least 3P/2>P+1, so no periodic overlap correction survives there either. The deficit is therefore inherited unchanged from E. At P=2 the two deficits are directly 1 at T=2 and 2 at T=3 (width-five cumulative counts 15 and 21); at P=1 the width-two deficit is 1. Repeated halving reads exactly the second leading binary time digit, giving the stated split.

The exact width threshold concerns the cumulative inventory of a moving window in Rule 150, not the stationary center of Rule 30.

## Replay

The count routines from the linked cumulative recurrence are followed by 1,280 exact threshold comparisons.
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

for(let T=1;T<=256;T++){
 let P=1;while(2*P<=T)P*=2;
 const j=T-P,b=(P*P-3*P+5)/3+j*(j+1), F=k=>(T+1)*k+b;
 for(const k of [3*P,3*P+1,4*P,6*P+1])if(count(k,T)!==F(k))throw Error(["wide",T,k]);
 if(F(3*P-1)-count(3*P-1,T)!==(2*j<P?1:2))throw Error(["threshold",T]);
}
console.log("1280 exact count comparisons");
~~~
