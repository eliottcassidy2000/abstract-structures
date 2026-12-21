# At depth eleven a nonquotient ties the minimum in the abelian envelope

On the nonhalting triangular branch, the least finite marked model **among models with commuting translation conjugates** has order **1,008**. This certifies a larger family than [Euler's genuine-quotient optimization](https://github.com/eliottcassidy2000/math/blob/075a8b1510174c134c26fa3bf6155b167b6b8417/research/euler-triangular-depth-eleven-exact-genuine-quotient-minimum.md). A nonquotient attains the same minimum: take C₁₆₈⋊C₆ with a=1 in C₁₆₈ and b acting by 149. These marks generate the group. There is a second such marked cyclic model, with multiplier 53. Their missed twelve-letter identity (ab)^6 evaluates to 42 mod 168, of order four. Thus no extra group order is necessary to hide the missing identity. Whether a smaller model with *noncommuting* translations exists remains open here.

## Completeness of the search

Let T=⟨a_i=b^i a b^(−i)⟩, and assume it abelian. The phase group is exactly C₆: the six-letter identity b⁶ holds, and if b^j lies in T for a proper divisor j=1,2,3 then a_j=a, a false relation of length at most eight. Hence the model splits as T⋊⟨b⟩, of order 6|T|. The positive six-step winding with translation marks + at 0,1 and − at 3,4 is a true ten-letter identity. In T it gives (X⁴+X³−X−1)a=0. Therefore every candidate is a finite quotient of the rank-four abelian envelope Z[X]/(X⁴+X³−X−1) by an X-invariant column lattice; no implication in the reverse direction is presumed. This is the [rank-four intermediate register](https://github.com/eliottcassidy2000/math/blob/852388e40e7183727512989f0079b18aefd30d2e/research/nemenyi-triangular-clock-shortest-marked-presentation-depth-twelve.md) checked against the full marked test, not merely abelianization data.

Enumerate every upper-triangular column Hermite form with determinant ≤190. Because X shifts the first three basis vectors to the next ones, invariance requires each next diagonal to divide the preceding one; each time we add a column, we check the image of the preceding one. The final image test is exact integral membership by back-substitution. At depth 11 nonzero phase cannot vanish, so breadth-first traversal of the rank-four envelope need only keep phase-zero nonzero states; the rank-three target coordinates are (d,A,B) in the replay. For p=0 the identity test is w=0; for the order-five target it is d=0 mod 5 and A=B=0. Both directions of relation preservation are tested. The independent scan visits 1,932 invariant lattices and 2,342 nonzero phase-zero word states. For the nonhalting target there are exactly four admissible matrices of index 168, all cyclic, of which two see the carry. For the order-five target the commuting test recovers 1,110, independently of [Hardy's unrestricted proof](https://github.com/eliottcassidy2000/math/blob/94e4938b9652c0c53f226c0c64115b485930e33d/research/hardy-triangular-halt-order-five-forces-quotient-at-eleven.md).

```js

const N=11; 
const C=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,1,0,-1],[-1,0,1,1]];
const X=v=>[v[3],v[0]+v[3],v[1],v[2]-v[3]];
const actual=v=>[v[0]-v[1]+v[2]-v[3],v[0]-v[2]+v[3],v[1]-v[2]];
const nonzero=v=>v.some(x=>x!==0);
function short(){
 const S=new Set(["0,0,0,0,0"]), Q=[[0,0,0,0,0,0]], out=[];
 for(let i=0;i<Q.length;i++){
  const [a,b,c,d,j,l]=Q[i],v=[a,b,c,d], w=actual(v);
  if(j===0&&nonzero(v))out.push([v,w]);
  if(l===N)continue;
  const next=[...[-1,1].map(s=>[...v.map((x,k)=>x+s*C[j][k]),j]),[...v,(j+1)%6],[...v,(j+5)%6]];
  for(let p of next){const key=p.join();if(!S.has(key)){S.add(key);Q.push([...p,l+1]);}}
 }
 return out;
}
function inside(V,C){
 const v=V.slice();
 for(let i=C.length-1;i>=0;i--){
   if(v[i]%C[i][i])return false;
   const q=v[i]/C[i][i];for(let j=0;j<=i;j++)v[j]-=q*C[i][j];
 }
 return !nonzero(v);
}
function scan(M,p){
 const S=short(), one=S.filter(([v,w])=>w[1]||w[2]||(p?w[0]%p:w[0])), zero=S.filter(([v,w])=>!w[1]&&!w[2]&&!(p?w[0]%p:w[0]));
 let total=0, best=Infinity, non=Infinity, matches=[], exceptional=[];
 function extend(d,C,det){
  const i=C.length;
  if(i===4){
    if(!inside(X(C[3]),C))return;
    total++;
    if(zero.some(([v])=>!inside(v,C))||one.some(([v])=>inside(v,C)))return;
    const carry=[0,0,0,0];for(const c of globalC)for(let j=0;j<4;j++)carry[j]+=c[j];
    const ex=!inside(carry,C);
    if(det<best) {best=det;matches=[];}if(det===best)matches.push(C);
    if(ex&&det<non){non=det;exceptional=[C];}else if(ex&&det===non)exceptional.push(C);
    return;
  }
  const v=[0,0,0,0];v[i]=d[i];
  function row(j){
   if(j<0){const copy=v.slice();if(i>0&&!inside(X(C[i-1]),[...C,copy]))return;extend(d,[...C,copy],det);return;}
   for(let x=0;x<d[j];x++){v[j]=x;row(j-1);}
  }
  row(i-1);
 }
 const globalC=C;
 for(let d3=1;d3**4<=M;d3++)
 for(let d2=d3;d2**3*d3<=M;d2+=d3)
 for(let d1=d2;d1*d1*d2*d3<=M;d1+=d2)
 for(let d0=d1;d0*d1*d2*d3<=M;d0+=d1)
  extend([d0,d1,d2,d3],[],d0*d1*d2*d3);
 return {p,total,best,non,matches,exceptional,count:S.length};
}

const u=scan(190,0), v=scan(190,5);
if(u.best!==168||u.non!==168||u.matches.length!==4||u.exceptional.length!==2||u.total!==1932||u.count!==2342||v.best!==185)throw Error(JSON.stringify([u,v]));
console.log(JSON.stringify([u,v]));
```

## Three older transfers

- [Primitive projective Hermite precision](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/creative_20260906_smith_bridge.md): equality of largest denominator can hide intermediate lattice data. Here two cyclic translation groups of equal index and order disagree on the exact shift action, so one cannot classify by the Smith list alone.
- [Actual prime overlap with delayed carry](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/research/gilbreath_actual_prime_overlap_delayed_carry_depth_eight_20261214.md): all earlier signed/modular reads can agree, then diverge at a single delayed comparison; on the group side the explicit delayed read is (ab)^6. On the prime side the necessary new datum is signed distance to an actual cumulative breakpoint, which a wheel-only cap cannot supply.
- [Signed-cycle transposition rigidity](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/01-canon/theorems/THM-4427-all-cumulative-signed-cycle-gaps-by-transposition-rigidity.md): test the whole symmetry orbit of an obstruction, not one unmarked invariant. Here the shift translates each proposed kernel relation; keeping only one local vector, without the invariant-lattice test, would admit spurious smaller completions.
