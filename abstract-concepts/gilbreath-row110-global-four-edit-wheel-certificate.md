# A four-edit wheel certificate for the entire Gilbreath seed

Fix the actual 262,144 half-gap prefix from prime 3 to 3,681,151. In the standard coarse observation, 1 and 2 are exact and the four-wide bands from [3,6] upward are read with parity, so every permitted edit changes a half-gap by exactly ±2. Require the same first and last prime, and require every reconstructed prime position to pass the usual wheel through 47 plus the four tests at 67, 71, 761 and 1223. **Every completion differing in at most four raw sites has the same entire row 110, the same bound of 1 on the earlier leading entries, and a binary row 112.** The Hamming distance promise is essential. This does not certify the full coarse box.

[Littlewood’s radius-12 census](https://github.com/eliottcassidy2000/math/blob/1113490a12a820967831387a987139f1cbcaaf37/research/littlewood-gilbreath-row110-coarse-endpoint-wheel-four-obstructions.md) found four obstructing two-site edits and the optimal extra panel. Removing the radius and prefix restrictions does not introduce any new surviving two-site completion, even using only the wheel through 47: all 13,943 options were already in the restricted census. Thus the same four tests are necessary and sufficient for up to two edits, and necessary for up to four. Odd numbers of edits cannot preserve the endpoint. At radius 24, the old wheel alone has six bad four-edits among 15,822 survivors. For example the balanced edits at 149678,149680 and at 149685,149687 jointly take row-110 cell 149577 from 0 to 4.

## Why the four-edit scan is global

After an edited half-gap is accumulated, its contribution to each reconstructed prime is ±4. Track the cumulative offset in units of four. A fixed nonzero offset of ±4 or ±8 cannot continue through more than six consecutive actual prime positions while passing the enlarged panel (run maxima for −8, −4, +4, +8 are 5, 5, 5, 6 on this prefix). Check every newly reconstructed position, not just edited positions.

With four edits of total offset zero, either there is one primitive excursion through three nonzero stretches, or there are two balanced excursions with two edits each. The first has span at most 18. Each of the two smaller excursions has span at most six. If the middle gap between them exceeds 110, no depth-110 dependency cone meets both, so their already verified two-edit certificates compose with no transfer assumption. Otherwise the total span is at most 122. The replay actually scans through span 134, including all 84,127 surviving four-edit options in that range. None changes the exact seed or breaks the earlier leading bound. Row 112 is then computed directly from the common row 110.

The five-state displacement graph describes the arithmetic constraint; the difference cone is a separate nonlinear test. The graph path alone does not calculate the folded row. This proof is finite and not an infinite-renewal claim.

## Archive handholds

- [Mosaic block refinement](https://github.com/eliottcassidy2000/math/blob/f707378e44b8ac0fc951459abba8537752978188/04-computation/tic/mosaic_v4.py): run the coarse whole-object test first and refine only the mixed regions, as the wheel scan does before calling the fold.
- [Dehn scissors invariants](https://github.com/eliottcassidy2000/math/blob/079b06f882fa11ba62886231066e09351665cefd/04-computation/hilbert3_dehn_alternating.py): equal area or volume is not a complete invariant; a balanced endpoint likewise is necessary but insufficient.
- [Tournament edge contraction](https://github.com/eliottcassidy2000/math/blob/956c5ae844bde86d3deaab9bed1bea4ef0e55635/03-artifacts/drafts/ocf-contraction-approach.md): shared path contributions cancel; mark the incident edges where the two contracted digraphs actually differ. The fold replay likewise tracks only active discrepancies.

## Replay

The two-edit scan uses Littlewood's verifier with no distance bound, scans from raw index zero, and clamps the left boundary. Its equal count to the restricted scan certifies that there are no two-edits surviving the original wheel that touch the first 111 half-gap sites. The four-edit verifier is standalone below.

```js
const N=262144,D=110,S=new Uint8Array(4000000),P=[];for(let i=2;i<S.length&&P.length<N+2;i++)if(!S[i]){P.push(i);for(let k=i*i;k<S.length;k+=i)S[k]=1;}
const G=Int16Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2), A=[G];
for(let t=1;t<=D;t++){const q=A.at(-1),r=new Int16Array(q.length-1);for(let i=0;i<r.length;i++)r[i]=Math.abs(q[i+1]-q[i]);A.push(r);}

const wheel=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,67,71,761,1223], M=134,W=D+M+2;
const changes=Int8Array.from(G,g=>g<3?0:((Math.floor((g-3)/2)&1)?-1:1));
const allowed=Array.from({length:5},(_,i)=>Uint8Array.from(P,p=>+!wheel.some(q=>p+4*(i-2)!==q&&(p+4*(i-2))%q===0)));
const X=new Int16Array(W),Y=new Int16Array(W);
const runs=allowed.map((v,i)=>{if(i===2)return 0;let m=0,k=0;for(const z of v){k=z?k+1:0;m=Math.max(m,k);}return m;});if(Math.max(3*Math.max(...runs),D+2*Math.max(...runs))>M)throw Error(JSON.stringify(runs));let walls=0,all=0,num=0,bad=0,gapMax=0;const rec=[], js=[];
function replay(inside){
 const j=js[0],k=js[3];let wall=false;gapMax=Math.max(gapMax,k-j);
 let l=j,r=k,a=X,b=Y; a.set(G.subarray(j,k+1)); for(const z of js)a[z-j]+=2*changes[z];
 for(let t=1;t<=D;t++){const p=A[t-1],q=A[t],lo=Math.max(0,l-1),hi=Math.min(q.length-1,r);let s=hi+1,h=lo-1;
 for(let i=lo;i<=hi;i++){const x=i<l?p[i]:a[i-l],y=i+1>r?p[i+1]:a[i+1-l]; const op=Math.abs(x-y);b[i-lo]=op;if(op!==q[i]){if(s>hi)s=i;h=i;}}
 if(lo===0&&b[0]>1)wall=true;if(h<s){walls+=+wall;return;}b.copyWithin(0,s-lo,h-lo+1);l=s;r=h;[a,b]=[b,a];}
 walls+=+wall;num++;const t=A[D];let first=null;for(let i=l;i<=r;i++)if(a[i-l]>(i&1?1:2)){first=[i,t[i],a[i-l]];bad++;break;}
 rec.push({js:[...js],first,inside});
}
function go(k,left,bal,lim,inside){
 if(k>lim||k+left-1>lim)return;
 const d=changes[k];
 if(d&&Math.abs(bal+d)<=left-1&&allowed[2+bal+d][k+2]){
   js.push(k);
   if(left===1){all++;replay(inside);}
   else go(k+1,left-1,bal+d,lim,inside||Math.abs(bal+d)===2);
   js.pop();
 }
 if(allowed[2+bal][k+2])go(k+1,left,bal,lim,inside);
}
for(let j=0;j<N;j++){const d=changes[j];if(d&&allowed[2+d][j+2]){js.push(j);go(j+1,3,d,Math.min(N-1,j+M),false);js.pop();}}
console.log({all,num,bad,gapMax,walls,runs,counts:rec.reduce((a,r)=>(a[+r.inside]++,a),[0,0]),few:rec.slice(0,8)});

```

The common reference row 112 is binary by the [independent packed replay](https://github.com/eliottcassidy2000/abstract-structures/blob/9d7e64c894b8c1ec22b853814ea432eeea75b122/abstract-concepts/gilbreath-row110-joint-patches-and-fast-fill.md).
