# Joint seventh/eighth integer cooling on the depth-118 bank

The [seven broken continuations](https://github.com/eliottcassidy2000/math/blob/18d28a50c85429799acb4d5259a0b970ffef124e/research/erdos-gilbreath-irregular-terminal-cooling-breaks-next-append.md) supply seven named six-mark prefixes. After the seventh half-gap cools the terminal height again to 0 or 1, can that height survive one more short append? **For seventh half-gaps from 1 through 200,000,000, the smallest wheel-admissible eighth half-gap that also cools is 20,490,146,037.** The witness is unique through that bound, with six marks (6,56,60,90,114,132), seventh half-gap 184,046,565, and terminal half-heights 1 and 1. The first re-entry alone was possible at approximately 184 million, so staying cool for one more mark costs more than 111 times that first minimum.

There are exactly 608 disjoint intervals of seventh-gap cooling in this window for each of the seven prefixes. In the listed order below, the counts of individual half-gaps surviving the seventh wheel are **503, 520, 497, 514, 890, 921, 897**, totaling 4,742. Only two of those 4,742 cases even have integer cooling on the eighth read below or at the displayed bound (before checking the eighth wheel). The other case is seventh half-gap 184,046,474; its three cool eighth half-gaps in the window are 20,490,141,474 through 20,490,141,476. They are excluded by 7, 11 and 3 respectively. This is a strict refinement of the unsigned integer test, not an inference from parity.

## Method

An append with half-gap x applies the scalar folds t↦|t−a| in order through the existing right-edge boundary. Propagate the input interval forward to get the exact attainable interval after each fold. Start the backward pass with the last interval intersected with [0,1]. At each step the preimage of an interval [l,r] is the union [a−r,a−l] and [a+l,a+r], clipped to the corresponding forward interval. Merge overlapping or adjacent pieces at each step. Thus the result includes every integer in the original interval and no extra integers. This clipping is important: without it, backward subproblems can have hundreds of thousands of pieces unrelated to the chosen gap window.

For the wheel, a fixed admissible prefix missing exactly one residue mod p vetoes just that residue for the next offset. With two or more missing residues it cannot veto a single append. When adding two offsets, recompute the missing residue set after the first rather than applying its old single-offset masks twice. Primes greater than the total number of offsets cannot newly be covered. Admissibility is not primality or consecutive-prime realization. The integer census is conditional on the named carrier and seventh-gap horizon, not on all lengths or the prime-2 wall.

## Replay (JavaScript, exact integer arithmetic)

```js
const spans=[[6,56,60,90,114,116],[6,56,60,90,114,132],
 [6,56,60,90,114,134],[6,56,60,90,114,144],
 [6,56,60,90,116,132],[6,56,60,90,116,134],[6,56,60,90,116,144]];
const sign="010000010000111101010010100110101011011010110110110101011010001001110011010110010000010011010101001101110110010000010";
const F=[108,107,89,88,68,67,51,49,48,47,44,43,41,2];
let H=(1n<<118n)+1n,E=0n,u=0n,old=[2n*H,u];
for(let i=0;i<sign.length;i++){
 const p=117-i,b=1n<<BigInt(p);
 H+=(sign[i]==="1"?1n:-1n)*(b+E);u-=2n*H;old.push(u);
 if(F.includes(p))E+=b;
}
old.reverse();
const ab=x=>x<0n?-x:x, mx=(a,b)=>a>b?a:b,mi=(a,b)=>a<b?a:b;
const primes=Array.from({length:old.length+8},(_,i)=>i+1)
 .filter(p=>p>=2&&!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,j)=>j+2)
 .some(d=>p%d===0)).map(BigInt);
function image([l,r],a){
 return a<=l?[l-a,r-a]:a>=r?[a-r,a-l]:[0n,mx(r-a,a-l)];
}
function inv(v,range){
 let W=[range];for(const a of v)W.push(image(W.at(-1),a));
 let I=W.at(-1)[0]>1n?[]:[[W.at(-1)[0],mi(1n,W.at(-1)[1])]];
 for(let i=v.length-1;i>=0&&I.length;i--){
   const a=v[i],[L,R]=W[i],J=[];
   for(const [l,r] of I)for(const [x,y] of [[a-r,a-l],[a+l,a+r]])
     if(mx(L,x)<=mi(R,y))J.push([mx(L,x),mi(R,y)]);
   J.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);I=[];
   for(const [l,r] of J){let p=I.at(-1);
     if(p&&p[1]+1n>=l)p[1]=mx(p[1],r);else I.push([l,r]);}
 }
 return I;
}
function adv(v,g){const a=[g];for(const x of v)a.push(ab(a.at(-1)-x));return a;}
const mod=(n,p)=>(n%p+p)%p;
function wheel(A){
 return primes.flatMap(p=>{
   const S=new Set(A.map(x=>mod(x,p)));
   if(S.size===Number(p))throw Error("prefix already vetoed");
   if(S.size!==Number(p)-1)return [];
   let r=0n;while(S.has(r))r++;return [[p,r]];
 });
}
const ok=(W,x)=>W.every(([p,r])=>mod(x,p)!==r);
let base=[];for(let i=1;i<old.length;i++)base=adv(base,(old[i]-old[i-1])/2n);
const U=20490146037n,X=200000000n;
let rows=[],wins=[],miss=[];
for(const B of spans){
 const A=old.concat(B.map(x=>old.at(-1)+BigInt(x))),W=wheel(A);
 const V=B.reduce((v,x,i)=>adv(v,BigInt(x-(B[i-1]??0))/2n),base);
 const I=inv(V,[1n,X]);let raw=0,good=0,integer8=0;
 for(const [a,b] of I)for(let x=a;x<=b;x++){
   raw++;const x7=A.at(-1)+2n*x;if(!ok(W,x7))continue;good++;
   const Q=adv(V,x),J=inv(Q,[1n,U]);if(!J.length)continue;
   if(Q.at(-1)>1n)throw Error("seventh");
   const W2=wheel([...A,x7]);
   for(const [c,d] of J)for(let y=c;y<=d;y++){
     integer8++;const x8=x7+2n*y, bad=W2.filter(([p,r])=>mod(x8,p)===r);
     if(adv(Q,y).at(-1)>1n)throw Error("eighth");
     if(bad.length)miss.push([String(x),String(y),bad.map(([p])=>String(p))]);
     else wins.push([B,String(x),String(y),String(Q.at(-1)),String(adv(Q,y).at(-1))]);
   }
 }
 rows.push([I.length,raw,good,integer8]);
}
if(JSON.stringify(rows)!==JSON.stringify([
 [608,1696,503,0],[608,1696,520,1],[608,1696,497,3],[608,1696,514,0],
 [608,3040,890,0],[608,3040,921,0],[608,3040,897,0]]))throw Error("rows");
if(JSON.stringify(wins)!=='[[[6,56,60,90,114,132],"184046565","20490146037","1","1"]]')throw Error("winner");
if(JSON.stringify(miss.map(z=>z[2]))!=='[["7"],["11"],["3"]]')throw Error("veto");
```
