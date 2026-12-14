# Prescribe a whole shared-factor hypergraph across named prime offsets

[Programmable factor-bank columns](https://github.com/eliottcassidy2000/math/blob/998d941f0f581f26ff4ea2f7907c12fdf23f06c8/research/gilbreath_factor_bank_programmable_columns_rule90_20261214.md) keep an existing menu and turn its individual columns on or off. If the menu can be chosen once at design time, an entire family of **cross-column** sharing patterns can be programmed on genuine consecutive-prime blocks.

## The marked statement

Fix a finite set V of address names and a finite family F of subsets of V, each nonempty. Fix the desired number of consecutive primes, physical padding, a finite integer cache and an odd residue class r modulo a modulus D (take gcd(r,D)=1; D a multiple of 4 gives a zero half-gap parity strip). There exist one fixed admissible menu of distinct positive half-offsets a_v and distinct tag primes q_E indexed by the sets E∈F. For **each** chosen subfamily S⊆F, there are infinitely many bounded-span true consecutive-prime blocks, all launches r mod D, such that every named shifted label is composite strictly before its launch's successor. For any two distinct named labels, with column names v,w (possibly v=w in two different prime gaps), their gcd equals
```
product of q_E over E in S containing both v and w.
```
All tags occur to valuation one, and no named label shares a factor with an integer in the finite cache. With a distinct odd label anywhere else in the padded interval, only active tags associated with the marked label can be shared. Taking F to contain all two-element subsets lets **the same menu** realize every simple gcd graph on a single gap, and its repeated incidence pattern across successive gaps. The selected successful prime slots can depend on S; this does not claim that the full integer gap tape is identical in that infinite family.

## CRT construction

Let k be large enough for the desired number of successive successes in [Banks–Freiberg–Turnage-Butterbaugh, Theorem 1](https://arxiv.org/abs/1311.7003), and N=k(1+|V|). Choose the primes q_E>N outside D and the cache. At each q_E² impose on the menu
```
2a_v = 1 mod q_E² if v in E, and 0 otherwise.
```
Also make every a_v divisible by D and by all primes through N. CRT gives these choices with each a_v positive and in any desired increasing order by adding suitable multiples of the modulus. They form a jointly admissible menu with launch offset 0.

Take candidate launch slots iL, with L>2 max a_v, larger also than any desired minimum gap, and divisible by D, the q_E², and all primes through N. Fix the translate P via CRT. At q_E² choose P=q_E−1 if E is active, and P=1 if it is inactive. These choices make exactly the intended labels have valuation one, and all launch forms are units. At the other primes no larger than the width of the padded interval, and at the primes of the cache, impose avoidance on all candidate launches and all named labels. At primes ≤N they occupy one phase; above N at most N phases are forbidden. Use the specified r mod D at the primes dividing D.

Assign every odd nonlaunch position in the unpadded interval a distinct new private divisor larger than the padded width and the previously used primes. Differences from launch slots are smaller than these divisors, so launch forms remain units. The consecutive-primes-in-tuples theorem applies to the resulting admissible common-slope tuple. Equivalently, apply it to the constant terms of those forms, which are also admissible: at every prime dividing the slope all constant terms agree except for the prescribed template offsets, and at every other prime larger than N too few residues are occupied to cover it. Choose a consecutive string of successful slots. All omitted odd positions outside the candidate list are composite, so the chosen primes are genuinely consecutive. Distinct marked labels differ by less than the padded width, hence no prime other than a prescribed tag can divide their gcd. With Dickson one could instead demand that *all* candidate slots succeed and retain the exact gap word for every program; the unconditional selection theorem used here does not warrant that.

## Width and a real-prime contrast

Each shared tag prime makes a clique on the same-gap column graph. Conversely an edge clique cover can be encoded by one tag for each clique using this construction. Thus the usual [edge clique cover / set-intersection number](https://www.renyi.hu/~p_erdos/1966-03.pdf) gives the least number of distinct shared factors needed to implement an unweighted same-gap graph, with separate private factors ignored. For a genuine two-edge star, two tags suffice and one is impossible.

A finite illustration: 4523→4547 and 2179→2203 are both genuine consecutive prime gaps of width 24 starting at residue 3 mod 4. At half-gap addresses (2,6,11), the first pair has ordered gcds (1,9,5) and the second (1,1,1). Thus two different cross-column graphs occur on the same actual integer gap data. The finite example uses a squared factor 9; the programmed construction above uses squarefree shared tags. Neither determines the addresses selected by the live Gilbreath fold.

## Historical connections

- [The sixth strict-transform wall](https://github.com/eliottcassidy2000/math/blob/c62a60d8e2dcd41b75cf52204339d08c6a7b6828/01-canon/theorems/THM-3239-universal-sixth-resonant-prs-strict-transform-wall-and-pell-atlas.md) (archival candidate): a prime can be present with inherited rather than new multiplicity, which is why the program records valuation one rather than merely divisibility.
- [Collatz–Farey common carriers](https://github.com/eliottcassidy2000/math/blob/a2091d94da3c06b1a62f2b3ef3fc401d05f146c6/05-knowledge/results/graph_theory_as_common_carrier_20261013.md): retain the distinction between a graph of residues and the graph of the actual path. Here all gap residues can vanish while a separate exact factor graph changes.
- [Gewirtz additive cover obstruction](https://github.com/eliottcassidy2000/math/blob/bb96784d109a2cbbb998b5b7175dbb11003af159/05-knowledge/results/moore57_gewirtz_exact_cover_20261124/gewirtz-obstruction.md): passing every available additive or congruence check does not force a physical cover. Here actual prime succession comes from the additional theorem and private off-tuple divisors, not from the prescribed graph alone.

The replay checks modular programming for all 16 subfamilies on a sample template and independently verifies the two finite genuine gaps.
```js
const qs=[101n,103n,107n,109n], fam=[[0,2],[1,2],[1,3],[0,1,3]], mod=(a,p)=>(a%p+p)%p;
function gcd(a,b){while(b){[a,b]=[b,a%b];}return a<0n?-a:a;}
function crt(rows){
 let x=0n,M=1n;
 for(const [a,p] of rows){while(mod(x-a,p))x+=M;M*=p;}
 return x;
}
const Q=4n*qs.reduce((a,q)=>a*q*q,1n),A=[];
for(let v=0;v<4;v++){
 const a=crt([[0n,4n],...qs.map((q,j)=>[fam[j].includes(v)?(q*q+1n)/2n:0n,q*q])]);
 A.push(a+BigInt(v+1)*Q);
}
const L=5n*Q;
for(let m=0;m<16;m++){
 const P=crt([[3n,4n],...qs.map((q,j)=>[m>>j&1?q-1n:1n,q*q])]);
 for(let i=0;i<3;i++)for(let v=0;v<4;v++){
  const x=P+BigInt(i)*L+2n*A[v];
  for(let j=0;j<4;j++){
   const q=qs[j],hit=(m>>j&1)&&fam[j].includes(v);
   if(mod(x,q*q)!==(hit?q:mod(x,q*q))||((x%q===0n)!==Boolean(hit)))throw Error("tag");
   if((P+BigInt(i)*L)%q===0n)throw Error("launch factor");
  }
 }
}
const isPrime=x=>x>=2&&!Array.from({length:Math.floor(Math.sqrt(x))-1},(_,i)=>i+2).some(p=>x%p===0);
for(const [p,q,goal] of [[4523,4547,[1n,9n,5n]],[2179,2203,[1n,1n,1n]]]){
 const primes=Array.from({length:q-p+1},(_,i)=>p+i).filter(isPrime);
 const [x,y,z]=[2,6,11].map(a=>BigInt(p+2*a));
 if(primes.join()!==[p,q].join()||p%4!==3||q-p!==24||[gcd(x,y),gcd(x,z),gcd(y,z)].join()!==goal.join())throw Error("prime chamber");
}
console.log("all 16 tag programs and both genuine prime gaps");
```
