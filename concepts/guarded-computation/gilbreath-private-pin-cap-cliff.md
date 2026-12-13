# The one-private-pin seam has an exact cap cliff

Use the four-certificate model and intervals A=[21,28], B=[22,29], C=[24,32], D=[31,35] of [the public-color private-pin transfer](https://github.com/eliottcassidy2000/math/commit/773cbcf854f1e2910d7519df31699ad15866ea62). Public colors are half-gaps mod 6; a private pin reads a half-gap exactly. Certificates here assert the apex is orange under allowed completions, not that all completions occur on primes.

* For the original caps (7,7,7,5), the lone prime wheel 5 already gives exactly the same four minimal menus as the joint 3,5,7 test: no pin for A,B,D, and precisely pin 24 for C. With only 3 and 7, no disjoint assignment exists. In particular the one-pin result does not need the geometric label from every admissibility wheel.
* With one common cap 7, D now needs either pin 31 or 33, so the minimum rises to two, and wheel 5 still suffices.
* Increase that common cap to 8. Both A and B now need at least three private pins under every prime wheel. C's only inclusion-minimal choices are {24,25,26} and {24,25,27}. Once C chooses either one, A and B have only four distinct usable sites between them: their combined interval [21,29] has nine sites, but 21 and 22 are fixed by the public colors and the cap, and C has taken three more. A and B would need at least six distinct sites. This is a strict Hall-type obstruction, not two isolated cones each happening to prefer the same pin. It persists for every larger uniform cap by monotonicity of admissible completions. Individual certification remains possible by reading the exact row.

All checks are finite: cones of at most nine half-gaps have at most ten prime sites, so only 2,3,5,7 can obstruct admissibility and 2 passes automatically. Here is a direct replay, with the same bound and color conventions as the source:

```js

let ps=[];
for(let p=2;p<=500;p++)if(ps.every(q=>q*q>p||p%q))ps.push(p);
const g=ps.slice(1,-1).map((p,i)=>(ps[i+2]-p)/2);
const intervals=[[21,28],[22,29],[24,32],[31,35]];
const top=intervals.map(([a,b])=>g.slice(a,b+1));
function apex(a){
  while(a.length>1)a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));
  return a[0];
}
function menu(a,m,H,W){
  const cap=H||Math.max(...a), bad=new Set();
  function go(v,mask){
    const i=v.length;
    if(i<a.length){
      for(let x=a[i]%m||m;x<=cap;x+=m)go(v.concat(x),mask|((x!==a[i])<<i));
      return;
    }
    if(apex(v)>1)return;
    let t=0; const points=[0,...v.map(x=>t+=2*x)];
    if(ps.filter(p=>p<=points.length&&W.includes(p)).some(p=>new Set(points.map(x=>x%p)).size===p))return;
    bad.add(mask);
  }
  go([],0);
  const out=[];
  for(let p=0;p<(1<<a.length);p++)
    if([...bad].every(x=>x&p)&&out.every(x=>(x&p)!==x))out.push(p);
  return out;
}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n;}

const full=[3,5,7], only=[5];
const masks=(H,W)=>top.map(a=>menu(a,6,H,W));
for(const H of [0,7]) if(JSON.stringify(masks(H,full))!==JSON.stringify(masks(H,only)))throw Error("wheel five");
if(JSON.stringify(masks(0,full))!=="[[0],[0],[1],[0]]")throw Error("individual caps");
if(JSON.stringify(masks(7,full))!=="[[0],[0],[1],[1,4]]")throw Error("cap seven");
const h=masks(8,full);
if([0,1].some(i=>Math.min(...h[i].map(pop))!==3)||h[2].join()!=="7,11")throw Error("cliff");
for(const H of [0,7]) {
 const samples=masks(H,[3,7]);
 let ok=false;function choose(i,used){if(i===4){ok=true;return;}for(const x of samples[i]){const y=x<<(intervals[i][0]-21);if(!(y&used))choose(i+1,y|used);}}
 choose(0,0);if(ok)throw Error("5 is essential");
}
```

The portable lesson is to certify the cap **as part of** the seam register: the same modulus and named ports lose their disjoint certificates at the very next width in height space.
