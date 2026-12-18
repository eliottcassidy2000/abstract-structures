# Gilbreath terminal read banks as a finite obstruction hypergraph

The [local-reset construction](https://github.com/eliottcassidy2000/math/blob/f22b4a43735c093675043ec3166b72fe28e03669/research/fermat-gilbreath-optimal-ten-read-local-resets-through-thirty-million.md) builds optimal-cardinality fixed noisy banks when enough disjoint adjacent reset pairs exist. The [sparse interval compiler](./gilbreath-terminal-alias-sparse-mod8-read-bank.md) instead reproduces the entire fully observed filter. If only equality of the apex is needed, a cheaper-in-depth bank can leave genuine aliases alive temporarily. Here is an exact finite optimization for any fixed diagonal, and a leading-prime fixture.

Fix the old diagonal drivers b_0,...,b_(n−1) ≥ 0, reference trace v and true apex A=v_n. Compare all odd integer replacements x above the preceding prime q, with no given residue. Read among rows 0 through n−1, not the apex. A bad replacement has apex unequal to A.

Let S be the sum of all drivers. For x>S every comparison subtracts the driver, hence its trace is x minus the successive driver sums. For x>max(q,S+A) every such replacement is bad, and its residue signature is periodic modulo 8. Thus it suffices to test the finite odd integers from q+1 through max(q,S+A)+8. In particular the finite test must retain a bad representative in each allowed residue class, not just any representative above S: the latter could be a safe terminal with apex A.

For each distinct bad signature form its mismatch set E against v. A bank B rules out every bad label despite e mismatches to the named reference exactly when |B∩E|≥e+1 for all E. For independent adversarial substitution errors on a received word and decoding the reference-vs-bad alternatives, replace e+1 with 2e+1. This is an exact finite binary multicover program. A mismatch set contained in another makes the larger one redundant. At e=0 and size two, make every bad signature's matching rows a forbidden clique: the permitted pairs are exactly the nonedges in their union. The least deepest read is obtained by taking the first nonedge in order of the larger row.

## Verified finite census

For every prime 5≤p≤3000, the reference's earlier prime prefix is unchanged. Of 428 endpoints 424 admit a two-read fixed early bank. The exceptions are 5, 7, 11, 31. No singleton bank can work: arbitrarily large odd labels have an allowed residue matching any single early row, by parity and the unbounded affine regime. In 71 cases a two-read bank finishes earlier than the first adjacent reset of the cited sufficient form. The largest saving on this interval is 18 rows at 1723, using rows (0,2) rather than (19,20). This does not change the optimal-cardinality ten-read construction under four mismatches.

At 1723 the old diagonal starts (1721,12,2,6,0,12,8). The two observations leave exactly 1723 and 1731: at row 1 the candidate input is 2+8k with k≥0, and |2+8k−12|≡10 mod 8 holds precisely for k=0,1. The two traces after row 0 are (2,10,8,2,2,10,2) and (10,2,0,6,6,6,2), first merging at row 7. Two reads certify the common eventual apex without certifying the address of that merge. This distinguishes read depth, merge depth, and final height.

## Archive comparisons

- [March hypergraph Burnside benchmark](https://github.com/eliottcassidy2000/math/blob/c98cc60c47fe471b7a692de3183ab8fccfbaf6cb/04-computation/a051240_benchmark.py): collapse repeated signatures before paying for a search; here also delete supersets in the mismatch antichain.
- [July tournament score/path decoupling census](https://github.com/eliottcassidy2000/math/blob/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11/01-canon/theorems/THM-1935-the-universal-decoupling-threshold-is-n5.md): two equal coarse outputs can split under a finer observation; here the pair certifies the final coarse apex but does not recover the fold trace.
- [November Chan–Pak carry-cut law](https://github.com/eliottcassidy2000/math/blob/bbbc62ce87beaa5f52147fcba3ca444b021c4d2a/05-knowledge/results/chanpak_target_carry_20261115/CARRY_CUT_LAW.md): keep the constraint graph on named free positions, not just their number. At size two here the forbidden cliques encode precisely why some equally small banks fail.

```javascript
const solve=()=>{
const B=3000,D=[2];let q=2,ans=[],one=0,two=0,none=0,record=[0],works=0,miss=[];
const is=p=>{for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;};
for(let p=3;p<=B;p++)if(is(p)){let n=D.length,R=[p];for(let j=0;j<n;j++)R.push(Math.abs(R[j]-D[j]));if(p>=5){
const S=D.reduce((a,b)=>a+b,0),T=Math.max(S+R[n],q)+8, bad=[];
for(let x=q+2;x<=T;x+=2){let w=x;const match=[];for(let j=0;j<n;j++){if((w-R[j])%8===0)match.push(j);w=Math.abs(w-D[j]);}
if(w!==R[n])bad.push(match);}
const forbidden=[];for(let j=0;j<n;j++)forbidden.push(new Uint8Array(j));
for(const A of bad)for(let j=1;j<A.length;j++)for(let i=0;i<j;i++)forbidden[A[j]][A[i]]=1;
let a=null,reset=null;
for(let j=1;j<n&&!a;j++)for(let i=0;i<j;i++)if(!forbidden[j][i]){a=[i,j];break;}
for(let j=0;j<n-1;j++)if(R[j]<8&&R[j]<D[j]&&D[j]-R[j]<8&&(2*R[j+1])%8!==0){reset=[j,j+1];break;}
if(!a){none++;miss.push(p);}else {if(a[0]===0&&a[1]===1)throw Error('redundant pair');two++;if(!reset||a[1]<reset[1]){works++;if(ans.length<25)ans.push({p,a,reset});if(reset&&reset[1]-a[1]>record[0])record=[reset[1]-a[1],p,a,reset];}}
}
D.splice(0,D.length,...R);q=p;}return{ans,two,none,works,record,miss};};
const result=solve();
if(result.two!==424 || result.works!==71 || result.miss.join(',')!=='5,7,11,31' || result.record[0]!==18) throw Error('unexpected census');
console.log(result);
```
