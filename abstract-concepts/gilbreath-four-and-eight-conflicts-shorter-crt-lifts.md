# Shorter lifts for the same four- and eight-hole conflicts

The same named tape templates, holes, and obstructing prime work at **24086136318017886238** start spread for [the four-hole conflict](https://github.com/eliottcassidy2000/abstract-structures/blob/6744ca502fbe431e3997a08c5c8ff7ec8523758c/abstract-concepts/gilbreath-five-original-tapes-forbidden-four.md) and **50486381772577472848** for [Parmenides's eight-hole conflict](https://github.com/eliottcassidy2000/abstract-structures/blob/c0f2b4034475354217944ea8b6059799352c0d2e/concepts/local-update-global-read/gilbreath-literal-five-block-eight-hole-conflict.md).

The full primorial lift is unnecessary. Preserve the safe relative starts through prime 43 plus the desired shift digits at the obstruction prime (83 or 97). Search increasing small lifts in that progression and explicitly check all other primes up to the number of sites. The new shifts are certificates, not minima. The complete hole sets fail at precisely the desired prime and every proper subset passes all primes. This is a statement about admissibility, not actual prime windows.

```js
const A=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292], C=[0,8,18,24,30,38,44,50,60,68,72,78,84,92,102,108,110,114,122,128,134,138,140,144,152,162,170,180,182,192,194,198,204,212,222,224,234,242,248,254,260,270,278,282,284,290,294], c=[0,4,10,12,16,24,34,40,46,52,60,70,72,82,90,96,100,102,112,114,124,132,142,150,154,156,160,166,172,180,184,186,192,202,210,216,222,226,234,244,250,256,264,270,276,286,294];
const cert=[
  [[A,A,A,A,C],["0","10861206733271864970","18409960021645472280","22570278125116541820","24086136318017886238"],[[0,58],[0,142],[0,150],[0,162]],83],
  [[A,c,A,C,C],["0","11905315157849781036","16719771608569749720","36749480599620160498","50486381772577472848"],[[3,12],[1,282],[1,94],[0,162],[4,200],[3,168],[1,126],[2,162]],97]
];
for (const [T,v,J,p0] of cert){
  const h=v.map(BigInt);
  if(h.some((s,i)=>i&&s-h[i-1]<300n))throw Error("overlap");
  const M=T.flatMap((a,i)=>a.map(x=>h[i]+BigInt(x)));
  const D=J.map(([b,j])=>{if(T[b].includes(j)||j<=0||j>=T[b].at(-1))throw Error("not an internal hole");return h[b]+BigInt(j);});
  for(let p=2;p<=M.length+D.length;p++){
    let prime=true;for(let q=2;q*q<=p;q++)if(p%q===0){prime=false;break;}
    if(!prime)continue;
    const full=U=>new Set(U.map(x=>x%BigInt(p))).size===p;
    if(full([...M,...D])!==(p===p0)||D.some((_,i)=>full([...M,...D.filter((_,j)=>i!==j)])))throw Error(p);
  }
}
```
