# Rule 30 cut ranks split by the converse sign

In the fair-input moving characteristic, **14 trace bits force at least 96 hidden states** at the middle cut, even for time-dependent hidden-state models. This advances the [13-bit, 54-state certificate](https://github.com/eliottcassidy2000/math/commit/9c99c493be284a7b5b3895e962bc25838275cb4b). It is a finite lower bound, not an exclusion of finite-state models.

## Mark both sides of the seam

Split a trace into a past of length a and future of length b. Encode each side by its internal XOR word and its bit at the seam. The two seam bits are fair under simultaneous complementation because the initial marked bit is fair and independent of all flips. Thus the whole count table (up to a common scalar) has form [A B; B A], where A_{ij} counts the full flip word (i,0,j) and B_{ij} counts (i,1,j). Changing from the two seam-bit sheets to their sum and difference block-diagonalizes the table into A+B and A−B. Hence the cut rank is their rank sum. The ordinary flip cut at the same width sees only half as many rows; keeping the seam bit exposes the second signed channel. This is exactly the retention move in the four-vertex XOR chart: save the individual duad marks until the sum and contrast are read.

For a=b=7, both 64×64 blocks have a nonzero 48×48 minor modulo 1,000,003. For a=6,b=7 they each give 27. The rank contributes to the hidden-state lower bound because any hidden state makes past and future conditionally independent and thus gives a rank-one term.

## Replay

```js
const p=1000003;
function rank(h,w,C){
 const a=Array.from({length:h},(_,i)=>Float64Array.from({length:w},(_,j)=>(C(i,j)%p+p)%p));
 let r=0,v=1;
 for(let j=0;j<w;j++){
   let i=r;while(i<h&&!a[i][j])i++;if(i===h)continue;
   [a[i],a[r]]=[a[r],a[i]];v=v*a[r][j]%p;let x=a[r][j],t=p-2,f=1;
   while(t){if(t&1)f=f*x%p;x=x*x%p;t>>=1;}
   for(let u=r+1;u<h;u++){const s=a[u][j]*f%p;if(!s)continue;
     for(let k=j;k<w;k++)a[u][k]=(a[u][k]-s*a[r][k]%p+p)%p;
   }
   if(++r===h)break;
 }
 return [r,v];
}
function check(a,b,pivots){
 const n=a+b-1,c=new Uint32Array(1<<n),R=1<<(b-1),L=1<<(a-1);
 for(let raw=0;raw<2**(2*n);raw++){
   let x=raw,w=0;
   for(let j=0;j<n;j++){w=2*w+Number((x&3)!==0);x^=(x>>>1)|(x>>>2);}
   c[w]++;
 }
 const results=[1,-1].map(s=>rank(L,R,(i,j)=>c[2*i*R+j]+s*c[(2*i+1)*R+j]));
 if(results.flat().join()!==pivots) throw Error(JSON.stringify(results));
}
check(6,7,"27,774945,27,31388");
check(7,7,"48,309599,48,564156");
```
