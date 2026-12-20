# Actual cap-nine depth-three runs: length eight is attained

A direct segmented sieve of the *consecutive* primes gives sharp maximum **8** for run starts at most 10^9. The prime sequence is streamed in increasing order, so skipped primes cannot slip through as they can in a selected-site catalog. This complements [Weil's length-ten exclusion through 10^10](https://github.com/eliottcassidy2000/math/blob/d6e83148e0ca60e666f482f1d98ad4a5d7685a3b/research/weil-gilbreath-cap-nine-no-length10-through-ten-billion.md): the bracket through 10^10 is now 8–9 from these results, not a proof of an unrestricted bound.

Exactly two maximal length-eight runs occur below 10^9. The half-gap arrays (each entry corresponds to two units of prime gap) and their second difference rows are:

| Start | End | Input half-gaps | Second absolute differences |
|---:|---:|---|---|
|456792191|456792283|4,5,1,5,4,5,1,5,6,7,3|3,0,3,0,3,0,3,0,3|
|595335893|595335977|3,7,8,1,5,1,2,3,7,3,2|3,6,3,0,3,0,3,0,3|

Both third rows are eight copies of 3, but the second witness visits value 6 and is not a pure alternating second row. Both checked separately by exact trial division on every odd address of their complete span.

Histogram of maximal run lengths 1 through 8: `799456,96215,11723,1709,232,32,6,2`. First starts attaining at least each length: `113,179,809,937,98873,98873,4046423,456792191`. The first seven occur at 4046423; there are five length sevens and no eights below 10^8, independently checked with a single unsegmented sieve. No qualifying length is inferred by extrapolation. To cover the upper boundary the sieve includes 1000 extra integers: any run beyond that buffer must already exceed 9 (the other proved ceiling for starts in this range).

A structural distinction: for these two finite templates and every other odd-prime template avoiding small fixed divisors, the prime-tuples conjecture would yield infinitely many *consecutive* realizations. Assign a distinct prime larger than the template diameter to each omitted odd position and use CRT to force those positions composite. These moduli never kill a required position. After restricting to that progression, no new local obstruction appears: outside its modulus the progression slope is a unit, and inside it the pinned residues at required positions are nonzero. Apply the prime-tuples conjecture to the selected linear forms. Thus eventual occurrence under that conjecture and finite-height exclusion are compatible.

## Segmented replay

```js
const scan=function(N){
const M=N+1000,B=1<<20, odds=[];for(let p=3;p*p<=M;p+=2)if(odds.every(q=>q*q>p||p%q))odds.push(p);
let run=0,max=0,last=3, a=0,b=0,c=0,s1=0,s2=0,s3=0,p1=0,p2=0,p3=0,seen=1,first={},hist=[],rare=[];let rs;
const flags=new Uint8Array(B);
for(let lo=5;lo<=M;lo+=2*B){flags.fill(0);const hi=Math.min(M,lo+2*(B-1)),len=(hi-lo)/2|0;for(const p of odds){let k=Math.max(p*p,Math.ceil(lo/p)*p);if(k%2===0)k+=p;for(let j=(k-lo)/2;j<=len;j+=p)flags[j]=1;}
for(let j=0;j<=len;j++)if(!flags[j]){
let p=lo+2*j,d=(p-last)/2,e=Math.abs(c-d),f=Math.abs(p1-e),g=Math.abs(p2-f);seen++;
if(s1&&(s1<=N||run)&&a<=9&&b<=9&&c<=9&&d<=9&&g>0&&g%3===0){if(!run)rs=s1;if(++run>max)first[max=run]=rs;if(run>=7)rare.push([run,rs,p]);}else if(run){hist[run]=(hist[run]??0)+1;run=0;}
a=b;b=c;c=d;s1=s2;s2=s3;s3=last;last=p;p1=e;p2=f;
}}
if(run)throw Error('insufficient tail buffer'); return {N,max,first,hist,rare,seen};
};
const r=scan(1000000000);
if(r.max!==8||r.first[8]!==456792191||r.hist[8]!==2)throw Error(JSON.stringify(r));
console.log(r);
```
