# Seven raw taps reduce the transported affine output rank from four to three

Use the [17 same-predecessor conflicts](https://github.com/eliottcassidy2000/math/blob/12e7ec8555024faab4d9c071f1378403c1b85485/research/gilbreath_cap14_transported_hazard_erasure_checksum_20261214.md) in the seven-cell 58-label chart. A single raw tap is deleted, the received word is compacted, and neither side is given the erased index. At the six-tap raw optimum [four affine outputs are required](https://github.com/eliottcassidy2000/math/blob/1d2293b9802f59a51954b3ca002eb3594947bf1f/research/gilbreath_cap14_transported_checksums_degree_and_affine_output_rank_20261214.md). At **seven** raw taps the optimum is **three** affine outputs. There are 7,602 seven-tap banks whose raw compacted outputs separate all conflicts (35 with minimum rank 3, 3,603 with minimum rank 4, and 3,964 with minimum rank 5).

A witness is (3,4,7,87,93,165,166). Number the six surviving positions from 0 at the left to 5 on the right. Send

    y_3, y_1 XOR y_5, y_0 XOR y_4.

In integer-mask coordinates, with the rightmost bit least significant, the row masks are (4,17,34) and the kernel has basis (8,17,34). The equality of two mask lists up to the 4/8 exchange should not erase the distinction between outputs and their kernel. In particular the two two-position checks are two marked duads; their rank cost is independent of the raw seven-tap count.

## Exhaustive lower bound

Any feasible tap bank contains (3,4,165,166) because of the native pairs differing only on each of the two endpoint duads. Enumerate three other distinct sites. A pair that would agree after deleting a single differing bit cannot be repaired, so first require Hamming distance at least two on each native pair. For the remaining banks mark every XOR difference of any of the two endpoints' compacted deletion words. A zero difference rules out even transmitting the complete received word. Otherwise a rank-r linear encoder exists precisely when its (6−r)-dimensional kernel avoids those marked differences.

To enumerate candidate kernels, adjoin an unmarked vector not yet in the span, and keep it only if adding its entire coset of the current span hits no marked difference. Any valid subspace has an ordered basis, so requiring increasing basis vector numbers loses no candidate. A rank-one encoder is already impossible on this target at any tap count by the repeated-column obstruction. This certifies the rank-2 lower bound and the complete rank histogram at seven.

Form E from family.wheelplus in the [published transport replay](https://github.com/eliottcassidy2000/math/blob/b697fa1def7d86335270c4a586bad043c569d387/research/replay_gilbreath_cap14_transport_erasure_checksum_20261214.js):
```js
const E=family.wheelplus.map(({a,b})=>[a,b].map(i=>G[i].flatMap(x=>[x&1,x>>1&1,x>>2&1])));
function rankSearch(E){
const F=[3,4,165,166],N=171,A=Array.from({length:N},(_,i)=>i).filter(i=>!F.includes(i)),H=E.map(([x,y])=>x.map((a,i)=>a^y[i])).map(d=>({d,n:F.reduce((s,j)=>s+d[j],0)})).filter(q=>q.n<2);
const Q=[], counts={}, examples={};
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
function kernel(mask,w,dim){
 const left=[];
 for(let x=1;x<1<<w;x++)if(!mask[x])left.push(x);
 function start(S,lo,basis){
  if(basis.length===dim)return basis;
  for(let z=lo;z<left.length;z++){let x=left[z];if(S.includes(x))continue;const v=S.map(y=>y^x);if(v.some(y=>mask[y]))continue;
   let out=start([...S,...v],z+1,[...basis,x]);if(out)return out;
  }
  return null;
 }
 return start([0],0,[]);
}
function test(T){
 let w=T.length-1,N=1<<w,ban=new Uint8Array(N);
 function del(x){let z=T.reduce((s,i)=>2*s+x[i],0);return [...new Set(T.map((_,j)=>{let m=(1<<j)-1;return ((z>>(j+1))<<j)|(z&m)}))];}
 for(const [a,b] of E){for(const x of del(a))for(const y of del(b)){if(x===y)return;ban[x^y]=1;}}
 let r=2,V;
 for(;r<w;r++){V=kernel(ban,w,w-r);if(V)break;}
 counts[r]=(counts[r]??0)+1;examples[r]??={T,V};
}
function go(lo,n){
 if(!n){for(let q of H){let s=q.n;for(let j of Q)s+=q.d[j];if(s<2)return;}test([...F,...Q].sort((a,b)=>a-b));return;}
 for(let i=lo;i+n<=A.length;i++){Q.push(A[i]);go(i+1,n-1);Q.pop();}
}
go(0,3);
return {counts,examples};
}
const out=rankSearch(E);
if(JSON.stringify(out.counts)!=='{"3":35,"4":3603,"5":3964}')throw Error('rank census');
console.log(out);
```

This is one-predecessor transport in a finite bank, not an unbounded-history or prime-wall certificate.
