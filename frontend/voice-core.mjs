// Spleeter 2-stems spectral masking.
export const RATE=44100,N=4096,HOP=1024,F=1024,T=512,STRIDE=480,CONTEXT=16;
const rev=new Uint16Array(N),cos=new Float64Array(N/2),sin=new Float64Array(N/2),win=new Float64Array(N);
for(let i=0;i<N;i++){let v=i,j=0;for(let k=0;k<12;k++){j=(j<<1)|(v&1);v>>=1}rev[i]=j;win[i]=.5-.5*Math.cos(2*Math.PI*i/N);if(i<N/2){cos[i]=Math.cos(2*Math.PI*i/N);sin[i]=Math.sin(2*Math.PI*i/N)}}
export function fft(re,im,inverse=false){for(let i=0;i<N;i++){const j=rev[i];if(j>i){let v=re[i];re[i]=re[j];re[j]=v;v=im[i];im[i]=im[j];im[j]=v}}for(let size=2;size<=N;size*=2){const half=size/2,step=N/size;for(let i=0;i<N;i+=size)for(let j=0;j<half;j++){const k=j*step,c=cos[k],s=(inverse?1:-1)*sin[k],a=i+j,b=a+half,x=re[b]*c-im[b]*s,y=re[b]*s+im[b]*c;re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y}}if(inverse)for(let i=0;i<N;i++){re[i]/=N;im[i]/=N}}
// Spleeter's exported model uses stereo magnitude spectra [2, splits, 512, 1024].
// The STFT has no implicit centering; explicit padding preserves exact output duration.
export function pack(channels,frameStart){
 const x=new Float32Array(2*T*F), spectra=[];
 const re=new Float64Array(N),im=new Float64Array(N);
 for(let c=0;c<2;c++){
  const rr=new Float32Array(T*(N/2+1)),ii=new Float32Array(rr.length),a=channels[c];
  for(let t=0;t<T;t++){
   const start=(frameStart+t)*HOP-N/2;
   for(let k=0;k<N;k++){const j=start+k;re[k]=(j>=0&&j<a.length?a[j]:0)*win[k];im[k]=0;}
   fft(re,im);
   for(let k=0;k<=N/2;k++){const j=t*(N/2+1)+k;rr[j]=re[k];ii[j]=im[k];if(k<F)x[(c*T+t)*F+k]=Math.hypot(re[k],im[k]);}
  }
  spectra.push([rr,ii]);
 }
 return {x,spectra};
}
// The two network predictions are magnitude estimates. The official example uses
// a power-ratio mask, with the bins outside the model's 1024-bin range set to zero.
export function maskValue(v,a){if(!Number.isFinite(v)||!Number.isFinite(a))throw Error('Salida neuronal inválida.');const vv=v*v,aa=a*a;return (aa+5e-11)/(vv+aa+1e-10);}
export function reconstruct(spectra,vocals,accompaniment,frameStart,first,last,result,norm){
 if(vocals.length!==2*T*F||accompaniment.length!==2*T*F)throw Error('Dimensiones de separación incompatibles.');
 const re=new Float64Array(N),im=new Float64Array(N),len=norm.length;
 for(let t=first;t<last;t++){
  const start=(frameStart+t)*HOP-N/2;
  for(let k=0;k<N;k++){let j=start+k;if(j>=0&&j<len)norm[j]+=win[k]*win[k];}
  for(let c=0;c<2;c++){
   const [rr,ii]=spectra[c],offset=(c*T+t)*F,specOffset=t*(N/2+1);
   re.fill(0);im.fill(0);
   for(let f=0;f<F;f++){const m=maskValue(vocals[offset+f],accompaniment[offset+f]);re[f]=rr[specOffset+f]*m;im[f]=f?ii[specOffset+f]*m:0;if(f){re[N-f]=re[f];im[N-f]=-im[f];}}
   fft(re,im,true);
   for(let k=0;k<N;k++){const j=start+k;if(j>=0&&j<len)result[c][j]+=re[k]*win[k];}
  }
 }
}
export async function separate(channels,infer,progress=()=>{}){
 const len=channels[0].length;if(!len||len!==channels[1].length)throw Error('Audio vacío o incompatible');
 const result=[new Float32Array(len),new Float32Array(len)],norm=new Float32Array(len);
 // All frame centers from 0 to the end, plus one final overlap frame. Keep
 // only the center frames of each prediction so convolution edges do not click.
 const frames=Math.ceil(len/HOP)+2;
 for(let offset=0;offset<frames;offset+=STRIDE){
  const start=offset-CONTEXT,{x,spectra}=pack(channels,start),[v,a]=await infer(x);
  const count=Math.min(STRIDE,frames-offset);reconstruct(spectra,v,a,start,CONTEXT,CONTEXT+count,result,norm);
  progress(Math.min(1,(offset+count)/frames));
 }
 for(let i=0;i<len;i++)for(let c=0;c<2;c++)result[c][i]/=Math.max(norm[i],1e-8);
 return result;
}
export function wav(channels,rate=RATE){const len=channels[0].length,bytes=new ArrayBuffer(44+len*4),d=new DataView(bytes);const str=(s,o)=>{for(let i=0;i<s.length;i++)d.setUint8(o+i,s.charCodeAt(i))};str('RIFF',0);d.setUint32(4,36+len*4,true);str('WAVE',8);str('fmt ',12);d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,2,true);d.setUint32(24,rate,true);d.setUint32(28,rate*4,true);d.setUint16(32,4,true);d.setUint16(34,16,true);str('data',36);d.setUint32(40,len*4,true);let peak=1;for(const a of channels)for(let i=0;i<len;i++)peak=Math.max(peak,Math.abs(a[i]));for(let i=0;i<len;i++)for(let c=0;c<2;c++)d.setInt16(44+i*4+c*2,Math.round(Math.max(-1,Math.min(1,channels[c][i]/peak))*32767),true);return bytes}
