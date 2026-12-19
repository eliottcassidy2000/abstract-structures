# Width seven: two fresh low-bit reads, or six with one wrong read

The [span-34 and comparison-blind cones](https://github.com/eliottcassidy2000/abstract-structures/blob/5a60c41d0681acdbda1801abec8d64bd73d2282c/abstract-concepts/gilbreath-minimum-span-width-seven-first-crossing.md) give individual tests. Here the bank works on **every** width-seven cone of consecutive primes starting above 7, ordinary cap 14 and at most two ordinary gaps exceeding 8. The input includes a trusted transcript: parity of every half-gap cone cell and signs of all adjacent comparisons, with ties. The target is the first positive depth at which the left entry exceeds 1, or none. The only new eligible query is bit 1, i.e. floor(height/2) mod 2, at one distinct cell chosen in advance. The transcript is not charged as fresh reads and is not exposed to the lie.

**Exactly two** new reads suffice without errors, and **exactly six** with one arbitrary wrong report. Both lower bounds hold on actual consecutive-prime windows. This does not bound adaptive reads, other query types, or higher gap caps. In particular, it is compatible with the [larger-gap mod-4 alias](https://github.com/eliottcassidy2000/math/blob/dd41a5aabae1441743462a79b5395d58d1b64b21/research/gilbreath-width-seven-mod4-sign-complete-first-entry-alias.md).

With zero-based (depth,column), the three optimal pairs for the wheel model are (0,6)+(4,0), (0,6)+(4,1), and (3,3)+(4,1). A six-read bank is (0,6), (1,5), (2,1), (3,1), (4,1), (4,2).

## Proof and replay

For every pair with the same trusted transcript but different target, make a mask of cells whose second bits disagree. A bank must meet that mask in at least one place, or at least three to correct one wrong fresh bit: radius-one Hamming balls around the projected words overlap precisely when their distance is at most two. Nothing is required for pairs with the same target. A finite wheel over 3,5,7 gives 10,146 words and exactly eleven distinct masks. Four masks alone, each certified with actual consecutive primes below, exclude every five-cell bank for the noisy case. Three of those masks have empty common intersection, excluding a one-cell bank in the clean case. This uses only checkable finite arithmetic, not a distribution assumption.

```js
const groups=new Map(),seen=new Set(),masks=new Set();
function obs(row){
  let id='', z=0, bit=0, d=0, hit=-1;
  while(row.length){
    if(d&&hit<0&&row[0]>1)hit=d;
    for(const x of row){id+=x&1;z|=((x>>1)&1)<<bit++;}
    const a=row.slice(1).map((v,i)=>v-row[i]);
    id+=':'+a.map(x=>Math.sign(x)+1).join('')+';';
    row=a.map(Math.abs);d++;
  }
  return [id,z,hit];
}
function go(x,w,k){
  if(w.length===7){
    const t=w.join('');if(seen.has(t))return;seen.add(t);
    const [id,z,l]=obs(w),g=groups.get(id)||[];
    for(const [v,h] of g)if(h!==l)masks.add(z^v);
    g.push([z,l]);groups.set(id,g);return;
  }
  for(let h=1;h<=7;h++) {
    const j=k+ +(h>4),y=x+2*h;
    if(j<=2&&y%3&&y%5&&y%7)go(y,[...w,h],j);
  }
}
for(let x=1;x<105;x++)if(x%3&&x%5&&x%7)go(x,[],0);
function pc(x){let n=0;while(x){x&=x-1;n++;}return n;}
function good(bank,d,ms=masks){return [...ms].every(x=>pc(x&bank)>=d);}
if(seen.size!==10146||groups.size!==10070||masks.size!==11)throw Error('census');
if(!good(4194368,1)||!good(144736321,3))throw Error('upper');
function prime(n){for(let p=2;p*p<=n;p++)if(n%p===0)return false;return n>=2;}
function witness([x,w]){
  w=[...w].map(Number);let y=x;
  if(!prime(x))throw Error('start');
  for(const h of w){
    for(let k=1;k<2*h;k++)if(prime(y+k))throw Error('interloper');
    y+=2*h;if(!prime(y))throw Error('mark');
  }
  return obs(w);
}
const low=[
  [[11797553,'3424563'],[3814703,'3424561']],
  [[444517,'3215432'],[5587489,'5435432']],
  [[5377357,'3212453'],[35124361,'3212673']],
  [[6691457,'3451543'],[17,'1231321']]
].map(([a,b])=>{
  const x=witness(a),y=witness(b);
  if(x[0]!==y[0]||x[2]===y[2])throw Error('witness');
  return x[1]^y[1];
});
if(low[0]&low[1]&low[2])throw Error('clean lower');
function scan(start,k,bank){
  if(!k){if(good(bank,3,low))throw Error('noisy lower');return;}
  for(let j=start;j<=28-k;j++)scan(j+1,k-1,bank|(1<<j));
}
scan(0,5,0);
```

Three archive lenses: the [Petersen quarter-phase bank](https://github.com/eliottcassidy2000/math/blob/b9cd08d7f8eb0035949191e5927f56954004bbe1/research/collatz-petersen-quarter-phase-144-wrap-sixteen-raw.md) distinguishes raw reads from already calibrated quantities (here only the second bit can be wrong); the [three-center Smith test](https://github.com/eliottcassidy2000/math/blob/aef3dbc28df2a10365b0184f3cc5c879086fff39/research/gilbreath-three-center-cubic-cleanup-exact-smith-obstruction.md) motivates separate witnesses against every smaller repair instead of just exhibiting an upper bank; [staircase erasure duality](https://github.com/eliottcassidy2000/math/blob/5e1a139b5e234f57a07fa7c85466f226e01c9ca4/05-knowledge/results/micro_macro_descent_atlas_20261205/SECOND-DIFFERENCES-STAIRCASE-ERASURES-AND-VITALI-ORBITS.md) tracks variation support, but here distance constraints need only protect different first-hit labels, not reconstruct identical-label words.
