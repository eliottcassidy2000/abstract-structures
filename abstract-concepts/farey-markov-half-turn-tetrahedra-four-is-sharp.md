# Markov mutation makes an integral exchange tetrahedron, but never a fifth ray

In the [Farey half-turn atlas](https://github.com/eliottcassidy2000/numerology/blob/0dce18834f6878a01229c87b4f866c0fcb718733/atlases/first-25-farey-half-turn-repair-index.md), connect two primitive rational rays if their canonical exchange \(v\mapsto w,\ w\mapsto-v\) is integral. A triangle in this graph is [exactly a Markov determinant triple](https://github.com/eliottcassidy2000/abstract-structures/blob/a4b2104789353c45174046dd53df3f8228a15000/abstract-concepts/farey-integral-half-turn-triangles-markov.md). Every triangle extends to a four-vertex clique, and there is no five-vertex clique. The four-vertex extension actually realizes the classical Markov mutation as an exchange of a named ray.

## Extension at a marked side

Let the triangle have primitive columns \(v,w,z\), with \(\det(v,w)=a>0\), and put \(b=|\det(v,z)|,\ c=|\det(w,z)|\). Let \(S\) be the integral half-turn on \(v,w\). Add the ray of \(Sz\). It is distinct from the previous three: \(S\) has no rational eigenline, and interchanges the first two lines. It is primitive because \(S\) is unimodular. The edges from \(Sz\) to \(v,w\) are images of the edges from \(z\) to \(w,v\), respectively, so they retain integral exchanges by conjugation. The remaining new edge, from \(z\) to \(Sz\), has **the same actual half-turn** \(S\) as the opposite edge from \(v\) to \(w\).

Write \(z=\alpha v+\beta w\). Since \(Sz=-\beta v+\alpha w\),
\[
 \det(z,Sz)=a(\alpha^2+\beta^2)=\frac{b^2+c^2}{a}=3bc-a .
\]
The two opposite edges therefore read the two Vieta roots \(a,3bc-a\); the other two opposite pairs repeat \(b\) and \(c\). This gives a constructive triangle-to-tetrahedron step that retains a common matrix, not just three numerical compatibilities. It differs from the [primitive four-view obstruction](https://github.com/eliottcassidy2000/math/blob/8d200ab57305c4339a792966f6a2acac83234e01/research/first-25-farey-tetrahedron-primitive-gluing-obstruction.md), where the four local readings must be reconciled without assuming the exchanges are integral.

## Four is sharp

An integral exchange chord cannot have determinant divisible by 3, since \(-1\) is not a square modulo 3. Thus the rays of a clique must reduce to distinct elements of \(\mathbb P^1(\mathbb F_3)\), which has four elements. This rules out a fifth ray. The bound is already attained by the pictured \((\infty,0,1,-1)\): the half-turn \(x\mapsto-1/x\) exchanges both \(\infty,0\) and \(1,-1\). The two opposite determinants are 1 and 2, giving the first nontrivial Markov mutation.

## The first 25 and the visible picture

Through determinant 25 the Markov triangle census leaves only edge labels \(1,2,5,13\). Testing the four face equations and the unsigned Ptolemy condition on the three opposite products leaves exactly these three sorted six-label patterns:
\[
 (1,1,1,1,1,2),\quad (1,1,1,2,2,5),\quad (1,1,2,5,5,13).
\]
They are all realized by the construction. Among the fourteen explicitly labelled boundary fractions in the picture there are 17 such quadruples, splitting **9, 6, 2** among the three patterns. Two of the last pattern are \((-5/2,-2,-1/3,0)\) and \((-1,-2/3,1,3/2)\). This count uses only the marked rational points, not the meanings of the colored badges.

### Exact replay

```js
const P=[[1,0],[-5,2],[-2,1],[-1,1],[-2,3],[-1,2],[-1,3],[0,1],[1,1],[3,2],[2,1],[3,1],[4,1],[6,1]];
const L=[1,2,5,13],m=(a,b,c)=>a*a+b*b+c*c===3*a*b*c;
const all=new Set();
for(const a of L)for(const b of L)for(const c of L)for(const d of L)for(const e of L)for(const f of L){
 if(!m(a,b,d)||!m(a,c,e)||!m(b,c,f)||!m(d,e,f))continue;
 const t=[a*f,b*e,c*d].sort((x,y)=>x-y);if(t[0]+t[1]!==t[2])continue;
 all.add([a,b,c,d,e,f].sort((x,y)=>x-y).join());
}
const n=([a,b],[c,d])=>Math.abs(a*d-b*c);
const good=([a,b],[c,d])=>{let k=Math.abs(a*d-b*c);return !((a*a+c*c)%k||(a*b+c*d)%k||(b*b+d*d)%k);};
const H={};
for(let i=0;i<14;i++)for(let j=i+1;j<14;j++)for(let k=j+1;k<14;k++)for(let l=k+1;l<14;l++){
 let A=[P[i],P[j],P[k],P[l]];
 if(!A.every((p,i)=>A.slice(i+1).every(q=>good(p,q))))continue;
 let a=A.flatMap((p,i)=>A.slice(i+1).map(q=>n(p,q))).sort((x,y)=>x-y).join();
 if(!all.has(a))throw Error("shape");H[a]=(H[a]||0)+1;
}
if(all.size!==3||H["1,1,1,1,1,2"]!==9||H["1,1,1,2,2,5"]!==6||H["1,1,2,5,5,13"]!==2)throw Error(H);
console.log("verified");
```
