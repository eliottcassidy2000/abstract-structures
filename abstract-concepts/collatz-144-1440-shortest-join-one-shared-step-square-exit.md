# One shared step repairs the square-sum exits of the 144 and 1440 joins

The [immediate-exit test](https://github.com/eliottcassidy2000/math/blob/4c2ee19a3ba6699754b1c0b9a204d6ec1376c7f6/research/collatz-144-1440-shortest-joins-square-sum-exit-test.md) gives minimum plus exit exponents 4, 10, and 4 in the named shortest-budget families, and no immediate minus exit. Keep the same shortest join and append **one ordinary odd step** before looking for the mark. For every word pair in those named families, including all four shortest two-mark prefixes, the exact nondominated pairs of halving counts (bridge, marked exit) become:

    3x+1: (1,4) and (5,2)
    3x−1: (2,3)

Both starts are units mod 3. The min total halvings for bridge plus mark is five on either rail. The smallest minus marked exponent is three. This is a transport result for named joins, not a small-height construction or descent proof.

## Necessity and sufficiency

Let y be the common join site, z the next odd site, and q the positive even root of z plus its successor. With signs s=±1 and B=2^h, D=B+3,
     
    z=(Bq²−s)/D,     y=(2^e z−s)/3.

Here e is the bridge exponent and h the mark exponent. Use the immediate-exit proof's Jacobi veto: on plus h is even, on minus h is odd (and h=1 fails modulo 5, as it would demand q²=2 mod 5). In either surviving case, the next site after z is 1 mod 3. Since z is a unit mod 3, a square sum forces z=2 mod 3. Thus e is odd on plus and even on minus.

All named plus terminals have y=8 mod 9. At h=2, the square condition is q²=(7z+1)/4 mod 27, with z=25·2^(−e) mod 27. At e=1,3,5 the right sides are 12,15,9 respectively. The first two have odd 3-adic valuation and fail; the replay gives actual primitive witnesses at e=5. At h≥4, e≥1, and the pair (1,4) is realized in each family, so those larger options are dominated. For minus all competitors have e≥2 and h≥3, and (2,3) is realized, proving minimality without excluding any larger denominator by search.

For the length-four gap-1440 family `7,4,2,5 / 5,3,9,1`, examples (joining site, then bridge, then square exit) are:
- plus (5,2): 21941 → 2057 → 1543, square root 60;
- plus (1,4): 129347 → 194021 → 36379, square root 480;
- minus (2,3): 1711 → 1283 → 481, square root 42, with left starts 5537579 and 5539019.

The contrast resembles the [archived 144 branching-word carry](https://github.com/eliottcassidy2000/numerology/blob/main/144/pascal-inner-order-eight-and-branching-word-equality.md): keeping the common address does not freeze its next marked residue. The [1440 Vandermonde determinant](https://github.com/eliottcassidy2000/numerology/blob/main/1440/poisson-phase-and-vandermonde.md) is a separate numerical occurrence. The actual separating read here is the bridge exponent.

## Replay

```js

const W=[
["144 shortest",[4,4,5],[5,7,1]],
["1440 four A",[6,5,2,5],[5,1,11,1]],
["1440 four B",[7,4,2,5],[5,3,9,1]],
...[[1,1,1],[1,1,2],[1,2,1],[2,1,1]].map((u,i)=>["1440 six "+i,[...u,5-u.reduce((a,b)=>a+b),3,13],[...u,9-u.reduce((a,b)=>a+b),11,1]])
];
const rev=(w,y,s)=>{for(const e of w.toReversed()){let n=(1n<<BigInt(e))*y-s;if(n%3n)return null;y=n/3n;if(y<=0n||!(y&1n))return null;}return y%3n?y:null;};
let out=[];
for(const [name,w,v] of W)for(const s of [1n,-1n]){
 for(const [e,h] of s===1n?[[1,2],[3,2],[5,2],[1,4]]:[[2,3]]){
 const H=1n<<BigInt(h),D=H+3n;
 const period=2n*D*3n**BigInt(w.length+2);
 let wins=[];

  const B=1n<<BigInt(e);
  for(let q=2n;q<=period;q+=2n){
   let z=H*q*q-s;if(z%D)continue;z/=D;
   let y=B*z-s;if(y%3n)continue;y/=3n;
   const x1=rev(w,y,s),x2=rev(v,y,s);
   if(x1===null||x2===null)continue;
   const u=(3n*q*q+s)/D;
   wins=[e,h,String(q),...[y,z,u,x1,x2].map(String)];break;
  }
 if(Boolean(wins.length)!==(s===-1n||e===5||h===4))throw Error([name,s,e,h]);
 if(wins.length){let g=BigInt(wins[7])-BigInt(wins[6]);if(g<0n)g=-g;if(g!==(name==="144 shortest"?144n:1440n))throw Error(wins);}
 out.push([name,String(s),wins]);}
}
console.log(out);
```
