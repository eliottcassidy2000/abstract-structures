# Depth 123: a longer actual census and a conditional obstruction to universal return

The [original 30-million census](https://github.com/eliottcassidy2000/abstract-structures/blob/ec31cab42a5fb779fbd83e8d4fd7574cc4a53964/abstract-concepts/gilbreath-depth118-actual-prime-cooling-rebound-census.md) found immediate cooling again after all 110 rebounds from prefix length 123 to 124. [Weil's two-branch test and extension](https://github.com/eliottcassidy2000/math/blob/3aad221fb8ebd5055566ba517f848862ab9e5aa2/research/gilbreath-depth122-recovery-two-branches-100m-census.md) independently takes the count to 628 by 100 million. A segmented scan for third endpoints from 30,000,001 through 119,999,987 finds **754 more, all immediate**. Together with the original census, **864 out of 864** return on the next append through 120 million. The largest hot apex in the extended band is 26: from 110,216,801 through 110,219,413 the three integer apices are (0,26,1), and the last five primes are 110,219,327; 110,219,341; 110,219,387; 110,219,393; 110,219,413. Full direct differencing of this actual block verified the register.

The phenomenon depends strongly on the particular horizon. A separate scan through 10 million finds the following counts of C,H and C,H,H when the initial cool prefix has length k. At k=122, the first nonreturn ends at 3,826,177 and starts at 3,824,243, with apices (0,3,3). All six neighboring even-length witnesses listed by the replay also passed full integer differencing. [Fermat's wider-depth scan](https://github.com/eliottcassidy2000/math/blob/41ee52ae17d79640cb1a6a46e675565d70b0ae46/research/gilbreath-actual-prime-cooling-first-returns-depth512.md) finds actual much longer return times at other horizons. Here C means half-height at most one.

    k          116 117 118 119 120 121 122 123 124 125 126 127 128 129 130 131 132
    C,H         10  18  16  29   6  15  12  17   5  10   6  10   0   2   1   1   0
    C,H,H        8   0  14   0   6   0   8   0   4   0   4   0   0   0   0   0   0

## The fixed odd horizon is not protected by any finite wheel

For any odd k≥3, take k identical positive half-gaps a and then two copies of a+b, b≥2. The three apices are exactly **(0,b,b)**. After one application of absolute differences the baseline a disappears; divide by b and the remaining binary pattern evolves by XOR. The first append contributes the last input with coefficient 1. The second append contributes both final inputs, whose coefficients are k+1 and 1 at depth k+1, giving parity k+2=1 mod 2. Thus this is an odd-horizon countermodel, not merely the easy even-horizon obstruction found in actual small primes.

Take a=b=P/2, where P is the product of primes up to k+3. The ordinary gaps are P repeated k times, then 2P,2P. The k+3 offset sites are all 0 mod every prime ≤k+3; no larger prime can have all residues covered. At k=123, the largest prime included is 113 and this P is **31610054640417607788145206291543662493274686990**. This is the minimum possible repeated initial gap for a fully admissible *constant-prefix* template at k=123: k+1 progression sites force every prime ≤k+1 to divide P, and there are no extra primes up to k+3. It is not a minimum among general admissible countermodels.

**Conditional actual counterexamples:** for each unwanted interior integer offset pick a distinct guard prime larger than the entire span, and impose that it divides the translated offset. The Chinese remainder theorem packages these congruences into one progression. None of the desired offsets vanishes mod a guard prime, and the original offset set is admissible at every unguarded prime. Dickson's conjecture for these linear forms gives infinitely many translates on which all desired positions are prime. At large translates the guarded positions are genuinely composite. Thus, *conditional on Dickson*, there are genuine C,H,H blocks at this exact odd horizon. The proof is unconditional only for the integer pattern and congruential admissibility. It says nothing against the prime-2 wall.

## Segmented exact replay

```js
const cap=120000000,start=29970001,W=1<<20,d=new Int32Array(125),hist1=new Int32Array(2),B=new Uint8Array(11000),base=[];
for(let p=2;p*p<=cap;p++)if(!B[p]){base.push(p);for(let q=p*p;q<B.length;q+=p)B[q]=1;}
let last=0,n=0,pen=0,prev=0,hot=0,bad=null,big=null,lastTest=0,firstTest=0,largest=0;
const Q=new Int32Array(126);
outer: for(let l=start;l<=cap;l+=2*W){const h=Math.min(l+2*(W-1),cap),S=new Uint8Array((h-l>>1)+1);
 for(const p of base){if(p===2)continue;let q=Math.max(p*p,Math.ceil(l/p)*p);if(q%2===0)q+=p;
 for(;q<=h;q+=2*p)S[(q-l)>>1]=1;}
 for(let k=0;k<S.length;k++)if(!S[k]){const p=l+2*k;Q[n%126]=p;
 if(last){let v=(p-last)>>1; for(let i=0,j=Math.min(n,125);i<j;i++){const b=d[i];d[i]=v;v=v-b;v=v<0?-v:v;}}
 if(p>30000000&&n>=125){firstTest||=p;lastTest=p;if(pen<=1&&prev>1){hot++;if(prev>largest){largest=prev;big={A:Array.from({length:126},(_,i)=>Q[(n-125+i)%126]),h:[pen,prev,d[124]]};}if(d[124]>1){const A=Array.from({length:126},(_,i)=>Q[(n-125+i)%126]);bad={A,h:[pen,prev,d[124]]};break outer;}}}
 pen=hist1[0];hist1[0]=d[122];prev=d[123];last=p;n++;
 }
}
if(hot!==754||largest!==26||bad||big.A[0]!==110216801||big.A.at(-1)!==110219413)
 throw Error("segmented replay");
console.log(hot,largest,big.h);

```

The primorial/guard bridge is the same conditional conversion used in the [actual alternating-collar fixture and sieve](https://github.com/eliottcassidy2000/math/blob/f283a40b4c9acbd3ac1cb59c507b71f690bc4b40/research/gilbreath-alternating-collar-first-contact-exact-prime-residue-fence.md). Here it protects the explicit odd-horizon XOR carry rather than an alternating gap tape.
