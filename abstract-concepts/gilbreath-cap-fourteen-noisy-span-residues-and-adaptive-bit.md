# A noisy modular span at cap fourteen: exact fixed and selected repairs

Use the [cap-14 pinned transcript](https://github.com/eliottcassidy2000/math/blob/be986d521f41e698034d9e7d8fc8801ad74dbb6f/research/littlewood-gilbreath-pins-remove-cap-fourteen-collisions-all-widths.md) and the [width-seven second-bit readout](https://github.com/eliottcassidy2000/abstract-structures/blob/550a35f2e408dba143d7c4823265e6792eab1ea7/abstract-concepts/gilbreath-width-seven-first-hit-fixed-second-bit-bank.md). Keep the two outer half-gaps, top parities (equivalently the entire parity cone), and all comparison signs including ties reliable. Ordinary gaps are ≤14 with at most two above 8. Replace exact half-span, the sum of the half-gaps, by two residues modulo 3 and 5; the adversary may change one of these two reports. Any added second-bit query is reliable. The target is the first positive depth of a left value above 1 or none. This is a translated local model, not the prime-2 boundary.

## Two residues fail already at width three; three can recover the whole word

The actual consecutive-prime windows at 83 and 991 have half-gaps (3,4,2) and (3,6,2). Their pinned transcripts agree; the first never goes hot and the second goes hot at depth 1. The half-spans are 9 and 11. The report (0 mod 3, 1 mod 5) is one changed coordinate from either. More generally, *no two moduli* can guarantee one-error correction on a collision pair: a two-coordinate received word can mix one coordinate from each candidate.

The complete collision-pair replay with both outer gaps pinned has 71 pairs, of which 29 have distinct first-hit labels. Their absolute half-span differences, even including equal-label pairs, are exactly {2,4,6}. Therefore moduli 5,7,8 give all three disagreements on every collision and correct any one false residue, recovering the entire word. Among triples of distinct pairwise coprime moduli this also minimizes the largest modulus for worst-case first-hit recovery: actual prime pairs realize all three differences; every selected modulus must avoid dividing any of them; below 8 only 5 and 7 avoid that. Without lies the two moduli 3 and 5 also identify the whole word. Here the erased or false report is a residue, not a comparison sign.

## Reliable second bits after the two noisy residues

| Width | Unlike-hit pairs | Minimum fixed fresh bits (admissible model) | Minimum selected after seeing reports (admissible model) |
|---:|---:|---:|---:|
| 3 | 2 | 1 | 1 |
| 4 | 2 | 1 | 1 |
| 5 | 7 | 2 | 1 |
| 6 | 7 | 2 | 1 |
| 7 | 3 | 1 | 1 |
| 8 | 4 | 1 | 1 |
| 9 | 2 | 1 | 1 |
| 10 | 1 | 1 | 1 |
| 11 | 1 | 1 | 1 |

All omitted widths need zero. At widths 5 and 6, *two* fixed fresh bits are necessary even on actual primes, while a single transcript-selected bit always suffices on the admissible model. Zero fresh bits fails on actual primes at both widths. At width seven the fixed bit at (depth 0, column 4), zero-based, already works; the difference-6 witness starts at 78,144,527 and 4,946,003.

For a fixed bank, cover the second-bit difference masks of all unlike-hit pairs: every such pair has some common report within one residue lie, since there are only two channels. At width 5, use (0,3),(1,1); at width 6 use (0,2),(0,3). At other active widths at least one cell already lies in the intersection of all masks. The lower bounds at 5 and 6 use the seven actual-prime pairs at each width, listed below: their difference masks have empty intersection.

For the selected bank, condition on the exact pinned transcript **and** the two reported residues. Each unlike-hit pair can belong only to the buckets within one lie of both words' residue vectors. Intersect the difference masks over each nonempty bucket and take any surviving site. The counts of nonempty buckets through active widths are 4, 4, 14, 17, 9, 11, 7, 2, 2; none has empty intersection. This is selection before reading the new bit, not adaptive rereading, and does not cover errors in that new bit.

## Archive links

* [Quartet coherence ports](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mac_lane_six_functions_quartet_ports_20261208.md) distinguish a shared interface from the values it transports. Here the true pin transcript selects an interface, and the two residues may come from different candidates attached to it.
* [Odd-square prime brackets](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/procgen_numerology_20260923_odd_square_brackets.md) isolate modulus-specific tests from global distribution claims. Here primes 3 and 5 are reporting alphabets rather than prime-generation evidence; changing to 5,7,8 is dictated by the difference set.
* [Tournament precedence gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/recovered_bridges_hamiltonian_precedence_20261208.md) tests compatibility across all local cards, rather than testing each card separately. Here a bit selected after reading the transcript must separate every pair sharing that very same received report.

## Finite replay

The collision frontier comes from the linked all-width recurrence, before applying endpoint pins. Trimming preserves parities and signs, but does not preserve the exact endpoints. The unrestricted admissible pair pool is empty at width 16; for actual primes starting above 17, the local width-16 windows suffice to reconstruct any longer tape. The complete census and mask checks follow.

```js
function audit(C,N=37,K=2){
function key(w){let a=w,t=w.map(x=>x%2).join("")+"/";while(a.length>1){a=a.slice(1).map((x,i)=>x-a[i]);t+=a.map(x=>1+Math.sign(x)).join("");a=a.map(Math.abs);}return t;}
function ok(w){if(w.filter(x=>x>4).length>K)return false;const B=[0];for(const x of w)B.push(B.at(-1)+2*x);
return [3,5,7,11,13,17,19,23,29,31,37,41,43,47,53].filter(p=>p<=B.length).every(p=>new Set(B.map(x=>x%p)).size<p);}
let cur=new Map();for(let a=1;a<=C;a++)for(let b=a+2;b<=C;b+=2)cur.set(a+":"+b,[[a],[b]]);
let counts=[],ex={},pinned=[],both=[];for(let n=1;n<=N&&cur.size;n++){
 let c=Array(8).fill(0),d=Array(8).fill(0);
 for(const [u,v] of cur.values()){
  const pin=+(u[0]===v[0])+2*+(u.at(-1)===v.at(-1))+4*+(u.reduce((s,x,i)=>s+x-v[i],0)===0);
  function hit(w){while(w.length){if(w[0]>1)return w.length;w=w.slice(1).map((x,i)=>Math.abs(x-w[i]));}return 0;}
  // start at positive depth; distance in depth is encoded by remaining length.
  const hu=hit(u.slice(1).map((x,i)=>Math.abs(x-u[i]))),hv=hit(v.slice(1).map((x,i)=>Math.abs(x-v[i])));
  if((pin&3)===3)both.push([n,u,v,hu,hv,u.reduce((s,x,i)=>s+x-v[i],0)]);c[pin]++;if(hu!==hv)d[pin]++;if(pin&4)pinned.push([n,u,v,hu,hv]);
  for(let mask=0;mask<8;mask++)if((mask&pin)===mask){ex[mask]??=[n,u,v,hu,hv];if(hu!==hv)ex[mask+8]??=[n,u,v,hu,hv];}
 }
 counts.push([n,c,d]);const nxt=new Map,cache=new Map;
 function read(x){const s=x.join(",");if(!cache.has(s))cache.set(s,ok(x)?key(x):null);return cache.get(s);}
 for(const [u,v] of cur.values())for(let a=1;a<=C;a++)for(let b=a%2||2;b<=C;b+=2)for(const left of [false,true]){
 const x=left?[a,...u]:[...u,a],y=left?[b,...v]:[...v,b],s=x.join(","),t=y.join(","),id=s<t?s+":"+t:t+":"+s;
 if(nxt.has(id))continue;const k=read(x);if(k!==null&&k===read(y))nxt.set(id,[x,y]);}
 cur=nxt;
 }return {C,K,counts,ex,pinned,both};}


const R=audit(7,20).both,P=R.filter(x=>x[3]!==x[4]);
function cellbits(w){
 const out=[];for(let d=0;w.length;d++){
   for(let j=0;j<w.length;j++)out.push([d+","+j,(w[j]>>1)&1]);
   w=w.slice(1).map((x,i)=>Math.abs(x-w[i]));
 }return out;
}
function mask(u,v){const B=cellbits(v);return cellbits(u).filter(([c,b],i)=>b!==B[i][1]).map(x=>x[0]);}
function inter(M){return M[0].filter(c=>M.every(a=>a.includes(c)));}
function tr(w){let a=w,k=a.map(x=>x%2).join("");while(a.length>1){const s=a.slice(1).map((x,i)=>x-a[i]);k+=s.map(x=>1+Math.sign(x)).join("");a=s.map(Math.abs);}return w[0]+"-"+w.at(-1)+":"+k;}
if(R.length!==71||P.length!==29||R.some(p=>![2,4,6].includes(Math.abs(p[5]))))throw Error("pair census");
for(let n=3;n<=11;n++){
 const words=P.filter(p=>p[0]===n),M=words.map(([,u,v])=>mask(u,v));
 const G=new Map();
 for(const [i,[,u,v,,,,]] of words.entries()){
  const a=u.reduce((s,x)=>s+x,0),b=v.reduce((s,x)=>s+x,0);
  for(let j=0;j<3;j++)for(let k=0;k<5;k++){
   const D=x=>+(x%3!==j)+ +(x%5!==k);if(D(a)>1||D(b)>1)continue;
   const id=tr(u)+":"+j+","+k;if(!G.has(id))G.set(id,[]);G.get(id).push(M[i]);
  }
 }
 if([...G.values()].some(m=>!inter(m).length))throw Error("selected");
 if(n===5||n===6){const b=n===5?["0,3","1,1"]:["0,2","0,3"];
  if(inter(M).length||!M.every(m=>b.some(x=>m.includes(x))))throw Error("fixed");}
 else if(!inter(M).length)throw Error("fixed");
 console.log(n,words.length,G.size,inter(M));
}
const witnesses=[["45126",325673,"45346",474119],["12453",8087,"12673",325691],["32453",5683,"32673",139387],["34333",83417,"36333",214433],["33433",1097,"33633",225977],["33343",5381,"33363",19471],["34353",6323,"36373",426383],["451215",3479873,"453435",4946009],["345126",325667,"345346",18038093],["212453",23053,"212673",11151817],["324533",363523,"326733",760891],["334333",746171,"336333",1336457],["333433",226631,"333633",423091],["343533",2656847,"363733",4453913]];
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
function check(w,p){let x=p;const a=new Set([p]);for(const h of w){x+=2*h;a.add(x);}for(let j=p;j<=x;j++)if(prime(j)!==a.has(j))throw Error("prime packing");}
for(const [u,p,v,q] of witnesses){check([...u].map(Number),p);check([...v].map(Number),q);}
```
