# The exact two-section bank over F₉

The atlas already gives [three-section coverage over F₉](https://github.com/eliottcassidy2000/abstract-structures/commit/7ec4a39369c41c91ebfbb956d5e7fa71023177f0) and the [mod-seven two-section surprise](https://github.com/eliottcassidy2000/abstract-structures/commit/3f83fc31188d5941b9164e4b30acbf82c123ca0b). Here two sections cover at most **38 of 45 comparisons**. Exactly **360 unordered named pairs** attain it, and **both constituents are individually optimal** (21 comparisons each). This reverses the mod-seven situation: there every best pair needs a strictly weaker section. Two of the explicit three-section witnesses in the preceding F₉ note already form a best pair.

To prove exhaustiveness one need only retain sections with at least 18 comparisons, since the individual cap is 21. In searching for ties or better one can then skip pairs with count sum below 38. The following exact replay includes the underlying field and section encoding from the earlier note.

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
  if(s>=18)S.push([a,b,s]);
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
const bit=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
S.sort((a,b)=>b[2]-a[2]);let best=38,n=0;
for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){
 if(S[i][2]+S[j][2]<38)break;
 const t=bit(S[i][0]|S[j][0])+bit(S[i][1]|S[j][1]);
 if(t>best)throw Error("better pair");
 if(t===best){if(S[i][2]!==21||S[j][2]!==21)throw Error("nonoptimal member");n++;}
}
if(n!==360)throw Error("pair census");
```
