# A saturated clock needs at least fifteen mixed triangles

**Exact necessary bound:** a Steiner sheet in the named 31-site reserve with even one saturated clock has at most **140** progression blocks. In particular any sheet attaining the existing upper bound of 143 must have deficiencies (1,1,5) or (2,2,3) up to cyclic rotation, where a deficiency is 50 minus the progression count of that clock. Existence at 143 is still open.

This strengthens the [143 upper bound](https://github.com/eliottcassidy2000/math/blob/c9a2d03b676d606f837f1cc9b643f129ba8f16a6/research/tournament-31-named-reserve-146-excluded-by-charge-and-four-cycle.md) and gives a shorter independent cutoff than the [physical four-cycle search](https://github.com/eliottcassidy2000/abstract-structures/blob/048c755302dead3816a418bdb7e3d3b076f58b87/concepts/local-update-global-read/named-31-reserve-146-excludes-one-saturated-clock.md). The latter allowed every triangle with one of the fifteen distance signatures, a superset of the named translations, so its negative result remains valid.

## Transport the charge before searching the geometry

Use physical clock labels X,Y,Z with weights w_i=(−2)^i in each successive doubling layer, modulo 33. The required weight in each clock is 11 modulo 33, since a progression block has weight zero and the complete clock has weight 11. In a legal mixed triangle, the sum of the two weights in the repeated clock equals c times the weight in the singleton clock, where c depends only on that singleton clock:
```
singleton X: c = −10; singleton Y: c = 5; singleton Z: c = 20.
```
Read this directly from the five signatures of each type: the respective repeated-clock vectors ordered by singleton layer are (−10,20,−7,14,5), (5,−10,20,−7,14), (20,−7,14,5,−10). All three multipliers are units mod 33 and congruent to 2 mod 3, hence c·11=22 and c·22=11 modulo 33.

Name the saturated clock X by cyclic relabeling, not by assuming a symmetry of physical triangles. Its rainbow leave cannot supply two edges to a legal mixed triangle. Its five edges are used as singleton edges in five ZZX triangles. The ten Z edges in these triangles replace the five edges of the X cycle by two-edge paths, so have even degree at every vertex. The remaining Z edges of the leave are singleton edges from YYZ triangles, forming an Eulerian graph themselves. Those YYZ triangles account for every mixed Y edge, so their Z singleton edges must have weight exactly 22 mod 33. Their number b satisfies b=1 mod 3 because 2b is the number of Y holes, which is 5 mod 3.

Orient the Eulerian graph by Euler tours. Its signed layer lengths add to zero mod 31. Scaling to the unit clock reduces the full necessary test to reachability of (0,22) after b steps in Z/31 × Z/33, with allowed steps (±2^i,(−2)^i), i=0,…,4. The two coordinates use different moduli and the second does not change sign. There are 10,220,340 reachable states at b=1,4,7, and the target is absent at each; it is present at b=10 (only an aggregate possibility). Hence there must be at least five plus ten mixed triangles.

## The remaining 143 inventory profiles

At 143 there are 12 mixed triangles. Enumerating signature multisets by type, require three layer charges of 11, holes of each color equal to five plus three times its deficiency, and a signed displacement sum of zero in each color. After the independent saturated-case cutoff, the counts per cyclic rotation are:
```
deficiencies  (1,1,5): 100 aggregate multisets of types (0,4,8)
deficiencies  (2,2,3): 275 aggregate multisets of types (3,4,5)
```
These 1,125 multisets are upper-level filters only. They do not build Eulerian leaves on consistent physical vertices or pass the binary inverse.

The archive's [resonance lattices](https://github.com/eliottcassidy2000/math/blob/8bda201785269d29c5aee56b98d844146a0cde35/07-reflections/resonance-lattices-everywhere-s605.md) motivated a signed closure coordinate; [Witt carry factors](https://github.com/eliottcassidy2000/math/blob/0df26cb2f001319589c381ce7709e05533869fda/research/project11-two-digit-donor-pade-legendre-threshold_20261215.md) motivated keeping the donor layer name rather than its count; [Hodge anti-invariant lattice](https://github.com/eliottcassidy2000/math/blob/c98315480734ca0f516499f7f22fb9fc2f21ac48/research/weil-hodge-residual-involution-integral-and-mod-two-fixed-defect.md) is a check on the distinction between compatibility after reduction and integral realization. No geometric or arithmetic theorem transfers from this finite test.

## Replay

```js
const D=[[1,2,4,8,15],[3,6,12,7,14],[5,10,11,9,13]], md=x=>(x%31+31)%31;
const VV="1/7/8 1/3/4 2/14/15 2/6/8 4/12/15 3/9/12 3/7/10 5/12/14 6/11/14 6/7/13 1/9/10 2/11/13 4/5/9 5/11/15 8/10/13".split(" ").map(s=>D.map(R=>R.map(x=>+s.split("/").map(Number).includes(x))));
const V=VV.map(A=>[A.map(a=>a.reduce((x,y)=>x+y)),A.map(a=>a.reduce((x,y,i)=>x+y*(-2)**i,0))]);
function census(n){
const U=[[],[],[]];for(let i=0;i<V.length;i++){const [A,B]=V[i],c=A.indexOf(2);U[c].push([B[c],B[(c+1)%3],VV[i]]);}
const md33=x=>(x%33+33)%33;
function gen(g,n){const M=new Map();function r(i,h,a,b,p,q){if(i===5){if(!h){const k=md33(a)*33+md33(b);if(!M.has(k))M.set(k,[]);M.get(k).push([p,q]);}return;}for(let f=0;f<=h;f++){const v=U[g][i];r(i+1,h-f,a+f*v[0],b+f*v[1],p.map((x,j)=>x+f*v[2][g][j]),q.map((x,j)=>x+f*v[2][(g+1)%3][j]));}}r(0,n,0,0,[0,0,0,0,0],[0,0,0,0,0]);return M;}
const G=U.map((_,i)=>Array.from({length:n+1},(_,j)=>gen(i,j))),out=[],cache=new Map();
function closed(c,A,B){const L=A.map((x,i)=>x+B[i]), k=c+":"+L.join(",");if(cache.has(k))return cache.get(k);
let mask=1n;const P=(1n<<31n)-1n;for(let i=0;i<5;i++){const q=BigInt(D[c][i]),r=31n-q;for(let h=0;h<L[i];h++)mask=((mask<<q)|(mask>>r)|(mask<<r)|(mask>>q))&P;}
const ok=!!(mask&1n);cache.set(k,ok);return ok;}
for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++){const c=n-a-b,R=[(2*a+c-5)/3,(2*b+a-5)/3,(2*c+b-5)/3];if(R.some(x=>x<0||x%1))continue;
let all=0, pass=0;for(const [X,H] of G[0][a])for(const [Y,K] of G[1][b]){if(md33(X%33+Math.floor(Y/33))!==11)continue;
const W=G[2][c].get(md33(11-Y%33)*33+md33(11-Math.floor(X/33)))??[];all+=H.length*K.length*W.length;for(const [H0,H1] of H)for(const [K1,K2] of K){if(!closed(1,H1,K1))continue;for(const [W2,W0] of W)if(closed(0,H0,W0)&&closed(2,K2,W2))pass++;}}
if(all)out.push([R,[a,b,c],all,pass]);}
return out;
}

let S=new Set([0]);
for(let b=1;b<=10;b++){
 const A=new Set();for(const s of S)for(let i=0;i<5;i++)for(const sign of [-1,1])
  A.add(md(Math.floor(s/33)+sign*2**i)*33+((s%33+33+(-2)**i)%33));
 S=A;if(b%3===1&&S.has(22)!==(b===10))throw Error("saturation test");
}
const out=census(12).filter(r=>r[0].every(x=>x>0));
if(out.length!==6||out.reduce((x,r)=>x+r[3],0)!==1125)throw Error("inventory");
console.log(out);
```
