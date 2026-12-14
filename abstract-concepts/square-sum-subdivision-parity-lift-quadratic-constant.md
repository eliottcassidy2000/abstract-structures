# Separate the parity guard from the prime root guard

**Proved.** Every simple graph on n named vertices has an induced one-subdivision in the positive-integer square-sum graph with maximum label less than **71n²**. The construction has height (64+o(1))n² and uses one common hub-label bank for all graphs on the same named vertices. This improves the [576n² prime-centred bank](https://github.com/eliottcassidy2000/math/commit/d005abae724c3244858b802db3173fd337977480), not the [arbitrary frozen-seed extension](https://github.com/eliottcassidy2000/math/blob/3f9fcd8bcd5e3b0850881ac11f753aaee2b9db85/05-knowledge/results/induced_square_pair_extension_20261019/SCALED_PAIR_EXTENSION_AND_TWO_DEGENERATE.md). The earlier bank uses factor 3 in its root displacement to make internal edges impossible. The parity lift below pays the separation cost once, while leaving displacement one in the root calculation.

## The bank

The one-vertex case uses label 1. For n≥2 index hubs by 0≤i≤n−1. Take an odd prime p>4n−6, and for i<j put d=j−i and set
```
A_i = 16pi + 1,
B_ij = 4[(p−d)²−4pi] − 1.
```
Retain each witness if its corresponding original edge is present. Both families are individually independent: all hub labels are 1 mod 4 and all witness labels are 3 mod 4, so sums within either family are 2 mod 4. This also separates the two label families. The intended cross edges have roots 2(p−d) and 2(p+d).

The cross sum for hub h, divided by four, is
```
p² + 2p(2h−i−j) + d².
```
Any square root is congruent to ±d mod p, since p is prime. The displayed positive number lies strictly between d² and (2p−d)². The lower comparison follows from p>2(i+j)−4h (its right side is at most 4n−6). For the upper comparison it suffices that 3p>4d+2(2h−i−j), whose right side is at most 6(n−1), and p>2(n−1). The only allowable roots are then p−d and p+d, exactly at h=i and h=j. A square before division by four has an even root, so this test loses no cross edges.

Witness labels are positive because the term p(p−2(i+j))+d² is positive. If two B labels agree, reducing (B+1)/4 modulo p gives equal squared gaps. As both gaps are positive and their sum is less than p, the gaps agree. The sums i+j then also agree, hence the pairs are identical. This verifies inducedness for the full bank and therefore for every chosen graph. The cross-incidence block is the unsigned vertex–edge incidence matrix, so its Gram is the degree matrix plus the original adjacency. It is still a subdivision, not an embedding of the original graph without intermediates.

## Exact height of this template

Use the least prime strictly above 4n−6. The largest witness is B_(0,1)=4(p−1)²−1: for s=i+j≥1, its base expression is bounded by p²−2ps+s², decreasing on the full allowed s range, and equality holds at i=0,j=1. Thus the maximum is max(16p(n−1)+1, 4(p−1)²−1). The finite sieve below proves that for 2≤n<99,186 the largest height/n² is exactly **63503/900**, attained at n=30 and p=127.

For n≥99,186, put x=4n−6≥396738. [Dusart, Proposition 6.8](https://arxiv.org/pdf/1002.0442#page=8), gives a prime between x and x(1+1/(25 log²x)); the lower endpoint is even. Both height terms are therefore <65n² in this range (log x>12), and the coefficient tends to 64. In particular, 63503/900 is the exact worst coefficient **of this template**, not an optimal coefficient for arbitrary square-sum realizations.

For comparison, in any induced subdivision of K_n, its hub of greatest label a has n−1 distinct neighbor labels. Their square-sum roots are distinct positive integers, so with maximum label H one has
```
H ≥ (ceil(sqrt(a+1))+n−2)² − a.
```
This gives a leading lower coefficient of at least one, stronger than the vertex-count coefficient 1/2. The universal constant is not claimed sharp.

## Replay

A sieve checks the finite height maximum. The independent adjacency loop checks the complete bank at each n=2,…,32 and at 40 and 56.

```js
const top=400000, N=99186;
const composite=new Uint8Array(top+1);
for(let p=2;p*p<=top;p++)if(!composite[p])
 for(let k=p*p;k<=top;k+=p)composite[k]=1;
function height(n,p){return Math.max(16*p*(n-1)+1,4*(p-1)**2-1);}
let p=3,worst=[1,1,1];
for(let n=2;n<N;n++){
 while(p<=4*n-6||composite[p])p++;
 if(p>top)throw Error("sieve range");
 const h=height(n,p);
 if(h*worst[0]**2>worst[2]*n*n)worst=[n,p,h];
}
if(String(worst)!=="30,127,63503")throw Error(worst);
let count=0;
for(const n of [...Array.from({length:31},(_,k)=>k+2),40,56]){
 let p=4*n-5;while(composite[p])p++;
 let L=Array.from({length:n},(_,i)=>[16*p*i+1,-1,-1]);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
  L.push([4*((p-j+i)**2-4*p*i)-1,i,j]);
 if(new Set(L.map(a=>a[0])).size!==L.length||Math.min(...L.map(a=>a[0]))<1||Math.max(...L.map(a=>a[0]))!==height(n,p))throw Error("height");
 for(let j=0;j<L.length;j++)for(let i=0;i<j;i++){
  const t=L[i][0]+L[j][0],r=Math.floor(Math.sqrt(t));
  if((r*r===t)!==(i===L[j][1]||i===L[j][2]))throw Error([n,i,j,t]);
  count++;
 }
}
if(count!==2582496)throw Error(count);
```
