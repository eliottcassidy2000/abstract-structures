# First sixteen-vertex core on the two-rotation 7p rail

**Theorem.** For prime p≤9,960,169, a tournament of height 7p admits an order-seven automorphism moving at least two vertex orbits exactly at
```
2,158,693; 2,163,467; 3,513,421; 3,520,009; 3,550,843; 9,777,541; 9,960,169.
```
The moving strong component is respectively a bare 14-vertex pair for the first five, a 15-vertex core at the sixth, and a **16-vertex core** at the seventh. Outside that component there is only transitive padding. This extends the [first distinguished-core cutoff](https://github.com/eliottcassidy2000/math/commit/0ab314f07a462c2c8aa9494850bb7e990c338c2c) using an exhaustive second-attachment census, not a bound on the order of the tournament being classified.

## Two attachment shapes suffice

Charge a mixed seven-orbit pair U first. If all seams between moving orbits were uniform, the independent rotations would imply 49 divides H. A third moving orbit forces H≥4,698,337·175=822,208,975 by disjoint path-count supermultiplicativity, as in [the mixed-pair proof](https://github.com/eliottcassidy2000/math/commit/25f38e1d05be68980ce2e3ba390482e7ece14672). Thus exactly two orbits move in this window, and U is strong.

If no fixed vertex sees the two halves of U differently, U is a module. A nontrivial strong quotient at its slot contains a directed triangle through the slot. Substituting into that triangle gives 3H(U) plus the ordered two-path cover count; splitting a Hamilton path at any one of its 13 gaps gives an injection, so it costs at least 16H(U). This exceeds 7·9,960,169. Hence the moving component is just U, whose five prime cofactors were already known.

If a fixed x sees the two halves differently, W=U+x is strong. If W is a module, the same triangle argument costs at least 17H(W) if it is properly enlarged within its strong component. This is again over budget. The isolated 15-vertex table gives only the prime 9,777,541 in the window.

Otherwise choose another fixed vertex y not uniform toward W. Up to relabeling and converse, it has one of these two forms:
1. Both x and y distinguish the halves of U. They can have the same sign or opposite signs, and the arc between them is kept in the census.
2. y is uniform toward the halves of U but not toward W. Its contact with x is therefore opposite to its common contact toward U.

Every such S=U+x+y is strong: x has both contact directions to U, and y has both to W. Across all mixed seams the exact minimum H(S) is 93,130,933 for case 1 and 69,345,269 for case 2. By the [positive induced-extension gap](https://github.com/eliottcassidy2000/math/blob/a89fb92bd5dc05b2d1bd8d96ae47a1144d1ee938/05-knowledge/results/session214_chan_pak_combined_proof_20261107/README.md#1-a-constructive-shuffle-closes-the-general-extension-bound), a proper enlargement of S in its strong component has at least (3H(S)+1)/2 paths. Even at the smaller minimum this exceeds the cutoff H=69,721,183. Thus the moving component really is the 16-vertex induced board, not merely bounded by it. Its least prime cofactor is 9,960,169, attained in case 2. No other strong component can have path count >1, since the moving component contributes a nontrivial multiple of seven and H=7p.

## Exact witness and both rails

Encode each interior by bits choosing x versus 7−x for x=1,2,3. The 16-vertex witness has (left,right,cross)=(3,7,63). Vertex x beats the right orbit and loses to the left; y beats both orbits and loses to x. Its exact path count is 69,721,183. An ordinary p-board is the transitive spine with apex bit word
```
110001001111111001011100
```
where 1 means that the apex beats that site. Its height is 9,960,169. The apex word readout below is the same ordinary recurrence as in the linked 9,777,541 result; it is independent of the rotating witness and not a one-arc conversion.

## Replay (JavaScript)

The simultaneous rotation is free on Hamilton words. Exactly one rotation makes vertex 0 the first **visited member of the left orbit**. The subset DP counts those representatives and multiplies by seven; this restriction does not require vertex 0 to start the whole path. To reduce the census, simultaneous scaling, independent origins, swapping the pair, and global converse preserve the two extension families as sets. They leave 62 mixed pairs up to these normalizations. Numeric DP entries are all exact integers: even 16! is below 2^53.

```js
function board(a,b,s,mark=0){const N=mark?15:14,ad=new Uint16Array(N);
for(let i=0;i<7;i++){for(const x of a)ad[i]|=1<<((i+x)%7);for(const x of b)ad[i+7]|=1<<(7+(i+x)%7);
for(let x=0;x<7;x++)if(s>>x&1)ad[i]|=1<<(7+(i+x)%7);else ad[7+(i+x)%7]|=1<<i;
if(mark===1){ad[i]|=1<<14;ad[14]|=1<<(i+7);}
if(mark===2){ad[i+7]|=1<<14;ad[14]|=1<<i;}}
return ad;}
const K=Array.from({length:8},(_,i)=>[1,2,3].map((x,k)=>i>>k&1?x:7-x));
const canon=s=>Array.from({length:7},(_,j)=>((s<<j)|(s>>(7-j)))&127).every(x=>x>=s);
const mod=x=>(x%7+7)%7;
const sk=L=>L.reduce((z,c)=>c<=3?z|(1<<(c-1)):z,0);
const ca=s=>{let best=s;for(let j=1;j<7;j++)best=Math.min(best,((s<<j)|(s>>(7-j)))&127);return best;};
function key(a,b,s){let min=Infinity;for(let sw=0;sw<2;sw++)for(let rev=0;rev<2;rev++)for(let k=1;k<7;k++){
 let A=sk(K[sw?b:a].map(x=>mod(x*k*(rev?-1:1)))), B=sk(K[sw?a:b].map(x=>mod(x*k*(rev?-1:1))));
 let t=0;for(let i=0;i<7;i++)if((s>>i&1)^sw^rev)t|=1<<mod(i*k*(sw?-1:1));t=ca(t);min=Math.min(min,128*(8*A+B)+t);
 }return min;}
const cache=Array.from({length:17},(_,n)=>n>=14?new Float64Array((1<<n)*n):null);
function H(ad){const N=ad.length,S=1<<N,d=cache[N];d.fill(0);for(let j=0;j<N;j++)if(j===0||j>=7)d[(1<<j)*N+j]=1;
 for(let m=1;m<S;m++){let active=m&127;if(active&&!(active&1))continue;
 let z=m;while(z){let e=z&-z;z^=e;let j=31-Math.clz32(e),v=d[m*N+j];if(!v)continue;let k=ad[j]&~m;if(!active)k&=~126;while(k){let x=k&-k;k^=x;d[(m|x)*N+31-Math.clz32(x)]+=v;}}}
 let h=0;for(let j=0;j<N;j++)h+=d[(S-1)*N+j];return 7*h;
}
function extend(U,c,d=-1,w=0){const cells=d<0?[c]:[c,d],A=new Uint16Array(14+cells.length);A.set(U);
 for(let j=0;j<cells.length;j++)for(let i=0;i<14;i++){if((cells[j]>>(+(i>=7)))&1)A[14+j]|=1<<i;else A[i]|=1<<(14+j);}
 if(d>=0)(w?A[14]|=1<<15:A[15]|=1<<14);
 return A;
}
const isPrime=p=>{if(!Number.isInteger(p)||p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;};
let reps=new Map();for(const a of [0,3])for(let b=0;b<8;b++)for(let s=1;s<127;s++)if(canon(s))reps.set(key(a,b,s),[a,b,s]);
const cases=[[[1,1,0],[2,2,0],[1,2,0],[1,2,1]],[[1,0,0],[2,0,0],[1,3,1],[2,3,1]]];
let floors=[Infinity,Infinity],top=9960169,Bare=new Set(),Fifteen=new Set(),Sixteen=new Set();
for(const [a,b,s] of reps.values()){
 const U=board(K[a],K[b],s);
 const hu=H(U)/7;if(hu<=top&&isPrime(hu))Bare.add(hu);
 for(const c of [1,2]){const q=H(extend(U,c))/7;if(q<=top&&isPrime(q))Fifteen.add(q);}
 for(let k=0;k<2;k++)for(const [c,d,w] of cases[k]){
  const h=H(extend(U,c,d,w));floors[k]=Math.min(floors[k],h);
  if(h/7<=top&&isPrime(h/7))Sixteen.add(h/7);
 }
}
function apex(w){let h=+w[0],b=h;for(let i=1;i<w.length;i++){h+=w[i]==="0"?b:+(w[i-1]==="0");b=2*b+ +w[i];}return h+ +(w.at(-1)==="0");}
if(reps.size!==62 || floors.join()!=="93130933,69345269" ||
 [...Bare].sort((a,b)=>a-b).join()!=="2158693,2163467,3513421,3520009,3550843" || [...Fifteen].join()!=="9777541" ||
 [...Sixteen].join()!=="9960169" || apex("110001001111111001011100")!==9960169)throw Error("census");
```

The unrestricted prime and sevenfold Chan–Pak rails are still open.
