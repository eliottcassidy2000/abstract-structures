# Wall-free Gilbreath: the first 15 off-wall rows plus ten deep colors

On the first 8,192 consecutive prime half-gaps starting at 3, retain the positive source cap 36 and source classes modulo 8. With the six-cut eleven-predicate wheel, **16,850 off-wall residue reads in rows 1–15 and exactly ten deeper residue reads** suffice to certify all 8,191 later wall entries and the binary row at depth 64. There are no positive-depth wall reads, exact gap reads, or additional prime anchors. Each residue read is a class mod 8, not necessarily a single bit. This count excludes the supplied 8,192 source classes and the eleven admissibility predicates.

Starting point: the [six-cut proof](https://github.com/eliottcassidy2000/math/blob/ccb6ec87c75abe24ab5d71703f91728d77736ac6/research/heraclitus-gilbreath-wall-free-six-wheel-cuts-sharp.md), the [eleven-predicate bank](https://github.com/eliottcassidy2000/math/blob/dbb9be813590dcbca95bb7aa04cba48ae1d3aaf1/research/gilbreath-wall-free-eleven-individual-wheel-predicates.md), and the atlas [shared cones](https://github.com/eliottcassidy2000/abstract-structures/blob/7744bb05b7262a86673c2a3aef7eb6aa27614569/abstract-concepts/gilbreath-wall-free-deeper-exact-triangle-patches.md). Unlike independent cone supports, this scan retains whole right diagonals. Unlike the [215 depth-charge result](https://github.com/eliottcassidy2000/math/blob/4dfe449a6886ec70a3bf5b045d52752cbc794499/research/euler-gilbreath-wall-depth-215-exact-full-menu.md), this prices measured mod-8 residues, not cone-depth upgrades from individually supplied bounds.

## Exact read rule

At append n, a state consists of its right diagonal through depth 64, reconstructed mark until the last wheel cut, and a flag that records whether any earlier wall exceeded 1. Take all positive choices for the added half-gap in its supplied class, forming new right diagonals with literal absolute differences. At depth j the entry is at left coordinate n−1−j. The wheel tests exclude only impossible reconstructed marks; a testing prime itself is allowed. Keep the flag on merges, so a clean and a bad history do not collapse.

Among eligible off-wall sites of depth at most 15, choose the coordinate with the largest number of ordered pairs it separates among the remaining states, breaking ties by lowest depth. Stop when the shallow colors are constant among survivors. Thus the shallow survivors are exactly those consistent with all shallow answers, without reading them all. After append 65, request a deeper color only when an active state has row-64 value above 1, and choose the site separating the most ordered pairs whose first state is such a violator. The scores use candidate states, not unread answers. Ten appends require one such color each. They are (append,depth): (486,64), (984,47), (1105,42), (1254,50), (1967,58), (4259,60), (4421,54), (4434,46), (6061,59), (6209,53). An independent fixed-address replay using *all* shallow colors and these same ten sites finds the same ten threat appends and a clean binary row, so the query selection heuristic is not essential to verify sufficiency.

At append 65 no bad-wall flag survives. A whole binary row stays binary, and its subsequent folds are the mod-two Pascal cellular automaton (Rule 90 in centered coordinates). The leading prime-triangle entry is always 1 from the first difference onward if the successive left half-gap folds are in {0,1}: the update is `L(t+1)=|L(t)-2h(t)|`. This is a finite certificate conditional on measured residues and the cap. It does not show ten is globally optimal, give an infinite prime-gap cap, or settle Gilbreath.

## Three cross-archive tests

- [April directed flag complexes](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md): the unique transitive order on a flag face is a clean local simplex analogue, independently of the archive's broader path-homology claim. A proposed local cone replacement should exhibit a compatible whole diagonal, not just attainable face projections.
- [July exact discrepancy peeling](https://github.com/eliottcassidy2000/math/blob/7e0c33f9c8d425fb7a62a2f2ef05eb372e43edce/05-knowledge/results/lrc14_close_loose_residual_klein_S305.out): the archived thin residual passes the exact peel despite failure of the crude envelope. Analogously retain an exact count of surviving row-64 violators rather than reading every deep site on the basis of an interval alone.
- [October aliquot inverse factor pairs](https://github.com/eliottcassidy2000/math/blob/6192c0df22ad13989070f4c6e8d3eb0ad7000a3f/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/ANCHOR_CHARACTERIZATION.md): its inverse classification uses the factor pair *and* ordering/primality of both recovered arguments. For folds, a compatible scalar inverse value is likewise insufficient: synchronize the entire right diagonal and preserve the historical wall flag before merging.

## Standalone JavaScript replay

The sieve and true diagonal supply the test answers only, separate from the selection scores.

```js
function replay(N=8192,R=64,cut=[[1,[3]],[2,[3,5]],[3,[3]],[4,[3,7]],[5,[3,7]],[8,[3,5,7]]],lim=64){
const p=[],c=new Uint8Array(90000);for(let v=2;p.length<N+2;v++)if(!c[v]){p.push(v);for(let j=v*v;j<c.length;j+=v)c[j]=1;}
const bank=new Map(cut),last=Math.max(0,...bank.keys());let live=[{d:[],p:3,bad:false}],a=[],q=0,qearly=0,qLateDepth=0,ml=0,b64=0,byDepth=Array(R+1).fill(0),addresses=[];
function dstep(d,u){const e=[u];for(let j=0;j<Math.min(d.length,R);j++)e.push(Math.abs(e[j]-d[j]));return e;}
for(let n=1;n<=N;n++){
 const u0=(p[n+1]-p[n])/2;a=dstep(a,u0);const all=new Map();
 const off=Math.min(n-2,R,lim);
 for(const s of live)for(let u=u0%8||8;u<=36;u+=8){
  const pp=s.p+2*u;if(bank.has(n)&&bank.get(n).some(k=>pp!==k&&pp%k===0))continue;
  const d=dstep(s.d,u);const prime=n>=last?0:pp;
  const bad=s.bad||(n<=R+1&&d.at(-1)>1); const key=String.fromCharCode(...d)+'|'+prime+'|'+Number(bad);if(all.has(key))continue;
  all.set(key,{d,p:prime,bad});
 }
 
 live=[...all.values()];
 function select(lo,hi,target){
  let jbest=0,score=0;
  for(let j=lo;j<=hi;j++){
   let A=[0,0,0,0,0,0,0,0],B=A.slice(),nb=0;
   for(const x of live){const v=x.d[j]&7;A[v]++;if(target(x)){B[v]++;nb++;}}
   let s=0;for(let r=0;r<8;r++)s+=B[r]*(live.length-A[r]);
   if(s>score){score=s;jbest=j;}
  }
  return jbest;
 }
 for(let j;(j=select(1,off,()=>true));){const v=a[j]&7;live=live.filter(x=>(x.d[j]&7)===v);q++;byDepth[j]++;if(n<=65)qearly++;}
 if(n===65&&live.some(x=>x.bad))throw Error('wall');
 if(n>R+1)while(live.some(x=>x.d[R]>1)){
   const j=select(lim+1,R,x=>x.d[R]>1);
   if(!j)throw Error('deep reset');
   const v=a[j]&7;live=live.filter(x=>(x.d[j]&7)===v);q++;qLateDepth++;byDepth[j]++;addresses.push([n,j]);
 }
 if(!live.some(s=>s.d.every((x,i)=>x===a[i])))throw Error('lost data');
 ml=Math.max(ml,live.length);
 for(const {d} of live){if(n>R+1)b64=Math.max(b64,d[R]);}
}
return {q,qearly,qLateDepth,ml,b64,byDepth,addresses,bad:live.filter(x=>x.bad).length,end:p.at(-1)};
}
const r=replay();
if(r.q!==16860 || r.qLateDepth!==10 || r.b64!==1 || r.bad!==0 ||
   r.end!==84053 || r.addresses.map(x=>x.join(':')).join()!== 
   "486:64,984:47,1105:42,1254:50,1967:58,4259:60,4421:54,4434:46,6061:59,6209:53") throw Error(JSON.stringify(r));
console.log(r);
```
