# A periodic wheel-legal hot tail whose first binary guard needs five columns

The [alternating-pulse screen](https://github.com/eliottcassidy2000/abstract-structures/blob/b3c6889820a42b6d4537d2d3438e76c4cf76d7ef/abstract-concepts/gilbreath-marked-prime-comparisons/alternating-pulse-screen.md) gives an exact two-column gate and examples of width three. There is no universal three-column bound, even for a positive mod-105 tape whose eventual hot boundary visits only 0 and 3.

Take periodic half-gaps `36,36,36,33,36,36,33,36,33` starting at half-coordinate 71 modulo 105. All sites are units and the period adds 315. The temporal boundary after the first difference row has period 63 and trace
`003003033300033030000300333330003030333300330303330330030330333`.
At the first difference row, attach the five states (1,1,1,1,0), listed right to left. These lift to the top-row prepended half-gaps (37,36,35,36,36), also right to left, preserving every wheel constraint. Their fifth eventual column is binary and contains ones. No choice of four or fewer prepended nonnegative seeds, even with **no wheel constraints on those seeds and no upper size bound**, produces an eventual binary column.

## Why the finite test proves an uncapped lower bound

For a periodic input word w of maximum H that visits a positive value, every integer seed enters [0,H] after finitely many reads: above H, each positive reading decrements it, and [0,H] is forward invariant. Every eventual cycle is thus an orbit of the exact finite map (t mod |w|,x) → (t+1 mod |w|,|x−w_t|). Each such cycle passes phase zero, so trying all H+1 possible states at phase zero **covers** the cycles even when the input had a transient. An eventual cycle's output word must be aligned to phase zero before being passed into the next column. A delay that is a multiple of the whole marked period changes no available next cycle; a rotation of the displayed word generally would. Compress an output only to its true period without rotating it.

The distinct newly reachable phase-aligned words at widths 1,2,3,4 number 4,12,32,80. None is binary, including those that remained 0/3 rather than passing through the warm 1/2 state. The reachable upper bound does not assume that arbitrary eventual cycles can be glued through transients: the literal five seeds are checked directly from time one.

## Replay

```js
function period(w){for(let p=1;p<=w.length;p++)if(w.length%p===0&&w.every((x,i)=>x===w[i%p]))return w.slice(0,p);}
function allChildren(w){
 const H=Math.max(...w),out=new Map();
 for(let s=0;s<=H;s++){let T=new Map(),L=[],x=s;for(let t=0;;t++){let key=t%w.length*(H+1)+x;if(T.has(key)){let a=T.get(key),seq=L.slice(a),j=(w.length-a%w.length)%w.length;seq=period(seq.slice(j).concat(seq.slice(0,j)));if(!out.has(seq.join("")))out.set(seq.join(""),seq);break;}T.set(key,t);L.push(x);x=Math.abs(x-w[t%w.length]);}}
 return [...out.values()];
}
function bfs(w,K,limit=2048){let A=[w],seen=new Set([w.join("")]),sizes=[];
 for(let d=1;d<=K;d++){let B=[];for(let a of A)for(let b of allChildren(a)){if(b.includes(1)&&!b.some(x=>x>1))return[d,b,sizes];if(b.length>limit)throw Error("too long");let k=b.join("");if(!seen.has(k)){seen.add(k);B.push(b);}}sizes.push(B.length);if(!B.length)return[null,seen.size,sizes];A=B;}return[">"+K,seen.size,sizes];}
function clock(w){let seen=new Map(),a=[];while(!seen.has(w.join(""))){seen.set(w.join(""),a.length);a.push(w[0]);w=w.map((x,i)=>Math.abs(x-w[(i+1)%w.length]));}let p=seen.get(w.join(""));return [p,period(a.slice(p))];}

const row0=[36,36,36,33,36,36,33,36,33],prepend=[37,36,35,36,36];
const [trans,drv]=clock(row0);
if(trans!==1||drv.join("")!=="003003033300033030000300333330003030333300330303330330030330333")throw Error("driver");
const ans=bfs(drv,5);
if(ans[0]!==5||String(ans[2])!=="4,12,32,80")throw Error("width");
let pos=71;
const unit=x=>x%3&&x%5&&x%7;
for(const h of row0){if(!unit(pos))throw Error("tail wheel");pos+=h;}
if((pos-71)%105)throw Error("period");
pos=71;for(const h of prepend){pos-=h;if(!unit(pos))throw Error("prefix wheel");}
let x=prepend.map((v,i)=>Math.abs(v-(i?prepend[i-1]:row0[0]))),start=String(x),trace="";
for(const g of drv){trace+=x.at(-1);x=x.map((v,i)=>Math.abs(v-(i?x[i-1]:g)));}
if(String(x)!==start||trace!=="011110011010111011001011011100100101110001101000010011111000101")throw Error("witness");
```

This is a positive half-gap tape on a fixed wheel, not a construction of consecutive primes and not a proof or counterexample to the prime-3 edge. It rules out estimating the required screening depth solely from the eventual hot amplitude 3 and a width-three rule.
