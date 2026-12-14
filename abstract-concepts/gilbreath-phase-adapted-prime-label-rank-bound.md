# Endpoint-adapted prime-label rank cuts out larger permanent terminal budgets

**Unconditional all-later exclusion with finite rank witnesses.** On the prime half-gap tape, for every endpoint n≥4,195,328, every wall path to one of the r+1 newest gaps has more than H odd skipped siblings if r+H≤1,021. Already n≥1,049,088 suffices for r+H≤509. The integer bill is at least as large. This does not exclude unbounded budgets or all moving middle origins.

Start with [Erdős's prime-label rank test](https://github.com/eliottcassidy2000/math/blob/5e30cdd44dc55ec48f33007aaf59f71fa6f738ff/research/gilbreath_terminal_band_prime_label_rank_permanent_deadlines_20261214.md) and [Gauss's improved cutoff accounting](https://github.com/eliottcassidy2000/math/blob/2aaf26a8c28837f5a23e24a334abf26d522dafd0/research/gilbreath_terminal_rank_cut_after_bad_step_20261214.md). The fixed aligned rectangle pays twice for a borrow depending on its column. Instead choose the rectangle's starting phase to match the endpoint. The cost of this move is that the prime audit must certify *every* starting phase, not just one rectangle.

## One exceptional column absorbs the borrow

Write b_i=(p_i−1)/2 mod 2 with p_0=3, n the number of top half-gaps, and c the binary Pascal transform of (b_n,...,b_0). Put K=r+H and choose P dyadic, P≥r+1. A path with at most r right deletions and H odd skipped siblings makes c, on indices 1..n, P-periodic between at most K cuts after bad steps. This is Gauss's cut-after-bad-step accounting: on a good stretch the marked read is Δ^e c=0 with 1≤e≤r+1, and Δ^P c=Δ^(P−e)Δ^e c shows that the interval can contain the next bad address as its last site. Thus c is one global periodic word plus at most K truncated periodic prefixes and a possible correction at c_0.

Fix a dyadic width B≥P. Take the B-by-B rectangle of b starting at t=(n−P) mod B, namely b_(t+Bx+y) for 0≤x,y<B. If n≥B²+P, the entire rectangle uses inverse read indices k=n−(t+Bx+y)≥P. The global periodic word contributes zero there. The c_0 correction contributes a constant matrix.

For a periodic prefix cut off at h=Pq+a, the inverse transform at k=Pu+b has the form
```
A(b) binom(u−1,q)+C(b) binom(u−1,q−1)   (mod 2).
```
Split residue addresses at a and apply Lucas and the telescoping binomial sum; a negative lower index has value zero. The two coefficient functions A,C use only b=k mod P and therefore only the column. For y≥1, put L=B/P and V=floor((n−P)/B). The chosen phase gives the exact split
```
u−1 = floor((n−P−(t+Bx+y))/P)
    = L(V−x−1) + floor((B−y)/P).
```
Thus there is only **one** borrow phase among all y≥1. Each of the two binomial terms factors via Lucas as a row function times a column function. Each bad cut contributes rank at most 2 there. Adding the c_0 constant costs at most one; restoring the omitted column y=0 costs at most one more for the entire matrix. Hence the full rank is at most **2K+2**. The rank bound can be refined to K+C+2 if only C cut addresses lie in the first P positions of their B-block: outside that strip, q and q−1 have the same high bits and their two terms share a row factor. The numerical certificates below use the simpler uniform bound.

## Actual primes, all phases

For B=1024 the minimum rank over all 1024 starting phases is 1021. For B=2048 the minimum over all 2048 phases is 2045. Take P=512 and P=1024 respectively to support the full budget stated above. These are ordinary F₂ ranks from finite consecutive primes, not a model for the prime labels. To compute them, note that moving the starting phase replaces one column by its one-row downward-address shift from the next block. The segment-tree replay inserts each version only while it is in force and rolls back Gaussian pivots when it leaves that interval. Direct row elimination separately checks sample phases; the cutoff factorization was also tested on 192,000 synthetic entries.

```js
function shiftedRanks(B=1024,lim=17000000){
 const s=new Uint8Array((lim>>1)+1),p=[];
 for(let q=3;q*q<=lim;q+=2)if(!s[q>>1])for(let j=q*q;j<=lim;j+=q+q)s[j>>1]=1;
 const n=B*(B+1);for(let j=3;j<=lim&&p.length<n;j+=2)if(!s[j>>1])p.push(j);
 if(p.length!==n)throw Error("sieve bound");
 const buf=Array.from({length:B},(_,i)=>1n<<BigInt(i)),top=new Array(B);
 for(let y=0;y<B;y++){
  let c=0n;for(let x=0;x<B;x++)if((p[B*x+y]>>1)&1)c|=buf[x];top[y]=c;
 }
 const seg=Array.from({length:2*B},()=>[]);
 function add(l,r,v){for(l+=B,r+=B;l<r;l>>=1,r>>=1){if(l&1)seg[l++].push(v);if(r&1)seg[--r].push(v);}}
 for(let y=0;y<B;y++){add(0,y+1,top[y]);add(y+1,B,(top[y]>>1n)|(((p[B*B+y]>>1)&1)?buf[B-1]:0n));}
 const basis=Array(B).fill(0n),stack=[],ranks=Array(B).fill(0);
 function dfs(node){
  const depth=stack.length;
  for(let v of seg[node])for(let b=B-1;b>=0&&v;b--)if(v&buf[b]){
   if(basis[b])v^=basis[b];else{basis[b]=v;stack.push(b);break;}
  }
  if(node>=B)ranks[node-B]=stack.length;else{dfs(node*2);dfs(node*2+1);}
  while(stack.length>depth){basis[stack.pop()]=0n;}
 }
 dfs(1);const min=Math.min(...ranks),hist={};for(const x of ranks)hist[x]=(hist[x]??0)+1;
 return {B,min,first:ranks.indexOf(min),hist,last:p.at(-1)};
}
const a=shiftedRanks(), b=shiftedRanks(2048,75000000);
if(a.min!==1021||a.first!==43||a.last!==16307021||
   b.min!==2045||b.first!==169||b.last!==71415373)throw Error("rank certificate");
console.log(a,b);
```

The [separate 406-toll certificate from a shorter initial tape](https://github.com/eliottcassidy2000/math/blob/90f20a376d4f974e224314245d11cc6fcb11920d/research/gilbreath_terminal_finite_prefix_uniform_budget_certificate_20261214.md) addresses a different tradeoff. Here the goal is a larger joint budget for all sufficiently late endpoints, with a larger prime-label witness.
