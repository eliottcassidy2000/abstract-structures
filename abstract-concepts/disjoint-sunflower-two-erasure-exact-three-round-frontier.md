# Two located erasures: the exact round frontier for disjoint sunflower flags

The all-zero center competes against m≥1 rivals, each 1 on its own disjoint petal and 0 elsewhere. Physical flags cannot be reread. Allow t wrong answers and up to two located erasures; every petal has at least D=2t+3 flags. This extends the [first three-petal gap](https://github.com/eliottcassidy2000/math/blob/c6f6a64bb1d33220a6264dd26953067284f6bd99/research/sunflower-two-round-optimality-and-first-erasure-gap.md) and the [one-lie arbitrary-petal result](https://github.com/eliottcassidy2000/math/blob/8f826b180b1177a22df9ea843a7e65ba60d91e2e/research/weil-sunflower-two-batch-gap-any-disjoint-petal-count.md) to every t and arbitrary sufficient stocks.

| Batches | Exact minimum worst-case reads |
|---|---:|
| One | m(2t+3) |
| Two | m(t+1)+t+2+min(t,m−1) |
| Three or more | m(t+1)+t+2 |

If m>t+1, every optimal two-batch opening queries exactly t+1 in each petal, up to names. The proof uses physical disjointness, not just pairwise distances.

## Upper bounds

Within a transcript in which the center survives, put w for the total first-batch ones, and w_i, e_i for the ones and erasures in petal i. A rival remains only if 2w_i+e_i ≥ w+b_i−t, with b_i the first reads in its petal. If all b_i=t+2, at most one survives: for two rivals the required sum exceeds 2w+2. Against that single rival a second batch of at most D−b_i=t+1 differing reads suffices. Indeed, the sum of the two spent lie counts is at least the number of non-erased reads within its petal, and its erasures are already spent.

If all b_i=t+1, at most two survive. With two, both erasures have been spent, and both rivals have spent their entire lie budgets (the two displayed inequalities must be equalities). The center has h=t−w lies left. One simultaneous follow-up batch needs h+1 differing flags from each surviving petal, at most 2(t+1) total. When at most one rival survives, at most D−b_i=t+2 suffice, no greater than 2(t+1). Minimizing the two opening strategies gives the two-batch expression.

With three batches, use the t+1 opening. In the two-rival branch read one flag in one surviving petal. A zero kills that rival and leaves at most h+1 reads for the other. A one kills the other rival and leaves at most h reads for the chosen one (or decides immediately). The extra cost is at most t+2. The [fully adaptive lower bound](https://github.com/eliottcassidy2000/math/blob/600765b3a7491185886aa96c5985c798fe52f59f/research/weil-centered-sunflower-false-flags-and-located-erasures.md) has exactly this value, so three batches suffice and are optimal whenever two do not.

## Two-batch lower bound

For an arbitrary opening, put b_i for its petal counts, L for the number below t+1, K for their total deficit below t+1, H for total surplus above t+1, and N for the number equal to t+1. The opening costs m(t+1)+H−K. Each still-feasible rival needs its own private future flags, since a final batch must separate the center from each survivor even if it need not distinguish the rivals.

- **L≥2.** With zero first reports and no erasures, the low petals alone impose a tail of at least L(t+2)+K, already more than 2(t+1) over the baseline.
- **L=1, N≥1.** Erase one flag in a neutral petal and return zero otherwise. Its tail is t+2, and the low petal needs t+1+K. The total exceeds baseline plus 2(t+1).
- **L=1, N=0.** Here H≥m−1. The zero/no-erasure transcript gives at least baseline plus H+t+2.
- **L=0, N≥2.** Erase one in each of two neutral petals, all other reports zero. Each needs t+1 fresh flags. Thus the cost is at least baseline plus H+2(t+1).
- **L=0, N=1.** Erase one report in that petal, all others zero. Its t+2 tail and H≥m−1 give the second bound.
- **L=N=0.** Write b_min=t+2+d. If b_min≥D, the opening alone costs at least mD. Otherwise, the center and a rival in a minimum petal can both survive: erase enough opening disagreements, at most two, and distribute the remaining disagreements between their lie budgets. Use truthful zeros elsewhere. The pair consumes at least D−b_min fresh differing flags in the final batch. The opening costs at least m(t+2)+d, giving at least m(t+2)+t+1 overall.

These cases lower bound the optimum by the smaller of the two upper strategies and show the claimed opening rigidity. A fixed bank must attain D independent differences in every petal, giving the one-batch row.

## Independent finite checks

The following small-case dispatcher uses the source's exhaustive count-vector replay, not the analytic casework.

```js
function two(s,P,t,e){
 const m=P.length,A=[s,...P],D=2*t+e+1;
 function* splits(n){for(let r=0;r<=n;r++)for(let u=0;u<=n-r;u++)yield [r,u,n-r-u];}
 function* pick(a,k,i=0,b=[]){if(i===a.length){if(!k)yield b.slice();return;}for(let n=0;n<=Math.min(a[i],k);n++){b.push(n);yield*pick(a,k-n,i+1,b);b.pop();}}
 function tail(a,d,q,max){
   if(d[0]>t)return 0;
   const need=P.map((_,i)=>d[i+1]>t?0:2*t-d[0]-d[i+1]+1+q);
   if(!need.some(Boolean))return 0;
   let b=Infinity;
   for(let c=0;c<=a[0];c++){
     const p=need.map(x=>Math.max(0,x-c));
     if(p.every((x,i)=>x<=a[i+1]))b=Math.min(b,c+p.reduce((a,b)=>a+b,0));
   }
   return b;
 }
 let out=[];
 for(let k=0;k<=D+(m-1)*Math.max(0,D-s);k++){
   let best=Infinity,open=[];
   for(const b of pick(A,k)){
      const a=A.map((v,i)=>v-b[i]);let w=0;
      function go(i,d,q){
        if(d[0]>t||w+k>best)return;
        if(i===A.length){w=Math.max(w,tail(a,d,e-q));return;}
        for(const [r,u,z] of splits(b[i]))if(q+r<=e){
          go(i+1,d.map((v,j)=>v+(j>0&&(i===0||j===i)?z:u)),q+r);
        }
      }
      go(0,A.map(()=>0),0);
      if(w+k<=best){if(w+k<best){best=w+k;open=[];}open.push(b);}
   }
   out.push([k,best,open]);
 }
 return out;
}

for(const [m,t] of [[2,0],[3,0],[2,1],[3,1],[4,1],[5,1],[2,2],[3,2],[4,2],[2,3],[3,3]]){
 const found=Math.min(...two(0,Array(m).fill(2*t+3),t,2).map(q=>q[1]));
 const want=m*(t+1)+t+2+Math.min(t,m-1);
 if(found!==want)throw Error([m,t,found,want]);
}
```

This is a read model, not a CRT or prime occurrence claim.
