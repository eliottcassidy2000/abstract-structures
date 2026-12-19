# Five-safe Gilbreath edges on genuine consecutive primes

The [cap-four sharp bad-launch proof](https://github.com/eliottcassidy2000/abstract-structures/blob/25ca2f39c15be762c266563c115cae1b6f839024/abstract-concepts/gilbreath-cap-four-to-full-density-bad-gaps.md) used the driver family (4^m(2,1,4,3,1,1)), where (4^m) means m copies of 4. Some of these edges occur on actual consecutive-prime windows, despite a precise penalty in the physical gaps. The windows do not start at 2. This is not a counterexample to Gilbreath.

## An exact and compulsory gap

A driver word is the right edge read shallow to deep from the triangle of chronological half-gaps. To obtain driver j from the newly exposed top half-gap h (read top gaps right to left), fold h through all earlier drivers. This is the same inverse interface as in the [bounded-gap first-contact census](https://github.com/eliottcassidy2000/math/blob/32265c1f07698d9aec26bc3e3d7dc81caa1b33e8/research/gilbreath-cap-four-prime-right-edge-five-contacts.md); the target word here is different.

The 4 immediately after (4^m,2,1) forces its corresponding top half-gap to be **4m+7**, hence raw gap **8m+14**. After m folds by 4, an input h≤4m+4 is in [0,4]. The next folds by 2 and 1 cannot reach 4 from there. If h>4m+4, the m folds only subtract, leaving r=h−4m>4. Solving ||r−2|−1|=4 gives r=7. This is a unique read of a named top slot, not just a lower bound based on the edge's total mass.

The bound is attained for positive integer half-gap lists at every m. For m=0 take the chronological word (2,1,2,7,3,2). For the m newly prescribed drivers 4 choose right-to-left half-gaps 4,8,4,8,…; folding any of these through its previous 4s gives 4. Replace each half-gap h of the six-site seed by a preimage under the m folds by 4: for h≤3 choose h at even m and 4−h at odd m, and for h=7 choose 4m+7. Its maximum is exactly 4m+7. This supplies integer realizations, not general prime realizations.

## Actual consecutive-prime census through 100,000,000

Count windows by their last prime, with the follow-up prime also available in the sieve. No hit had unavailable follow-up. The three types mean the next launch (i) still passes and preserves a hole-free edge, (ii) passes but creates a hole, or (iii) already exceeds the current passing interval. These are local-window tests, not tests at the global prime-2 wall.

| m | Windows | Next preserves | Next creates hole while passing | Next fails now |
|--:|--:|--:|--:|--:|
| 0 | 194 | 47 | 92 | 55 |
| 1 | 24 | 8 | 14 | 2 |
| 2 | 6 | 2 | 4 | 0 |
| 3 | 1 | 1 | 0 | 0 |
| ≥4 | 0 | 0 | 0 | 0 |

The m=2 word attains the sharp synthetic maximum of **16 positive bad choices** at width 8, on a genuine prime window. The window beginning at **53,458,099** and ending **53,458,201** has half-gaps (2,3,6,15,3,10,8,4); its actual next prime is **53,458,213**, a passing half-gap 6 which creates a hole. The m=3 window starts at 19,047,949 and ends at 19,048,087; in that case the next half-gap 17 lies in the five-safe set. A given sharp count does not predict the actual next gap.

## Replay

```js
function scan(N){const off=new Uint8Array(N+1),p=[2];for(let i=3;i*i<=N;i+=2)if(!off[i])for(let j=i*i;j<=N;j+=2*i)off[j]=1;for(let i=3;i<=N;i+=2)if(!off[i])p.push(i);const hits={};let checks=0;for(let i=7;i<p.length;i++){const last=(p[i]-p[i-1])/2;if(last!==2&&last!==4)continue;let drivers=[],m=0,j=i;const take=()=>{if(j<2)return null;let x=(p[j]-p[j-1])/2;j--;for(const d of drivers)x=Math.abs(x-d);drivers.push(x);return x;};let d=take();while(d===4){m++;d=take();}if(d!==2)continue;checks++;let good=true;for(const v of [1,4,3,1,1]){if(take()!==v){good=false;break;}}if(!good)continue;const w=hits[m]??={n:0,minStart:null,minGap:null};const seg=p.slice(j,i+1);const nxt=i+1<p.length?(p[i+1]-p[i])/2:null;const safe=[5,6,7,8,13].map(x=>x+4*m);if(nxt!==null&&nxt<=13+4*m&&!safe.includes(nxt)&&!w.firstBad)w.firstBad=[seg,p[i+1],nxt];w.badNext=(w.badNext??0)+(nxt!==null&&nxt<=13+4*m&&!safe.includes(nxt)?1:0);w.safeNext=(w.safeNext??0)+(safe.includes(nxt)?1:0);w.failNow=(w.failNow??0)+(nxt!==null&&nxt>13+4*m?1:0);if(w.n===0)w.firstNext=nxt;const gap=Math.max(...seg.slice(1).map((x,k)=>(x-seg[k])/2));if(w.n++===0)w.minStart=seg;if(w.minGap===null||gap<w.minGap[0])w.minGap=[gap,seg];}return {N,checks,hits,np:p.length};}
const r=scan(10**8);
if(Object.keys(r.hits).join()!=="0,1,2,3"||
 Object.values(r.hits).map(w=>[w.n,w.safeNext,w.badNext,w.failNow].join(",")).join(";")!==
 "194,47,92,55;24,8,14,2;6,2,4,0;1,1,0,0")throw Error("census");
const [seg,next,x]=r.hits[2].firstBad;
const listed=[...seg,next];
for(let h=listed[0];h<=next;h++){
 let p=true;for(let d=2;d*d<=h;d++)if(h%d===0){p=false;break;}
 if(p!==listed.includes(h))throw Error("not consecutive");
}
const heights=[x];
for(const d of [4,4,2,1,4,3,1,1])heights.push(Math.abs(heights.at(-1)-d));
let S=1,bad=false;
for(const b of [...heights].reverse()){if(b>S)bad=true;S+=b;}
if(!bad||heights.at(-1)>1)throw Error("bad passing step");
```
