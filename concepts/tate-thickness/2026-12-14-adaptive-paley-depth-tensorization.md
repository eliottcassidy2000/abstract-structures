# Adaptive Paley calibration has exact additive depth

In the [fixed-bank theorem](https://github.com/eliottcassidy2000/math/commit/ec1a04f0a705cf05b55454b4edeb9ec9d4b7b332) let A(ell) denote the adaptive worst-case number of translates of the Legendre character needed to find one address in F_ell. The answer to translate y is chi(x+y), including zero. At level ell^j the exact adaptive shift cost is **j A(ell)**, not just at ell=3.

Upper bound: run an optimal one-digit strategy for the next digit, canceling the already known prefix with every shift. Treat sufficiently deep valuation as the zero answer, ignoring any extra suffix information. Repeat.

Lower bound: an adversary works with one fixed prefix and a set S of possibilities for the following digit, with all suffixes free. Queries not canceling the prefix give a constant answer and cannot help. For a query canceling it, the two nonzero answers restrict S but do not restrict the suffix; the zero answer singles out one next digit and could inspect its suffix. For |S|≥2, at least one nonzero branch is nonempty, and in the one-digit minimax recurrence the zero branch has future cost 0. Thus the adversary can always pick a nonempty *nonzero* branch of maximum future cost. Even if it is a singleton, the suffix is still wholly free. Starting from the full digit set, at least A(ell) queries pass before it becomes a singleton; restart on the next digit. This proves the product lower bound against strategies that try to jump ahead on zeros. The proof is for exact identification in the independent-shift model, not shared bases or noisy probes.

Exact replay for ell=3,5,7,11,13,17,19,23,29,31 gives A=(1,2,2,3,3,4,4,4,4,4). Code (JavaScript, reasonable for these primes):
```js
function depth(p) {
  const squares = new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p));
  const pp=[], nn=[], memo=new Map();
  for(let y=0;y<p;y++){
    let a=0,b=0;
    for(let x=0;x<p;x++){
      const h=(x+y)%p; if(!h) continue;
      if(squares.has(h)) a|=1<<x; else b|=1<<x;
    }
    pp.push(a); nn.push(b);
  }
  function go(S){
    if(!(S&(S-1))) return 0;
    if(memo.has(S)) return memo.get(S);
    let v=p;
    for(let y=0;y<p;y++){
      const a=S&pp[y],b=S&nn[y];
      if(a===S||b===S) continue;
      v=Math.min(v,1+Math.max(go(a),go(b)));
    }
    memo.set(S,v); return v;
  }
  return go((2**p-1)|0);
}
```
Information lower bound: a depth-h one-digit decision tree can distinguish at most 2^(h+1)−1 items because the zero branch of each internal node contains at most one item. It is attained for ell=3,5,7,11,13,17,19,23,29,31 by the exact replay. The remaining comparison problem is whether some prime needs more than this bound.
