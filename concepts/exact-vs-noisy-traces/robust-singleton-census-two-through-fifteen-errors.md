# Robust singleton catalogues through fifteen wrong physical cells

Extend the [one-error permanent conflict census](https://github.com/eliottcassidy2000/math/blob/304121401657828b72337286598cabf96e504279/research/littlewood-elementary-singleton-permanent-one-cell-ambiguity.md) for the same 143 complete binary elementary singleton histories. A wrong report corrupts one physical space-time cell, including possibly one exterior cell; cells cannot be reread. A pair conflicts at error budget s iff its total Hamming distance is ≤2s.

| Wrong cells s | Permanent conflicting pairs | Largest decodable subcatalogue | Finest decodable quotient | First full separating tick |
|---:|---:|---:|---:|---:|
| 1 | 27 | 129 | 128 | 6 |
| 2 | 35 | 128 | 127 | 10 |
| 3 through 15 | 41 | 127 | 127 | 4s+2 |

The final column is the first prefix separating every nonconflicting full-history pair; it need not be the first prefix for some independently chosen maximal subcatalogue.

**Certificate.** Pairwise distance is monotone in the prefix. At tick 4s+2, every pair still within threshold has consecutive equal entire rows with a repeated trimmed shape and exterior bit. The repeat may translate, but both absolute diagrams agree throughout that loop; translation invariance therefore proves permanent agreement past it. This certifies all reported conflicts for the infinite diagrams, not just for the checked horizon. Compute a maximum independent set on each conflict component (at most eight vertices), and count components for the finest possible partition. A differing background can be counted as infinite distance, or one can reserve 2s+1 distinct exterior cells per tick for the finite detector. No two errors are counted at one physical site.

**Sharp delay at every budget.** Rules 166 and 174 have identical odd rows: adjacent ones starting at site −t with zero exterior. At positive even ticks 166 has only the one at −t, while 174 has both. These shapes follow by applying the truth tables to the two finite words 1 and 11: 166 alternates them with shift −1 each update; after its first update 174 propagates 11 with the same shift. Thus the pair is at cumulative distance floor(t/2), and no prefix can separate all nonconflicting pairs before tick 4s+2, for any s. The matching upper bound and the plateau in this note are certified only through s=15. Unresolved for larger s: prove that all pairs except the forty-one certified coalescences have enough mismatch growth.

## Separate archive draws

- [June twin-prime Goldbach necklace](https://github.com/eliottcassidy2000/math/blob/a90a904bc699d5523be98693d1e1668c403f3072/07-reflections/twin-goldbach-necklace-triples-s521.md): a representative center produces several offsets at once, but the exceptional initial twin pair must be handled separately. Compare the single two-tick moving-pair witness against the many finite coalescences here; this is not a claim about Goldbach.
- [July tiling / isomorphism / metagraph dictionary](https://github.com/eliottcassidy2000/math/blob/c31a5c07e885a73869af366f1ff507f3c47cb0d8/01-canon/theorems/THM-1430-the-tiling-class-metagraph-dictionary-and-which-tricks-pay.md): it distinguishes an orbit quotient from a graph quotient. Likewise a maximum independent subcatalogue and the component quotient are different constructions, and the agreement at three errors is an output rather than a premise.
- [November quadratic synchronization](https://github.com/eliottcassidy2000/math/blob/4a6da0582958b061674129d967b1097bdb02cff1/05-knowledge/results/quadratic_cycle_synchronization_20261125/QUADRATIC-CYCLE-SYNCHRONIZATION.md): the note distinguishes finite-prime exclusion and uniform bounds. Here the uniform lower horizon follows from one exact clock, while the upper horizon and catalogue plateau have an explicit finite parameter range.

This is an exact finite-catalogue extension, not a result on the Rule 30 center prizes or on Gilbreath's conjecture.

## Standalone replay

The track builder is adapted from the pinned one-error source; the distinct-history quotient through tick four is the [prior full quotient theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/3217b220ccd08adfdbf6c98a3d119e5fea28fcd8/abstract-concepts/elementary-rules-complete-singleton-orbit-quotient.md).

~~~js

function tracks(H){
 const a=[];
 for(let rule=0;rule<256;rule++){
 let x=[1],bg=0,rec=[];
 for(let t=0;t<=H;t++){
   rec.push([bg,...x]);
   const z=(i)=>i<0||i>=x.length?bg:x[i];
   let y=[];for(let j=-1;j<=x.length;j++)y.push(rule>>(4*z(j-1)+2*z(j)+z(j+1))&1);
   bg=rule>>(7*bg)&1;x=y;
 }
 a.push(rec);
 }
 return a;
}

function canonical(row,t){const [bg,...x]=row,l=x.findIndex(v=>v!==bg),r=x.findLastIndex(v=>v!==bg);return l<0?[bg,"",0]:[bg,x.slice(l,r+1).join(""),l-t];}

const A=tracks(64), R=[...new Map(A.map((a,r)=>[JSON.stringify(a.slice(0,5)),r])).values()];
if(R.length!==143)throw Error("quotient");
const P=[];
for(let i=0;i<R.length;i++)for(let j=0;j<i;j++){
 const u=R[i],v=R[j], d=[0], seen=new Set(); let cert=0;
 for(let t=1;t<=64;t++){
   const [b,...x]=A[u][t],[c,...y]=A[v][t];
   let e=b===c?x.reduce((n,z,i)=>n+(z!==y[i]),0):Infinity;
   d.push(d.at(-1)+e);
   if(e!==0){seen.clear();continue;}
   const key=canonical(A[u][t],t).slice(0,2).join(":");
   if(seen.has(key)){cert=t;break;}seen.add(key);
 }
 P.push({u,v,d,cert,at:t=>d[Math.min(d.length-1,t)]});
}
function solve(C,E){
 const adj=C.map(u=>C.reduce((m,v,i)=>E.some(r=>r.u===u&&r.v===v||r.v===u&&r.u===v)?m|1<<i:m,0));
 let best=0;for(let s=0;s<1<<C.length;s++)if(C.every((_,i)=>!(s>>i&1)||!(s&adj[i])))best=Math.max(best,s.toString(2).replaceAll("0","").length);
 return best;
}
for(let s=1;s<=15;s++){
 const T=4*s+2, E=P.filter(p=>p.at(T)<=2*s);
 if(E.some(p=>!p.cert||p.cert>T))throw Error("unproved survivor");
 if(!P.some(p=>p.at(T-1)<=2*s&&p.at(T)>2*s))throw Error("not sharp");
 const U=new Set(R),c=[];
 while(U.size){let C=[U.values().next().value];U.delete(C[0]);
 for(let i=0;i<C.length;i++)for(const {u,v} of E){let w=u===C[i]?v:v===C[i]?u:null;if(U.delete(w))C.push(w);}c.push(C);}
 const expected=s===1?[27,128,129]:s===2?[35,127,128]:[41,127,127];
 const actual=[E.length,c.length,c.reduce((n,C)=>n+solve(C,E),0)];
 if(actual.join()!==expected.join())throw Error([s,actual]);
 console.log(s,T,actual);
}

~~~
