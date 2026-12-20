# Nineteen-lane fingerprint: each weight-six CM row has 55 fourth-erasure failures

A hypothetical nineteen-lane bank that survives three erasures has named weights five or six by [the binary quotient obstruction](https://github.com/eliottcassidy2000/math/blob/adfaa5d154f22dae15eb0b473c51a7ea89b78356/research/elliptic-nine-cm-three-erasure-golay-19-20.md). For *every* weight-six named row, the outside projection has one fixed code up to permutation, hence the exact weight enumerator
     
    1 + 55 z⁴ + 96 z⁶ + 87 z⁸ + 16 z¹⁰ + z¹².
     
In particular each such row individually has **55 specific four-lane erasures** that hide a distinction; location of those erasures may vary. This is a local structural constraint on nineteen-lane candidates, not a nineteen-lane exclusion.

The row's check support spans dimension five, so the thirteen outside check columns form a sum-free set of distinct nonzero vectors in F₂⁵. It spans: a rank-four subspace has a sum-free maximum of eight, by translating the set by any one of its elements and taking disjoint sets. Choose a basis within the thirteen columns and map it to the coordinate basis. All other columns have weight at least three. An exact short enumeration checks that every valid set has all columns of odd weight. Thus the set consists of thirteen of the sixteen points of an affine hyperplane. Any ordered triple of distinct omitted points in this four-dimensional affine space is equivalent to any other: translate the first point to zero and map the two independent difference vectors to the desired ones. Hence the projected check code is unique up to permutation; direct enumeration gives the displayed polynomial. A four-lane deletion fails for this named criterion exactly when it deletes the support of a weight-four projected word.

## A separate local search around the punctured Golay bank

Shortening the extended Golay code at coordinates 0,1,2 and puncturing 3,4 produces a length-19, rank-nine code whose eligible rows have rank 8. Checked **all 9,348 one-column replacements** by a distinct nonzero lane: 9,310 give eligible rank seven and 38 give rank eight. For each rank-eight first replacement, I checked all **336,528** ordered second replacements at a different position; 1,368 retain rank eight and none reach rank nine. This is only a restricted two-edit search; it does not cover two edits via a rank-seven intermediate. A necessary candidate-row weight cap of six was used. Each tested code has ambient distance at least four by the initial distance six and at most two changes. The count is in a fixed ambient basis, with eligible rank allowing an arbitrary choice of the nine named rows.

```js
const pc=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const P=[1,2,4,8,16],A=Array.from({length:31},(_,i)=>i+1).filter(x=>pc(x)>=3);
let census=0;
function comb(i,v){if(v.length===13){if(v.some(x=>pc(x)%2===0))throw Error("nonaffine");census++;return;}
 for(let k=i;k<=A.length-13+v.length;k++)if(v.every(y=>!v.includes(A[k]^y)))comb(k+1,v.concat(A[k]));}
comb(0,P);if(census!==165)throw Error("sum-free census");
const H=Array.from({length:13},(_,i)=>16+i),W={};
for(let x=0;x<1<<13;x++){
 let v=0;for(let i=0;i<13;i++)if(x>>i&1)v^=H[i];if(!v)W[pc(x)]=(W[pc(x)]??0)+1;
}
if(JSON.stringify(W)!=='{"0":1,"4":55,"6":96,"8":87,"10":16,"12":1}')throw Error("weight enumerator");
// Optional longer replay for the marked-code edit search.
const S=[6,12,24,49,99,199,398,285,58,117,234,468,424,336,160,320,128,256,511],PC=new Uint8Array(1<<19);
for(let i=1;i<PC.length;i++)PC[i]=PC[i>>1]+(i&1);
function words(T){let a=new Int32Array(512);for(let v=0;v<512;v++){let x=0;for(let j=0;j<19;j++)x|=(PC[v&T[j]]&1)<<j;a[v]=x;}return a;}
const V=new Int32Array(512);
function eligible(M,i,d){let bb=1<<i;
 for(let j=0;j<512;j++)V[j]=M[j]^((PC[d&j]&1)?bb:0);
 const piv=[],rows=[];
 for(let a=1;a<512;a++){
  const m=V[a];if(PC[m]>6)continue;let pass=true;
  for(let b=1;b<512;b++)if(a!==b&&PC[V[b]&~m]<4){pass=false;break;}
  if(pass){let x=a;while(x){let k=31-Math.clz32(x);if(!piv[k]){piv[k]=x;rows.push(a);break;}x^=piv[k];}}
 }
 return rows.length;
}
const M=words(S),seeds=[],h1={},h2={};
for(let i=0;i<19;i++)for(let l=1;l<512;l++)if(!S.includes(l)){
 const e=eligible(M,i,S[i]^l);h1[e]=(h1[e]??0)+1;if(e===8)seeds.push([i,l]);
}
for(const [i,l] of seeds){let T=[...S];T[i]=l;let C=words(T);
 for(let j=0;j<19;j++)if(j!==i)for(let a=1;a<512;a++)if(!T.includes(a)){
  const e=eligible(C,j,T[j]^a);h2[e]=(h2[e]??0)+1;
 }}
if(JSON.stringify(h1)!=='{"7":9310,"8":38}'||JSON.stringify(h2)!=='{"7":335160,"8":1368}')throw Error("edits");
```

These are infinite-stream erasure questions, not rank computations for specific curves.
