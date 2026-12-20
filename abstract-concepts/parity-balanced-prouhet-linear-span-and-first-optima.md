# Linear-span parity Prouhet blocks and a prime-centroid blind spot

The [dyadic moment budget](https://github.com/eliottcassidy2000/math/blob/7e98430073ba30fb6e56b47044504ad8328198e3/research/hadamard-staircase-reciprocal-accumulation-side-dyadic-budget.md) gives maximum first nonzero signed moment h=1+v2(p) for p even sites and p odd sites. Its base-3 construction is not necessary for the span.

For p=2^(h−1) build a polynomial recursively from Q_0=1. If its degree is D, multiply by 1−x^t with t the least odd integer strictly above D. The two supports are disjoint and the new block has coefficient +1 exactly on even supported sites and −1 on odd supported sites. Every factor has a simple root at 1. The resulting span D_h obeys D_{h+1}=2D_h+1 if D_h is even and 2D_h+2 if odd. Solving gives D_h=floor(4·2^h/3)−1, hence a span at most floor(8p/3)−1. The factor exponents begin 1,3,5,11,21. The base-3 span grows instead as (3^h−1)/2. For arbitrary p, union an odd number of sufficiently separated even translates of the block for the largest power of 2 dividing p; the same first nonzero moment is attained and the total span is O(p).

## Exact first cases

Normalize the smallest address to zero (a shift by odd parity simply exchanges the positive and negative sides, which does not affect the cancellation order). The minimum spans for p=2,4,8,16 are 4,9,20,41, respectively; precisely 1,1,1,3 parity-labelled pairs occur in those intervals (without identifying reflection). At diameter D, enumerate omissions from each parity and join on the first h−1 power sums of the retained sites. No candidate can occur below diameter 2p−1 by counting sites.

```javascript
function find(p,h,D){
  function each(parity, callback){
    let a=[]; for(let i=parity;i<=D;i+=2)a.push(i);
    if(a.length<p)return;
    // Choose omissions: fewer recursion levels, fixed cardinality.
    const q=a.length-p, pow=a.map(x=>Array.from({length:h-1},(_,e)=>x**(e+1))), t=Array(h-1).fill(0), omit=[];
    for(const m of pow)for(let k=0;k<t.length;k++)t[k]+=m[k];
    function go(i,j){
      if(j===q)return callback(t.join(','),omit.map(o=>a[o]));
      for(let u=i;u<=a.length-(q-j);u++){
       for(let k=0;k<t.length;k++)t[k]-=pow[u][k];
       omit.push(u);go(u+1,j+1);omit.pop();
       for(let k=0;k<t.length;k++)t[k]+=pow[u][k];
      }
    }
    go(0,0);
  }
  const M=new Map(), out=[];
  each(0,(s,o)=>{if(!M.has(s))M.set(s,[]);M.get(s).push(o)});
  each(1,(s,o)=>{for(const e of M.get(s)||[]){
     const f=(b)=>Array.from({length:D+1},(_,i)=>i).filter(j=>j%2===b&&!(b?o:e).includes(j));
     out.push([f(0),f(1),s]);
  }});
  return out;
}
for(const [p,D,count] of [[2,4,1],[4,9,1],[8,20,1],[16,41,3]]) {
  const h=1+Math.log2(p);
  for(let d=2*p-1;d<D;d++) if(find(p,h,d).length) throw Error('shorter');
  if(find(p,h,D).length!==count)throw Error('count');
}
```

## Prime windows: equal centroid is still insufficient

The consecutive prime blocks
```
301349 301361 301363 301381 301403 301409
302909 302921 302927 302941 302959 302969
```
give relative sites (0,12,14,32,54,60) vs (0,12,18,32,50,60). The two interior moves are +4 and −4, so sum of relative sites is 172 in both (centroid 86/3). Every mod-4 mark and every comparison sign matches, in addition to span 60. The depth-four half-gap apices are 3 and 1. Verified consecutiveness by trial-dividing every integer in each interval. This is an arithmetic counterpart of preserving one low moment without preserving a signed response, not an example of the parity-constrained Prouhet bank and not a left-wall counterexample.

Archive routes: [Skolem discriminant motion](https://github.com/eliottcassidy2000/math/blob/b2453b9d4a8eba78cfec83f2c3214b283d643dca/research/project03_skolem_minimum_motion_discriminant.md) suggests distinguishing the marked positions from their aggregate; [Lonely Runner boundary tubes](https://github.com/eliottcassidy2000/math/blob/b2453b9d4a8eba78cfec83f2c3214b283d643dca/07-reflections/the-shape-of-the-disproof-boundary-across-the-lrc-forms.md) suggest proving the span or width jointly with the invariant; [Schläfli duality](https://github.com/eliottcassidy2000/math/blob/b2453b9d4a8eba78cfec83f2c3214b283d643dca/05-knowledge/results/platonic_tilings_curvature_genus_klein.out) suggests checking parity exchange as a symmetry, rather than assuming it makes every minimal layout the same.
