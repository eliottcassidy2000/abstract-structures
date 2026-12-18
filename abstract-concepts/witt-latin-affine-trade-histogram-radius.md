# Balanced Latin contact registers can have different same-histogram fault radii

On the four-direction plane in the 16-cube, use the [two independent ternary Latin blocks](https://github.com/eliottcassidy2000/math/blob/5674357b8caf12527f1817ae8723f3a717742dad/research/split-witt-four-affine-directions-latin-hypercubes.md). There are balanced full registers (512 contacts in each direction) whose nearest different register **with the same physical histogram** is at distance 128, and others whose nearest same-histogram register is at distance 256. The pooled loads agree in the two examples. Neither case relies on using unbalanced registers as neighbors.

## General affine-table criterion

Let the Latin table over the binary label space be H(s_1,...,s_b)=h+Σ_i R_i s_i, with each R_i invertible; the physical direction is H+Σ_i s_i. A minimum swap of two symbols with difference a≠0 is supported on a binary box whose two input choices in coordinate i differ by R_i^(-1)a. Indeed the line swap must change H by exactly a along each box edge, and conversely these choices make H alternate the two symbols.

On this box the original physical directions are uniform over a translate of
```
W_a = span{ a + R_i^(-1)a : i=1,...,b }.
```
This holds because the contact directions are an affine function of the box bits with exactly those images on basis vectors. The trade adds a to the physical direction at every changed cell. It preserves the named load histogram iff **a lies in W_a**. Otherwise it transfers the entire box mass to a disjoint parallel coset. Multiplicity from expanding each table cell into physical contacts is constant and does not affect the test.

## Two opposite examples at length sixteen

Use labels in F_4 and choose an order-three linear map R, e.g. multiplication by a primitive field element. Both R+I and R²+I are invertible. Thus all affine tables below individually give uniform physical loads by varying a single input.

For a block with coefficients (R,R²,R), the span W_a is the whole binary plane: its first two generating vectors are the two different nonzero vectors other than a. Every minimum swap therefore preserves its block's histogram. An available minimum swap changes eight cells, hence 128 physical contacts, the unrestricted minimum from the [Latin trade distance](https://github.com/eliottcassidy2000/abstract-structures/blob/211f70ff129281ca48351109dd69dae817cfb963/abstract-concepts/witt-affine-menu-summary-latin-exact-fault-distance.md).

For the other example take both blocks with coefficients (R,R,R). Then W_a is a line not containing a, so no minimum trade preserves the histogram. To get a matching lower bound of 256 one must also exclude nonminimum changes of fewer than 16 cells: a single-block trade with fewer than 16 need not be a minimum trade. We do not assume that exclusion in general. For this specific order-four affine table it follows from the exact replay below.

The enumeration finds 48 balanced single-block neighbors at distance 16 cells, and no balanced one at smaller positive distance. At distance 8 it finds four tables for each of the six named histograms obtained by placing two 20s and two 12s. Complementing such a histogram about the target total 32 gives another histogram in that list, so there are 96 ordered pairs of cancelling eight-cell trades. At distance 256 the complete count is therefore 2·48+96=**192**. For the mixed-coefficient register with two (R,R²,R) blocks, all 24 minimum trades in each block preserve the histogram, so it has **48** nearest balanced neighbors at distance 128.

## Standalone replay for the equal-coefficient block

The line masks enumerate every named Latin cube, forbidding exactly the previously used symbols on the three coordinate lines through a cell.

```js
const R=[0,2,3,1],base=Array.from({length:64},(_,x)=>R[(x&3)^(x>>2&3)^(x>>4)]);
const A=new Uint8Array(64),mask=new Uint8Array(192),lines=Array.from({length:64},(_,x)=>[x-(x&3),64+x-(x>>2&3)*4,128+(x&15)]);
const h8={}; let ctr=0;const hist={};
function go(x){
 if(x===64){
  ctr++;let d=0;const h=[0,0,0,0];
  for(let i=0;i<64;i++){d+=A[i]!==base[i];h[A[i]^(i&3)^(i>>2&3)^(i>>4)]++;}
  if(d===8)h8[h.join(',')]=(h8[h.join(',')]??0)+1;
  if(h.every(y=>y===16))hist[d]=(hist[d]??0)+1;
  return;
 }
 let used=0;for(const k of lines[x])used|=mask[k];
 for(let b=1;b<16;b<<=1)if(!(used&b)){
  for(const k of lines[x])mask[k]^=b;
  A[x]=Math.log2(b);go(x+1);
  for(const k of lines[x])mask[k]^=b;
 }
}
go(0);
const cross=Object.entries(h8).reduce((s,[k,v])=>
 s+v*(h8[k.split(',').map(x=>32-x).join(',')]??0),0);
if(ctr!==55296 || hist[16]!==48 || Object.keys(hist).some(k=>+k>0&&+k<16) ||
   Object.keys(h8).length!==6 || Object.values(h8).some(x=>x!==4) || cross!==96)
  throw Error('histogram radius');
```

The two constructions are in the full prescribed four-direction menu, where the Latin classification is exact. This does not rule on larger menus or arithmetic gluing.
