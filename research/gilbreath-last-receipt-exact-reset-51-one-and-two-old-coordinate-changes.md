# The last Gilbreath receipt has a sharp reset at 51 in the two-edit model

At the actual prime anchor 1,965,289, keep the whole ordered parity edge and all last-height crossings, then apply the actual subsequent prime half-gaps. The [full lift-box reset is between 51 and 59](https://github.com/eliottcassidy2000/abstract-structures/blob/0a9339b4da23a6ffd5e5ea8cfbc8fd62621cf49f/research/gilbreath-last-prime-receipt-six-strips-reset-by-59.md). The [published lower witness](https://github.com/eliottcassidy2000/abstract-structures/blob/ec0946721bea39845883f54c202deaaf7fd54f5e/abstract-concepts/gilbreath-last-receipt-witness-exact-next-gap-reset-spectrum.md) changes many old heights. A single old height already achieves the same lower bound: replace the height 20 at depth 13 by 0 and leave all other heights alone. The height 20 at depth 15 preserves every last-height crossing affected by the change. At append 50 the surviving differences are at depths 65, 67, 69, 71, each 0 on the true edge and 2 on the modified edge. This is a different profile from the earlier witness, though it has the same set of resetting next half-gaps, namely the positive odd gaps at most 69. The actual next half-gap 3 resets it.

This is sharp for single edits. **All 353 allowed one-coordinate changes** synchronize with the genuine edge by append 51. Only the depth-13 change to zero survives append 46; the next latest is the depth-12 change from 1 to 19, which survives append 45 and dies at 46. Thus any bank of fixed named old heights that hopes to certify common reset by append 50 must include depth 13. For a claim by append 45 it must include both depths 12 and 13. Those are necessity statements, not sufficiency for the entire lift box.

Every one of the **60,971** lifts changing exactly two distinct old coordinates also resets by 51; 271 first reset exactly at 51. For example changing depth 0 from 6 to 4 and depth 13 from 20 to 0 still changes depth 71 at append 50. Thus a stronger lower witness for the full box must change **at least three** old coordinates at once. The unrestricted bracket remains [51,59].

## A one-step test for an arbitrary family, by coordinate marginals alone

There is an exact simplification for a whole family of old edges, even if their coordinates are correlated. Pick a true reference edge a from the family and compute its new carry c_j for the proposed common incoming gap. Every edge in the family gives the same whole new edge **iff** its old height at every address j belongs to {a_j, 2c_j−a_j}. Necessity follows from equality of two distances from c_j. For sufficiency use induction from the shared incoming gap: previous carry equality makes the set of two allowed values at the next address exact. Equivalently, exact one-cell marginals of the *already advanced family* suffice to decide its final one-step reset. Three possible heights at any one address rule out every possible single common reset gap, and a two-value marginal forces the midpoint at that address. This does **not** justify advancing that family by independent one-cell transfer: its marginal domains must already be exact, or must be sound outer bounds if used only to certify a reset.

For the single depth-13 witness, the first discrepancy at 65 forces carry one. The four midpoint demands then either all pass or all fail, because the later carry is determined once that first midpoint is reached. The old reference prefix through depth 64 has sum 68, and its terminal inverse at carry one gives the odd progression through 69. The same exact middle route can certify a reset for a whole family only after bounding all its marginal possibilities, not just the known pair.

In the replay all alternatives keep the original prime clock. They are alternate integer lifts, **not** other consecutive-prime histories. The [audited last nonbinary depth](https://github.com/eliottcassidy2000/math/blob/5a1dd82248641590d03cfe46eac4f2a4b3884c95/research/hardy-gilbreath-two-register-handoff-21-prime-receipts.md) of the genuine old edge is 77. The altered heights are all in that prefix. Every traced boundary carry is binary and has the same parity, so the untracked tail does not hide any differences.

## Reproducible exhaustive check

```js
const W=192,K=51,N=1967000,S=new Uint8Array(N+1),p=[];
for(let j=2;j<=N;j++)if(!S[j]){
 if(j>2)p.push(j);
 if(j*j<=N)for(let k=j*j;k<=N;k+=j)S[k]=1;
}
const t=p.indexOf(1965289), old=new Uint8Array(80), b=new Uint8Array(80);
for(let i=1;i<=t;i++){
 b[0]=(p[i]-p[i-1])/2;
 for(let j=1;j<Math.min(i,80);j++)b[j]=Math.abs(b[j-1]-old[j-1]);
 old.set(b);
}
const P=256,y=Uint8Array.from({length:P},(_,j)=>((p[t-j]-p[t-j-1])/2)&1);
for(let bit=1;bit<P;bit*=2)for(let j=0;j<P;j++)if(j&bit)y[j]^=y[j^bit];
if(old.some((v,j)=>(v&1)!==y[j]))throw Error("parity");
y.set(old);const A=y.slice(0,W),L=Array(64).fill(-1),V=[];
A.forEach((v,j)=>{for(let h=2;h<=v;h++)L[h]=j;});
if(L[2]!==77||A[13]!==20||A[12]!==1)throw Error("old edge");
for(let j=0;j<=L[2];j++)for(let v=A[j]%2;v<=20;v+=2){
 if(v!==A[j]&&L.every((d,h)=>h<2||((d!==j||v>=h)&&(j<=d||v<h))))V.push([j,v]);
}
const G=p.slice(t+1,t+K+1).map((x,j)=>(x-p[t+j])/2),T=[];
const step=(a,b,g)=>{
 b[0]=g;for(let j=1;j<W;j++)b[j]=Math.abs(b[j-1]-a[j-1]);
};
let a=A;for(const g of G){const b=new Uint8Array(W);step(a,b,g);T.push(b);a=b;}
const X=new Uint8Array(W),Y=new Uint8Array(W);
function reset(changes){
 X.set(A);for(const [j,v] of changes)X[j]=v;
 let a=X,b=Y;
 for(let k=0;k<K;k++){
  step(a,b,G[k]);
  if(b[W-1]>1||T[k][W-1]>1||b[W-1]!==T[k][W-1])throw Error("boundary");
  if(b.every((v,j)=>v===T[k][j]))return k+1;
  [a,b]=[b,a];
 }
 return Infinity;
}
let n=0,n51=0,u51=[];
for(let i=0;i<V.length;i++){
 const x=V[i],r=reset([x]);if(r>51)throw Error("single");
 if(r===51)u51.push(x);
 for(let j=i+1;j<V.length;j++)if(x[0]!==V[j][0]){
  const r=reset([x,V[j]]);if(r>51)throw Error("double");
  n++;if(r===51)n51++;
 }
}
if(V.length!==353||u51.join()!=="13,0"||n!==60971||n51!==271)throw Error("census");
console.log("single:",V.length,"double:",n,"double reset exactly at 51:",n51);

```
