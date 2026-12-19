# Preserve the eight-hole conflict with a smaller wheel lift

The same five literal tapes **A,c,A,C,C**, in the same order, and the same eight named holes from the [original construction](https://github.com/eliottcassidy2000/abstract-structures/blob/c0f2b4034475354217944ea8b6059799352c0d2e/concepts/local-update-global-read/gilbreath-literal-five-block-eight-hole-conflict.md) work at the starts

```
0
5705464718310726
7640882386347210
13086715593783958
18361031492285608
```

The new spread is **18,361,031,492,285,608**, about 207 times smaller than the [earlier order-preserving lift](https://github.com/eliottcassidy2000/math/blob/2e8f0a4659dcfb5b0ca42bf920eec70616941785/research/riemann-gilbreath-eight-hole-conflict-shorter-lift.md). The union still misses exactly the same eight classes mod 97 before adding the holes. The eight holes cover them once each. Every other prime through 243 admits the full union; larger primes cannot obstruct 243 sites. Hence every proper subset is admissible but all eight together are not. This does not imply occurrence of any tape on consecutive primes.

## Restricted minimum, not a global minimum

Fix the old starts only at primes through 29, as well as the five shifts mod 97. The modulus is 627560243310. Take the least representatives `["0","314546379516","336424047960","201840040528","501453764938"]`. All nonnegative increasing starts in this family have the form `r[i]+D*k[i]` with nonnegative integers k[i]. The search finds k = `0,9091,12175,20853,29257`. To certify the restricted minimum, no index greater than 29257 can occur in a smaller ordered witness. The replay actually uses a larger finite range; pruning is safe because a partial union that already covers a prime cannot become admissible by adding more blocks.

The remaining invisible information is the common choice of a missed class at each prime for the *whole* union. Each block has several candidate misses. Holding those choices via all low residues is sufficient but unnecessarily rigid. The next test is to allow alternative low-prime phases while keeping the 97 carrier fixed, to see whether a genuinely smaller spread survives actual wheel checks.

## Archive parallels

- [Held–Karp on the interleaved staircase](https://github.com/eliottcassidy2000/math/blob/9ddc17122e072151a2fbef45c556f7ea06118116/04-computation/staircase_allzero_k9_monad_s8.py): a prefix is represented by the state that decides whether a later extension can work. In the wheel search that state is the vector of still-missed residues, not the number of surviving residues.
- [Two independent matching-edge flips at order four](https://github.com/eliottcassidy2000/math/blob/9ddc17122e072151a2fbef45c556f7ea06118116/07-reflections/interleaved-staircase-binary-grid.md): fix a labeled skeleton and vary only permitted coordinates. Here the unchanged tape and 97 shifts are the skeleton; the four lifts are the free coordinates.
- [Eight-vertex black self-line obstruction](https://github.com/eliottcassidy2000/math/blob/9ddc17122e072151a2fbef45c556f7ea06118116/04-computation/n8_black_self_line_obstruction_codex_S15.py): the Klein sheet can remain while class/path incidence is lost. Here the count eight is insufficient without the bijection from named holes to the missing residues.

## Replay

Exact search, including the six source tape arrays copied from the [82-placement census](https://github.com/eliottcassidy2000/math/blob/5b545d156b90929ec3eb9ab381cdf29ca9ce899e/research/gilbreath-five-fence-roughness-dimension-census.md). Run the following as the body of a JavaScript function.

```js
const X=[[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,82,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,8,18,24,30,38,44,50,60,68,72,78,84,92,102,108,110,114,122,128,134,138,140,144,152,162,170,180,182,192,194,198,204,212,222,224,234,242,248,254,260,270,278,282,284,290,294],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,214,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,210,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,4,10,12,16,24,34,40,46,52,60,70,72,82,90,96,100,102,112,114,124,132,142,150,154,156,160,166,172,180,184,186,192,202,210,216,222,226,234,244,250,256,264,270,276,286,294]];

const T=[0,5,0,2,2], base=[0,2346030053736,2626695451380,4018959046228,5793662827078], s=[0,56,22,8,64], J=[[4,12],[2,282],[2,94],[1,162],[5,200],[4,168],[2,126],[3,162]];
const P=Array.from({length:242},(_,i)=>i+2).filter(p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;});

const run=(cut,N)=>{
const qs=P.filter(p=>p<=cut),D0=qs.reduce((a,p)=>a*BigInt(p),1n),D=D0*97n;
const r=base.map((x,i)=>{let v=BigInt(x)%D0;while(Number(v%97n)!==s[i])v+=D0;return v;});
const test=P.filter(p=>p!==97&&!qs.includes(p)), S=T.map((t,i)=>[...X[t],...J.filter(([j])=>j===i+1).map(([,x])=>x)]);
const masks=test.map(p=>S.map(L=>Array.from({length:p},(_,j)=>L.reduce((a,x)=>a&~(1n<<BigInt((x+j)%p)),(1n<<BigInt(p))-1n))));
const ds=test.map(p=>Number(D%BigInt(p))),rs=r.map(x=>test.map(p=>Number(x%BigInt(p))));
const bins=Array.from({length:5},(_,i)=>Array.from({length:N},(_,k)=>masks.map((m,j)=>m[i][(rs[i][j]+k*ds[j])%test[j]])));
const both=(a,b)=>{const c=[];for(let j=0;j<test.length;j++){const q=a[j]&b[j];if(!q)return null;c.push(q);}return c;};
const init=bins[0][0],opts=bins.map((B,i)=>i===0?[]:B.flatMap((v,k)=>{const w=both(init,v);return w?[[k,w]]:[]}));
const a=[0];let b=N,best=null,nodes=[0,0,0,0,0];
 function dfs(i,miss){nodes[i]++;for(const [k,w] of opts[i]){
 if(k>b)break;if(k<a.at(-1)||k===a.at(-1)&&r[i]-r[i-1]<300n)continue;
 const c=both(miss,w);if(!c)continue;a.push(k);
 if(i===4){b=k;best=a.slice();a.pop();break;}dfs(i+1,c);a.pop();
 }}
 dfs(1,init);return {cut,N,D:String(D),r:r.map(String),opts:opts.map(x=>x.length),nodes,best,z:best?.map((k,i)=>String(r[i]+D*BigInt(k)))};
};
const result=run(29,29258);
if(String(result.z)!=="0,5705464718310726,7640882386347210,13086715593783958,18361031492285608") throw Error(JSON.stringify(result));
console.log(result);
```

Independently, substituting the starts above into the original eight-hole verifier checks target classes, all primes, and all eight single-deletion tests.
