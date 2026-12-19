# Exact boundary distance and a surviving edge atom for cap-two cooling

Use the moving recurrence y_j(t)=|y_j(t−1)−y_(j−1)(t)|, zero-based spatial addresses, and a fixed binary boundary at j=−1. Sample independent entrance heights with probabilities 1/4, 1/2, 1/4 on 0,1,2. Let ℓ be the last positive time at or before t at which the boundary is 1, or 0 if there was none, capped at n.

**Exact result.** The law of the full integer word depends on the clock only through ℓ. Between clocks with ℓ≤ℓ′ its total variation distance is
```
(2^(−ℓ)/3) · (1 − 4^(−(ℓ′−ℓ))).
```
The same distance holds when one reads only the hot-address set. The later clock is stochastically colder coordinatewise.

**Cooling window.** If n·2^(−t)→s∈(0,∞) and ℓ stays fixed, the cold probability tends to
```
(1 − 2^(−ℓ)/3) · exp(−s/6).
```
If ℓ→∞ the first factor tends to 1. Thus a never-pulsed boundary multiplies the cold probability by 2/3; it adds a cluster at the left edge independent of the bulk clusters. This concerns synthetic entrances, not the prime tape.

## Exact coupling

The affine parity sweep is invertible, so final parity p is iid fair under every fixed clock. Conditioned on it, all lifts at time zero are equiprobable for this entrance law, since the initial parity is then fixed and every even cell is fair between 0 and 2. By the [cap-two image and fiber theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/134e891a66a312a97f73868c4d955458431027a0/abstract-concepts/gilbreath-cap-two-sparse-clock-all-iterate-fibers.md), put independent fair marks at eligible sites. Eligibility at j≥t requires only p_(j−t),…,p_j to be zero; at j<t it requires p_0,…,p_j to be zero and j≥ℓ.

Couple two clocks by using the same parity and marks. The outputs differ exactly when the earlier clock has a 2 in [ℓ,ℓ′). The later clock has none there, so that event also attains total variation, even when observing only hot addresses. The probability that the first marked eligible site in that interval is j=ℓ+i is 2^(−j−1)·2^(−i−1) = 2^(−ℓ)4^(−i−1), since the i previous marks are unmarked and the final one is marked. Summing gives the formula. In particular no assumption about independence among actual prime gaps is used. Fair conditional hot marks matter: a rank argument alone cannot replace that assumption for biased marks.

## Limit and the leading mark

Let G count the initial zero run of the fair final parities, so P(G≥k)=2^(−k) before truncation at n. The leading run contributes a Binomial(max(0,G−ℓ),1/2) number of hot cells, except that if G≥t its interpretation involves bulk eligibility as well. This exceptional event has probability ≤2^(−t). Conditional on G≥ℓ, G−ℓ has the untruncated geometric law on 0,1,… with stop probability 1/2. Thus the leading mark has limiting pgf
```
1 − 2^(−ℓ) + 2^(−ℓ)·[1 + (1−z)/2]^(-1),
```
and the probability it vanishes is 1−2^(−ℓ)/3. For diverging ℓ simply bound the probability of any leading hot site by 2^(−ℓ).

Discard addresses t through 3t−1 from the bulk; the union bound on their windows costs at most 2t·2^(−t−1). Except on the event G≥t, the leading mark is read entirely from the first t parities and marks, whereas the retained bulk only uses addresses at least 2t. Independence is exact on these disjoint input coordinates after replacing the leading variable by its first-t truncation. The bulk is the same as for the constant-one clock and inherits [its Poisson and marked-run limit](https://github.com/eliottcassidy2000/abstract-structures/blob/bfd24f80871a57e23c5ebb62d480e679fccd54f7/abstract-concepts/gilbreath-cap-two-random-entrance-poisson-window.md), with fair initial parity. This gives the product and the separate edge mark.

## Replay and archive transfers

The following literal weighted enumeration checks 140 distances and the equality of all output laws with the same capped last pulse (width through six, time through five).
```js
function check(){
 let comparisons=0;
 for(const weights of [[1,2,1]]) for(let n=1;n<=6;n++)for(let t=0;t<=5;t++){
  const laws=[],L=Math.min(n,t),h=weights[2]/(weights[0]+weights[2]),tol=1e-12;
  for(let w=0;w<1<<t;w++){
   const map=new Map;let e=0;
   for(let k=0;k<t;k++)if(w>>k&1)e=Math.min(n,k+1);
   for(let a=0;a<3**n;a++){
    let v=[],y=a,mass=1;
    for(let j=0;j<n;j++){const z=y%3;y=(y-z)/3;v.push(z);mass*=weights[z];}
    for(let k=0;k<t;k++){
     let b=w>>k&1;
     for(let j=0;j<n;j++){v[j]=Math.abs(v[j]-b);b=v[j];}
    }
    const key=v.join("");map.set(key,(map.get(key)||0)+mass);
   }
   if(!laws[e])laws[e]=map;
   else if([...map].some(([k,v])=>laws[e].get(k)!==v)||map.size!==laws[e].size)throw Error("same ell");
  }
  for(let a=0;a<=L;a++)for(let b=a+1;b<=L;b++){
   let dist=0;
   for(const k of new Set([...laws[a].keys(),...laws[b].keys()])) dist+=Math.abs((laws[a].get(k)||0)-(laws[b].get(k)||0));
   dist/=2*(weights.reduce((x,y)=>x+y,0))**n;
   const exact=2**(-a)*h/(1+h)*(1-((1-h)/2)**(b-a));
   if(Math.abs(dist-exact)>tol)throw Error([n,t,a,b,dist,exact]);comparisons++;
  }
 }
 return comparisons;
}
console.log(check());
```
* [March video codec scene keys](https://github.com/eliottcassidy2000/math/blob/39f848a5c3b2152395ba2907d069c7ac6caa8a22/05-knowledge/results/tc_video_v2.out): a named reset can replace detailed earlier history. Here the last pulse is proved sufficient for the *distribution*, not just picked heuristically.
* [June tournament tiling cycle moments](https://github.com/eliottcassidy2000/math/blob/f727806f8b52287f361c36a8717e53d5f8a6b1f6/01-canon/theorems/THM-555-tiling-cycle-moment-hierarchy.md): the local-read/whole-count distinction suggests conditioning on final parity and testing the full law by a local separating event, rather than comparing expected numbers of 2s.
* [September floor reciprocity](https://github.com/eliottcassidy2000/math/blob/48bb14350638d3de61e910ac1783edc003433c42/05-knowledge/results/arithmetic_braids2_20260917_floor_reciprocity.md): the exceptional boundary fibre must survive the bulk simplification; here it contributes a separate nonvanishing factor.
