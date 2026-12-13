# Pentagons in the marked Petersen quotient: group and exact replay

This is a clarification and runnable complement to the [physical-stitch card](https://github.com/eliottcassidy2000/abstract-structures/blob/d6df599087fe31113365669a34031e1d7d7d7c6b/abstract-concepts/petersen-pentagon-pollock-smooth-lifts-and-rule90.md). The parenthesis “even permutations suffice” should read **“even permutations alone do not suffice.”** The pentagon stabilizer is dihedral of order ten and consists of even permutations. The determinant-one group induces A₅, giving two pentagon orbits, while coordinate Frobenius is an odd permutation of the projective points and bridges them. Its action preserves det(u,v)=1. Thus the witness transports to every pentagon using the full semilinear group. The result is three physical replacements, not two mixed physical–scalar stitches and not ten Singer-to-physical replacements.

```js
function mul(a,b){
  let r=0; for(;b;b>>=1){if(b&1)r^=a; a<<=1; if(a&4)a^=7;}
  return r;
}
const V=Array.from({length:15},(_,i)=>[(i+1)>>2,(i+1)&3]);
const inv=[0,1,3,2],s=V.map(([a,b])=>a?mul(b,inv[a]):4);
const adj=(i,j)=>(mul(V[i][0],V[j][1])^mul(V[i][1],V[j][0]))===1;
const A=V.map((_,i)=>V.map((_,j)=>j).filter(j=>adj(i,j)));
const off=(i,j)=>![1,4].includes(Math.abs(s[i]-s[j]));
const h={},p=[];
function dfs(v,seen,k){
  p.push(v);
  if(p.length===15){
    if(adj(v,0)&&p[1]<v){
      let z=k+off(v,0); h[z]=(h[z]??0)+1;
    }
  }else for(const w of A[v])if(!(seen>>w&1))dfs(w,seen|(1<<w),k+off(v,w));
  p.pop();
}
dfs(0,1,0);
if(JSON.stringify(h)!=='{"3":10,"6":70,"9":70,"12":10}')throw Error("census");
```
