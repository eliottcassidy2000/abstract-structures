# Replacing the prime bank under one whole-shift erasure

The [extension problem](https://github.com/eliottcassidy2000/math/blob/d82083c1af5d8f574937597ab293c5ea0c833ac8/research/gilbreath-cap42-one-shift-erasure-extend-fingerprint.md) fixes {11,13,17} and needs two additional primes. Allow arbitrary replacement instead. A pair has to differ at two named offsets, independent of how many flags change at each offset. This is not [one bad individual bit](https://github.com/eliottcassidy2000/abstract-structures/blob/722391bcfa63cf0d7cb5226a17d15634acfdc0d3/abstract-concepts/gilbreath-cap42-prime-flag-one-error-sharp-ceiling.md).

No bank through prime 23 works even if all 16 shifts are tested. Through 29 the minimum is four primes, with exactly two banks:
- {13,17,23,29}: twelve shifts, eight optimal choices.
- {17,19,23,29}: eleven shifts, unique optimum {0,2,42,54,80,150,152,200,222,270,294}.

If prime count is free, only seven shifts are needed through 29, with two optimal choices using the full cap-29 bank. Example: {0,2,54,80,152,200,294}. These are different optimization objectives. No optimum over unrestricted ceilings is asserted.

Replay with A,H from the linked one-error note. The original fingerprint source shows that 2,3,7 distinguish no pair, so omit them.
```js
const P=[5,11,13,17,19,23,29], F=A.map(([n,m])=>P.map(p=>
 H.reduce((s,h,i)=>s|((!( (n+h)%p ) !== !( (m+h)%p )) ? 1<<i : 0),0)));
function mask(b){return F.map(a=>a.reduce((s,x,j)=>s|((b>>j&1)? x:0),0));}
const two=(R,m)=>R.every(x=>{const y=x&m;return (y&(y-1))!==0;});
const bits=m=>{let n=0;for(;m;m&=m-1)n++;return n;};
const valid=[];for(let b=1;b<128;b++)if(two(mask(b),65535))valid.push(b);
const minimum=valid.filter(b=>bits(b)<=4);
if(valid.some(b=>b<64)||minimum.join()!=='108,120')throw Error('prime census');
function opt(b){const R=mask(b);let n=17,S=[];for(let m=1;m<65536;m++){
 const t=bits(m);if(t>n||!two(R,m))continue;if(t<n){n=t;S=[];}S.push(m);
}return [n,S.length];}
if(opt(108).join()!=='12,8'||opt(120).join()!=='11,1'||opt(127).join()!=='7,2')
 throw Error('shift census');
```
No arithmetic realizability claim follows.
