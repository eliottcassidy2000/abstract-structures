# A drift potential checks surviving mixed wheel components

The [mixed periodic drift primorial](https://github.com/eliottcassidy2000/math/blob/4773c2af2febea3349edd3a8dd0f564b0e702153/research/ramanujan_gilbreath_periodic_drift_primorial59.md) checks the existence of a mixed cycle in a signed-center automaton synchronized with smaller ordinary wheels. A mixed cycle can survive that test yet have **zero net drift modulo the target prime**. There is an exact second test: put increments ±1 on the edges and check whether they are differences of a vertex potential over F_p. For a strongly connected component this is equivalent to all its closed walks having net sign sum zero modulo p. The forward direction telescopes; conversely choose a base and compare paths using one common return path.

**Result.** For mixed nonzero-drift periods passing the wheels up through 113, the full gap drift is divisible by the product of every prime through 113 **except possibly 67**. This divisor is **471791860304740414748435914799159141690666970**, and period length is therefore at least 235895930152370207374217957399579570845333487. For prime labels above 113, 113 identical copies suffice to rule out every shorter mixed nonzero-drift period. These bounds apply to periodic words only.

## Why the potential must be checked on the literal period

After proving the primorial through 59, the auxiliary ordinary wheels q=3,5,7,11,13,17 all have q dividing the literal drift. Over any one of those wheels the half-gap therefore returns after one literal period. The displacement across that period must be zero mod q: otherwise repeated copies give an arithmetic progression filling the wheel. Thus the ordinary state returns on **one literal period** in every auxiliary wheel. The target-prime completed centers already have that period. Consequently the original sign word traces a closed walk of the product, with summed edge label exactly half its original gap drift. Merely checking that some multiple of the period returns would be insufficient for this step.

With the usual search over normalized quadratic coefficients a up to sign and mixed strongly connected components, the product is empty for primes 71,73,79,83,89,97,103,107,109. The only nonempty cases used here are:
```
target p   a up to sign   states   mixed components
61         22             4392     36
61         26             3294     27
101        48             19392    96
113        27             1808     4
```
Every component shown admits the potential. Prime 67 is deliberately not claimed. Through the 13 auxiliary wheel it still has a nonzero cycle sum, so a larger or different test is required. The primes proved in this note are 61, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113. If a shorter period fails an infinite wheel, the quadratic phase formula is periodic in the repeat number mod that prime, so at most 113 copies find the missing label.

The structural distinction is between *closed walks* and *closed walks with nonzero period*. Forgetting the latter mark makes p=61 look like a counterexample to continued divisibility. The potential certifies exact descent of this one scalar on the finite chart; it does not construct an absolute shtuka, or give a prime-tape realization.

## Replay (JavaScript)

```js
function go(p){
 const mod=(x,p)=>(x%p+p)%p;
 function DFA(p,a){
 let Q=new Set(Array.from({length:p},(_,i)=>i*i%p)),S=Array.from({length:p},(_,i)=>i).filter(c=>!Q.has(mod(-c,p))),inv=Array.from({length:p},(_,i)=>i).find(i=>i*a%p===1);
 return S.flatMap(x=>S.map(y=>[0,1].map(s=>{let z=mod(2*y-x+(2*s-1)*2*inv-2,p);return S.includes(z)?S.indexOf(y)*S.length+S.indexOf(z):-1})))
 }
 function wheel(p){return Array.from({length:(p-1)*p},(_,i)=>{let x=Math.floor(i/p)+1,h=i%p;const X=(x+h)%p;return [0,1].map(s=>X?(X-1)*p+mod(h+2*s-1,p):-1)})}
 function trim(E){let n=E.length,I=Array.from({length:n},()=>[]),deg=E.map(e=>e.filter(x=>x>=0).length);for(let i=0;i<n;i++)for(let v of E[i])if(v>=0)I[v].push(i);let ind=I.map(e=>e.length),out=[],dead=new Uint8Array(n);for(let i=0;i<n;i++)if(!(ind[i]&&deg[i])){dead[i]=1;out.push(i)}for(let z=0;z<out.length;z++){const i=out[z];for(let v of E[i])if(v>=0&&(--ind[v]===0)&&!dead[v]){out.push(v);dead[v]=1}for(let v of I[i])if((--deg[v]===0)&&!dead[v]){out.push(v);dead[v]=1}}const ids=new Int32Array(n).fill(-1),keep=[];for(let i=0;i<n;i++)if(!dead[i]){ids[i]=keep.length;keep.push(i)}return keep.map(i=>E[i].map(v=>v>=0?ids[v]:-1));}
 function mixed(E){
 const V=E.length,R=Array.from({length:V},()=>[]),order=[],seen=new Uint8Array(V),g=new Int32Array(V).fill(-1);
 for(let i=0;i<V;i++)for(let j of E[i])if(j>=0)R[j].push(i);
 for(let i=0;i<V;i++)if(!seen[i]){let q=[i];seen[i]=1;while(q.length){const u=q.at(-1);if(seen[u]<3){let v=E[u][seen[u]++-1];if(v>=0&&!seen[v]){seen[v]=1;q.push(v)}}else{order.push(q.pop())}}}
 let good=[],c=0;for(let i of order.reverse())if(g[i]<0){let q=[i],nodes=[i];g[i]=c;while(q.length){let u=q.pop();for(let v of R[u])if(g[v]<0){g[v]=c;q.push(v);nodes.push(v)}}let bits=0;for(let u of nodes)for(let j=0;j<2;j++)if(E[u][j]>=0&&g[E[u][j]]===c)bits|=1<<j;good[c++]=bits===3;}
 const ids=new Int32Array(V).fill(-1),keep=[];for(let i=0;i<V;i++)if(good[g[i]]){ids[i]=keep.length;keep.push(i)}return keep.map(i=>E[i].map(j=>j>=0&&g[i]===g[j]?ids[j]:-1));}
 function prod(A,B){if(A.length*B.length>3000000)throw new Error("budget");return mixed(trim(A.flatMap(a=>B.map(b=>a.map((v,j)=>v<0||b[j]<0?-1:v*B.length+b[j])))));}
 let out=[];for(let a=1;a<=(p-1)/2;a++){let E=mixed(trim(DFA(p,a))),ns=[E.length];for(let w of [3,5,7,11,13,17].filter(x=>x<p)){E=prod(E,wheel(w));ns.push(E.length);}
 let branching=E.filter(e=>e[0]>=0&&e[1]>=0).length;
 let pure=[0,1].map(s=>E.filter(e=>e[s]>=0).length);out.push({a,ns,mixed:branching,pure,E});}
 return out;
}
function potential(E,p) {
  const pot=new Int32Array(E.length).fill(-1);
  let count=0;
  for(let i=0;i<E.length;i++) if(pot[i]<0){
    count++;pot[i]=0;const todo=[i];
    while(todo.length){
      const u=todo.pop();
      for(let k=0;k<2;k++){
        const v=E[u][k];if(v<0)continue;
        const b=(pot[u]+2*k-1+p)%p;
        if(pot[v]<0){pot[v]=b;todo.push(v);}
        else if(pot[v]!==b)throw Error("nonzero period "+p);
      }
    }
  }
  return count;
}
const expected={61:[[22,4392,36],[26,3294,27]],101:[[48,19392,96]],113:[[27,1808,4]]};
for(const p of [61,71,73,79,83,89,97,101,103,107,109,113]){
  const actual=go(p).filter(x=>x.E.length).map(({a,E})=>[a,E.length,potential(E,p)]);
  if(JSON.stringify(actual)!==JSON.stringify(expected[p]||[]))throw Error("census "+p);
}
```
