# Gilbreath high bits obey Rule 90 with an antipodal exception

The [residue-colored sibling-toll observer](https://github.com/eliottcassidy2000/abstract-structures/blob/67f8caffc02bf1f1275035c6d1fdc221cf08fe44/abstract-concepts/gilbreath-residue-colored-sibling-toll-path-observer.md) gives one use for the extra colors. There is also an exact *linear propagation plus nonlinear source* split, analogous to [the source bookkeeping for Rule 30](https://github.com/eliottcassidy2000/abstract-structures/blob/b6d63bb0e27ae2fa44b67a772738512b0b59d237/abstract-concepts/rule30-period-testing-congruent-dyadic-interior-tubes.md).

Once a triangular row is capped below 2M, all later rows stay below 2M. Write each value as c+Mh with 0≤c<M and h∈{0,1}. For adjacent parents let b=1 exactly when the parent with strictly smaller residue is hot (h=1) and the parent with larger residue is cold (h=0). Set b=0 on a residue tie. Then the child's high bit is

    h_child = h_left XOR h_right XOR b.

And if d is the absolute difference of parent residues, its low residue is d when b=0 and M−d when b=1. Indeed same high bits leave the ordinary residue gap; opposite high bits add M when the larger residue owns the high bit, and borrow M when the smaller residue owns it. The child residue alone, with the two parent residues, therefore reads the correction b everywhere **except when d=M/2**. At a residue tie b=0 by definition. On an antipodal pair (d=M/2) both outputs for the low color are the same, so a genuine ambiguity remains locally.

## Which invisible borrows can reach the wall?

For a target wall cell at depth t, the coefficient of a borrow at child address (j,i) is the parity of binom(t−j,i). This follows by iterating the staggered Rule 90 update for h with b as a source. Equivalently i must be a bit-submask of t−j. Thus, given the high bits of the entry row, **only antipodal child addresses on the target's Pascal support can remain unread**. This is an exact criterion for this linear propagation observer, not a claim that the unresolved borrow bits in a physical prime tape are independent.

## Prime example, not a proof of the prime wall

On the first 8,192 half-gaps, take for each M the first row capped below 2M and trace until the row maximum first falls below M.

| M | Entry depth | Extinction below M | Antipodal gates anywhere in the band | Wall depths with an antipodal gate on support |
|---:|---:|---:|---:|---:|
| 32 | 0 | 5 | 120 | 0 |
| 16 | 5 | 24 | 442 | 0 |
| 8 | 24 | 45 | 195 | 0 |
| 4 | 45 | 55 | 71 | 0 |
| 2 | 55 | 64 | 36,613 | 9 |

So the measured mod-8 colors alone identify all the borrow corrections that can affect its 21 wall reads, given the exact entry high row. Mod 2 is structurally different: every unequal pair is antipodal, and its nine wall depths have 43 incidences with ambiguous gates. Their actual borrow parities happen to vanish in this example; the color geometry does not certify that. The entry caps, colors and actual array were measured, not deduced uniformly from prime structure. In particular, to prove Gilbreath with this route one still needs a prime-specific account of entry caps, actual lifted color tapes, and unresolved borrow parities, including at M=2.

```js
const K=8192,L=85000,sv=new Uint8Array(L),p=[];
for(let n=2;n<L&&p.length<K+2;n++)if(!sv[n]){
 p.push(n);if(n*n<L)for(let m=n*n;m<L;m+=n)sv[m]=1;
}
if(p.at(-1)!==84053)throw Error("prime scan");
const a=Int16Array.from({length:K},(_,i)=>(p[i+2]-p[i+1])/2);
const R={};
for(let t=0;t<=64;t++){
 let max=0;for(let i=0;i<K-t;i++)max=Math.max(max,a[i]);
 const usable=[2,4,8,16,32].filter(M=>max<2*M&&max>=M);
 for(const M of usable)if(!R[M])R[M]={entry:t,exit:0,amb:[],obs:[]};
 for(let i=0;i<K-t-1;i++){
  const x=a[i],y=a[i+1],z=Math.abs(x-y);
  for(const M of usable){
   const A=x%M,B=y%M,D=Math.abs(A-B);
   const b=Number((A<B&&x>=M&&y<M)||(B<A&&y>=M&&x<M));
   if(Number(z>=M)!==(Number(x>=M)^Number(y>=M)^b))throw Error("high bit");
   if(2*D===M)R[M].amb.push([t+1,i,b]);
   else if(D>0){
    const seen=Number(z%M===M-D);
    if(seen!==b)throw Error("residue decoder");
    if(seen)R[M].obs.push([t+1,i,b]);
   }
   R[M].exit=t+1;
  }
  a[i]=z;
 }
}
const ans=Object.entries(R).map(([M,o])=>{
 let hits=0,unresolved=0;
 for(let t=o.entry+1;t<=o.exit;t++){
  const live=o.amb.filter(([j,i])=>j<=t&&(i&(t-j))===i); 
  hits+=live.length;unresolved+=Number(live.length>0);
 }
 return [+M,o.entry,o.exit,o.amb.length,o.obs.length,hits,unresolved].join();
});
if(ans.join(";")!=="2,55,64,36613,0,43,9;4,45,55,71,22,0,0;8,24,45,195,70,0,0;16,5,24,442,116,0,0;32,0,5,120,5,0,0")throw Error(ans);
```
