# A unique cap-seven length-nine prime run through a trillion

**Finite-exact.** Extend [Shannon's cap-seven census through a hundred billion](https://github.com/eliottcassidy2000/math/blob/5ed8c788400fc4a375abce63e669a713aa6daec0/research/shannon-gilbreath-cap-seven-sharp-eight-hundred-billion.md) to prime start at most (10^{12}). Among consecutive odd prime half-gaps bounded by seven, the longest run of strictly positive multiples of three in the third absolute-difference row is **nine**. Exactly one start attains that length: **591,027,781,433**. The half-gap word is `765154515673`; its third row is nine threes.

The 13 consecutive primes in the witness are
```
591027781433 591027781447 591027781459 591027781469 591027781471 591027781481 591027781489 591027781499 591027781501 591027781511 591027781523 591027781537 591027781543
```
All were independently trial-divided by every odd divisor through their square roots. The following (offset, least prime factor) pairs certify that every omitted even offset is composite; odd offsets from an odd start are even:
```
[[2,5],[4,3],[6,334177],[8,19],[10,3],[12,5],[16,3],[18,37],[20,11027],[22,3],[24,67],[28,3],[30,7],[32,5],[34,3],[40,3],[42,5],[44,7],[46,3],[50,29],[52,3],[54,11],[58,3],[60,127],[62,5],[64,3],[70,3],[72,5],[74,47],[76,3],[80,13],[82,3],[84,19],[86,7],[88,3],[92,5],[94,3],[96,34319],[98,11],[100,3],[102,5],[106,3],[108,23]]
```
At this specific prime witness the skipped site +6 needs a factor of 334177, its least prime factor. That is a property of this translation, not a claim about the smallest cutoff of a CRT guard for the word. Compare [a small-factor guard for a different, cap-eleven word](https://github.com/eliottcassidy2000/math/blob/92e80f76293467111a54004f7da8c596eda3b8fe/research/nemenyi-gilbreath-cap-eleven-adjacency-guard-307.md), which guarantees adjacency only *if* the marked forms hit primes. The other all-prime length-nine translation above 2000 starts at 851,851,414,823 and fails adjacency at +8, +24 and +84.

## Exact finite census

The positive multiple-of-three condition on row three is equivalent to consecutive second-row entries having equal residue mod 3 and unequal values. The cap-seven wheel through 11 has longest lengths 14, 7 and 0 in second-row lanes 0, 1 and 2 respectively. Only lane 0 needs a large-start census for lengths ≥9. An independent word trie with one allowed-start bitmask at each of 3, 5, 7 and 11 reproduced all six word counts and every word's phase count in the table. For starts at most 2000, direct consecutive-prime enumeration independently covers the small-prime exceptions; the maximum there is four, at 937.

The exhaustive CRT enumeration below lifts through 29, screens marked sites through 1999, and trial-divides each remaining mark through its square root. The columns count word-start pairs above 2000 (not pooled starts). At length nine one additional all-prime small translate starts at 53 and skips eight primes. At length ten there are no all-prime starts, which also excludes any longer run by its prefix; later rows are recorded as an audit.

| Length | Words | CRT lifts searched | Survived sieve | All-prime starts above 2000 | Consecutive starts |
|---:|---:|---:|---:|---:|---:|
| 9 | 12 | 354979463 | 9625 | 2 | 1 |
| 10 | 7 | 95262643 | 1173 | 0 | 0 |
| 11 | 4 | 15441232 | 95 | 0 | 0 |
| 12 | 3 | 8958701 | 23 | 0 | 0 |
| 13 | 2 | 5063609 | 6 | 0 | 0 |
| 14 | 1 | 2337050 | 0 | 0 | 0 |

## Replay

Graph/CRT routines adapted from [Shannon's cap-six proof](https://github.com/eliottcassidy2000/math/blob/087df022d5c6a67d379e9527f73b91d9a0b009e0/research/shannon-gilbreath-cap-six-sharp-seven-trillion.md). No probabilistic primality test is used.

```js
const W0=1155, D=(a,b,c)=>Math.abs(Math.abs(a-b)-Math.abs(b-c));
const U=x=>[3,5,7,11].every(p=>x%p!==0);
function graph(H,R){
 let G=new Map;
 for(let u=0;u<W0;u++)if(U(u))
 for(let a=1;a<=H;a++)for(let b=1;b<=H;b++)for(let c=1;c<=H;c++){
  if(!U(u-c)||!U(u-c-b)||!U(u-c-b-a)||D(a,b,c)%3!==R)continue;
  let L=[];
  for(let d=1;d<=H;d++)if(U(u+d)&&D(b,c,d)%3===R&&D(b,c,d)!==D(a,b,c))
   L.push(1000*((u+d)%W0)+100*b+10*c+d);
  G.set(1000*u+100*a+10*b+c,L);
 }
 return G;
}
function maxwalk(G){
 let memo=new Map,active=new Set;
 function h(x){if(memo.has(x))return memo.get(x);
  if(active.has(x))throw Error('cycle');active.add(x);
  let m=0;for(let y of G.get(x))m=Math.max(m,1+h(y));
  active.delete(x);memo.set(x,m);return m;
 }
 let m=-1;for(let x of G.keys())m=Math.max(m,h(x));return m;
}
function catalog(H,R,L){
 let G=graph(H,R),out=new Map;
 function rec(v,w,k,s){
  if(!k){if(!out.has(w))out.set(w,new Set);out.get(w).add(s);return;}
  for(let u of G.get(v))rec(u,w+(u%10),k-1,s);
 }
 for(let v of G.keys()){
  let w=String(v%1000),s=(Math.floor(v/1000)-[...w].reduce((z,c)=>z+ +c,0)+W0)%W0;
  rec(v,w,L,s);
 }
 return out;
}
const flag=new Uint8Array(1000002),ps=[];
for(let p=2;p<flag.length;p++)if(!flag[p]){ps.push(p);for(let j=p*p;j<flag.length;j+=p)flag[j]=1;}
function least(n){for(let p of ps){if(p*p>n)return 0;if(n%p===0)return p;}throw Error('bound');}
function scan(w,phase,X){
 let o=[0];for(let g of w)o.push(o.at(-1)+2*+g);
 let os=new Set(o),A=[...phase].map(s=>{let a=2*s%1155;return a%2?a:a+1155;});
 let W=2310;
 for(let p of [13,17,19,23,29]){
  let B=[];for(let a of A)for(let j=0;j<p;j++){let b=a+j*W;if(o.every(x=>(b+x)%p))B.push(b);}
  A=B;W*=p;
 }
 const block=ps.filter(p=>p>=31&&p<2000);
 const tab=block.map(p=>{let a=new Uint8Array(p);for(let x of o)a[(p-x%p)%p]=1;return a;});
 let tested=0,live=0,allPrime=[],adj=[],maxReject=0,small=[];
 function inspect(n,recordSmall=false){
  for(let x of o){let d=least(n+x);if(d){if(!recordSmall)maxReject=Math.max(maxReject,d);return;}}
  let missing=[];for(let x=2;x<o.at(-1);x+=2)if(!os.has(x)&&!least(n+x))missing.push(x);
  if(recordSmall){small.push([n,missing]);return;}
  allPrime.push([n,missing]);if(!missing.length)adj.push(n);
 }
 for(let a of A)for(let n=a;n<=X;n+=W){if(n<=2000)continue;tested++;
  let ok=true;for(let i=0;i<block.length;i++)if(tab[i][n%block[i]]){ok=false;break;}
  if(!ok)continue;live++;inspect(n);
 }
 for(let n=3;n<=2000;n+=2)inspect(n,true);
 return {w,classes:A.length,tested,live,allPrime,adj,maxReject,small};
}


const expected=[[9,12,354979463,9625,[["765154515673",851851414823,[8,24,84]],["765154515673",591027781433,[]]],[[53,[6,8,20,36,50,54,84,96]]]],[10,7,95262643,1173,[],[]],[11,4,15441232,95,[],[]],[12,3,8958701,23,[],[]],[13,2,5063609,6,[],[]],[14,1,2337050,0,[],[]]];
if([0,1,2].some((r)=>maxwalk(graph(7,r))!==[14,7,0][r])) throw Error('wheel limits');
const psmall=ps.filter(p=>3<=p&&p<=2300);
let smallMax=0;
for(let i=0;psmall[i]<=2000;i++){
 let g=[];
 for(let j=i;j+1<psmall.length&&(psmall[j+1]-psmall[j])/2<=7;j++)
  g.push((psmall[j+1]-psmall[j])/2);
 for(let k=0;k<3;k++)g=g.slice(1).map((x,i)=>Math.abs(x-g[i]));
 let L=0;while(g[L]>0&&g[L]%3===0)L++;
 smallMax=Math.max(smallMax,L);
}
if(smallMax!==4)throw Error('small-start scan');
for(const target of expected) {
 const L=target[0], A=[...catalog(7,0,L)].map(([w,p])=>scan(w,p,1e12));
 const actual=[L,A.length,A.reduce((s,x)=>s+x.tested,0),A.reduce((s,x)=>s+x.live,0),
   A.flatMap(x=>x.allPrime.map(y=>[x.w,...y])),A.flatMap(x=>x.small)];
 if(JSON.stringify(actual)!==JSON.stringify(target)) throw Error(JSON.stringify(actual));
 console.log(actual);
}
```

## Three archive transfers

- [Common refinement of two tetrahedral cube packings](https://github.com/eliottcassidy2000/math/blob/4faf962d77b22751d14e3ad549287dec8270bf9d/05-knowledge/results/tournament_cube_common_refinement_chair_20261209.md): overlaying preserves parent incidence. Here the exact pair of lanes is the marked-prime address list and its complementary skipped-address list; neither can replace their joint inspection.
- [Odd-cycle spectral slack and covering radius](https://github.com/eliottcassidy2000/math/blob/2c94880c0bfd3d2355a27f139e558fbf72eb8886/07-reflections/both-covering-min-columns-are-the-cycle-spectral-slack-ramanujan-and-covering-radius-opus-20260630.md): a cycle's spectral gap is not an exact covering certificate. In the same sense, the wheel ceiling fourteen is stronger than an unrestricted search but says nothing on its own about where the first actual prime coverage occurs.
- [Stern–Brocot inverse for the one-apex channel](https://github.com/eliottcassidy2000/math/blob/d453fd2f0882b2e7d346a2e583b769cdacdc65b4/05-knowledge/results/fermat_flip_stern_20261117/README.md): an inverse retaining parent choices suggested checking the wheel language from the start as well as from terminal triples. The independent word trie retained every start phase as a product of four residue bitmasks.

This neither settles the all-height cap-seven maximum nor proves Gilbreath's conjecture.
