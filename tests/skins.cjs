// Run the actual renderer with an in-memory atlas and record the sampled UVs.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../stats/skins.js'),'utf8');
async function render({height=64,padding,model,mode=3}={}){
 const data=new Uint8ClampedArray(64*64*4).fill(127);
 for(let i=3;i<data.length;i+=4)data[i]=255;
 if(padding)for(const [x,y] of [[40,16],[32,48]]){
   for(let j=0;j<16;j++)for(let i=0;i<2;i++){
     data.set(padding,4*((y+j)*64+x+(j<4?10:14)+i));
   }
 }
 class Image{width=64;height=height;async decode(){}}
 const samples=[],draws=[];
 function canvas(){
   let transform,uv;
   const context={
     fillRect(){},clearRect(){},translate(){},scale(){},setTransform(...m){transform=m},resetTransform(){transform=null},
     getImageData(){return {data}},
     drawImage(img,...args){
       if(img instanceof Image && args.length===8){
         uv=args.slice(0,4);
         samples.push(uv);
       }else if(img.uv)draws.push({uv:img.uv,transform});
     }
   };
   return {get uv(){return uv},isConnected:true,dataset:{},getContext:()=>context};
 }
 const window={};
 vm.runInNewContext(source,{window,Image,document:{createElement:canvas}});
 const cv=canvas();
 window.skinView(cv,{name:'Demo',texture:'a'.repeat(64),model},mode,true);
 await cv.skinReady;
 assert.equal(cv.dataset.skin,'minecraft');
 return {model:cv.dataset.model,samples,draws};
}
// Compare projected edges of a base face with its own shell in the same pose.
function checkLayer({draws},x,y,u,v,pad){
 const face=(a,b)=>draws.find(({uv})=>uv[0]===a&&uv[1]===b);
 const base=face(x,y),outer=face(u,v);
 assert.ok(base&&outer,'two separate draws for '+[x,y]);
 assert.ok(draws.indexOf(base)<draws.indexOf(outer));
 for(const i of [0,2]){
   const length=({transform:m})=>Math.hypot(m[i],m[i+1]);
   const width=base.uv[2+i/2];
   assert.ok(Math.abs(length(outer)/length(base)-(width+2*pad)/width)<1e-6);
 }
}
(async()=>{
 for(const padding of [[0,0,0,0],[0,0,0,255],[255,255,255,255]]){
   const slim=await render({padding});
   assert.equal(slim.model,'slim');
   // 3 px front, 4 px side, 3 px back, matching sleeves, both arms.
   assert.deepEqual(slim.samples.slice(24,30),[
     [44,20,3,12],[44,36,3,12],[47,20,4,12],[47,36,4,12],[51,20,3,12],[51,36,3,12]
   ]);
   assert.deepEqual(slim.samples.slice(48,50),[[36,52,3,12],[52,52,3,12]]);
 }
 const classic=await render();
 assert.equal(classic.model,'classic');
 assert.deepEqual(classic.samples[24],[44,20,4,12]);
 assert.equal((await render({model:'slim'})).model,'slim');
 assert.equal((await render({padding:[0,0,0,0],model:'classic'})).model,'classic');
 for(const model of ['slim','classic']){
   const body=await render({model});
   checkLayer(body,8,8,40,8,.5);
   checkLayer(body,20,20,20,36,.25);
   checkLayer(body,44,20,44,36,.25);
   checkLayer(body,36,52,52,52,.25);
   checkLayer(body,4,20,4,36,.25);
   checkLayer(body,20,52,4,52,.25);
 }
 for(const mode of [0,2])checkLayer(await render({mode}),8,8,40,8,.5);
 const legacy=await render({height:32,model:'slim'});
 assert.equal(legacy.model,'classic');
 checkLayer(legacy,8,8,40,8,.5);
 assert.ok(legacy.samples.every(([,y,,h])=>y+h<=32));
 console.log('Separate hat, jacket, sleeves and trouser geometry OK');
 console.log('Slim and Classic arm widths, sleeve UVs, metadata and legacy skins OK');
})().catch(e=>{console.error(e);process.exitCode=1});
