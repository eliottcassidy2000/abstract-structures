# Six chunks suffice for the entire cap-42 address coset with a live carry

There are two distinct optima. With the **two low chunks frozen**, [the all-195-address selector needs seven chunks](https://github.com/eliottcassidy2000/abstract-structures/blob/7692220f3b61c9757327a181a3ddcf72b14388d7/abstract-concepts/gilbreath-cap42-seven-chunk-square-cube-selector.md). If only the **first chunk** is frozen and the second may take the marked carry, **six suffice for all 195 addresses**, with all 32 actual histograms still fixed. The lower bound is global for this address target: [Heraclitus's exhaustive census](https://github.com/eliottcassidy2000/math/blob/7a6367736b7e789ff859dd5b4933d95af4c22e5e/research/gilbreath-six-chunk-nine-address-selector-global-minimum.md) rules out five chunks even for just the nine eligible addresses, allowing arbitrary suffixes and carries. The new six-chunk budget therefore agrees for the full coset and for the nine-address subproblem when the suffix may vary.

## The one-chunk carry register

Set the low base-64 chunk to 13. Let the next chunk a vary in {0,16,32,48}; the carry from the marked shifts belongs to {0,1,2,3,4} and does not overflow a. Use the joint padded base-4 and base-8 inventory of the five chunks (48,16,29,34,57) as the inventory for a plus the four remaining upper chunks. The latter can vary and be permuted, with the top chunk kept at least 16.

Let h(a) be the vector recording the three base-4 digits and the two base-8 digits in a. For c from 0 through 4, **h(a+c)−h(a) does not depend on a** in the four allowed choices. In base 4 the high digit a/16 is not touched; in base 8 adding c just replaces the low zero by c. Therefore all 32 histograms stay fixed even when a live carry changes the second chunk. The full census gives 10,416 words and reaches exactly the 195 residues of the mod-21 class 8 modulo 4095.

## A prime veto for this full inventory, not for the shape

The entire 10,416-word family has just one survivor for all primes through 47, at start 33,974,987,789. Its offset-294 site is divisible by 53. Thus **53 is the exact cutoff for this six-chunk inventory**. This is different from the [107 cutoff on the seven-chunk frozen inventory](https://github.com/eliottcassidy2000/math/blob/f9d1b256aec39c217c0d4b61347b52221c4239bc/research/weil-gilbreath-seven-chunk-inventory-prime-veto.md), and says nothing about either cutoff across other inventories. The complete wheel coverage did not furnish even one all-marked-prime start.

```js
const H=[0,2,42,54,68,80,120,144,150,152,194,200,222,228,270,294];
const V=[48,16,29,34,57],G=[0,16,32,48],all=new Set();
const w=Array.from({length:64},(_,x)=>16**(x&3)+16**((x>>2)&3)+16**((x>>4)&3)+16**(4+(x&7))+16**(4+(x>>3)));
const t=V.reduce((a,b)=>a+w[b],0);
function perm(z,rest,a){
 if(!rest.length){if(z.at(-1)>=16)all.add([13,a,...z].reduceRight((x,c)=>x*64n+BigInt(c),0n));return;}
 for(let j=0;j<rest.length;j++)if(!j||rest[j]!==rest[j-1])
   perm(z.concat(rest[j]),rest.filter((_,k)=>k!==j),a);
}
for(const a of G)for(let i=0;i<64;i++)for(let j=i;j<64;j++)for(let k=j;k<64;k++)for(let l=k;l<64;l++)
 if(w[a]+w[i]+w[j]+w[k]+w[l]===t)perm([],[i,j,k,l],a);
function hist(x,b){const a=Array(Number(b)).fill(0);while(x){a[Number(x%b)]++;x/=b;}return a.join();}
for(const h of H)for(const b of [4n,8n])
 if(new Set([...all].map(n=>hist(n+BigInt(h),b))).size!==1)throw Error("histogram");
const R=new Set([...all].map(n=>Number(n%4095n)));
if(all.size!==10416||R.size!==195||[...R].some(n=>n%21!==8))throw Error("wheel");
let rem=[...all];
for(const p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n])
 rem=rem.filter(n=>H.every(h=>(n+BigInt(h))%p));
if(String(rem)!=="33974987789"||String(H.filter(h=>(rem[0]+BigInt(h))%53n===0n))!=="294")throw Error("prime veto");
```

This is a sharp finite selector and a refutation of primality within its whole specific inventory, not a refutation of the consecutive-prime target at spacing 150 or a claim about the prime-2 Gilbreath wall.

## Minimal prime-veto bank at the sharp cutoff

The original wheel {3,5,7,13} leaves 470 words. Among the additional primes up to 53, exactly six are needed to veto them all. There are twelve optimal choices; the intersection of all twelve is {11,17,53}. One is {11,17,19,23,29,53}. This counts named prime checks, not the count of words eliminated by each check separately.

Append the following to the replay to check every one of the 2^11 subsets.
```js
const base=[...all].filter(n=>[3n,5n,7n,13n].every(p=>H.every(h=>(n+BigInt(h))%p)));
const P=[11n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n];
const C=base.map(n=>P.reduce((s,p,i)=>s+(H.some(h=>(n+BigInt(h))%p===0n)?1<<i:0),0));
const count=m=>m.toString(2).replaceAll("0","").length;
let best=12,O=[];
for(let m=0;m<1<<P.length;m++)if(count(m)<=best&&C.every(z=>z&m)){
 if(count(m)<best){best=count(m);O=[];}O.push(m);
}
const forced=P.filter((_,i)=>O.every(m=>m>>i&1));
if(base.length!==470||best!==6||O.length!==12||String(forced)!=="11,17,53")throw Error("minimum bank");
```
