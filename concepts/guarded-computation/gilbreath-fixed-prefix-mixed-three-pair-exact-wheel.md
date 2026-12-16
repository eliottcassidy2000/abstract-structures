# The fixed two-block width-eight stem has exactly two three-pair wheel ratios

The [free-hole three-pair calculation](https://github.com/eliottcassidy2000/math/blob/d1f8b4ed7bb49a92ccb95f7ba296cf6b3e1b04e6/research/gilbreath-mixed-three-pair-effective-exception-bound.md) asks whether all eight private words can occur when the holes are freely chosen. Fix instead the original (1,5) two-block stem and require the actual protected holes: its pure three-pair wheel occurs **only at p=17, for C/K=8 or 12 modulo 17**. This allows both full and alternating arms. Neither ratio needs alternating arms. Four pure disjoint pairs are impossible on one such wheel.

This is a finite theorem about synthetic gap tapes. It neither classifies freely chosen hole sets above 127 nor constructs a consecutive-prime occurrence.

## Why only seven primes matter

The prefix contributes at most 17 addresses. Each forbidden pair covers the entire wheel with the prefix and two arms of at most eight addresses each, so p≤33. A pure three-pair example needs at least eight holes (each opposite transversal needs a distinct private word), so p≥11. These leave 11,13,17,19,23,29,31. If K=0 in the physical chart, marking an arm by t cannot change its slope C+Kt, leaving at most one footprint of each type. Otherwise normalize K=1 and enumerate C mod p.

The seam-normalized prefix points are 0 and −(16−i)C−v_i for 0≤i<16, with v listed in the replay. Keep its actual complement H. An endpoint must hit four distinct points of H. After intersecting each full or alternating footprint with H, deduplicate identical footprints; all six are necessarily distinct. Two endpoints in different pairs must share at least two holes. Every triple formed from different pairs must realize its seven nonempty membership patterns, so the exact replay can reject a candidate triple before searching its partners. Within each pair require union H; at the end require eight distinct words selecting exactly one endpoint from each pair. The latter is equivalent to every transversal missing a hole, so the two tests give the complete purity criterion.

For four pairs, 16 distinct words would use all eight slots on every endpoint. The holes must therefore number exactly 16, and every pair must consist of two complementary eight-point footprints. In all 16 cases with exactly 16 holes in this seven-prime enumeration, there is not even one such complementary pair. More than four is impossible since each endpoint would need more than eight witnesses.

## Explicit surviving bank

Use full marks ±1, ±2, ±9 modulo 17, pairing each mark with its negative. At ratio 8 the hole set is {1,2,5,6,9,10,13,14}; at ratio 12 it is {3,4,7,8,11,12,13,16}. In increasing hole order both have the same six-bit masks: 25,21,41,37,26,22,42,38. Thus the very same bank works at both ratios.

For ratio 8, take positive C=40, K=22 and actual arm parameters 44,59,62,41,35,17 in that order. The steps C+Kt are 1008,1338,1404,942,810,414. The [strict first-hit conditions for this stem](https://github.com/eliottcassidy2000/math/blob/84f8d114bb9ea179fcd29bcec6ec5e2f78530d6b/research/littlewood-gilbreath-full-wheel-minimum-all-prefix-ratios.md) hold: C<3K and every C+Kt>2(C+5K). Every arm step vanishes mod 3 and the prefix does not cover mod 3. The full subset truth table is checked below at 3 and 17. If desired, dilate the whole chart by the product of all primes ≤65 other than 3 and 17. This is invertible at the two retained primes, collapses addresses at the others, and no larger prime can be covered by 65 addresses. Thus purity also holds simultaneously across all wheels for this synthetic chart.

## Three archive transfers

- [Tropical tiling cells](https://github.com/eliottcassidy2000/math/blob/34511374e8e0796f881a8661e0a86c79f1d08098/05-knowledge/results/tropical_real_and_core.out): the leading-monomial label can group tilings with quite different Hamilton counts; analogously an intersection-size signature is too coarse here. The exact seven-region triple split keeps the useful combinatorial distinctions.
- [Factorial-normalized labelled deletion](https://github.com/eliottcassidy2000/math/blob/193a67dd33b1ebd0455d6c2be5dd9b7eae4ff2a5/01-canon/theorems/THM-3119-factorial-normalized-labelled-deletion-and-young-carrier-order.md): deleting the same labeled atom keeps the refinement coupling valid, unlike raw occupancy deletion. Here the complement is taken from one fixed registered prefix before deduplicating, never from separately chosen hole sets.
- [Two spheres through a common circle](https://github.com/eliottcassidy2000/math/blob/04f449d74770f8cece0b27fa206a658ab9b53b96/01-canon/theorems/THM-4742-the-seven-point-sphere-claim-two-spheres-through-a-common-circle-and-a-sum-of-squares-defect.md): a field-sensitive seventh incidence need not be forced by the first six. The seven-region screen is only a necessary filter; the actual eight private words decide the result.

## Standalone exact replay

```js

const V=[44,43,43,42,42,41,41,40,40,35,30,25,20,15,10,5];
function fixed(p,C,K,required=true){
 const mod=y=>((y%p)+p)%p;
 let B=(1n<<BigInt(p))-2n;
 if(required)for(let i=0;i<16;i++)B&=~(1n<<BigInt(mod(-(16-i)*C-V[i]*K)));
 let n=0;for(let h=B;h;h&=h-1n)n++; if(n<8)return null;
 const A=[],U=[],seen=new Set();
 for(let t=0;t<2;t++)for(let u=0;u<p;u++){
  let s=0n;
  for(let j=1;j<=(t?4:8);j++){s|=1n<<BigInt(mod(j*u));if(t)s|=1n<<BigInt(mod(j*u-C));}
  s&=B;
  if(seen.has(s))continue;
  let n=0;for(let h=s;h;h&=h-1n)n++;if(n<4)continue;
  seen.add(s);A.push(s);U.push([t,u]);
 }
 const R=A.map((a,i)=>A.map((b,j)=>{const h=a&b;return i!==j&&!!(h&(h-1n));}));
 const L=R.map(row=>row.flatMap((b,j)=>b?[j]:[]));
 const match=(a,b)=>!required||(A[a]|A[b])===B;
 function words(J){
  if(new Set(J).size!==6)return false;
  for(let w=0;w<8;w++){
   let h=B;
   for(let k=0;k<3;k++){const l=w>>k&1;h&=A[J[2*k+l]]&~A[J[2*k+(l^1)]];if(!h)return false;}
  }
  return true;
 }
 function tri(a,b,c){
  const u=A[a],v=A[b],w=A[c];
  return (u&v&w)&&(u&v&~w)&&(u&w&~v)&&(v&w&~u)&&(u&~(v|w))&&(v&~(u|w))&&(w&~(u|v));
 }
 for(let a=0;a<A.length;a++)for(const b of L[a])if(a<b){
  const Q=L[a].filter(c=>R[b][c]&&tri(a,b,c));
  for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++){
   const c=Q[i],d=Q[j];if(!match(c,d))continue;
   for(const e of L[b])if(e!==a&&e!==c&&e!==d&&R[c][e]&&R[d][e]&&match(a,e))
   for(const f of L[a])if(f!==b&&f!==c&&f!==d&&R[c][f]&&R[d][f]&&R[e][f]&&match(b,f)&&words([a,e,b,f,c,d]))
    return [a,e,b,f,c,d].map(i=>U[i]);
  }
 }
 return null;
}
const prime=p=>{for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true};


function four(p,C){
 const mod=y=>((y%p)+p)%p;
 const H=Array.from({length:p},(_,i)=>i).filter(h=>h&&!V.some((v,i)=>h===mod(-(16-i)*C-v)));
 if(H.length!==16)return null;
 const by=new Map();
 for(let t=0;t<2;t++)for(let u=0;u<p;u++){
  const S=new Set;for(let j=1;j<=(t?4:8);j++){S.add(mod(j*u));if(t)S.add(mod(j*u-C));}
  let b=0,n=0;H.forEach((h,i)=>{if(S.has(h)){b|=1<<i;n++;}});
  if(n===8&&!by.has(b))by.set(b,[t,u]);
 }
 const choices=[...by.keys()].filter(b=>b<(65535^b)&&by.has(65535^b));
 const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
 function dfs(parts,index,path){
  if(parts.length===16)return path;
  for(let i=index;i<choices.length;i++){
   const b=choices[i];if(!parts.every(a=>2*pop(a&b)===pop(a)))continue;
   const z=dfs(parts.flatMap(a=>[a&b,a&~b]),i+1,[...path,b]);if(z)return z;
  }
  return null;
 }
 return {complementPairs:choices.length,witness:dfs([65535],0,[])};
}
const pList=[11,13,17,19,23,29,31], ans=[], sat=[];
for(const p of pList)for(let C=0;C<p;C++){
 const w=fixed(p,C,1);if(w)ans.push([p,C,w]);
 if(p>=17){const z=four(p,C);if(z)sat.push([p,C,z.complementPairs,z.witness]);}
}
const print=(p,C,bank)=>{
 const mod=y=>((y%p)+p)%p,H=Array.from({length:p},(_,i)=>i).filter(h=>h&&!V.some((v,i)=>h===mod(-(16-i)*C-v)));
 return [p,C,H,H.map(z=>bank.reduce((w,[t,u],i)=>w+(Array.from({length:t?4:8},(_,i)=>i+1).some(j=>z===mod(j*u)||(t&&z===mod(j*u-C)))?(1<<i):0),0))];
};

if(JSON.stringify(ans.map(([p,C])=>[p,C]))!==JSON.stringify([[17,8],[17,12]]))throw Error("three pairs");
if(sat.length!==16||sat.some(z=>z[2]!==0))throw Error("four pairs");

const ts=[44,59,62,41,35,17], C0=40,K0=22;
const U=ts.map(t=>C0+K0*t), P=Array.from({length:8},(_,i)=>C0+K0*(1-i%2)).concat(Array(8).fill(C0+5*K0));
if(!(C0<3*K0&&U.every(u=>u>2*(C0+5*K0)&&u%3===0)))throw Error("lift");
function fails(p,m){
 let s=0, A=new Set([0]);for(const g of P){s+=g;A.add(s%p);}
 U.forEach((u,i)=>{if(m>>i&1)for(let j=1;j<=8;j++)A.add((s+j*u)%p);});
 return A.size===p;
}
for(let m=0;m<64;m++){
 const wanted=[3,12,48].some(b=>(m&b)===b);
 if(fails(17,m)!==wanted||fails(3,m))throw Error("lift truth table");
}

```
