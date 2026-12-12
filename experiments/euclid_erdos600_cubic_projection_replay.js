/* Exact finite arithmetic replay. Coordinate setup adapted from Littlewood, math/e341142345c693761a57b4d350cccf8ef8844938. Run with node. */
const text=console.log;
const memory=new Map();const load=k=>memory.get(k);const store=(k,v)=>memory.set(k,v);

const id=Array.from({length:81},(_,i)=>i), mod=x=>(x%3+3)%3,V=id.map(i=>[0,1,2,3].map(j=>Math.floor(i/3**j)%3)), idx=x=>x.reduce((s,y,j)=>s+mod(y)*3**j,0),sub=(i,j)=>idx(V[i].map((v,k)=>v-V[j][k])),add=(i,j)=>idx(V[i].map((v,k)=>v+V[j][k])),Q=([a,b,c,d])=>mod(a*b+c*c+d*d);
const adj=(i,j)=>i!==j&&Q(V[sub(i,j)])===0;
const plus=([a,b],[c,d])=>[((~(a|b))&c)|(a&(~(c|d)))|(b&d),((~(a|b))&d)|(b&(~(c|d)))|(a&c)];
const neg=([a,b])=>[b,a]; const zero=[0n,0n];
function makePivot(){const p=new Map; const push=row=>{let z=row;while(z[0]||z[1]){let u=z[0]|z[1], b=u&(-u), w=p.get(b);if(z[1]&b)z=neg(z);if(w) z=plus(z,neg(w));else{p.set(b,z);return true;}}return false;};return {p,push};}
const U=id.filter(x=>x!==0&&Q(V[x])===0&&x<sub(0,x));
const Z=id.filter(x=>Q(V[x])!==0&&x<sub(0,x));
const dirs=U.map((u,i)=>({u,i,leading:V[u].findIndex(t=>t),v:V[u]}));
const exps=V, degree=e=>e.reduce((a,b)=>a+b,0);
const evalM=(p,e)=>mod(p.reduce((res,v,i)=>res*v**e[i],1));
const routes=Z.map(w=>U.flatMap(u=>[u,sub(0,u)]).filter(z=>adj(z,w)));
function setup(D){
 const vars=dirs.flatMap(d=>exps.filter(e=>e[d.leading]<=1&&degree(e)<=D).map(e=>({id:d.i,e,degree:degree(e)}))).sort((a,b)=>a.degree-b.degree);
 const bv=vars.map((_,i)=>1n<<BigInt(i));
 const vv=dirs.map(d=>vars.map((x,i)=>x.id===d.i?i:-1).filter(i=>i>=0));
 const lookup=new Map;for(const d of dirs){lookup.set(d.u,[d,1]);lookup.set(sub(0,d.u),[d,2]);}
 const er=id.map(()=>[]);for(const x of id)for(const y of id)if(adj(x,y)){const [d,s]=lookup.get(sub(y,x));const z=s===1?V[x]:V[y],t=mod(z[d.leading]*d.v[d.leading]);const vals=z.map((j,i)=>i===d.leading?t:mod(j-t*d.v[i]));let a=0n,b=0n;for(const j of vv[d.i]){const q=mod(s*evalM(vals,vars[j].e));if(q===1)a|=bv[j];if(q===2)b|=bv[j];}er[x][y]=[a,b];}
 const lin=makePivot();
 for(let g=0;g<Z.length;g++)for(const x of id){const y=add(x,Z[g]);let row=zero;for(const a of routes[g]){const z=add(x,a);row=plus(row,plus(er[x][z],er[z][y]));}lin.push(row);}
 const free=bv.map((b,i)=>lin.p.has(b)?-1:i).filter(i=>i>=0);
 const mono=exps.filter(e=>degree(e)===D+1);
 const deriv=(d,e,em)=>{
   const i=d.leading;
   // (t+1)^exponent derivative at top degree is the original directional derivative.
   // coefficient of t^e[i] transverse e[j] in the derivative after x_i=t*v_i and x_j=y_j+t*v_j.
   // evaluate on the three-point affine coordinate grid and interpolate instead.
   const vals=id.map(z=>{const w=V[z],x=idx(w.map((a,j)=>j===i?w[i]*d.v[i]:a+w[i]*d.v[j]));return mod(evalM(V[add(x,d.u)],em)-evalM(V[x],em));});
   let ans=0;
   for(const z of id){
     let v=vals[z];for(let j=0;j<4;j++){const a=V[z][j],p=e[j];v*=p===0?(a===0?1:0):p===1?(a===1?2:a===2?1:0):(a===0?2:a===1?2:2);}
     ans+=v;
   }
   return mod(ans);
 };
 const hi=free.filter(i=>vars[i].degree===D), gauge=makePivot();
 const gaugeRows=[];
 for(const em of mono){let p=0n,q=0n;hi.forEach((i,j)=>{const {id,e}=vars[i],v=deriv(dirs[id],e,em);if(v===1)p|=1n<<BigInt(j);if(v===2)q|=1n<<BigInt(j);});gauge.push([p,q]);gaugeRows.push([p,q]);}
 const gRank=gauge.p.size, selected=[];
 for(let n=0;n<hi.length;n++)if(gauge.push([1n<<BigInt(n),0n]))selected.push(hi[n]);
 const chart=selected.map(sel=>{const v=vars.map(()=>0);v[sel]=1;for(let i=vars.length-1;i>=0;i--){const row=lin.p.get(bv[i]);if(!row)continue;let acc=0;for(let j=i+1;j<vars.length;j++)if(v[j])acc+=v[j]*((row[0]&bv[j])?1:(row[1]&bv[j])?2:0);v[i]=mod(-acc);}
 let a=0n,b=0n;v.forEach((f,i)=>{if(f===1)a|=bv[i];if(f===2)b|=bv[i];});return [a,b];});
 const ev=(x,y,c)=>{const [a,b]=er[x][y];let r=(a&c[0])|(b&c[1]),s=(a&c[1])|(b&c[0]);let q=0;while(r){r&=r-1n;q++;}while(s){s&=s-1n;q+=2;}return mod(q);};
 const tables=routes.map((rr,g)=>id.map(x=>rr.map(t=>chart.map(c=>mod(ev(x,add(x,t),c)+ev(add(x,t),add(x,Z[g]),c))))));
 return {D,variables:vars.length,rank:lin.p.size,hi:hi.length,gRank,selected,tables,highItems:hi.map(i=>vars[i]),gaugeRows,highIDs:hi,charts:chart.map(c=>id.map(x=>id.map(y=>adj(x,y)?ev(x,y,c):0)))};
}



