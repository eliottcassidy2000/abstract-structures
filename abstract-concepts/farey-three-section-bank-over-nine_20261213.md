# Three optimal sections cover the whole Farey bank over F₉

**Atlas inputs:** the [mod-seven two- versus three-section bank](https://github.com/eliottcassidy2000/abstract-structures/commit/3f83fc31188d5941b9164e4b30acbf82c123ca0b) poses the same-section comparison rule, and the [integer second moment](https://github.com/eliottcassidy2000/abstract-structures/commit/2dd612c78b7529dc53bcdda9335f971b810bffa5) caps every F₉ section at 21 comparisons.

**Exact result.** Three coherent sections are necessary and sufficient over F₉. There are 45 comparisons, and any two sections cover at most 42 by the exact single-section upper bound. The following three individually optimal sections retain all 45. Integers 0 through 8 encode a+bi as a+3b, with i²=−1 over F₃, in affine-anchor order followed by infinity. A row gives the multiplier chosen on each anchor:
```
5 4 3 4 5 3 3 3 1 3
5 5 4 3 1 5 1 3 5 4
5 5 4 5 5 4 5 5 4 4
```
There are exactly 120 named individual optima, all with selected degree sequence 4,4,4,4,4,4,4,4,4,6. Among their unordered triples, 8,160 cover every comparison. These secondary counts are complete finite enumerations; the exact bank minimum needs only the three displayed rows and the nonenumerative second-moment bound.

**Replay.**
```js
const add=(a,b)=>(a%3+b%3)%3+3*((Math.floor(a/3)+Math.floor(b/3))%3);
const neg=a=>(3-a%3)%3+3*((3-Math.floor(a/3))%3);
const mul=(a,b)=>{
 const x=a%3,y=Math.floor(a/3),z=b%3,w=Math.floor(b/3);
 return (x*z-y*w+9)%3+3*((x*w+y*z)%3);
};
const D=Array.from({length:9},(_,a)=>[a,1]).concat([[1,0]]);
const vals=[1,3,4,5];
const yes=(i,j,a,b)=>{
 const u=D[i],v=D[j];
 const d=mul(mul(a,b),add(mul(u[0],v[1]),neg(mul(u[1],v[0]))));
 return d===1||d===2;
};
const Q=D.map((_,i)=>D.map((_,j)=>vals.map(a=>vals.map(b=>+yes(i,j,a,b)))));
const full=(1n<<45n)-1n;
function mask(r){
 let s=0,a=0n;
 for(let j=1;j<10;j++)for(let i=0;i<j;i++)if(yes(i,j,r[i],r[j])){
  a|=1n<<BigInt(j*(j-1)/2+i);s++;
 }
 return [s,a];
}
const W=[[5,4,3,4,5,3,3,3,1,3],[5,5,4,3,1,5,1,3,5,4],[5,5,4,5,5,4,5,5,4,4]].map(mask);
if(W.some(([s])=>s!==21)||(W[0][1]|W[1][1]|W[2][1])!==full)throw Error("bank");
const S=[],r=[];
function enumerate(j,s,a,b){
 if(j===10){
  if(s>21)throw Error("single section");
  if(s===21)S.push([a,b,r.slice()]);
  return;
 }
 for(let k=0;k<4;k++){
  let t=s,u=a,v=b;
  for(let i=0;i<j;i++)if(Q[i][j][r[i]][k]){
   ++t;const e=j*(j-1)/2+i;
   if(e<32)u|=1<<e;else v|=1<<(e-32);
  }
  r[j]=k;enumerate(j+1,t,u,v);
 }
}
enumerate(0,0,0,0);
for(const [,,r] of S){
 const deg=D.map((_,i)=>D.reduce((s,_,j)=>s+Q[i][j][r[i]][r[j]],0));
 if(deg.sort().join()!=='4,4,4,4,4,4,4,4,4,6')throw Error("degrees");
}
let triples=0;
for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)
 if((S[i][0]|S[j][0]|S[k][0])===-1&&(S[i][1]|S[j][1]|S[k][1])===8191)++triples;
if(S.length!==120||triples!==8160)throw Error("census");
```

**All-field consequence.** The same spectral calculation shows a coherent-section bank must contain at least order √q sections for large q, because one section retains only O(q^(3/2)) out of (q+1)q/2 comparisons. If q≡3 mod 4, the k=(q−1)/2 simultaneous scalar rotations of any one section already cover all comparisons: in F_q^×/±1, which has odd order k, squaring is a bijection. The √q to q gap is not closed here. A bank of sections is still not a single globally consistent choice of one mark per anchor.
