# The shortest two-amplitude clocks occur on consecutive-prime diagonals

Use the [unique sorted-multiples word](https://github.com/eliottcassidy2000/abstract-structures/blob/563e3237983674d8df9ae14411af3b49c22002c6/abstract-concepts/gilbreath-shortest-two-amplitude-cooling-christoffel.md), its [arbitrary-cap extension](https://github.com/eliottcassidy2000/abstract-structures/blob/4c9fc1499cf8cdd1501220790fad2468e86dcddd/abstract-concepts/gilbreath-two-amplitude-arbitrary-cap-and-optimal-warmups.md), and the [terminal parity shelf](https://github.com/eliottcassidy2000/abstract-structures/blob/27d3a98b87d0bdda3ec026448929912f47fa764d/concepts/guarded-computation/gilbreath-integral-seam-midpoint-section.md). This is a finite **consecutive**-prime witness study, not the abstract reordering of driver marks.

On each nonempty prime-gap prefix starting at 3 and ending at a prime ≤400,000, the previous prefix's right-edge tape is the actual driver. Run the terminal half-gap, while separately running the complete same-parity shelf of possible half-gaps up to that last observed gap. Discard zero drivers for clock matching only: zeros are identity, but their positions remain in reported ticks. Search for each coprime pair 2≤b<a≤10 and its unique clock as a contiguous subword of the **nonzero** driver tape. No intervening positive driver is removed or permuted.

A guarded hot match must start only after a nontrivial terminal shelf merge, with current common height between 2 and a, inclusive. The old stronger guard x≤a is intentional; the newer extended cap could certify additional events.

| (a,b) | all clock matches | guarded hot matches | distinct prefixes with hot matches | first guarded hot |
|---|---:|---:|---:|---|
| (3,2) | 1,035 | 109 | 103 | prime 7,321; ticks 4–7; 3→0 |
| (4,3) | 13 | 4 | 3 | prime 105,491; ticks 7–12; 4→1 |
| (5,2) | 10 | 1 | 1 | prime 289,889; ticks 13–18; 2→1 |
| (7,2) | 1 | 0 | 0 | no guarded hot match |
| all other tested pairs | 0 | 0 | 0 | — |

A tick interval records the entering state at its first tick and the exiting state at its last tick. At 7,321 the shelf merges at tick 3, and the actual uninterrupted nonzero word (2,3,2) cools 3 to 0 one tick later at its entrance through tick 7. The two longer hot matches are (3,4,3,4,3) and (2,2,5,2,2), with no neutral zeros inside their first reported intervals. The existence of these words answers the local realization question for these three pairs. It does not show that the binary outcome survives all later drivers or that the words recur on every driver by the apex.

## Replay

There are 33,858 nonempty anchored gap prefixes. Across them, each reported match is a real consecutive-prime diagonal motif. The reverse trie is read only on the last nonzero ticks, and the shelf mark remains in actual tick coordinates.

```js
function scan(N){
const sieve=new Uint8Array(N+1),pr=[];
for(let p=2;p<=N;p++)if(!sieve[p]){if(p>2)pr.push(p);for(let j=p*p;j<=N;j+=p)sieve[j]=1;}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const root={next:[]}, ans=[];
for(let a=3;a<=10;a++)for(let b=2;b<a;b++)if(gcd(a,b)===1){
 let seq=[];for(let j=a;j<a*b;j+=a)seq.push([j,a]);for(let j=b;j<a*b;j+=b)seq.push([j,b]);
 let w=seq.sort((x,y)=>y[0]-x[0]).map(x=>x[1]),s=root;
 for(const v of w)s=s.next[v]??=( {next:[]} );
 const rec={a,b,w:w.slice().reverse(),occ:0,merged:0,hot:0,prefix:0,first:null,firstMerge:null,firstHot:null};
 s.rec=rec;ans.push(rec);
}
let d=new Int32Array(pr.length),e=new Int32Array(pr.length);
const qV=new Int32Array(32),qJ=new Int32Array(32),qX=new Int32Array(32);let total=0;
for(let i=1;i<pr.length;i++){
 const g=(pr[i]-pr[i-1])/2;let x=g,l=g%2,h=g,M=l===h?0:-1,z=0;
 e[0]=x;
 for(let t=0;t<i-1;t++){
  const v=d[t],before=x; x=Math.abs(x-v);e[t+1]=x;
  if(M<0){const u=Math.max(Math.abs(l-v),Math.abs(h-v));l=v<l?l-v:v>h?v-h:(l^v)&1;h=u;if(u===l)M=t+1;}
  if(v){
   let k=z++&31; qV[k]=v;qJ[k]=t;qX[k]=before;
   let s=root;
   for(let j=0;j<Math.min(z,32)&&s.next[qV[(k-j)&31]];j++){
    s=s.next[qV[(k-j)&31]];
    if(s.rec){
     const entry=qX[(k-j)&31], start=qJ[(k-j)&31],a=s.rec;total++;
     const hit=[pr[i],start,t+1,M,entry,x];
     a.occ++;if(!a.first)a.first=hit;
     if(M>0&&M<=start&&entry<=a.a){
      a.merged++;if(!a.firstMerge)a.firstMerge=hit;
      if(entry>1){
       a.hot++;if(!a.firstHot)a.firstHot=hit;
       if(a.lastCount!==i){a.prefix++;a.lastCount=i;}
      }
     }
    }
   }
  }
 }
 [d,e]=[e,d];
}
return {N,n:pr.length,total,ans:ans.filter(a=>a.occ)};
}
const z=scan(400000);
if(z.n!==33859||z.total!==1059)throw Error("scope/count");
if(JSON.stringify(z.ans.map(o=>o.hot))!==JSON.stringify([109,4,1,0]))throw Error("hot counts");
console.log(z);
```
