# The six-read symmetric tree gain is positive at every nondegenerate noise level

[Littlewood's exact six-read gain at p=1/3](https://github.com/eliottcassidy2000/math/blob/dadb42c1b48e7d41c5a87025cdbca75f0e3c8c72/research/tree-broadcast-adaptive-sampling-exponent-and-symmetric-six-read-gain.md) extends to every symmetric bit-flip probability 0<p<1/2. This uses the same fair root and eight leaves of a complete binary tree of depth three.

Let S_ad(k,p), S_fix(k,p) denote optimal success under a hard budget of k exact named leaf reads, with or without feedback. Exact polynomial comparison gives:
     
    S_ad(k,p) − S_fix(k,p) = 0,                         k=1,…,5;
    S_ad(6,p) − S_fix(6,p) = 2p²(1−p)²(1−2p)^5.

An optimal adaptive policy for budget 6 reads leaves 0,1,2,4,6 (natural binary order) in advance, then chooses its last leaf from 3,5,7 by the observed answers. The full adaptive optimum is no better than this one feedback decision. The fixed budget-six mask 95, i.e. leaves 0,1,2,3,4,6, is optimal. These statements do not settle other depths, other noise models, or the asymmetric sampling exponent.

## Proof by coefficientwise domination, not a grid of probabilities

Write x=(1−2p)/p≥0. Give each matching parent-child assignment weight 1+x, and each flipped assignment weight 1. Divide all conditional likelihoods by (x+2)^14. At every state and each maximization in the replay below, one candidate weakly dominates every other **coefficient by coefficient**. This provides a single polynomial optimum valid on the whole half-line. It avoids deciding the maximizers by extrapolating from p=1/3.

```js
const add=(p,q)=>Array.from({length:Math.max(p.length,q.length)},
                           (_,i)=>(p[i]??0)+(q[i]??0));
const mul=(p,q)=>{
  const r=Array(p.length+q.length-1).fill(0);
  for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)r[i+j]+=p[i]*q[j];
  return r;
};
const val=p=>p.reduce((s,c)=>s+c,0);
function best(A){
  const b=A.reduce((u,v)=>val(u)>=val(v)?u:v);
  for(const c of A)for(let i=0;i<Math.max(b.length,c.length);i++)
    if((b[i]??0)<(c[i]??0))throw Error("coefficientwise dominance failed");
  return b;
}
const W=new Map(), D=new Map();
function payoff(M,V){
  const key=M+(V<<8);if(W.has(key))return W.get(key);
  let row=Array.from({length:8},(_,i)=>M>>i&1?
                (V>>i&1?[[0],[1]]:[[1],[0]]):[[1],[1]]);
  while(row.length>1){
    const next=[];
    for(let i=0;i<row.length;i+=2){
      const [u,v]=row.slice(i,i+2);
      next.push([0,1].map(s=>mul(add(mul([1,1],u[s]),u[s^1]),
                                  add(mul([1,1],v[s]),v[s^1]))));
    }
    row=next;
  }
  return W.set(key,best(row[0])).get(key);
}
function adaptive(M,V,B){
  if(!B)return payoff(M,V);
  const key=(M+(V<<8))*9+B;if(D.has(key))return D.get(key);
  const A=[];
  for(let i=0;i<8;i++){
    const u=1<<i;if(M&u)continue;
    A.push(add(adaptive(M|u,V,B-1),adaptive(M|u,V|u,B-1)));
  }
  return D.set(key,best(A)).get(key);
}
const fixed=Array.from({length:9},()=>[]), byMask=[];
for(let M=0;M<256;M++){
  const k=M.toString(2).replaceAll("0","").length;
  let f=[0];
  for(let V=M;;V=(V-1)&M){f=add(f,payoff(M,V));if(!V)break;}
  fixed[k].push(f);byMask[M]=f;
}
let gain=[0,0,0,0,0,4];
for(const factor of [[1,1],[1,1],...[1,2,3,4,5].map(()=>[2,1])])
  gain=mul(gain,factor);
const eq=(u,v)=>add(u,v.map(x=>-x)).every(x=>x===0);
for(let k=1;k<=6;k++)
  if(!eq(adaptive(0,0,k),add(best(fixed[k]),k===6?gain:[0])))throw Error(k);
let one=[0];for(let V=87;;V=(V-1)&87){one=add(one,adaptive(87,V,1));if(!V)break;}
if(!eq(one,adaptive(0,0,6))||!eq(byMask[95],best(fixed[6])))throw Error("policies");
```

The numerator difference is 4x⁵(x+1)²(x+2)⁵ on the common denominator 2(x+2)^14, which simplifies to the formula. In particular p=1/3 gives 8/19683. Near the noisy endpoint p=1/2 the advantage is fifth order in 1−2p. This is a finite adaptive benefit, consistent with the separate symmetric asymptotic lower bound.

## Exactly which transcripts need a choice?

[Ramanujan](https://github.com/eliottcassidy2000/math/blob/dd2f253805a8a5b5dcbdbd61d70ffe31de1619d5/research/tree-broadcast-symmetric-depth-three-six-read-all-parameters.md) and [Cauchy](https://github.com/eliottcassidy2000/math/blob/68df008ae0c048d1a1c1729d5992de89f02c2d05/research/cauchy-broadcast-six-read-gain-all-symmetric-channels.md) independently obtained the full-parameter formula. On the five-read panel above normalize leaf 0 to 0 by complementing all answers if needed, and read the answers at leaves 1,2,4,6 in that order:

| Answers | Unique optimal sixth leaf |
|---|---:|
| 0011 | 3 |
| 0101 | 5 |
| 0110 | 7 |

On all 13 other normalized histories any of the three choices is optimal. Each exceptional history and its complement have the same loss for either wrong sixth choice, so the menu size interpolates exactly. If the first five reads are fixed before observing their labels, and the sixth may choose from a menu of one, two or three predeclared leaves, the optimal fraction of the unrestricted gain is respectively 0, 1/2, or 1. The lower construction uses any corresponding subset of {3,5,7} on panel 87. For the upper bound vary the whole initial panel and the menu, not just the displayed panel.

This independent replay extends the preceding code (gain is the numerator difference there):
```js
const menus=[[],[],[],[]];
const pc=u=>u.toString(2).replaceAll("0","").length;
for(let M=0;M<256;M++)if(pc(M)===5){
  const other=255^M;
  for(let K=other;K;K=(K-1)&other){
    let score=[0];
    for(let V=M;;V=(V-1)&M){
      const choices=[];
      for(let i=0;i<8;i++)if(K>>i&1){
        const u=1<<i;
        choices.push(add(payoff(M|u,V),payoff(M|u,V|u)));
      }
      score=add(score,best(choices));if(!V)break;
    }
    menus[pc(K)].push(score);
  }
}
for(let k=1;k<=3;k++)
  if(!eq(best(menus[k]),add(best(fixed[6]),gain.map(x=>x*(k-1)/2))))throw Error(k);
```
This menu bound assumes a nonadaptive first-five panel. It is not a lower bound on classical feedback bits when the first five places can also depend on the answers.
