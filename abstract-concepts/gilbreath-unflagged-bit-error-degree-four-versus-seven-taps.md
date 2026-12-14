# One unflagged wrong bit: six taps need degree four; seven buy degree two

Use the [58-label cap-14 full-shape chart with depth 45, offset 1, width 10](https://github.com/eliottcassidy2000/math/blob/8520ccfd19c3f852b03d8b84a28dfb4078cc22bc/research/gilbreath_cap14_blind_bit_and_register_corruption_20261214.md). The trusted row is uncorrupted. One unknown raw bit may flip before applying a fixed one-bit checksum, and no raw bits are sent onward. There are seven doubleton fibers. Boolean degree below is algebraic degree over F₂, not circuit depth.

* The exact minimum degree at **six taps** is **four**. All 48400 possible six-tap layouts satisfying the necessary pair distances fail the degree-at-most-three system. The existing six-tap layout admits the quartic below.
* The exact tap cost for degree **at most two or three** is **seven**. At seven, one can use the majority of three disjoint affine parities. Zero or one tap error changes at most one of those parities.
* Degree one is impossible at **any** number of taps. Any nonconstant affine parity changes across one of its active bit directions, whereas a working one-bit checksum must be constant on every error ball of a paired shape.

**Seven-tap construction.** For bits indexed by raw tap, compute
```
a = 1 XOR x_30 XOR x_136
b =     x_36 XOR x_137
c = 1 XOR x_9 XOR x_34 XOR x_140
f = ab XOR ac XOR bc.
```
Before corruption the three affine parities have the identical bit pattern 5542 (decimal, bit i for paired endpoint i, using the source's shape order). That pattern takes opposite values on each pair. Their tap sets are disjoint, so this identities-and-majority proof also gives a separate direct check of every error.

**Six-tap construction.** In tap order (30,32,36,136,138,140) use the XOR of monomials with masks
```
2 8 9 10 11 12 13 14 18 19 21 22 24 32 35 36 37 40 41 45 48 49 51 53
```
where the j-th bit of a mask selects the j-th variable, starting at zero. This has degree four. Substituting each of the 14 paired endpoints and each of its six single-bit flips verifies constant colors on the balls and opposite colors on the seven pairs.

**Exhaustive lower certificate.** Let v_d(x) list all squarefree monomials of degree at most d at reading x. For every projected center x and coordinate bit j impose (v_d(x)+v_d(x XOR 2^j))·w=0. For each collision pair x,y impose (v_d(x)+v_d(y))·w=1. These equations are necessary and sufficient, because constancy on a ball means equality between its center and each single-flip neighbor. In the source, the first two pairs have disjoint 12-bit supports. Each must differ in at least three sampled coordinates or their radius-one balls intersect. Thus any six-tap layout consists of one triple from each difference support, giving binom(12,3)^2=48400 candidates. The following alternative replay uses exact elimination on the cubic monomials. Run after the cited source's computation of Y and C, the 14 paired endpoint bit vectors and the seven pair difference supports:

```js
const pc=v=>{let n=0;while(v){v&=v-1;n++;}return n;};
const triples=L=>L.flatMap((a,i)=>L.slice(i+1).flatMap((b,j)=>L.slice(i+j+2).map(c=>[a,b,c])));
const mon=[...Array(64).keys()].filter(t=>pc(t)<=3), N=mon.length;
const rhs=1n<<BigInt(N), mask=rhs-1n;
const V=Array.from({length:64},(_,x)=>mon.reduce((v,m,i)=>v|((x&m)===m?1n<<BigInt(i):0n),0n));
function read(y,T){return T.reduce((v,p,i)=>v|(y[p]<<i),0);}
function cubic(T){
 const rows=[], R=Y.map(y=>read(y,T)), basis=[];
 for(let i=0;i<R.length;i+=2)rows.push(V[R[i]]^V[R[i+1]]^rhs);
 for(const x of R)for(let j=0;j<6;j++)rows.push(V[x]^V[x^(1<<j)]);
 for(let v of rows){
   while(v&mask){
     const i=(v&mask).toString(2).length-1;
     if(basis[i])v^=basis[i];else{basis[i]=v;v=0n;break;}
   }
   if(v===rhs)return false;
 }
 return true;
}
let nc=0;
for(const a of triples(C[0]))for(const b of triples(C[1])){
 if(cubic([...a,...b]))throw Error("cubic possible");
 nc++;
}
if(nc!==48400)throw Error("candidate count");
```

The published bound separating the number of trusted parity cells from the raw-tap budget remains unchanged. The new cost is degree on the corrupted raw inputs. This is a finite full relative-shape recovery result, not an erasure result, grouped-register guarantee, or bound on the prime-2 wall.
