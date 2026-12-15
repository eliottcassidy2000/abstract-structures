# Radix-eight prime collars: five rear blocks with three lost reports

Start with [Fermat's eight singleton views](https://github.com/eliottcassidy2000/math/blob/545ead392b657ae45d5e68e9cedbe1229fd44548/research/fermat-gilbreath-radix-eight-pascal-selector-cutoffs-20261215.md) and [Cauchy's exact cyclic tariff](https://github.com/eliottcassidy2000/math/blob/b5640da94b2f5d3c88e11d4f7a4572f7ca8c49c6/research/gilbreath-cyclic-pascal-erasure-view-exact-budget.md). The [atlas line-kernel budget](https://github.com/eliottcassidy2000/abstract-structures/blob/bb5dc60523cdaa7e5ec069d9ac44a67e0339c844/abstract-concepts/gilbreath-line-kernel-exact-all-loss-budget.md) allows arbitrary hidden subspaces; here the condition is the actual cyclic Newton-coordinate window.

**Actual-prime result, width 1,024.** Keep the eight singletons and add four mixed views supported on Newton positions (0,1), (2,3), (4,5), (6,7). All twelve pass all 8,192 alignments by half-gap 8,535,830. Every cyclic allowed three-window includes three singletons and one full matched edge. Thus deleting five rear blocks still works after any three whole-view certificates are lost. The proof does not rely on independence of view failures. It does require whole-report losses, not corrupted inputs shared across reports.

Twelve is optimal under the cyclic sufficient rule requiring one surviving compatible view for each window: there are eight windows and each needs four hits. At most eight singleton views contribute three hits each, and all other views contribute at most two. This is the exact selector cost, not an optimality claim about jointly decoded ranks or a cutoff over every feasible bank.

## Mixed view reduction and check

In raw view coordinates use the shift variable x for a displacement of P. The singleton selector at position c is (1+x)^c. Adjacent selectors c and c+1, with c<7, give x(1+x)^c, a literal shift of the singleton. For the wrap pair (7,0) use x+x²+...+x⁷ instead. Even the shifted singletons need the correct finite anchor: when the phase wraps, one cannot assume the unshifted leading row is still available. In the replay the shifted (6,7) receipt really is later than the unshifted position 6, by 30,488 half-gaps.

The following are exact integer receipts (raw prefix count, maximizing phase, rows in that phase), in order (0,1),(2,3),(4,5),(6,7),(7,0). The last is a spare view not needed for the result above.

```json
{"P":1024,"R":1088,"N":8929280,"last":159146887,"report":[[8493945,4985,1037],[8465310,7070,1033],[8483163,6491,1035],[8535830,7958,1041],[8534204,6332,1041]]}
```

Exact replay (adapted from Fermat's pinned newest-pivot code; shared prime data and same ordered phase convention):

```js
function run(P,R,L){
  const N=(L*R+2*L)*P,X=Math.ceil((N+2)*(Math.log(N+2)+Math.log(Math.log(N+2))+2));
  const M=new Uint32Array((X>>>6)+1),b=new Uint8Array(N);
  for(let j=3;j*j<=X;j+=2)if(!(M[j>>6]&(1<<((j>>1)&31))))for(let k=j*j;k<=X;k+=2*j)M[k>>6]|=1<<((k>>1)&31);
  let last=3,k=0;for(let p=5;p<=X&&k<N;p+=2)if(!(M[p>>6]&(1<<((p>>1)&31)))){b[k++]=((p-last)>>1)&1;last=p;}
  if(k!==N)throw Error("short prime tape");
  const W=Math.ceil(R/32), report=[];
  for(const c of [0,2,4,6,8]){
    const A=new Int32Array(R*W),stamp=new Int32Array(R).fill(-1),u=new Int32Array(W);
    let win=[0];
    for(let j=0;j<(L+1)*P-1;j++){
      u.fill(0);
      for(let i=0;i<R;i++){const t=L*P*i+j;let v=0;if(c===8){for(let a=1;a<8;a++)v^=b[t+a*P];}else for(let a=c;;a=(a-1)&c){v^=b[t+(a+1)*P];if(!a)break;}if(v)u[i>>5]|=1<<(i&31);}
      let time=j,w=0;
      while(w<W){
        const bits=u[w];if(!bits){w++;continue;}
        const pivot=(w<<5)+31-Math.clz32(bits&-bits),line=pivot*W;
        if(stamp[pivot]<0){A.set(u,line);stamp[pivot]=time;break;}
        if(stamp[pivot]<time){
          for(let l=w;l<W;l++){const old=A[line+l];A[line+l]=u[l];u[l]^=old;}
          const old=stamp[pivot];stamp[pivot]=time;time=old;
        }else for(let l=w;l<W;l++)u[l]^=A[line+l];
      }
      if(j<P-1)continue;
      let rank=0,i=-1,phase=j-P+1;
      for(let k=0;k<R;k++)if(stamp[k]>=phase&&++rank===P){i=k;break;}
      if(i<0)throw [P,R,c,phase,rank];
      const d=L*P*i+j+(c===8?7:c+1)*P+1;
      if(d>win[0])win=[d,phase,i+1];
    }
    report.push(win);
  }
  return {P,R,N,last,report};
}



const r=run(1024,1088,8);
if(JSON.stringify(r)!=="{\"P\":1024,\"R\":1088,\"N\":8929280,\"last\":159146887,\"report\":[[8493945,4985,1037],[8465310,7070,1033],[8483163,6491,1035],[8535830,7958,1041],[8534204,6332,1041]]}") throw r;
console.log(r);
```

Archive transfers, with scope:
- [Prime-marked Gordian fibres](https://github.com/eliottcassidy2000/math/blob/339253ca0ccebc776383020f52f328b0d3609a63/01-canon/theorems/THM-2317-alexander-fibre-fan-and-prime-marked-gordian-quotient.md): the provisional quotient analysis separates factor-marked path witnesses from scalar costs; likewise the same support on a translated address does not preserve a truncated tape certificate.
- [Graceful gap-tail insertion](https://github.com/eliottcassidy2000/math/blob/3086e1b900ce0c5183ccf0402fa000420a742e1f/01-canon/theorems/THM-2787-signed-path-sum-weyl-orbit-and-gap-tail-leaf-insertion.md): the suffix test is exact for the marked extension, not every labeling; here the allowed interval is likewise part of what makes the exact cost attainable.
- [Pentagonal recurrence sign tests](https://github.com/eliottcassidy2000/math/blob/19f905a9532fdae38a1b5b67d0527c48460e393d/01-canon/theorems/THM-485-pentagonal-lyapunov-gap-and-sign-rigidity.md): the archive distinguishes a general IVT sign obstruction from a finite screen for the opposite sign. Our cyclic covering proof is general in phase; prime ranks were only checked through the stated tape.

The new redundancy changes where the necessary collar charge can be certified under losses. It gives no independent upper bound on the odd-cell mass and no proof of the integer wall.
