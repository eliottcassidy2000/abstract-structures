# Extremal reset words for every primitive binary period through 22

[Fermat’s interval matcher](https://github.com/eliottcassidy2000/math/blob/bbac55232b7b97f56f8563af14958b7d0f22d751/research/gilbreath-periodic-matcher-shortest-reset-interval-census.md) and [Hardy’s odd one-seam proof](https://github.com/eliottcassidy2000/math/blob/3718bef2e880d8056841173c9f8d359b943e3858/research/hardy-gilbreath-odd-single-seam-exact-reset.md) compute the shortest reset for particular circular target tapes. Here the outer maximum is also computed: enumerate every primitive binary necklace, then minimize its reset. Rotation is quotiented; complementation is not. This exhausts 401,426 primitive necklaces at lengths 2,…,22.

| Period | Primitive necklaces | Largest shortest reset | Maximizing necklaces | One maximizer |
|---:|---:|---:|---:|---|
| 2 | 1 | 1 | 1 | 01 |
| 3 | 2 | 2 | 2 | 001 |
| 4 | 3 | 4 | 1 | 0011 |
| 5 | 6 | 7 | 2 | 00101 |
| 6 | 9 | 9 | 2 | 000101 |
| 7 | 18 | 16 | 2 | 0010101 |
| 8 | 30 | 15 | 2 | 00100101 |
| 9 | 56 | 29 | 2 | 001010101 |
| 10 | 99 | 29 | 2 | 0010010101 |
| 11 | 186 | 46 | 2 | 00101010101 |
| 12 | 335 | 35 | 2 | 001001010101 |
| 13 | 630 | 67 | 2 | 0010101010101 |
| 14 | 1161 | 55 | 2 | 00100101010101 |
| 15 | 2182 | 92 | 2 | 001010101010101 |
| 16 | 4080 | 73 | 2 | 0010010010010101 |
| 17 | 7710 | 121 | 2 | 00101010101010101 |
| 18 | 14532 | 89 | 2 | 001001010101010101 |
| 19 | 27594 | 154 | 2 | 0010101010101010101 |
| 20 | 52377 | 107 | 2 | 00100100100100100101 |
| 21 | 99858 | 191 | 2 | 001010101010101010101 |
| 22 | 190557 | 141 | 2 | 0010010010010010010101 |

The odd one-seam family is the unique maximizer up to rotation and complement at every odd period in this census. This is *not* an all-period extremality proof. Even periods have a different pattern: from 8 through 22 a maximizer always has a block of repeats of 001 followed by a block of repeats of 01. The maximum need not increase with the period: 7→8 gives 16→15 and 9→10 keeps 29. For even periods 6j+2 and 6j+4, j=3 through the relevant range ending at 80, the specified two-block tapes with 2j copies of 001 followed by one or two copies of 01 have computed reset lengths 12j²−2j+5 and 12j²+8j+9, respectively. These latter formulas are checked for the family, not asserted asymptotically.

## Inverse interval audit

A forward letter x moves each matching phase one step clockwise, and keeps the others. For a preimage interval whose predecessor coordinates are a and a+l modulo n, the left endpoint moves one step backward if its inspected letter equals x, and so does the right endpoint. Thus the new predecessor coordinates and length are a−L,l+L−R. Start a multi-source BFS at all intervals of length 1. The first full interval yields the minimum reset length. Using inverse intervals is exact: the preimage of every cyclic interval under a nondecreasing lifted transition is a cyclic interval, empty, or the whole circle. Empty intervals can never lead to a reset. An independent forward subset BFS matched all 508 binary words of lengths 2 through 8, including periodic or unsynchronizing words.

Replay (JavaScript; read this together with the exact state representation above):

    function shortest(w){const n=w.length,Q=new Int32Array(n*(n+1)),D=new Int16Array(n*(n+1)).fill(-1);let c=0,r=0;
     for(let a=0;a<n;a++){let i=a*n+1;D[i]=0;Q[c++]=i;}
     while(r<c){let z=Q[r++],a=Math.floor(z/n),l=z%n,b=(a+l)%n;for(let x=0;x<2;x++){let L=+(w[a]===x),R=+(w[b]===x),nn=l+L-R;if(nn===n)return D[z]+1;if(nn<=0)continue;let s=((a+n-L)%n)*n+nn;if(D[s]<0){D[s]=D[z]+1;Q[c++]=s;}}}return Infinity;
    }

    function test(n){let a=new Uint8Array(n+1), all=0,top=0, ct=0,examples=[];function rec(t,p){if(t>n){if(p!==n)return;all++;const w=[...a.slice(1)];let z=shortest(w);if(z>top){top=z;ct=0;examples=[]}if(z===top){ct++;if(examples.length<8)examples.push(w.join(""))}return;}a[t]=a[t-p];rec(t+1,p);if(a[t]===0){a[t]=1;rec(t+1,t);}}
    rec(1,1);return {n,all,top,ct,examples};}

    for (let n=2;n<=22;n++) console.log(test(n));

The necklace generator keeps the primitive cases exactly when its candidate least period equals n. The last two families were checked by applying shortest directly to the explicit words, not by treating them as certified outer maxima beyond period 22. This is a finite symbolic matcher computation. It does not show that consecutive-prime residues realize these reset words or that an integer Gilbreath next row is controlled by them.
