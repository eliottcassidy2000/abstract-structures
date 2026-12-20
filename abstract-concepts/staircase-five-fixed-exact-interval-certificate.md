# Exact optimum of five fixed staircase reads

With the corrected full squared bulk amplitude, the unique optimum fixed bank of five names (up to lattice translation and reflection preserving the sheet labels) is AIAIA at five consecutive positions. Its normalized first-order TV slope is **9/16 + (7/9)C + (64/27)C²**, where C=4/pi². This is [Hardy's explicit score](https://github.com/eliottcassidy2000/math/blob/160a5335c8272a2229221c676d9ecbc0602f23d0/research/hardy-staircase-five-read-fixed-and-feedback-witnesses.md), proved optimal here by an integer-interval certificate that covers all unbounded gaps. It does not optimize five adaptive reads.

[Heraclitus's bounds](https://github.com/eliottcassidy2000/math/blob/a3a369e54b9814214cbd94472d2e33dbb5168eea/research/heraclitus-staircase-five-read-fixed-trace-gap.md) give at most 1 with at most two active names, 9/8 with four, and 15/16 with five. In type 3A2I order the sites and specify the sheet pattern and four positive gaps. A same-sheet gap is even; an opposite-sheet gap is odd. Record the gap exactly when it is 1, 2, or 3, and otherwise record the smallest allowed gap above 3. For every active–inactive distance crossing a long gap, the reciprocal magnitude is between 0 and the reciprocal of the lower bound obtained by adding gap minima. Preserve its sign from the known order. That interval is valid no matter how many other gaps are long.

For the two raw reciprocal columns u,v, the triple coefficients are C times the squared pairwise differences. The quintic coefficient is C² times the square of (u1-u0)(v2-v0)-(u2-u0)(v1-v0). Fix the first active sign to + by simultaneous sign reversal; the remaining 16 sign strings give the scores in the replay. The slope is their absolute sum divided by 32. The 64 nonwinning bounded boxes have scaled raw sum at most 32009914; the 389 unbounded boxes have at most 37977562. Both are below 38,400,000 (slope 6/5); the consecutive winner is above 5/4 by its exact formula.

## Executable JavaScript certificate

All arithmetic on interval endpoints is integer, in units of 10^-6; every product is below 2^53, and the remainder-based quotient rounds outwards also for negative numbers. For C the enclosure [405284,405285] suffices (e.g. using 3.1415926 < pi < 3.1415927).

```javascript
function run(K){
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],sub=(x,y)=>[x[0]-y[1],x[1]-y[0]];
const U=1000000, fl=(n,d)=>(n-n%d)/d-(n%d<0?1:0), ce=(n,d)=>-fl(-n,d);
const mul=(x,y)=>{let z=[x[0]*y[0],x[0]*y[1],x[1]*y[0],x[1]*y[1]];return [fl(Math.min(...z),U),ce(Math.max(...z),U)]};
const sq=x=>[x[0]*x[1]<=0?0:fl(Math.min(x[0]**2,x[1]**2),U),ce(Math.max(x[0]**2,x[1]**2),U)];
const C=[405284,405285],D=mul(C,C);let max=[0,0],ct=[0,0],arg=[null,null], winners=[];
for(let mask=0;mask<32;mask++){
let A=[],I=[];for(let i=0;i<5;i++)((mask>>i)&1?A:I).push(i);if(A.length!==3)continue;
let g=[];
const rec=()=>{
if(g.length<4){const i=g.length;let first=((mask>>i)^(mask>>(i+1)))&1?1:2;for(let d=first;d<=K;d+=2){g.push(d);rec();g.pop();}g.push(-((K+1-first)%2===0?K+1:K+2));rec();g.pop();return}
const long=+(g.some(x=>x<0));ct[long]++;
let rs=I.map(j=>A.map(a=>{let min=0,large=false;for(let t=Math.min(a,j);t<Math.max(a,j);t++){min+=Math.abs(g[t]);large ||= g[t]<0;}let hi=ce(U,min),l=large?0:fl(U,min);return a>j?[l,hi]:[-hi,-l]}));
const [u,v]=rs, [h,k]=rs.map(x=>[sq(sub(x[0],x[1])),sq(sub(x[0],x[2])),sq(sub(x[1],x[2]))].map(y=>mul(y,C)));
const Q=mul(D,sq(sub(mul(sub(u[1],u[0]),sub(v[2],v[0])),mul(sub(u[2],u[0]),sub(v[1],v[0])))));
let T=0;for(let a of [-1,1])for(let b of [-1,1]){
const c=[a,b,a*b]; const weight=x=>c.reduce((p,s,i)=>s===1?add(p,x[i]):sub(p,x[i]),[0,0]);
const h0=weight(h),k0=weight(k);for(let z of [-1,1])for(let w of [-1,1]){
let S=[U*(1+a+b),U*(1+a+b)];S=z===1?sub(S,h0):add(S,h0);S=w===1?sub(S,k0):add(S,k0);S=z*w*a*b===1?add(S,Q):sub(S,Q);T+=Math.max(Math.abs(S[0]),Math.abs(S[1]));}}
 
if(!long&&mask===21&&g.every(x=>x===1)){winners.push(T);return;}
if(T>max[long]){max[long]=T;arg[long]=[mask,[...g]]};
};rec();}
return {K,max,ct,arg,winners}
}
const a=run(3);
if (a.ct.join() !== '64,389' || a.max.join() !== '32009914,37977562' ||
    a.winners.length !== 1) throw Error(JSON.stringify(a));
```

## A separate exact prime-window transfer: why the one-site flips choose these depths

Fix an entire comparison word in an absolute-difference triangle of half-gaps of depth d. The apex is linear on that chamber. At a tie one may choose either sign, since the difference is zero. Write its signed row coefficients c_0,...,c_d in terms of the half-gaps. Modulo 2, all gate signs disappear, hence c_i = binom(d,i) mod 2. Shifting just the j-th interior prime by an integer 4t while preserving every comparison sign changes the half-gap inputs by +2t and -2t at j-1,j. Thus the apex change obeys

    delta ≡ 2t binom(d+1,j) (mod 4).

This classifies the parity of the tangent response in every chamber by Lucas's submask rule. More generally, if two windows have the same total span, all relative prime positions congruent mod 4, and matching complete comparison signs, their apices agree mod 4 at every depth d=2^k−1: every interior coefficient in that binomial row is even, while the endpoints can be fixed by using relative coordinates and the common span. This explains why such a *1-versus-3* witness cannot occur at depths 3, 7, 15, ... even though it does at 4, 5, and 6 in [the checked prime examples](https://github.com/eliottcassidy2000/abstract-structures/blob/3f36a50028fd794d3e7e4ebf90000d3e28cb2c2f/abstract-concepts/staircase-window-imbalance-decay-and-one-site-prime-witness.md). It says nothing about the unconditioned prime left wall.

Archive routes: [Stern–Brocot denominators](https://github.com/eliottcassidy2000/math/blob/db6055dcf5eda915d2ac00132f7e1a3f7af38162/07-reflections/the-gap-values-are-a-stern-brocot-tree-and-the-census-was-blind-kps-S25.md) show why a bounded search needs a separate certificate for everything outside it; the [tournament Chebyshev calculation](https://github.com/eliottcassidy2000/math/blob/db6055dcf5eda915d2ac00132f7e1a3f7af38162/04-computation/deep_crossfield_connections.py) suggests splitting sign strata before comparing squared amplitudes; [Erdős–Straus product completion](https://github.com/eliottcassidy2000/math/blob/db6055dcf5eda915d2ac00132f7e1a3f7af38162/04-computation/es_vieta_formal_s90cw.py) suggests preserving modular guards when turning an additive expression into products, just as a long-gap box must preserve site parity.
