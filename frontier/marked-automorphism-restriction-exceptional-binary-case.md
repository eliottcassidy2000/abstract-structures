# Completion of the marked restriction section classification

In [the preceding primitive-lift note](./non-periods-primitive-lifts-and-finite-automorphism-restriction.md), the only undecided case for Aut(A,K) -> Aut(A/K), with A=(Z/p^e)^r, e>=2 and 0<k=dim K<r, was p=2,e=2,r=3,k=2. It is nonsplit. Thus the only split case over the full stated parameter range is p=2,e=2,r=2,k=1.

## Exact check of the last case

Here B=C4 x C2 x C2. Represent Aut(B) by 3x3 matrices with odd upper-left entry mod 4, first-row off-diagonal entries 0 or 2 mod 4, and bottom rows mod 2 with invertible bottom-right 2x2 block. There are 192 matrices. Generators in row-major order are a=(1,0,0, 0,1,1, 0,1,0) and b=(1,0,2, 0,1,1, 1,0,1), as checked below. Their lifts in Aut(A,K) are obtained by adding 2 independently to each of the six bottom-row entries, giving 64 candidates apiece.

Any section must send a and b to some such pair whose generated subgroup projects injectively. The exhaustive check keeps only one signed-upstairs element for each quotient image; reaching a different lift of a previously reached image rejects the pair. For completeness, positive words generate the subgroup because the matrices are finite and invertible. There are 512 lift pairs left after testing the individual cyclic groups; all fail the joint test. This is a finite exact proof of the remaining case, not a claim about the ordinary unmarked automorphism tower.

```js
const enc=a=>a.reduce((s,v,i)=>s|(v<<(2*i)),0);
const drop=[6,8,10,12,14,16].reduce((s,i)=>s|(2<<i),0);
const proj=x=>x&~drop;
function mul(a,b){
 let c=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   let s=0;
   for(let k=0;k<3;k++)s+=(a>>(2*(3*i+k))&3)*(b>>(2*(3*k+j))&3);
   c|=(s&3)<<(2*(3*i+j));
 }
 return c;
}
const I=enc([1,0,0,0,1,0,0,0,1]);
const a=enc([1,0,0,0,1,1,0,1,0]), b=enc([1,0,2,0,1,1,1,0,1]);
function close(g,test){
 const S=new Map([[I,I]]),Q=[I];
 for(let i=0;i<Q.length;i++)for(const x of g){
    const y=mul(Q[i],x),z=proj(y);
    if(!S.has(z)){const w=test?y:z;S.set(z,w);Q.push(w);}
    else if(test&&S.get(z)!==y)return null;
 }
 return Q;
}
const lifts=w=>Array.from({length:64},(_,t)=>w|Array.from({length:6},(_,k)=>(t>>k&1)<<(7+2*k)).reduce((a,b)=>a|b,0));
if(close([a,b],false).length!==192)throw Error("Not generators");
let trials=0;
for(const A of lifts(a))if(close([A],true))
for(const B of lifts(b))if(close([B],true)){
 trials++;
 if(close([A,B],true))throw Error("Split section");
}
if(trials!==512)throw Error("Wrong lift count");
console.log(trials);
```
