# Eta-square translation chambers: exact onset and two-read de-curving

The [central-mark density-one theorem](https://github.com/eliottcassidy2000/math/blob/106feb6d79685db878bb1b62d7859b610aa24a36/research/littlewood-gilbreath-central-eta-density-one-multiscale-depth.md) controls the error for a single placement. Here we price a different observer, which can read the same ordered offsets at two translations. This continues [Ramanujan's twelve-prime translation replay](https://github.com/eliottcassidy2000/math/blob/71bea0b8785305b07ba84812db43db627c803293/research/gilbreath-eta-square-pascal-disjoint-mass-decoder.md) and separates first attainment, eventual stabilization, and recovery. It does not strengthen the unconditional one-placement density bound or prove a prime-2 wall claim.

## Exact entire-cone onset

Fix 0=c_0<…<c_t and write Y_(j,i)(P)=24 D^j Q(P+c)_i where Q(x)=(x²−1)/24 and D is adjacent absolute difference. For j≥1 start with pairs (c_i,c_i²), take adjacent differences, and lexicographically change the sign if needed. The first coordinate A_(j,i) is the ordinary D^j c_i and the second coordinate C_(j,i) is the eventual intercept. Define

    T = max(0, max_{j≥1,i : A_(j,i)>0} ceil[−C_(j,i)/(2 A_(j,i))]).

For a nonnegative integer P, **the whole cone** is given by the eventual affine forms 2P A_(j,i)+C_(j,i) if and only if P≥T. In the forward construction every lexicographically positive pair becomes nonnegative at these P, including the pairs with first coordinate zero. Thus ordinary absolute difference yields the predicted pair at each step. Conversely at any P<T at least one predicted cell is negative, which no actual cell can equal. This necessity need not hold for a single cell, where a disagreement can disappear at the next fold. The onset for a single apex can be obtained by merging the parents' affine intervals and splitting at the zero of their difference *inside* each interval.

For the twelve-prime 6/12 shape, the interval compiler gives 33 integer affine pieces for the scaled depth-11 apex. Its first attainment of the eventual value 288 is at P=41, not 141. The sets with that exact value before permanent onset are the integer intervals [41,45], [69,81] and [105,109]; thereafter the interval is [141,∞). These are formal integer translations of the offsets, not assertions of consecutive primes. The ordinary apex is zero for every translate.

## Two translated reports remove the curvature exactly

For P≠P′ both in the stable cone interval, every positive-depth ordinary cell is exactly

    A_(j,i) = (Y_(j,i)(P′)−Y_(j,i)(P))/(2(P′−P)).

If the offsets are multiples of 6 and the start is coprime to 6, use an increment of 6 to keep every Q-value integral. Then the ordinary cell is simply twice the difference of the two **unscaled** eta readings. No rounding, prime gap cap or bound on the intercept is needed. The second read is at a supplied, generally synthetic translated tape, not assumed to be another consecutive-prime run. One report can fail on prime-valued inputs without the consecutivity promise: (37,67,103) and (37,43,73) both give the depth-two eta value 125 at P=37, but their ordinary apices are 6 and 24. Both local affine charts are already stable there.

For arbitrary affine cells on distinct stabilized starts, 2e+f+2 reports exactly correct e wrong values and f marked erasures, because two different lines agree at at most one start; choose a line agreeing with all but e surviving reports. It is sharp in the ambient affine model: choose two lines with distinct slopes through one sampled point, so they differ in only n−1 positions; when n≤2e+f+1 erase or split those differences. This lower bound is not claimed for particular bounded prime menus, where combinatorics can already identify the cell from one value.

## Exact finite scan and limitation

Sieve through 1,400,000 and take the first 25,000 consecutive-prime starts strictly above 1,000,000. For every start compute T for the cone truncated at depths 16,32,64,128. The counts of actual starts below T are respectively 0, 11,451, 25,000, 25,000. At depth 16 the maximum T is 128,527 (start 1,224,403); at 32 it is 5,366,123 (start 1,224,239). At depth 64 the maximum is 16,223,196,949, already from a depth-63 cell. Thus eventual translation is an exact algebraic tool, but at these depths the stable-chamber criterion cannot replace the local one-mark estimates wholesale. These are finite counts only.

## Three archive transfers

- [Ordered affine Collatz carries](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_guards_20260921_synthesis.md) keep multiplier and carry jointly until the signs are verified. The corresponding guard here is the simultaneous nonnegativity of all lexicographic cells, not a condition on the apex alone.
- [Mondrian affine collision slopes](https://github.com/eliottcassidy2000/math/blob/5b3a40e9d875ff184d9f2b42f1525e885140024c/research/mondrian-24-affine-collision-walls-and-first-aspect-improvement.md) retain individual equality thresholds instead of typical sign behavior. The exact same comparison principle finds the last constituent crossing here; it says nothing about the primes that realize a shape.
- [Chan–Pak prime-square jets](https://github.com/eliottcassidy2000/math/blob/cdb5875f98a429e9726155470070e12c37f3079b/05-knowledge/results/chanpak_fork_curvature_20261123/PRIME-SQUARE-JETS.md) retain a value and a derivative separately. Our paired translates read out the ordinary shape as the derivative, while one transformed value can keep shape and curvature entangled.

## Replay

```js
function primeList(limit){
 const C=new Uint8Array(limit+1);for(let p=2;p*p<=limit;p++)if(!C[p])for(let u=p*p;u<=limit;u+=p)C[u]=1;
 return Array.from({length:limit-1},(_,i)=>i+2).filter(n=>!C[n]);
}
function cone(offsets,keep=false){
 const n=offsets.length,A=offsets.slice(),C=offsets.map(x=>BigInt(x)**2n);let qu=0n,qd=1n,arg=[0,0],out=[];
 for(let t=1;t<n;t++){
  for(let i=0;i<n-t;i++){
    let a=A[i+1]-A[i], c=C[i+1]-C[i];if(a<0||a===0&&c<0n){a=-a;c=-c;}A[i]=a;C[i]=c;
    if(a&&c<0n&&(-c)*qd>qu*BigInt(2*a)){qu=-c;qd=BigInt(2*a);arg=[t,i];}
  }
  if(keep||[16,32,64,128].includes(t))out.push([t,Number((qu+qd-1n)/qd),arg,A[0],String(C[0])]);
 }
 return out;
}
function scan(){
 const ps=primeList(1400000),s=ps.findIndex(n=>n>1e6),N=25000,rec=[16,32,64,128].map(t=>({t,T:-1,at:0,arg:null,fail:0}));
 for(let i=s;i<s+N;i++){
  if(!ps[i+128])throw Error("sieve too short");
  const x=cone(ps.slice(i,i+129).map(v=>v-ps[i]));
  for(let j=0;j<rec.length;j++){const u=rec[j], v=x[j];if(ps[i]<v[1])u.fail++;
   if(v[1]>u.T){u.T=v[1];u.arg=v[2];u.at=ps[i];}
  }
 }
 return rec;
}
function apexPieces(c){
 let X=c.map(v=>[[0,Infinity,2*v,v*v]]);
 for(let t=1;t<c.length;t++){
  X=X.slice(1).map((B,i)=>{
   const A=X[i],O=[];let j=0,k=0;
   function put(l,r,a,b){if(l>=r)return;if(O.length&&O.at(-1)[1]===l&&O.at(-1)[2]===a&&O.at(-1)[3]===b)O.at(-1)[1]=r;else O.push([l,r,a,b]);}
   while(j<A.length&&k<B.length){
    const [l1,r1,a1,b1]=A[j],[l2,r2,a2,b2]=B[k],l=Math.max(l1,l2),r=Math.min(r1,r2),a=a2-a1,b=b2-b1;
    if(a>0){const q=Math.ceil(-b/a);put(l,Math.min(q,r),-a,-b);put(Math.max(q,l),r,a,b);}
    else if(a<0){const q=1+Math.floor(-b/a);put(l,Math.min(q,r),a,b);put(Math.max(q,l),r,-a,-b);}
    else put(l,r,0,Math.abs(b));
    if(r1===r)j++;if(r2===r)k++;
   }return O;
  });
 }
 return X[0];
}
const c=[0,12,18,30,42,48,54,60,72,78,84,90],A=apexPieces(c);
const got=Array.from({length:141},(_,i)=>i).filter(p=>{
 const [,,a,b]=A.find(([l,r])=>l<=p&&p<r);return a*p+b===288;
});
const expected=[[41,45],[69,81],[105,109]].flatMap(([a,b])=>Array.from({length:b-a+1},(_,i)=>i+a));
if(A.length!==33||String(A.at(-1))!=="141,Infinity,0,288"||String(got)!==String(expected))throw Error("apex");
const z=scan();if(String(z.map(x=>x.fail))!=="0,11451,25000,25000"||String(z.map(x=>x.T))!=="128527,5366123,16223196949,1716150604065709")throw Error(JSON.stringify(z));
console.log(z);
```
