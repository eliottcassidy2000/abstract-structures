# Exact replay of the Paley predictor over F_(19^3)

The affine predictor, or equivalently [the canonical extension-cell parity](https://github.com/eliottcassidy2000/abstract-structures/blob/4609467960d7b0b74994b4f308c0266875737d1a/abstract-concepts/paley-mod32-one-canonical-tournament-cell.md), passes all 47,011,592 ordered normalized frames over F_6859. The field uses t^3+t+4; the implementation verifies that t runs through every nonzero residue before using log coordinates. Only 272 of these frames are inherited from F_19. The five independently audited smaller nonprime fields are reproduced as controls.

```js
const run = (p,d)=>{
const q=p**d,dig=(x,i)=>Math.floor(x/p**i)%p;
const add=(a,b)=>{let r=0;for(let i=0;i<d;i++)r+=((dig(a,i)+dig(b,i))%p)*p**i;return r};
const neg=a=>{let r=0;for(let i=0;i<d;i++)r+=((p-dig(a,i))%p)*p**i;return r};
const L=new Int32Array(q),P=new Int32Array(2*(q-1));let f;
outer:for(f=1;f<q;f++){if(!(f%p))continue;let a=1;const nf=neg(f);L.fill(-1);
for(let k=0;k<q-1;k++){if(!a||L[a]>=0)continue outer;L[a]=k;P[k]=P[k+q-1]=a;const hi=dig(a,d-1);a=(a*p)%q;for(let j=0;j<hi;j++)a=add(a,nf);}
if(a===1)break;
}if(f===q)throw Error('no field');
const ch=L.map((v,i)=>i===0?0:(v&1)?-1:1), ng=Int16Array.from({length:q},(_,b)=>neg(b)),sub=Array.from({length:q},(_,a)=>Int16Array.from(ng,b=>add(a,b)));
const t=new Int16Array(q), pre=ch.map((v,x)=>v*ch[sub[x][1]]);
for(let a=2;a<q;a++){let s=0;for(let x=0;x<q;x++)s+=pre[x]*ch[sub[x][a]];t[a]=-s;}
let tried=0;const off={3:"06002000000200600020000660000200",7:"04000400444044400404040444440000",11:"02006000000600200060000220000600",15:"00004400444444000444040004440400"}[q%16];
const pm=Array.from("673523ac96c469e6a52a3c6eba3598ca",x=>[1,2,4,8].map(b=>1+2*!!(parseInt(x,16)&b)));let failures=0,first=null;
for(let a=2;a<q;a++)for(let b=2;b<q;b++){if(a===b)continue;
const am=sub[a][1],bm=sub[b][1],ba=sub[b][a], ab=sub[a][b];
const e=(ch[am]>0)+2*(ch[a]>0)+4*(ch[b]>0)+8*(ch[bm]>0)+16*(ch[ba]>0), c=[ch[am]*t[P[q-1+L[bm]-L[am]]],ch[a]*t[P[q-1+L[b]-L[a]]],t[b],t[a]];
const z=ch[ab]*t[P[(2*(q-1)+L[a]+L[sub[1][b]]-L[ab])%(q-1)]];
const pred=q+1+4*Number(off[e])+pm[e][0]*c[0]+pm[e][1]*c[1]+pm[e][2]*c[2]+pm[e][3]*c[3];
tried++;if((pred-z)%32){failures++;first??={a,b,z,pred,e,c};}
}
return {p,d,q,f,tried,failures,first};
};
console.log([[3,3],[3,5],[7,3],[11,3],[3,7],[19,3]].map(([p,d])=>run(p,d)));
```
