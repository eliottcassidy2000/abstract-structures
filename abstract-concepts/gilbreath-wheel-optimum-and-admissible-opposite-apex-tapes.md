# Zero-read wheel optimum on seven panels, and the all-wheel obstruction on 100

This follows the [uniform versus planted distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/c844a1b6fad8d0ca2f7b6bb539e7a5078c928a16/abstract-concepts/gilbreath-residue-panels-planted-versus-uniform.md), [Hardy's independent mod-15 result](https://github.com/eliottcassidy2000/math/blob/7de67e42977186e23f74d4f041a641b3e840b4f9/research/hardy-gilbreath-seven-panels-zero-residue-reads-mod15-wheel.md), and [Euclid's 100-panel bank](https://github.com/eliottcassidy2000/math/blob/a7a1b0fd309ce6b5937756dc7ace335ea437fe70/research/euclid-gilbreath-depth-six-hundred-panels-direct-raw-certificates.md).

A no-read wheel knows only width-four bands, half-gap parities, and that each site avoids the wheel primes. It tries *every* starting unit residue, with no rank-specific prime residue or gap span. The panel names are selected from actual primes; within a named panel an alternative tape need not be a prime sequence. We use no folded constraint to verify an apex.

## Result 1: least modulus on the seven panels

Modulus 15 leaves 99, 72, 576, 192, 192, 1728, 1728 (start, tape) pairs, all with the actual apices 0,1,0,1,1,0,0. The new sharpness is that **no smaller positive wheel modulus suffices**. Prime powers do not strengthen a unit test, and 2 is automatic because any even-offset tape can start odd. A modulus below 15 has at most one odd prime divisor. In the first panel (last-prime label 8933), each of the odd-prime wheels 3,5,7,11,13 individually admits a tape with apex 2. For compact fixed witnesses, the following lists give a start residue modulo the indicated prime and the full half-gap tape:
```
3:  2 | 2 4 2 4 3 2 1 3 6 3 2 1 3 2 9 4 12 2 6 1 5 3 3 7 6 3 2 12 3 15 1 2
5:  3 | 4 2 2 2 1 2 1 1 6 3 2 3 1 4 9 2 10 4 6 1 5 3 1 5 8 1 4 12 3 15 1 2
7:  5 | 2 2 2 2 1 2 1 1 6 1 2 1 3 2 9 2 10 2 6 1 5 1 1 5 6 1 4 12 3 15 1 2
11: 5 | 2 2 2 2 1 2 1 1 6 1 2 1 1 2 9 2 10 4 6 1 5 1 1 5 8 1 4 12 1 13 1 2
13:12 | 2 2 4 2 1 2 1 1 6 1 2 1 1 2 9 2 10 2 6 3 5 1 1 5 6 1 4 12 3 15 1 2
```

## Result 2: complete classification on the 100-panel selector

An offset set is admissible if it omits at least one residue modulo every prime. A positive translated copy survives any prescribed finite wheel exactly when the set omits a residue at every prime of that wheel: choose one avoiding phase per prime, then use CRT. For a tape with L sites, primes greater than L cannot obstruct it. Thus this criterion captures even the joint use of *all possible finite wheels*, not merely a step-by-step search for new primes.

Of Euclid's 100 panels, **exactly ten have an admissible opposite-apex tape**. A wheel using 3,5,7,11,13 already settles the other 90; tests at 17 through 43 remove no further opposite-apex tapes. (Parity treats 2.) Count below is in (start mod 1155, tape) pairs, not placements on the actual prime line:

| Last-prime label | Admissible wrong pairs |
|--:|--:|
| 185797 | 1 |
| 361213 | 16 |
| 407401 | 2 |
| 435817 | 30 |
| 435859 | 141 |
| 790529 | 3 |
| 1053617 | 4 |
| 1240559 | 1 |
| 1302017 | 2 |
| 1446761 | 1 |

One short witness in the 185797 panel, whose actual apex is 0, is:
```
2 3 7 3 12 3 11 12 7 15 2 1 5 3 4 2 6 7 5 1 2 7 11 4
```
Its folded apex is 2. Its 25 offsets miss respectively 1,2,3,6,3,9,8,7,2 modulo 2,3,5,7,11,13,17,19,23. All larger primes are automatic. This remains an integer-gap model: admissibility does not show consecutive-prime realization. To go further one needs rank-specific phase information, prime adjacency, or some other non-wheel restriction. The 100-panel selection is conditional on the source's finite selector, not an assertion about all prime windows.

## Three archive draws
- [Tournament residue–phase separation](https://github.com/eliottcassidy2000/math/blob/98fe39706aa44fe585cdf4221a7334fabf125f61/05-knowledge/hypotheses/HYP-1795-residue-phase-bifurcation.md): a surviving projection is not a recovered phase; here a start phase may be free at each prime, allowing CRT to glue survivors. The source is exploratory, not a tournament theorem.
- [Earlier LRC14 automaton mixing](https://github.com/eliottcassidy2000/math/blob/98fe39706aa44fe585cdf4221a7334fabf125f61/07-reflections/lrc14-automaton-fiber-mixing-codex-s175.md): keep transition reachability separate from the terminal label. Our backwards automaton prunes impossible suffixes, whereas an absolute-difference replay certifies the surviving labels.
- [Mondrian odd-divisor port ideals](https://github.com/eliottcassidy2000/math/blob/98fe39706aa44fe585cdf4221a7334fabf125f61/research/mondrian-prime-power-balanced-port-exact-menu-ideals.md): independent local selections are useful only with a gluing law. Here CRT supplies the gluing because starts are free; in the Mondrian menu, divisibility imposes downward closure instead.

## Exact replay
```js
const N=2000000,ds=[10,30,60,100,122,150],T=6,B=2*T+2;
const comp=new Uint8Array(N+1);for(let i=2;i*i<=N;i++)if(!comp[i])for(let j=i*i;j<=N;j+=i)comp[j]=1;
const primes=[];for(let p=3;p<=N;p+=2)if(!comp[p])primes.push(p);
const D=new Uint16Array(151),ring=ds.map(()=>new Uint8Array(B)),out=[];
for(let t=1;t<primes.length;t++){
 let x=(primes[t]-primes[t-1])/2;
 for(let j=0;j<=Math.min(t-1,150);j++){let q=D[j];D[j]=x;x=Math.abs(x-q);}
 for(let j=0;j<ds.length;j++){
  let d=ds[j],b=ring[j];b[t%B]=D[d];if(t-B<d)continue;
  let y=Array.from({length:B},(_,i)=>b[(t-B+1+i)%B]), M=Math.max(...y);
  if(M<2||M>3||y.some((x,i)=>!(i%2)&&x>1))continue;
  let z=y.filter((x,i)=>!(i%2)),a=y.filter((x,i)=>i%2).map(x=>(1<<(x%2))|(x%2+2<=M?1<<(x%2+2):0)), cost=a.map(()=>0),ladder=false;
  while(a.length>1){
   let g=z.slice(1);if(g.length>=3&&(g.length%2)&&g.every((x,i)=>x===(1^(i%2))))ladder=true;
   const c=[];for(let i=0;i<g.length;i++){let v=0;for(let x=0;x<=M;x++)for(let y=0;y<=M;y++)if((a[i]>>x&1)&&(a[i+1]>>y&1))v|=1<<Math.abs(Math.abs(x-g[i])-Math.abs(y-g[i]));c.push(v);}
   cost=g.map((x,i)=>Math.min(cost[i],cost[i+1])+x);a=c;z=g.map((x,i)=>x^z[i]);
  }
  if(cost[0]>M-2||ladder||!(a[0]>>(2+z[0])))continue;
  const C=primes.slice(t-B-d,t+1);
  out.push([d,primes[t],C]);
 }
}

const apex=w=>{const a=w.slice();for(let j=a.length-1;j>0;j--)for(let i=0;i<j;i++)a[i]=Math.abs(a[i]-a[i+1]);return a[0]};

function wheel(S,Q,anchor=false,save=null){
 const B=S.slice(1).map((p,i)=>{const x=(p-S[i])/2,y=1+4*Math.floor((x-1)/4);return y+((x&1)!==(y&1));});
 const U=Array.from({length:B.length+1},()=>new Uint8Array(Q)),ok=Array.from({length:Q},(_,i)=>{let x=i,y=Q;while(y)[x,y]=[y,x%y];return x===1;}); U[B.length].set(ok);
 for(let i=B.length-1;i>=0;i--)for(let r=0;r<Q;r++)U[i][r]=ok[r]&&(U[i+1][(r+2*B[i])%Q]||U[i+1][(r+2*B[i]+4)%Q]);
 const starts=[],hist={},t=[];
 function go(i,r){if(i===B.length){const k=apex(t);hist[k]=(hist[k]??0)+1;if(save)save(t,k);return;}
 for(const x of [B[i],B[i]+2]){const s=(r+2*x)%Q;if(U[i+1][s]){t[i]=x;go(i+1,s);}}}
 for(let r=0;r<Q;r++)if(U[0][r]&&(!anchor||r%3===S[0]%3)){starts.push(r);go(0,r);}
 return [starts,hist];
}

const spec=[[10,8933],[10,8951],[30,1446829],[30,1446889],[30,1446901],[30,1552079],[30,1552121]];
const seven=spec.map(([d,p])=>{const e=primes.indexOf(p), S=primes.slice(e-d-22,e+1);return wheel(S,15)[1]});
if(seven.map(h=>Object.values(h).join()).join()!=="99,72,576,192,192,1728,1728"
 ||seven.map(h=>Object.keys(h).join()).join()!=="0,1,0,1,1,0,0")throw Error("seven panel census");
const alive=(t,q)=>{const hit=new Uint8Array(q);hit[0]=1;let s=0,k=1;for(const h of t){s=(s+2*h)%q;if(!hit[s]){hit[s]=1;if(++k===q)return false;}}return true;};
const badId=[];
for(const [d,p,S] of out){
 const target=apex(S.slice(1).map((v,i)=>(v-S[i])/2));
 let bad=0;
 wheel(S,1155,false,(t,a)=>{
  if(a!==target&&[13,17,19,23,29,31,37,41,43].every(q=>alive(t,q)))bad++;
 });
 if(bad)badId.push([p,bad]);
}
if(badId.map(String).join(";")!=="185797,1;361213,16;407401,2;435817,30;435859,141;790529,3;1053617,4;1240559,1;1302017,2;1446761,1")throw Error("admissible rivals");

```
