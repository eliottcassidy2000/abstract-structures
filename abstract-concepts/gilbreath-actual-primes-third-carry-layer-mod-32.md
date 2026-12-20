# Actual consecutive primes isolate the third carry layer mod 32

This continues [the valuation-two actual-prime witness](https://github.com/eliottcassidy2000/math/blob/adc2821b6b616de3ec8db76783d0ddf7738886e2/research/hardy-gilbreath-actual-primes-isolate-mod16-carry-layer.md) at the next dyadic depth. The two windows below each span 168. At depth 15 their half-gap apices are 0 and 16. Their signed linear contribution and the three lower-valuation fold contributions agree individually mod 32; **only valuation three separates them**. Unlike the earlier witness, this pair does not match all prime residues pointwise. It matches 16 of 17 mod-4 marks. The matching linear term here is checked directly, not inferred from marks.

```text
2818393 2818399 2818411 2818421 2818429 2818451 2818469 2818471 2818499 2818507 2818513 2818523 2818531 2818537 2818547 2818553 2818561
3216041 3216047 3216049 3216053 3216061 3216079 3216089 3216091 3216107 3216119 3216121 3216127 3216131 3216137 3216139 3216197 3216209
```

The two rows of the ledger (linear contribution, then fold contributions with Pascal valuations 0,1,2,3), reduced mod 32, are
```text
6  14  28  16   0
6  14  28  16  16
```
There are nine valuation-three slots. Their negative-part parities, in lexicographic (row,column) order, are 000010111 and 000110010 respectively: three changes, of odd total parity. These are interior windows, not counterexamples at the prime-2 wall.

## Standalone integer replay

```js
const U=[2818393,2818399,2818411,2818421,2818429,2818451,2818469,2818471,2818499,2818507,2818513,2818523,2818531,2818537,2818547,2818553,2818561], Q=[3216041,3216047,3216049,3216053,3216061,3216079,3216089,3216091,3216107,3216119,3216121,3216127,3216131,3216137,3216139,3216197,3216209];
function prime(n) {
  if(n<2) return false;
  for(let p=2;p*p<=n;p++) if(n%p===0) return false;
  return true;
}
const B=[[1]];
for(let j=1;j<=16;j++) B[j]=[1,...Array.from({length:j-1},(_,i)=>B[j-1][i]+B[j-1][i+1]),1];
function replay(P) {
  const real=Array.from({length:P.at(-1)-P[0]+1},(_,i)=>P[0]+i).filter(prime);
  if(real.join()!==P.join()) throw Error("nonconsecutive");
  const base=B[16].reduce((s,c,i)=>s+c*P[i]*(i%2?-1:1),0)/2;
  let g=P.slice(1).map((x,i)=>(x-P[i])/2);
  const V=[0,0,0,0];
  for(let t=0;t<15;t++) {
    const w=14-t;
    g=g.slice(1).map((x,i)=>{
      const D=x-g[i], c=B[w][i], v=31-Math.clz32(c&-c);
      if(D<0) V[v]-=2*D*c*((w-i)%2?-1:1);
      return Math.abs(D);
    });
  }
  return [[base,...V].map(x=>x&31),g[0]];
}
console.log(replay(U),replay(Q));
```
