# One feedback bit attains the full ternary five-read optimum

[Littlewood](https://github.com/eliottcassidy2000/math/blob/8b96aa157339856ddbabef81c945eb89af030265/research/littlewood-ternary-broadcast-five-read-feedback-all-noises.md) certifies the fully adaptive five-read gain at all symmetric rates p∈(0,1/2). [Weil](https://github.com/eliottcassidy2000/math/blob/d607aef0ebb321f01bd6effaadd8e84308aa9795/research/weil-ternary-five-read-noise-switch-and-last-menu.md) shows that keeping the fourth address fixed and adapting only the fifth cannot attain it. Nevertheless only **one binary feedback decision** is needed, if it is made after read three and controls both remaining addresses.

Number the nine leaves by branch as {0,1,2}, {3,4,5}, {6,7,8}. Read 0,3,6. Compute their majority bit. If leaf 0 agrees with the majority, read the pair (1,2); otherwise read (4,5). Do not use the fourth answer to choose the fifth address. Output the MAP root estimate after all five readings. This one decision chooses between two disjoint pairs, by one comparison bit, and reaches the fully adaptive optimum for every p in the open interval. Zero feedback decisions cannot do so because the strictly positive gain over every fixed bank was proved by Littlewood.

## Independent polynomial certificate of the pair choice

Use x=(1−2p)/p, with within-edge matching factor 1+x and flipped factor 1. For a payoff polynomial h(x), write T(h)=(1−λ)^12 h(2λ/(1−λ)), λ=1−2p. Numerators computed this way use the same denominator for all queries. The comparison polynomials below are nonnegative either by coefficients in x or by the following five factorizations in v=λ². Ignoring the listed positive scalar and the common factor v, the factors in order are:

1. (1−v)(1−4v−v²);
2. (1−v)²(1−4v−v²);
3. (1−v)³(1−4v−v²);
4. (1−v)²(1−2v);
5. (1−v)(1−7v+2v²).

The three internal boundaries in increasing v are (7−√41)/4, √5−2, 1/2. Exact rational probes x=1,3/2,2,8 pick the polynomial to test in each open interval; the checks certify its dominance across that entire interval. Then continuity covers the boundaries. The final equality is polynomial, not just equality at the probes.

```js
for(let j=0;j<4;j++){
const [num,den]=[[1,1],[3,2],[2,1],[8,1]][j];
function toT(p){let a=[0];for(let i=0;i<=12;i++){let q=Array(i+1).fill(0);q[i]=(p[i]??0)*2**i;for(let j=i;j<12;j++)q=mul(q,[1,-1]);a=add(a,q);}if(a.some((x,i)=>i%2&&x))throw Error("odd");return a.filter((_,i)=>i%2===0);}
const C=[[0,256,-1280,768,256,0,0],[0,64,-384,512,-128,-64,0],[0,16,-112,224,-160,16,16],[0,512,-2048,2560,-1024,0,0],[0,512,-4096,4608,-1024,0,0]];
const signs=[[1,1,1,1,1],[1,1,1,1,-1],[-1,-1,-1,1,-1],[-1,-1,-1,-1,-1]];
const allow=C.map((c,i)=>c.map(x=>x*signs[j][i]));
const add=(p,q)=>Array.from({length:Math.max(p.length,q.length)},
                           (_,i)=>(p[i]??0)+(q[i]??0));
const mul=(p,q)=>{
  const r=Array(p.length+q.length-1).fill(0);
  for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)r[i+j]+=p[i]*q[j];
  return r;
};
const val=p=>p.reduce((s,c,i)=>s+BigInt(c)*BigInt(num)**BigInt(i)*BigInt(den)**BigInt(12-i),0n);
function best(A){
 const b=A.reduce((u,v)=>val(u)>=val(v)?u:v);
 for(const c of A){const D=add(b,c.map(x=>-x));if(D.every(x=>x>=0))continue;
  const K=toT(D);if(!allow.some(z=>String(z)===String(K)))throw Error(JSON.stringify(K));}
 return b;
}
const W=new Map(), D=new Map();
function payoff(M,V){
  const key=M+(V<<9);if(W.has(key))return W.get(key);
  let row=Array.from({length:9},(_,i)=>M>>i&1?
                (V>>i&1?[[0],[1]]:[[1],[0]]):[[1],[1]]);
  while(row.length>1){
    const next=[];
    for(let i=0;i<row.length;i+=3){
      const [u,v,w]=row.slice(i,i+3);
      next.push([0,1].map(s=>mul(add(mul([1,1],u[s]),u[s^1]),
                                  mul(add(mul([1,1],v[s]),v[s^1]),add(mul([1,1],w[s]),w[s^1])))));
    }
    row=next;
  }
  return W.set(key,best(row[0])).get(key);
}
function adaptive(M,V,B){
  if(!B)return payoff(M,V);
  const key=(M+(V<<9))*9+B;if(D.has(key))return D.get(key);
  const A=[];
  for(let i=0;i<9;i++){
    const u=1<<i;if(M&u)continue;
    A.push(add(adaptive(M|u,V,B-1),adaptive(M|u,V|u,B-1)));
  }
  return D.set(key,best(A)).get(key);
}
const fixed=Array.from({length:10},()=>[]), byMask=[];
for(let M=0;M<512;M++){
  const k=M.toString(2).replaceAll("0","").length;
  let f=[0];
  for(let V=M;;V=(V-1)&M){f=add(f,payoff(M,V));if(!V)break;}
  fixed[k].push(f);byMask[M]=f;
}

const M=73;
let score=[0];
for(let V=M;;V=(V-1)&M){
 const f=V&1,g=V>>3&1,h=V>>6&1;
 const i=(f+g+h>=2?1:0)===f?1:4, u=1<<i,w=1<<(i+1);
 for(const q of [0,u,w,u|w])score=add(score,payoff(M|u|w,V|q));
 if(!V)break;
}
if(toT(add(adaptive(0,0,5),score.map(c=>-c))).some(Boolean))throw Error(j);
}
```

This is a finite depth-two ternary result. It distinguishes the **timing** and **alphabet size** of a feedback decision from the number of physical leaf reads; it says nothing about the asymptotic asymmetric sampling exponent.
