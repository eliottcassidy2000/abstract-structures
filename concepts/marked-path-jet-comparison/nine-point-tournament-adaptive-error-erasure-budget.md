# Feedback saves layers in the signed nine-point tournament register

[Cauchy's fixed-bank theorem](https://github.com/eliottcassidy2000/math/blob/97c336c12c99294485890541fcdc1751489f8c71/research/cauchy-nine-point-tournament-register-sharp-fault-budget.md) gives 7, 11 and 15 layers with one, two and three lies. For adaptive selection, the exact budgets are 6, 9 and 12. Each path uses distinct physical oriented layers; the strategy may use an orientation and its converse as separate layers. For one lie and e=0,...,4 announced erasures the exact budget is 6+e, and for two lies and e=0,...,3 it is 9+e. With one lie and zero/one erasures these are possible even when a query and its converse count as the same layer. With one lie and two erasures, that stricter convention is impossible (at most eight possible reads, and the exact eight-read search fails).

## Exact model and lower bounds

Index the four inverse pairs of nonzero differences by j=0,1,2,3; target 2j+b uses sign b. Query mask q returns bit (q_j XOR b). This is the full bank of sixteen Cayley orientations. The model applies to both nine-point point groups C9 and C3². It does not distinguish their underlying addition laws if the pair labels alone are queried.

For k un-erased questions and f lies there are at least 8 times sum_{i≤f} binom(k,i) different full transcripts, by padding early answers and counting honest/lie choices for each target. Distinct successful targets cannot share a transcript. This rules out five reads for f=1 and eight for f=2. An adversary erasing the initial e queries gives corresponding mixed lower bounds, even allowing repeats. The sphere test alone permits eleven with three lies; the exact recurrence below rules that budget out even with unlimited repeats.

For a complete exact computation keep each target's number of discrepancies, truncating at f+1; remaining time; remaining erasures; and the physical masks already used. For mode 0 allow repeats, mode 1 use each of the sixteen at most once, mode 2 use eight fixed representatives up to converse. At every node a query succeeds iff each permitted zero, one, and erased branch succeeds. The prune at a node with r remaining attempts and k erasures is the same volume bound after the adversary spends all k erasures at once: a surviving hypothetical target with current cost x then needs sum_{i≤f-x} binom(r-k,i) different leaves. The exact search below constructs a policy or proves one cannot exist. In the reported positive cases the second procedure replays the returned policy without that volume pruning.

```javascript
function solve(f,s,n,mode){
const masks=Array.from({length:mode===2?8:16},(_,q)=>Array.from({length:8},(_,i)=>((q>>(i>>1))^(i&1))&1));
const max=f+1, M=new Map(), T=new Map(), W=Array.from({length:n+1},(_,r)=>Array.from({length:f+2},(_,x)=>{if(x>f)return 0;let b=1,w=1;for(let j=1;j<=Math.min(r,f-x);j++){b=b*(r-j+1)/j;w+=b;}return w;}));
function win(a,r,k,u){
 if(a.filter(x=>x<=f).length<=1)return true;
 if(r<k||a.reduce((v,x)=>v+W[Math.max(0,r-k)][x],0)>2**(r-k))return false;
 const key=a.join("")+"/"+r+"/"+k+"/"+u;if(M.has(key))return M.get(key);
 for(let q=0;q<masks.length;q++)if(!mode||!(u>>q&1)){
 const v=mode?u|(1<<q):0, L=a.map((x,i)=>Math.min(max,x+masks[q][i])),R=a.map((x,i)=>Math.min(max,x+1-masks[q][i]));
 if((!k||win(a,r-1,k-1,v))&&win(L,r-1,k,v)&&win(R,r-1,k,v)){T.set(key,q);M.set(key,true);return true}
 }
 M.set(key,false);return false
}
const result=win(Array(8).fill(0),n,s,0);
return {result, states:M.size, tree:T};
}
function replay(f,s,n,mode,T){
 function check(a,r,k,u){
  if(a.filter(x=>x<=f).length<=1)return true;
  if(!r)return false;
  const q=T.get(a.join("")+"/"+r+"/"+k+"/"+u);
  if(!Number.isInteger(q)||q<0||q>=(mode===2?8:16)||(mode&&(u>>q&1)))return false;
  const v=mode?u|(1<<q):0;
  for (const answer of [0,1]){
   const b=a.map((x,i)=>Math.min(f+1,x+((((q>>(i>>1))^(i&1))&1)!==answer)));
   if(!check(b,r-1,k,v))return false;
  }
  return !k||check(a,r-1,k-1,v);
 }
 return check(Array(8).fill(0),n,s,0);
}
const yes=[[1,0,6,2],[1,1,7,2],[1,2,8,1],[1,3,9,1],[1,4,10,1],
 [2,0,9,1],[2,1,10,1],[2,2,11,1],[2,3,12,1],[3,0,12,1]];
const no=[[1,2,8,2],[3,0,11,0]];
for(const c of yes){const r=solve(...c);if(!r.result||!replay(...c,r.tree))throw c;}
for(const c of no)if(solve(...c).result)throw c;
```

## Archive connections

- [Row-161 interval erasures](https://github.com/eliottcassidy2000/math/blob/329b0c1fb0e15599065d8e90e43b14b980f0106f/research/gilbreath-row161-four-through-seven-interval-erasures.md): different physical checks with correlated outputs can be essential; treating equivalent tests as already spent would erase the separate converse option.
- [Torus-voltage audit](https://github.com/eliottcassidy2000/math/blob/329b0c1fb0e15599065d8e90e43b14b980f0106f/05-knowledge/results/torus_voltage_and_halfplane_forcing_20261020/audit/AUDIT.md): the audit tracks period coordinates rather than only a quotient vertex. Here used-mask history plays that role in an otherwise identical discrepancy state.
- [Toothpick phase-word landing](https://github.com/eliottcassidy2000/math/blob/329b0c1fb0e15599065d8e90e43b14b980f0106f/01-canon/theorems/THM-1256-binary-phase-word-landing-and-toothpick-run-break.md): a binary word and a legal run are different objects; the recursion here must require every possible corrupted run to have a legal, unambiguous landing.
