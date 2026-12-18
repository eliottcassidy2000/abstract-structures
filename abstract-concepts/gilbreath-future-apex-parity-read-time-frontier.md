# Future-apex reads: exact waiting versus number of reads after two product checks

The two exact mandatory products on a binary mask of width w use factors 4i+2 and 4i+4 for its occupied sites i. Retain those products, the first and last three **parity** bits, and the parity of the old apex. Fix any sequence of appended parities and make it common to all candidates. How many **named future apex parities**, and how much waiting, suffice to recover the old mask?

At width **52** the exact tradeoff is:
- Before append **18**, even all available apex parities together cannot recover it.
- Appends **2, 4, 5, 6, 18** suffice. Five reads are optimal at every deadline from 18 through 50.
- Appends **1, 3, 4, 51** suffice. No four-read schedule finishes earlier, and no three-read schedule works even with unlimited waiting.

These are fixed schedules independent of the observed products. The worst-case pair determines the bound, not a particular prime window. It is a parity reconstruction result, not a way to recover unsigned prime gaps, to decide a receipt from old products alone, or to predict the missing prime arithmetic.

## Why the future is a finite exact bank

Subtract the two occupation masks in integers, giving a signed ternary trade z. The two product equalities are exactly the homogeneous prime-valuation equations for z. A nonzero signed solution is always realized by the positive and negative supports themselves (with arbitrary common sites added). The named collars mean the first three and the last three coordinates of z vanish. Let D be its remaining nonzero support, ignoring the signs. Over F₂ the parity of an absolute difference is addition. The parity disagreement after h appends (including h=0) is therefore
```
F_D(w+h-1) = XOR over i in D of binom(w+h-1,i) mod 2.
```
The same appended parities cancel exactly; there is no claim that their magnitudes cancel. Only D with F_D(w−1)=0 survive the known old apex parity. The address test is Lucas's submask rule. Each nonempty D gives a sequence of exact period the smallest power of two strictly greater than max D: toggling the top relevant bit changes the sequence by the Pascal transform of the nonzero top half of the coefficients. The binary finite Pascal matrix is unit triangular, so that change is nonzero. At width 52 it is enough to look at the first 64 appends; all subsequent read types repeat.

This makes a fixed query bank a set cover of the surviving trades. At width 52 there are 93 surviving signed trades up to exchange of sign, before deduplicating their supports. The trade
```
{5,10,14,17,25,34,45}  vs  {6,8,11,22,24,38,43}
```
first separates at append 18, independently of which common bits are appended. Both supports have the same old apex *parity*, not necessarily a prescribed exact unsigned height. The tight lower counts use all 93 trades and all permissible named times, not only this slow witness.

| Width | Earliest contiguous deadline for unique recovery | Minimum reads with no deadline | First deadline attaining that minimum |
|---:|---:|---:|---:|
|35|5|2|5|
|39|4|2|13|
|44|6|2|8|
|48|5|3|7|
|50|6|4|6|
|51|6|4|24|
|52|18|4|51|
|53|17|5|21|

For widths through 34, no trade with equal old apex parity can force an opposite first-append parity, even without fixing either collar. Width 35 is the first phase that allows this, with seven signed trades without the collar test and two after the collar test. This is a restriction on opposite parity, not on an unsigned difference of two.

