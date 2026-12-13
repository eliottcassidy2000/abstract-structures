# Combining width twelve with the renewal packing lower bound

For the exact ordered two-sided cut history on uniform marked complement lines, the limiting optimal raw-query coefficient c satisfies

    1.57344005256 < c < 1.616621.

The upper bound is the [width-twelve solver](https://github.com/eliottcassidy2000/math/blob/98a76a7a0dcd4d6aa3090ca71303eb1241dd92a6/research/tournament_cut_history_span_three_renewal_width_twelve_20261213.md). The lower bound combines its exact short-component costs with the [long-component renewal packing and higher-span certificate](https://github.com/eliottcassidy2000/math/blob/23b12d5353da6468ed548d5d063314e4070b4b29/05-knowledge/results/ramanujan_tournament_cut_history_renewal_packing_20261213.md), which formerly cut the exact span-three calculation at width ten.

In the span-three renewal word, take the leftmost available 1 and skip the next two sites. Every chosen bank has size three, disjoint from the other chosen banks, and costs at least 7/4 reads. The density of chosen banks over the full renewal process is 1/4. In widths 11 and 12 their unweighted totals are respectively 348 and 576. Added to the width-ten packed density 91/512 with weights 2^(-d-4), this gives the exact packed density through width twelve, 1615/8192 = 0.1971435546875. The exact optimal partial rate through that width is 52419831/134217728. Thus the improved span-three lower rate is
```
52419831/134217728 + (7/4)(1/4−1615/8192)
= 0.4830569550395012… .
```
The independent span-four, span-five and span-six lower contributions from the renewal packing certificate sum to 0.090383097522624… . Span two costs one per bulk site, and dropping all later contributions remains a lower bound. The improvement over width ten is about 0.00483172 queries per vertex. This uses the disjoint-bank charge only on the components whose exact costs were not already included.

Small replay for the extra packing counts:
```js
for(let d=11;d<=12;d++){
 let count=0, pack=0;
 for(let m=0;m<2**d;m++){
   const w=m.toString(2).padStart(d,"0");
   if(w[0]!=="1"||w.at(-1)!=="1"||w.includes("00")) continue;
   count++;
   let last=-3;
   for(let i=0;i<d;i++) if(w[i]==="1" && i-last>=3){
     pack++; last=i;
   }
 }
 console.log(d,count,pack); // 11 89 348; 12 144 576
}
```
