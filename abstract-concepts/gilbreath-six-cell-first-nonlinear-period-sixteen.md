# A six-cell absolute-difference strip can have twice the maximal Pascal period

The [cap-sixteen constant-tail example](https://github.com/eliottcassidy2000/math/blob/4e968f8b2ec9911b959c377612d16c2510bd3358/research/gilbreath-cap-sixteen-ordered-reset-obstruction-and-arbitrary-delay.md) obtains a four-tap clock from a three-cell strip; a [cap-eight construction](https://github.com/eliottcassidy2000/math/blob/23b24e8c18944635bfb833a35fa68c8f959c11a6/research/gilbreath-cap-eight-unbounded-post-reset-pascal-periods.md) gets arbitrarily long clocks by widening the strip. Here we keep the width fixed. Width six is the first where an absolute-difference strip can exceed the maximal binary Pascal period at the same width, for any integer cap.

We use the map (x₁,…,x_w)↦(|x₁−x₂|,…,|x_(w−1)−x_w|,x_w), obtained one row after the top tail becomes constant. For w=1,…,6 the maximum eventual periods, taken over all nonnegative integer entries and caps, are

    1, 2, 4, 4, 8, 16.

In particular the linear bound at w=6 is 8, whereas the nonlinear example has exact period 16; its entire mod-2 strip has only period 4.

## The bound independent of the cap

For a periodically forced scalar x↦|x−y_t| with forcing of period P, the P-step map is 1-Lipschitz on a finite integer interval. On any eventual cycle it must preserve every distance, since distances never increase and return to their initial values. A distance-preserving permutation of a finite subset of the line is either identity or reflection. Therefore adjoining a cell on the left can at most double the suffix period. This is the scalar counterpart of recording the actual marked return map rather than just a return time.

The general scalar bound was obtained in parallel in the [periodic wall synthesis](https://github.com/eliottcassidy2000/math/blob/728a1f37a1cf5c261938a333b2111178bd935244/research/littlewood-gilbreath-cap-eight-periodic-wall-synthesis.md). The special step that blocks an earlier extra doubling is **width four**. If the rightmost two cells have a nonconstant period-two orbit, choose its phase so that the next-left cell reads a,b with a≥b, alternating. (The rightmost value is the constant a+b.) If the third cell has period four, its two values at alternate times form a nontrivial two-cycle for the two-fold map. Both folds act isometrically on the interval between those two points. Only the first fold can reflect: if just the second reflected, the putative center would be (a+b)/2≤a, whereas the first translation needs the entire interval at or above a. Hence the four-time waveform of that third cell is

    x, z+b, z, x+b,    x+z+b=a.

Now the fourth cell would need an odd number of reflections in four folds to double again. Follow the midpoint of its putative two-cycle. It and its intermediate images must be strictly positive, since the interval has positive length throughout.

* With one reflection, rotate to put it first. The midpoint would be that single driver minus half the driver sum, so is ≤0: all four drivers are ≤a and sum to 2a.
* With three reflections, rotate to put the lone translation first. If it occurs at driver x or z, the midpoint starts at that driver plus b and becomes zero at the third fold. If the translation is at x+b or z+b, the midpoint starts b below that driver, which cannot translate. These are all four rotations (b=0 gives an endpoint collision, also impossible).

There is no doubling at this step. If the third cell had period at most two, the four-cell bound already follows from nonexpansion. Widths five and six inherit upper bounds 8 and 16. Binary tapes attain the earlier bounds: the linear strip is I+S over F₂ and a rightmost singleton attains the least dyadic power ≥w. A binary strip at width six never reaches period 16.

## Exact witness, including a merged odd wall

The six-cell state (2,5,7,0,8,8) returns exactly after 16 and not at any proper divisor. This is the first row above the strictly positive top tape (1,3,8,1,1,9,1,1,…). After scaling that top tape by two, prepend any odd wall in {1,3,…,17}. The drivers are 2 initially, then repeat the following 16-word:

    4,6,2,8,0,6,2,4,0,10,6,4,4,2,6,0.

All nine allowed odd inputs merge to 1 on the seventh tap. The merged wall then has exact period 16, so this is not simply an indefinitely unmerged pair of histories. For example starting the wall at 7 puts it at 5 after the first tap; from there its period word is

    5,1,5,3,5,5,1,1,3,3,7,1,3,1,1,5.

Directly checking all 8^6 states with entries at most 7 finds no period 16; checking all 9^6 states with entries at most 8 finds exactly one such cycle (36 states in its basin). Thus the strictly positive even-tail construction at raw cap 18 is minimal for a **width-six even-interior period-16** clock: raw cap 16 or less gives scaled first differences at most 7. This is not a minimum cap for producing arbitrary period-16 wall behavior with a wider tape.

```js
const F=a=>a.map((x,i)=>Math.abs(x-(a[i+1]??0)));
let a=[2,5,7,0,8,8],s=a.join(),rows=[];
do {rows.push(a);a=F(a)} while(a.join()!==s);
const period=xs=>[1,2,4,8,16].find(d=>xs.every((x,i)=>x===xs[(i+d)%xs.length]));
if(rows.length!==16||period(rows.map(x=>x.map(y=>y%2).join()))!==4)throw 0;
let w=5,trace=[];
for(const row of rows){trace.push(w);w=Math.abs(w-2*row[0]);}
if(w!==5||period(trace)!==16)throw 1;
let bank=[1,3,5,7,9,11,13,15,17];
const sizes=[2,...rows.map(r=>2*r[0])].map(d=>{
 bank=[...new Set(bank.map(w=>Math.abs(w-d)))];
 return bank.length;
});
if(sizes.indexOf(1)!==6)throw 2;

// Exact graph census; each trajectory is marked once.
function census(C){
 const B=C+1,N=B**6,tag=new Uint32Array(N),depth=new Uint32Array(N),counts={};
 const move=x=>{let a=x%B,y=0,p=1;
  for(let j=0;j<5;j++){x=Math.floor(x/B);const b=x%B;y+=Math.abs(a-b)*p;a=b;p*=B;}
  return y+a*p;
 };
 for(let i=0;i<N;i++)if(!tag[i]){let x=i,j=0;
  while(!tag[x]){tag[x]=i+1;depth[x]=j++;x=move(x);}
  if(tag[x]===i+1){const d=j-depth[x];counts[d]=(counts[d]??0)+1;}
 }
 return counts;
}
if((census(7)[16]??0)!==0||census(8)[16]!==1)throw 3;
```

This shows at fixed support how both the exact parity tape and a successfully synchronized boundary can lose information about later nonlinear heights. No actual-prime cap or constant-tail hypothesis is taken for granted.