The [actual consecutive-prime width-35 collision](https://github.com/eliottcassidy2000/math/blob/042d9280df59d0c9051ce357d94b556a0ad77cd7/research/gilbreath-actual-prime-parity-product-and-exit-collision.md) realizes one of these two trades. Its actual next gaps differ but have equal parity, as allowed by the formula. [The universal append clock for that pair](https://github.com/eliottcassidy2000/abstract-structures/blob/ccc255398a295d1f72217879aaced095ded468d1/abstract-concepts/gilbreath-parity-product-collision-universal-append-clock.md) describes one row of the set cover. [The exact reset across 190,819 original-wall steps](https://github.com/eliottcassidy2000/abstract-structures/blob/c0b1f241671394686fa442d716c480fa1cf37d24/research/gilbreath-exact-incoming-height-reset-190819-prime-appends.md) keeps the old edge fixed while varying the new integer gap; the ambiguity addressed here instead varies the old mask.

## Integer replay of the sharp width-52 statement

A valuation column bigger than the sum of the rest of its row must be zero in any ternary solution. After stripping such sites, reduce the valuation matrix mod 1009 and enumerate ternary values of its free coordinates. Each row's total absolute contribution is at most 52 log₂(208), less than 1009, so the surviving modular solutions are exactly the integer ones. The set-cover check enumerates increasing time choices and only needs three negative tests: fewer than four even with 64 times, four by 50, and any number by 17.

```js
function core(M,a,b,exc={}){
 const ps=[];for(let v=2;v<=4*M;v++)if(!ps.some(p=>v%p===0))ps.push(v);
 const rows=[a,b].flatMap(r=>ps.map(p=>Array.from({length:M},(_,i)=>{let y=exc[r]?.includes(i)?1:4*i+r,v=0;while(y%p===0){v++;y/=p;}return v;})));
 const active=new Set(Array.from({length:M},(_,i)=>i));let change=true;
 while(change){change=false;
  for(const R of rows){let sum=0;for(const j of active)sum+=R[j];
   for(const j of active)if(2*R[j]>sum){active.delete(j);change=true;break;}
  }
 }
 const I=[...active];return {I,rows:rows.map(r=>I.map(i=>r[i])).filter(r=>r.some(Boolean))};
}
function exact(M,a,b,exc={}){
 const {I,rows}=core(M,a,b,exc);if(!I.length)return null;
 const p=1009,n=I.length,P=[];
 const mod=v=>(v%p+p)%p, inv=Array(p).fill(1);
 for(let i=2;i<p;i++)inv[i]=mod(-Math.floor(p/i)*inv[p%i]);
 for(let c=0;c<n;c++){
  const r=rows.findIndex((R,i)=>i>=P.length&&R[c]);if(r<0)continue;
  const k=P.length;[rows[k],rows[r]]=[rows[r],rows[k]];
  const T=rows[k],z=inv[T[c]];for(let j=c;j<n;j++)T[j]=mod(T[j]*z);
  for(let i=0;i<rows.length;i++)if(i!==k&&rows[i][c]){
   const U=rows[i],s=U[c];for(let j=c;j<n;j++)U[j]=mod(U[j]-s*T[j]);
  }
  P.push(c);
 }
 const answers=[];
 const F=I.map((_,i)=>i).filter(i=>!P.includes(i)), y=P.map(()=>0),z=I.map(()=>0);
 function go(i,non){
  if(i===F.length){
   if(!non)return false;
   for(let j=0;j<P.length;j++){
    const u=mod(-y[j]);if(u!==0&&u!==1&&u!==p-1)return false;z[P[j]]=u===p-1?-1:u;
   }
   answers.push([I.filter((_,i)=>z[i]===-1),I.filter((_,i)=>z[i]===1)]);return false;
  }
  const c=F[i];for(let s of [0,1,-1]){
   z[c]=s;for(let j=0;j<P.length;j++)y[j]+=s*rows[j][c];
   if(go(i+1,non||s))return true;
   for(let j=0;j<P.length;j++)y[j]-=s*rows[j][c];
  }return false;
 }
 go(0,false);return answers;
}

const pp=(D,n)=>D.reduce((a,i)=>a^+((i&n)===i),0);
const w=52;
const Z=exact(w,2,4).filter(([s,t])=>s.join()<t.join()).map(T=>T.flat())
 .filter(D=>D.every(i=>i>=3&&i<w-3)&&!pp(D,w-1));
if(Z.length!==93)throw Error('trade census');
const C=Array.from({length:64},(_,i)=>Z.reduce((a,D,j)=>a|(BigInt(pp(D,w+i))<<BigInt(j)),0n));
const goal=(1n<<BigInt(Z.length))-1n;
const full=a=>a.reduce((v,h)=>v|C[h-1],0n)===goal;
function can(k,hi,l=0,v=0n){
 if(v===goal)return true;if(!k)return false;
 for(let i=l;i<hi;i++)if(can(k-1,hi,i+1,v|C[i]))return true;
 return false;
}
if(full(Array.from({length:17},(_,i)=>i+1))||can(3,64)||can(4,50)||
   !full([2,4,5,6,18])||!full([1,3,4,51]))throw Error('frontier');
```
