# Width 52: later periods do not save fixed fault-tolerant reads

The [one-fault frontier](https://github.com/eliottcassidy2000/math/blob/be9edc36eaefd2605a096b02904c27e5224664d0/research/heraclitus-gilbreath-width52-fault-read-wait-frontier.md) never selects the same phase residue twice. Allow arbitrarily many full periods, and allow distinct physical appends with the same phase residue to be selected. The minimum fixed bank still has **nine reads for one wrong answer**, or **five reads for one flagged erasure**. Both earliest deadlines are unchanged, respectively 26 and 58: those are less than a period, so repeated residues cannot affect their lower bounds. The products, collars and old apex parity remain exact, and candidates share the appended parity sequence.

Each phase gives a column marking the signed trades separated by that read. The [93-trade census and Lucas replay](https://github.com/eliottcassidy2000/abstract-structures/blob/7c8a738f00a072913f6d911b6e74c43e65317e52/abstract-concepts/gilbreath-future-apex-parity-read-time-frontier.md) give 38 distinct nonzero columns. An unlimited-wait bank is precisely a multiset of these columns. For a demand d, no column needs multiplicity above d. For one erasure d=2, deleting any one read from a hypothetical four-read bank would yield a three-read ordinary cover, impossible by the existing exact replay. For one wrong read d=3: two radius-one binary balls overlap if their centers differ in at most two reports, and are disjoint otherwise. Thus every trade needs three hits. The exhaustive search below excludes every multiset of size at most eight, in 754,692 nodes. The earlier nine-read witness still works.

Branch on an unsatisfied trade. In any completion there is a first column in the chosen order that covers this trade and is used at all. Enumerate that column and its whole multiplicity, excluding earlier columns that cover the selected trade. Leave columns outside that trade available; the unexplored phases can all be scheduled in later periods. The branch order is purely a speed choice. A cap aborts the check, never certifies a lower bound.

## Exact replay

Append to the linked 93-trade census (variables Z and pp).

```js
const phase=Array.from({length:64},(_,t)=>Z.map(D=>pp(D,52+t)).join(""));
const P=[...new Set(phase)].filter(s=>s.includes("1"));
const cover=P.map(v=>[...v].flatMap((b,j)=>b==="1"?[j]:[]));
const cod=Z.map((_,j)=>P.flatMap((v,i)=>v[j]==="1"?[i]:[]));
function solve(k,d,cap=4e6){
 let nodes=0;const R=Array(cod.length).fill(d),A=Array(P.length).fill(d),S=Array(P.length).fill(0);
 function dfs(left){
  if(++nodes>cap)throw Error("cap");
  let pick=-1,score=Infinity;
  for(let j=0;j<R.length;j++)if(R[j]>0){
   if(R[j]>left)return false;let count=0,types=0;
   for(const i of cod[j]) if(A[i]){count+=A[i];types++;}
   if(count<R[j])return false;
   if(types/R[j]<score){score=types/R[j];pick=j;}
  }
  if(pick<0)return true;
  const opts=cod[pick].filter(i=>A[i]).sort((a,b)=>cover[b].filter(j=>R[j]>0).length-cover[a].filter(j=>R[j]>0).length);
  const old=[];
  for(const i of opts){
   const max=A[i];old.push([i,max]);A[i]=0;
   for(let q=1;q<=Math.min(max,left);q++){
    S[i]++;for(const j of cover[i])R[j]--;
    if(dfs(left-q))return true;
   }
   const q=Math.min(max,left);S[i]-=q;for(const j of cover[i])R[j]+=q;
  }
  for(const [i,v] of old)A[i]=v;
  return false;
 }
 try{const ok=dfs(k);return {nodes,sol:ok?S.flatMap((v,i)=>v?[[phase.indexOf(P[i])+1,v]]:[]):null};}catch(e){return {nodes,cap:true}}
}
const out=solve(8,3);
if(P.length!==38 || out.cap || out.nodes!==754692 || out.sol!==null) throw Error("lower bound");
for(const [times,d] of [[[1,4,34,51,58],2],[[1,2,3,4,8,19,21,24,26],3]]){
  if(Z.some(D=>times.reduce((s,t)=>s+pp(D,51+t),0)<d)) throw Error("upper bound");
}
```

This fixed bank is uniform over the exact initial observations; nothing here rules out better product-conditioned or feedback protocols. It does not reconstruct integer gaps or produce regularity in the prime-2 wall. The nearby [actual-prime fifth-append obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/f9e7129714891a0ee3bf1ba3d22ecd31bb7b8896/abstract-concepts/gilbreath-width35-delayed-product-trade-on-consecutive-primes.md) only concerns width 35 and must not be promoted to a width-52 realizability assertion.

## Archive connections

- [Shared Collatz tape](https://github.com/eliottcassidy2000/math/blob/e66f654687b93729de79ca5208ebf1606348147f/01-canon/theorems/THM-4564-two-orbits-read-one-tape-alignment-coupling-of-collatz-exponent-streams.md): an alignment of two readers on one tape gives an exact relation but does not identify the two physical reads. A new phase copy here likewise supplies a fresh report, but not a fresh separating column.
- [Hamilton-product tournament coupling](https://github.com/eliottcassidy2000/math/blob/8fa31f36a6e3778842fab92452cccb1984853835/04-computation/tournament_toolkit/tournament_toolkit/quaternion.py): identifying signed blocks before recording orientation would collapse (ij=k) and (ji=-k). Here the discarded global trade sign is provably safe only because the distance constraints use XOR support, not integer apex values.
- [Chord-necklace certificate](https://github.com/eliottcassidy2000/math/blob/7e8dfecbcc050135f2613f6064092d68d49de5ea/05-knowledge/results/session103_words_necklaces_20261029/necklaces/check_chord_necklaces.py): quotient by rotation for object classification while keeping a representative for a marked observation. Here quotient by equal phase columns for cost, then restore physical timestamps to evaluate a deadline.
