# Rule 150's entire near-affine band is a sum of triangular staircases

Let C(k,T) count moving singleton words seen through row T, write T=P+j with P≥2 dyadic and 0≤j<P, and let A(k,T) be the [affine count](https://github.com/eliottcassidy2000/abstract-structures/blob/a7ad8628425a6c078dd9c7245b2cc70501dca8b4/abstract-concepts/rule150-cumulative-inventory-sharp-affine-width.md). For **every** width k=3P−d with 0≤d≤P, the deficit is

    A(3P−d,T) − C(3P−d,T)
      = H(j,d) + H(j−P/2,d)
        + sum_{r = P/2, 3P/4, 7P/8, ..., P−1} H(j−r,d−r),

where H(h,x) = sum_{a=0}^h max(x−2a,0), and is zero if h<0 or x≤0. It counts lattice points with 0≤a≤h, y≥1 and 2a+y≤x. To evaluate a term, put n=min(h+1,ceil(x/2)); it is n(x−n+1), so the formula needs only O(log P) terms.

For j<P/2 the entire answer is one staircase. Its successive columns are 1,1,2,2,… capped at j+1. Equivalently the deficit is floor((d+1)²/4) until d=2j+1, then (j+1)(d−j). For the later half, more translated staircases enter at the binary addresses P/2, 3P/4, and so on. The [first two rows of the dyadic scale](https://github.com/eliottcassidy2000/abstract-structures/blob/1eec23faabe499c8e48f8fb27c986ea1241348d7/abstract-concepts/rule150-singleton-cumulative-word-birth-counts.md#exact-deficits-one-and-two-rows-into-a-dyadic-scale) are special cases.

## Proof by discrete slopes

Write E and O for the child deficit profiles at times floor(T/2) and floor((T−1)/2) with width center 3P/2, treating O as identically zero if j=0 (its widths are then already affine). Denote by e and o their successive first differences. Subtracting the cumulative four-chart recurrence from its affine counterpart and differencing in d gives slope

    e(ceil(d/2)) + o(ceil(d/2)−1),

apart from the periodic overlap correction at the far corner discussed below. The slope of H(h,x) at x≥1 is min(ceil(x/2),h+1) for h≥0. When two child terms have parameters h=floor(j/2)−a and h'=floor((j−1)/2)−a and the same width shift b, their slopes combine to H(j−2a,d−2b). To see this, the two uncapped slopes add to ceil(d/2)−2b, while their caps differ by at most one and sum to j−2a+1. They saturate in the same or adjacent steps. When a parameter is negative the corresponding term is simply zero. This rule doubles every inherited shift and time address. It yields the first two terms in the formula and the shifted triangular terms up to r=P−2.

## The final corner really contributes one point

Through row P−1 no periodic 110 segment is longer than P+1; the first possible birth of width P+1 is at row P−1. The upper bound follows by halving the window: odd rows have inverse width at least floor(k/2)+1, even rows have no adjacent ones. The first-birth claim follows from the same halving bound by induction, with width two at row zero. At row P−1 exactly two of the three rotations of width P+1 occur, by the [explicit two-block seam calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/99e61a09d5d5699d335de8975554609699f83338/abstract-concepts/rule150-three-copy-seam-exact-word-counts.md).

In the band under consideration, the only possible correction is d=P and j=P−1: elsewhere one inverse is too wide, or the child time precedes P−1. At the corner the two width-(P+1) inverses of each high rotation are distinct, and the three high rotations give the three unordered pairs of low phases once apiece (the low charts start at neighboring high offsets and decimate by two). Exactly one pair is available, so the deficit gains one. This is exactly the term H(j−(P−1),d−(P−1)). At P=2 direct counts establish both base rows. Hence the formula holds at every dyadic scale.

The tilted staircase here is a literal count of finite moving Rule 150 words. It is not a claim about Rule 30's fixed center or a prime-input Gilbreath bound.

## Replay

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


function triangle(h,d){if(h<0||d<=0)return 0;const n=Math.min(h+1,Math.ceil(d/2));return n*(d-n+1);}
function full(P,j,d){
 let ans=triangle(j,d)+triangle(j-P/2,d);
 for(let r=P/2;r<=P-1;r=(r+P)/2)ans+=triangle(j-r,d-r);
 return ans;
}
let checked=0;
for(let P=2;P<=128;P*=2)for(let j=0;j<P;j++){
 const T=P+j,b=(P*P-3*P+5)/3+j*(j+1);
 for(let d=0;d<=P;d++){
   const k=3*P-d, actual=(T+1)*k+b-count(k,T);
   if(actual!==full(P,j,d))throw Error([P,j,d,actual,full(P,j,d)]);
   checked++;
 }
}
console.log(checked);
~~~
