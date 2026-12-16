# The 73-prime gap-ten ceiling at finite starting height

The [near-extremal census](https://github.com/eliottcassidy2000/abstract-structures/blob/a24b0b6d1ba4315baca8f6b4ec836b56e06e4ede/concepts/guarded-computation/gilbreath-gap-ten-near-extremal-deletion-versus-end-extension.md) supplies 1,844 normalized admissible 73-site templates. The [first height test](https://github.com/eliottcassidy2000/math/blob/c80b83ec5d62d5f11631faccce7b46419104b57d/research/gilbreath-gap-ten-73-runs-start-height-and-cooling-census.md) eliminates all starts through 10^22. This scan uses a different front modulus and extends that bound.

**No 73-prime run with full gaps at most 10 starts at or below 10^23.** There are 24,518,762 named candidates after the front wheel; 1 remain through prime 139, and prime 149 eliminates the last. Thus at this start height the unconditional upper bound for actual runs is 72.

For every template record all start classes u modulo W=37#=7,420,738,134,810. There are 2,006 named pairs (template,u); some u may occur with more than one template. For each such pair, each candidate start is u+kW. At an unused prime q the rule is precisely that u+kW hits none of the residues -v for marked offsets v. Enumerate jointly at the first 6 unused primes by CRT before scanning bounded multipliers. The final zero count includes all starts above 349, including both orientations. Starts ≤349 were checked simply by sieving through 349+720, which contains all 73 primes of any putative run in this range; the maximum for these small starts is 30. The bound of 72 follows because a longer run would start with a valid 73-site prefix.

The scan covers marked prime candidates, so no additional assumption about interior composite guards is needed. It does not prove the global maximum or a restriction on unconstrained Gilbreath cones.

## Replay

Input V is the 73-site layer from the [previous exact replay](https://github.com/eliottcassidy2000/abstract-structures/blob/a24b0b6d1ba4315baca8f6b4ec836b56e06e4ede/concepts/guarded-computation/gilbreath-gap-ten-near-extremal-deletion-versus-end-extension.md), i.e. the arrays in its K list at n=73. Running the following function at the indicated parameters reproduces the filters.

```js
function scan(V,B,Pmax,cut,frontN=5){
const W=7420738134810n, ps=[2,3,5,7,11,13,17,19,23,29,31,37], pp=[];
for(let p=41;p<=Pmax;p+=2){let prime=true;for(let q=3;q*q<=p;q+=2)if(p%q===0){prime=false;break;}if(prime)pp.push(p);}
let tallies=Array(pp.length+1).fill(0), got=[], seen=0, startMin=null, sum=0, classes=0;const bw=pp.map(p=>Number(W%BigInt(p)));
if(B/W>=BigInt(Number.MAX_SAFE_INTEGER))throw Error('unsafe');
for(let i=0;i<V.length;i++){
 const v=V[i];let R=[0],P=1;
 for(const p of ps){const bank=new Uint8Array(p).fill(1);for(const d of v)bank[(p-d%p)%p]=0;
 const t=[];for(const x of R)for(let k=0;k<p;k++){const z=x+k*P;if(bank[z%p])t.push(z);}R=t;P*=p;}
 classes+=R.length;
 const units=pp.map(p=>{const a=new Uint8Array(p).fill(1);for(const d of v)a[(p-d%p)%p]=0;return a;});
 for(const u of R){
  const cap=Number((B-BigInt(u))/W);
  const lower=Math.max(0,Math.floor((cut-u)/Number(W))+1);
  if(cap<lower)continue;
  let K=[0],period=1;
  const G=pp.map((p,j)=>{const up=u%p, b=bw[j];return Uint8Array.from({length:p},(_,k)=>units[j][(up+b*k)%p]);});
  for(let i=0;i<frontN;i++){const q=pp[i],a=[];for(const s of K)for(let j=0;j<q;j++){const r=s+j*period;if(G[i][r%q]&&r<=cap)a.push(r);}period*=q;K=a;}
  for(let s of K)for(let k=s;k<=cap;k+=period){if(k<lower)continue;let j=frontN;tallies[j]++;while(j<pp.length&&G[j][k%pp[j]])tallies[++j]++;
   if(j===pp.length){const h=String(BigInt(u)+BigInt(k)*W);got.push([i,h]);if(startMin===null||BigInt(h)<BigInt(startMin))startMin=h;}}
 }
}
return {support:V.length,classes,tallies,pp,got:got.slice(0,100),gotN:got.length,startMin};
}
const primes=[];
for(let n=2;n<=349+720;n++)
 if(primes.every(p=>p*p>n||n%p))primes.push(n);
let start=2,len=1,best=1;
for(let i=1;i<primes.length;i++){
 if(primes[i]-primes[i-1]>10){start=primes[i];len=0;}
 len++;
 if(start<=349)best=Math.max(best,len);
}
if(best!==30)throw Error("small start");
console.log(scan(V,10n**23n,349,349,6));
```

## Independently drawn archive connections

- [Degree-eighteen C–D bank](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2316-degree-eighteen-cd-linear-ratio-closure.md): a finite weighted-normal-form bank allows a separate exact certificate at each case. Here the normalized site bank is separate from the start-height test; neither substitutes for the other.
- [Frattini integral glue](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_shtuka_one_glue_all_frattini_rank_ge3_20261210.md): separate local witnesses need not combine to the required global one. Here the CRT applies to each fixed (template,start) family, not to a union of unrelated surviving offsets.
- [Tournament anti-automorphisms](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/anti_aut_involution_existence.py): a useful distinguished involution need not describe every symmetry. Reflection pairs the normalized templates, but it sends a forward start to an address reflected about the far endpoint, so it does not preserve the bounded start interval. Both orientations were checked.

## Exact odd left-wall transfer

The [cap-fourteen cooling note](https://github.com/eliottcassidy2000/math/blob/0add310729fbf744ce4db8cd522a7a61bc05f847/research/gilbreath-cap-fourteen-exact-left-boundary-cooling-budget.md) makes it useful to check the entire transfer rather than just an interior apex bit. For each capped template use the even tail of full gaps. If c_i is the first value in its i-th absolute-difference row, an odd incoming boundary h exits with successive updates h←|h−c_i|. This follows directly by updating the first entry against the first tail entry and leaving the rest of the tail unchanged. Put S=Σ c_i. For every one of these templates the exact response is max(1,h−S) on all positive odd h. The ranges of S, including their endpoints, are 46–118 at 73 sites, 50–108 at 74 sites, and 66–88 at 75 sites. In particular, the conditional 73-site patch always cools an input ≤47, and that common threshold is sharp. The controlled boundary still must occur at the proper rank and depth in the actual infinite prime triangle.

The finite verification is exhaustive for the infinite h range: when h≥S+1 the steps only subtract, and smaller odd inputs are tested exactly. On any *validly composed* collection of such staged transfers the S budgets add by the max formula. This does not mean adjacent prime blocks automatically supply those stages.

```js
function cool(V){
 let lo=Infinity,hi=-1;
 for(const v of V){
  let a=v.slice(1).map((x,i)=>x-v[i]), c=[];
  while(a.length){c.push(a[0]);a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));}
  const S=c.reduce((s,x)=>s+x,0);
  for(let h=1;h<=S+1;h+=2)
   if(c.reduce((z,x)=>Math.abs(z-x),h)!==1)throw Error("cooling");
  lo=Math.min(lo,S);hi=Math.max(hi,S);
 }
 return [lo,hi];
}
```
