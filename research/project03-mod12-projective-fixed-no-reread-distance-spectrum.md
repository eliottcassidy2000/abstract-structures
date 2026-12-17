# Exact fixed-bank error and erasure spectrum for the 24 mod-12 projective rays

In the [projective affine-gate model](https://github.com/eliottcassidy2000/abstract-structures/blob/3dcafdfba239b267ef7bb6602f0910120aa7eb04/research/project03-projective-marks-exact-adaptive-query-budget.md), a query is a gate at any divisor of 12. Distinct gates mean distinct Boolean masks: writing a unit multiple of a gate does not create another read. There are 49 nonconstant possible masks. For a single designated ray, the minimum number of fixed reads for minimum Hamming distance D is:

| D | Reads | Consequence |
|---:|---:|---|
| 1 | 8 | noiseless |
| 2 | 10 | one erasure |
| 3 | 29 | one wrong bit, or two erasures |
| 4 | 34 | one wrong bit and one erasure, or three erasures |
| ≥5 | impossible | two wrong bits cannot be corrected without repeated masks |

Mod 4 has three sister pairs of leaves, each the lift of one mod-2 direction. Mod 3 has four columns. A proper row cylinder is a whole sister pair or a single row; a proper column cylinder is a single column.

For D=1 use the [all-modulus additive fixed-read theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/389a2d07066302e2548391ed2436a22c5784892e/research/project03-projective-mark-fixed-query-budget-all-moduli.md). For D=2 apply its coordinate-line average again. On a vertical line, the two leaves in each sister pair can differ only on their individual leaf probes, so each pair needs at least two such active reads, totaling six. On a horizontal line, any two columns differ on only their singleton column reads; minimum distance two forces at least four such reads (if one column has zero, each of the other three needs two). The line count gives a lower bound of ten, attained by all ten pure leaf probes.

For D=3, let p be the number of pure singleton columns. Each mod-4 sister panel has two whole-row singletons, four sister-pair × column gates, and eight leaf × column gates available. No gate belonging to another panel can distinguish two states within this panel. The pure sister-pair gate is constant inside the panel. Both types of nearest comparisons are necessary: the two sister rows within each column, and every column pair within each fixed row. Enumerating the 2^14 subsets in a single panel, up to permutation of the p pure columns, gives the respective local floors (12,11,10,9,8) for p=0,…,4. The floor across three disjoint panels is then 36,34,32,30,28. At p=4 the local floor would give 28, but it cannot be joined. For each panel let w_j be the smaller of the two numbers of *panel-specific* positive reads on its states in column j. Two states in distinct panels and the same column have distance given by the sum of their panel-specific weights, so require w_j+w'_j≥3 for each j. At distinct columns, the pure column readout adds two, so a second necessary condition is min(w)+min(w')≥1 when testing a product of any two column choices; this latter condition follows directly: if the minima are both zero their zero positions must be different by the same-column condition, and that distinct-column pair would have distance two. Thus the condition is safe. Exhausting the panel masks, including its whole-pair pure gate, gives 138 four-coordinate profiles with recorded cheapest panel cost. The cheapest compatible triple costs 25 local reads. This makes 29 the global lower bound, because for p≤3 the local lower bound is already at least 30.

The 29-read bank uses all four pure columns and all six pure rows. On each row it reads three individual cells. Omit columns (3,2) in the first sister pair, (1,0) in the second, and (3,2) in the third. Add the *pure* gate for the third sister pair. The weight profiles are (2,2,1,1), (1,1,2,2), (3,3,2,2) and satisfy every interpanel constraint. Within a panel at least one cell in each column is read, and each row omits only one column. Distinct rows and distinct columns already differ on four pure readings.

For D=4, the sisters in each column differ in exactly four possible physical gates: the two row singletons and their two leaf × column refinements. Hence all six pure rows and all 24 leaf × column gates are forced. A horizontal line now has distance two already. Each panel must add enough pure-column or pair × column gates that any column pair has at least two added probes. This requires four or more such marks in that panel, and therefore at least four added gates globally. All four pure columns suffice: pure rows plus the mandatory leaf readings also give distance four on distinct rows, regardless of column. The same sister comparison rules out D≥5.

## Local replay
```js
function solve(){
const out=[];
for(let p=0;p<=4;p++){
 let best=99,tests=0,sol=null;
 const pure=(1<<p)-1;
 for(let R=0;R<4;R++)for(let C=0;C<16;C++)for(let A=0;A<16;A++)for(let B=0;B<16;B++){
 const n=[R,C,A,B].join(""),pop=x=>x.toString(2).replaceAll("0","").length;
 const k=pop(R)+pop(C)+pop(A)+pop(B); if(k>=best)continue;
 const u=[A,B];let ok=true;
 for(let j=0;j<4;j++)if(pop(R)+(A>>j&1)+(B>>j&1)<3)ok=false;
 for(let i=0;i<2;i++)for(let j=0;j<4;j++)for(let h=j+1;h<4;h++){
 const s=(1<<j)|(1<<h); if(pop(pure&s)+pop(C&s)+pop(u[i]&s)<3)ok=false;
 }
 if(ok){best=k;sol=[R,C,A,B];}
 }
 out.push({p,best,sol,total:p+3*best});
}
return out}
const L=solve().map(x=>x.best);
if(String(L)!=="12,11,10,9,8")throw Error(L);
```

The additional profile replay gives the exact joined lower bound for p=4.
```js
function full(){
 const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
 const P=new Map;
 for(let G=0;G<2;G++)for(let R=0;R<4;R++)for(let C=0;C<16;C++)for(let A=0;A<16;A++)for(let B=0;B<16;B++){
 const U=[A,B];let ok=true;
 for(let j=0;j<4;j++)if(pop(R)+(A>>j&1)+(B>>j&1)<3)ok=false;
 for(let i=0;i<2;i++)for(let j=0;j<4;j++)for(let h=j+1;h<4;h++)if(!((C|U[i])&((1<<j)|(1<<h))))ok=false;
 if(!ok)continue;
 const w=Array.from({length:4},(_,j)=>Math.min(...U.map((u,i)=>G+(R>>i&1)+(C>>j&1)+(u>>j&1))));
 const cost=G+pop(R)+pop(C)+pop(A)+pop(B), key=w.join("");
 if(!P.has(key)||P.get(key).cost>cost)P.set(key,{w,cost,G,R,C,A,B});
 }
 const L=[...P.values()], compat=(X,Y)=>X.w.every((w,j)=>w+Y.w[j]>=3)&&Math.min(...X.w)+Math.min(...Y.w)>=1;
 let best=99,array=null;
 for(const X of L)for(const Y of L)if(compat(X,Y))for(const Z of L)if(compat(X,Z)&&compat(Y,Z)){
 const cost=4+X.cost+Y.cost+Z.cost;
 if(cost<best){best=cost;array=[X,Y,Z];}
 }
 return {best,array,profiles:L.length};
}
const F=full();if(F.best!==29||F.profiles!==138)throw Error("profile replay");
```