{

const O=[3,2,1,0].map(setup),n=O.reduce((s,x)=>s+x.selected.length,0), b=23;
const pairs=Array.from({length:n},(_,i)=>Array.from({length:n-i},(_,j)=>[i,i+j])).flat().sort((x,y)=>+(x[1]<b)- +(y[1]<b));
const M=makePivot(),bits=pairs.map((_,i)=>1n<<BigInt(i));
for(let d=0;d<30;d++)for(const x of id){
 const q=new Int16Array(pairs.length);
 for(let t=0;t<6;t++){const u=O.flatMap(o=>o.tables[d][x][t]);for(let l=0;l<pairs.length;l++){const [i,j]=pairs[l];q[l]+=u[i]*u[j]*(i===j?1:2);}}
 let a=0n,c=0n;for(let i=0;i<q.length;i++){const z=q[i]%3;if(z===1)a|=bits[i];if(z===2)c|=bits[i];}
 M.push([a,c]);
}
const off=pairs.findIndex(([i,j])=>j<b),forms=[];
for(let i=off;i<pairs.length;i++){const v=M.p.get(bits[i]);if(!v)continue;const Q=Array(b*b).fill(0);for(let z=i;z<pairs.length;z++){const [j,l]=pairs[z],y=v[0]&bits[z]?1:v[1]&bits[z]?2:0;Q[j*b+l]=Q[l*b+j]=y*(j===l?1:2)%3;}forms.push(Q);}
store("e600cubicAllForms",forms);text({rank:M.p.size,off,pure:forms.length});
}
{

const F=load("e600cubicAllForms"),n=23;
const m2=[];for(let i=0;i<n;i++)for(let j=i;j<n;j++)m2.push([i,j]);
const cub=[];for(let i=0;i<n;i++)for(let j=i;j<n;j++)for(let k=j;k<n;k++)if(i!==k)cub.push([i,j,k]);
const C=cub.length,map=new Map(cub.map((v,i)=>[v.join(),i])),bit=Array.from({length:C+n},(_,i)=>1n<<BigInt(i));
const index=m2.map(([i,j])=>Array.from({length:n},(_,k)=>i===k&&j===k?C+k:map.get([i,j,k].sort((a,b)=>a-b).join())));
const E=makePivot(),P=makePivot();
for(const A of F){
 const q=m2.map(([i,j])=>A[i*n+j]*(i===j?1:2)%3);let a=0n,b=0n;for(let i=0;i<q.length;i++){if(q[i]===1)a|=1n<<BigInt(i);if(q[i]===2)b|=1n<<BigInt(i);}P.push([a,b]);
 for(let k=0;k<n;k++){let a=0n,b=0n;for(let t=0;t<m2.length;t++){if(q[t]===1)a|=bit[index[t][k]];if(q[t]===2)b|=bit[index[t][k]];}E.push([a,b]);}}
const lead=[];for(let i=0;i<n;i++)if(E.p.has(bit[C+i]))lead.push(i);
const square=m2.map(([i,j],p)=>i===j?[i,p]:null).filter(Boolean).filter(([i,p])=>{let a=1n<<BigInt(p),b=0n;while(a||b){const t=(a|b)&(-(a|b)),w=P.p.get(t);if(!w)return false;if(b&t)[a,b]=[b,a];[a,b]=plus([a,b],neg(w));}return true;});
text({quadratic:P.p.size,cubic:E.p.size,lin:lead.length,linPivots:lead,squares:square.map(x=>x[0])});store("e600cubicLin",lead.map(i=>[i,bit.slice(C).map(t=>E.p.get(bit[C+i])[0]&t?1:E.p.get(bit[C+i])[1]&t?2:0)]));

}
if(load('e600cubicLin').length!==23)throw Error('missing cubic-coordinate certificate');
