# Cap-six Gilbreath: synchronizing three wheel walks rules out 155-site parity shadows

**Scope.** In any block of consecutive primes above 61 whose full gaps are all at most 12, every existing half-gap difference cell at depth 153 or later is 0 or 1. This is an exact finite wheel exclusion, not a result for uncapped prime gaps or for the boundary at prime 2. The exclusion in fact applies to all 155-site admissible templates with cap 6 in half-gap coordinates, without checking primality or consecutiveness.

## Reduction

The [depth-51 ternary cutoff](https://github.com/eliottcassidy2000/math/blob/c4e795bf043a6b6b3028dd1444fb3fdc013219fc/research/cauchy-gilbreath-cap-six-ternary-cooling.md) and [all-even cone criterion](https://github.com/eliottcassidy2000/math/blob/3e99e73a75ff3c15759906194b205ce0774c0735/research/weil-gilbreath-cap-six-height-two-exact-thirteen-parity-checks.md) imply that a depth at least 153 apex of 2 forces 64-periodic original half-gap parity on the entire cone. In particular its first 155 sites would have 154 gaps with this property. We exclude even this weaker period condition; the remaining 13 parity checks and Lucas bit are not needed for this cutoff.

Use [the wheel-ceiling component recurrence](https://github.com/eliottcassidy2000/abstract-structures/blob/5f3967f40c3cf24a8bd3731033478c67ddb9ed09/abstract-concepts/gilbreath-cap-six-binary-cooling-at-wheel-ceiling.md): at each wheel prime the points in one residue class must be absent, and the choices synchronize by CRT. Bisecting a component at a gap greater than six and dropping components below the requested length cannot lose a feasible subsequence. A gap in that subsequence is an edge of the increasing graph x -> y with 1 <= y-x <= 6, labeled by parity. Prefixing the hypothetical word to exactly 155 sites causes no problem: the period condition restricts to the prefix.

Guess the wheel indices a,b,c of ranks 0,64,128. Two walks from a to b and b to c must have exactly 64 edges each; the third walk starting at c must have 26 edges. Take equal-parity edges simultaneously, freezing the third walk after step 26. This is equivalent in both directions to finding a 64-periodic 154-edge path: concatenate the three walks, which share just their specified endpoints. No graph without the parity synchronization is substituted for this product. The memo state records the current three positions and the step; the endpoints are fixed for each memo table. At each step prune any position from which too few available vertices remain to finish its prescribed length.

## Replay (JavaScript)

```js
const min=155, M=4849845, B=new Uint8Array(M);
for(const p of [3,5,7,11,13,17,19])
  for(let i=0;i<M;i+=p) B[i]=1;
function split(xs, bank){
  let w="", last=null;
  for(const x of xs){
    const d=x-last;
    if(last!==null && d<=6) w+=d;
    else { if(w.length>=min-1) bank.add(w); w=""; }
    last=x;
  }
  if(w.length>=min-1) bank.add(w);
}
let bank=new Set(), cut=1, last=1;
for(let i=2;i<M;i++) if(!B[i]){
  if(i-last>6){cut=i;break;}
  last=i;
}
function* good(){for(let i=cut;i<cut+M;i++) if(!B[i%M]) yield i;}
split(good(),bank);
const positions=w=>{let x=0;return [0,...[...w].map(c=>x+=+c)];};
const sizes=[bank.size];
for(const p of [23,29,31,37,41,43,47,53,59,61]){
  const next=new Set();
  for(const w of bank){
    const xs=positions(w);
    for(let r=0;r<p;r++) split(xs.filter(x=>x%p!==r),next);
  }
  bank=next;sizes.push(bank.size);
}
const T=min-129;
let words=0,nodes=0;
for(const w of bank){
  const xs=positions(w), n=xs.length;
  const adj=xs.map((v,i)=>{
    const row=[[],[]];
    for(let j=i+1;j<n&&xs[j]-v<=6;j++) row[(xs[j]-v)&1].push(j);
    return row;
  });
  let ok=false;
  search: for(let a=0;a<=n-min;a++)
  for(let b=a+64;b<=n-65-T;b++)
  for(let c=b+64;c<=n-1-T;c++){
    const rejected=new Set();
    function go(i,j,k,t){
      if(t===64) return true;
      const key=((i*n+j)*n+k)*64+t;
      if(rejected.has(key)) return false;
      nodes++;
      const I=b-63+t, J=c-63+t, K=n-T+t;
      for(let h=0;h<2;h++) for(const ni of adj[i][h]){
        if(ni>I || (t===63&&ni!==b)) continue;
        for(const nj of adj[j][h]){
          if(nj>J || (t===63&&nj!==c)) continue;
          if(t>=T){ if(go(ni,nj,k,t+1)) return true; }
          else for(const nk of adj[k][h])
            if(nk<=K && go(ni,nj,nk,t+1)) return true;
        }
      }
      rejected.add(key);
      return false;
    }
    if(go(a,b,c,0)){ok=true;break search;}
  }
  if(ok) words++;
}
if(sizes.join(",")!=="30,24,34,38,74,40,58,250,1792,14788,143076"
    || nodes!==5909048 || words!==0) throw Error("certificate mismatch");
```

The first unresolved shorter length in this replay is 154 sites. If the distance test eventually has a survivor at a shorter length, retain the first 64 labels in the state and apply the exact recurrence and Lucas bit rather than interpreting survivor status as an actual prime witness.
