# Cap-nine depth-three maximum through 10^10 is exactly nine

The prior bracket is closed. A direct segmented prime stream finds a genuine nine-run at the consecutive-prime block
     
    1311466727, 1311466733, 1311466747, 1311466753, 1311466757, 1311466759, 1311466769, 1311466771, 1311466787, 1311466789, 1311466799, 1311466801, 1311466817
     
Its four rows, starting at raw half-gaps, are
     
    3 7 3 2 1 5 1 8 1 5 1 8
    4 4 1 1 4 4 7 7 4 4 7
    0 3 0 3 0 3 0 3 0 3
    3 3 3 3 3 3 3 3 3.
     
All twelve half-gaps are at most eight, in fact. Every unselected odd address between the endpoints has a proper divisor; in increasing address order those divisors are
     
    269, 3, 5, 3, 11, 13, 3, 5, 3, 7, 3, 3, 2693, 5, 3, 3, 5, 67, 3, 4093, 11, 3, 3, 7, 5, 3, 3, 5, 7, 3, 19, 37, 3.
     
The listed primes were independently tested by trial division through their square roots, as were all omitted odd addresses. Thus the block gives a nine-run for the cap-nine model (even for cap eight). [Weil's ceiling nine through 10^10](https://github.com/eliottcassidy2000/math/blob/d6e83148e0ca60e666f482f1d98ad4a5d7685a3b/research/weil-gilbreath-cap-nine-no-length10-through-ten-billion.md) then makes the bounded maximum exactly nine. This does not extend the ceiling beyond 10^10, remove the gap cap, or address the prime-2 leading wall.

The scan through 10^9 in the [earlier eight-run note](gilbreath-cap-nine-length-eight-attainment.md) yielded no nines. Scanning starts from 10^9 to 3·10^9 gives precisely one nine and one maximal eight:

    [[8,1311466727,1311466801],[9,1311466727,1311466817],[8,2136308143,2136308233]]

Each record encodes attained length, run start, and the endpoint of the supporting prime block. The length-eight entry at the nine-run's start is its own prefix, not an extra maximal run. A replay across 10^9 with 1000 integers on either side verifies no run crosses the split unnoticed (maximum 2 in that strip). In particular the first nine-run starts at 1311466727. The scan admits both second-row residue lanes, no need to assume an admissible selected mask came from consecutive primes.

```js
const scan=function(N,L){
const M=N+1000,B=1<<20, odds=[];for(let p=3;p*p<=M;p+=2)if(odds.every(q=>q*q>p||p%q))odds.push(p);
let run=0,max=0,last=0, a=0,b=0,c=0,s1=0,s2=0,s3=0,p1=0,p2=0,p3=0,seen=0,first={},hist=[],rare=[];let rs;
const flags=new Uint8Array(B);
for(let lo=Math.max(5,L-1001);lo<=M;lo+=2*B){flags.fill(0);const hi=Math.min(M,lo+2*(B-1)),len=(hi-lo)/2|0;for(const p of odds){let k=Math.max(p*p,Math.ceil(lo/p)*p);if(k%2===0)k+=p;for(let j=(k-lo)/2;j<=len;j+=p)flags[j]=1;}
for(let j=0;j<=len;j++)if(!flags[j]){
let p=lo+2*j;if(!last){last=p;continue;}let d=(p-last)/2,e=Math.abs(c-d),f=Math.abs(p1-e),g=Math.abs(p2-f);seen++;
if(s1>=L&&(s1<=N||run)&&a<=9&&b<=9&&c<=9&&d<=9&&g>0&&g%3===0){if(!run)rs=s1;if(++run>max)first[max=run]=rs;if(run>=8)rare.push([run,rs,p]);}else if(run){hist[run]=(hist[run]??0)+1;run=0;}
a=b;b=c;c=d;s1=s2;s2=s3;s3=last;last=p;p1=e;p2=f;
}}
return {N,max,first,hist,rare,seen};
};
const r=scan(3000000000,1000000000);
if(r.max!==9||r.first[9]!==1311466727||r.hist[9]!==1)throw Error(JSON.stringify(r));
console.log(r.rare);
```
