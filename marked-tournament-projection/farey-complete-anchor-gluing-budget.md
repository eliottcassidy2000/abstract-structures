# Sharp simultaneous gluing on all projective anchors at 5 and 7

Use the [Farey-dart tournament carrier](https://github.com/eliottcassidy2000/math/blob/a221af72d49832730fbbaeb38973b243c51f9012/research/chanpak_farey_darts_projective_gluing_20261213.md). Choose one mark over each anchor. Retain a pair of anchors exactly when their chosen marks are adjacent, i.e. the determinant of representatives is ±1. What is the largest number of compatible comparisons simultaneously?

At q=7 the maximum is 16 of 28, achieved by exactly 21 of the 6561 sections. Every maximizing comparison graph is 4-regular. At q=5 the maximum is 10 of 15, achieved by 12 of the 64 sections. Thus triangles having lifts individually does not imply even two thirds of all pair comparisons can be kept under one section at 7. The counts are for named anchors with the fiber coordinates fixed as below, not modulo projective symmetries. One maximizing section at 7 is (2,3,2,1,1,1,1,1) on anchors (0,1,2,3,4,5,6,∞).

Exact replay:
```js
function scan(p){
 const V=Array.from({length:p},(_,a)=>[a,1]).concat([[1,0]]), K=(p-1)/2;
 const hist={}, shapes={};
 for(let m=0;m<K**V.length;m++){
  let z=m; const R=V.map(()=>{const d=z%K+1;z=Math.floor(z/K);return d;});
  let s=0,deg=V.map(()=>0);
  for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
   const d=((R[i]*R[j]*(V[i][0]*V[j][1]-V[i][1]*V[j][0]))%p+p)%p;
   if(d===1||d===p-1){s++;deg[i]++;deg[j]++;}
  }
  hist[s]=(hist[s]||0)+1;
  (shapes[s]??=new Set()).add(deg.sort().join(''));
 }
 return [hist,[...shapes[Math.max(...Object.keys(hist))]]];
}
const [a]=scan(5), [b,c]=scan(7);
if(JSON.stringify(a)!=='{"5":12,"6":20,"9":20,"10":12}'||
 JSON.stringify(b)!=='{"4":147,"5":252,"7":1644,"8":945,"10":1638,"11":756,"13":924,"14":234,"16":21}'||
 c.join()!=='44444444')throw Error('certificate');
```

This finite threshold is for the all-pairs shared-mark gluing problem, not for tournament Hamilton counts or for an arbitrary choice of a different bond label on each seam.
