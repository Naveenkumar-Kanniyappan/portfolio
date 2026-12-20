/* Isometric green digital-agency scene — Three.js */
(async()=>{
 const host=document.querySelector('.hero-art');
 if(host){
  const canvas=document.createElement('canvas');canvas.className='studio-canvas';host.prepend(canvas);
  try{
   const T=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
   const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.setSize(host.clientWidth,host.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
   const scene=new T.Scene();const camera=new T.PerspectiveCamera(32,host.clientWidth/host.clientHeight,.1,100);camera.position.set(7,7,9);camera.lookAt(0,.2,0);
   scene.add(new T.AmbientLight(0xcaffd8,1.25));const key=new T.DirectionalLight(0xbaffc8,3.2);key.position.set(5,9,6);key.castShadow=true;scene.add(key);
   const green=new T.PointLight(0x16ff78,42,15);green.position.set(0,2,0);scene.add(green);const rim=new T.PointLight(0x00a94f,24,18);rim.position.set(-5,3,-3);scene.add(rim);
   const root=new T.Group();scene.add(root);
   const mat=(color,metalness=.25,roughness=.35,emissive=0)=>new T.MeshStandardMaterial({color,metalness,roughness,emissive,emissiveIntensity:emissive?1.1:0});
   const dark=mat(0x101b15,.65,.3),edge=mat(0x1d3928,.65,.25),neon=mat(0x25ff78,.35,.22,0x0c9c42),screen=mat(0x092d1c,.4,.2,0x087b39),white=mat(0xc8ffe0,.25,.2,0x1a5633);
   function box(x,y,z,sx,sy,sz,m,rz=0){const o=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);o.rotation.y=rz;o.castShadow=true;o.receiveShadow=true;root.add(o);return o}
   function cyl(x,y,z,r1,r2,h,m,seg=48){const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg),m);o.position.set(x,y,z);o.castShadow=true;root.add(o);return o}
   // Floating architectural motherboard platform
   box(0,-.55,0,6.2,.32,4.7,dark);box(0,-.34,0,5.9,.12,4.4,edge);
   box(0,-.23,0,5.55,.08,4.05,dark);
   // luminous circuit tracks
   for(let i=-2;i<=2;i++){box(i*.82,-.17,-1.72,.025,.025,1.1,neon);box(i*.82,-.17,1.65,.025,.025,.8,neon)}
   for(let i=-1;i<=1;i++){box(-2.55,-.17,i*.9,.65,.025,.025,neon);box(2.55,-.17,i*.9,.65,.025,.025,neon)}
   // central reactor / 3D core
   cyl(0,-.08,0,1.15,1.15,.18,neon);cyl(0,.08,0,.92,.92,.16,dark);cyl(0,.2,0,.72,.72,.12,white);
   const core=new T.Mesh(new T.IcosahedronGeometry(.48,2),new T.MeshPhysicalMaterial({color:0x3cff88,metalness:.5,roughness:.12,emissive:0x087a38,emissiveIntensity:1.5,transmission:.12}));core.position.set(0,.85,0);core.castShadow=true;root.add(core);
   const halo=new T.Mesh(new T.TorusGeometry(.82,.025,12,96),neon);halo.rotation.x=Math.PI/2;halo.position.y=.55;root.add(halo);
   // isometric server blocks and connected workstations
   for(let i=0;i<4;i++){const x=-2.05+(i%2)*4.1,z=-1.35+Math.floor(i/2)*2.7;box(x,.05,z,.78,.55,.72,edge);box(x,.36,z,.62,.08,.55,screen);for(let k=0;k<3;k++)box(x-.2+k*.2,.42,z+.29,.07,.025,.025,neon)}
   // monitor screens
   function monitor(x,z,rot=0){box(x,.45,z,.9,.72,.1,dark,rot);box(x,.47,z+.06,.78,.56,.025,screen,rot);for(let k=0;k<4;k++)box(x-.24+k*.14,.48,z+.08,.07,.018,.012,k===0?neon:white,rot);box(x,.02,z,.12,.18,.12,edge,rot);box(x,.0,z,.48,.06,.3,dark,rot)}
   monitor(-1.85,1.35,.18);monitor(1.95,-1.35,-.2);
   // mini data towers
   for(let i=0;i<5;i++){const x=-2.45+i*1.22;box(x,.12,-2.05,.22,.58,.22,edge);box(x,.43,-2.05,.13,.05,.13,neon)}
   // rocket sculpture
   const rocket=new T.Group();rocket.position.set(1.8,1.0,.9);rocket.rotation.z=-.18;root.add(rocket);
   const body=new T.Mesh(new T.CylinderGeometry(.16,.22,.9,24),white);body.castShadow=true;rocket.add(body);
   const nose=new T.Mesh(new T.ConeGeometry(.16,.38,24),neon);nose.position.y=.63;rocket.add(nose);
   const finmat=neon;for(let i=0;i<3;i++){const f=new T.Mesh(new T.BoxGeometry(.08,.28,.22),finmat);f.position.set(i===0?-.2:.1,-.28,i===2?.17:-.12);rocket.add(f)}
   // orbiting particles
   const pts=[];for(let i=0;i<180;i++){const a=Math.random()*Math.PI*2,r=2.8+Math.random()*1.2;pts.push(Math.cos(a)*r,.2+Math.random()*2,Math.sin(a)*r)}
   const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(pts,3));root.add(new T.Points(pg,new T.PointsMaterial({color:0x49ff91,size:.035,transparent:true,opacity:.8})));
   let mx=0,my=0;host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5)*.22;my=((e.clientY-r.top)/r.height-.5)*.15});
   const resize=()=>{renderer.setSize(host.clientWidth,host.clientHeight);camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix()};new ResizeObserver(resize).observe(host);
   const clock=new T.Clock();function draw(){const t=clock.getElapsedTime();root.rotation.y=Math.sin(t*.22)*.12+mx;root.rotation.x=-.08+my;core.rotation.y=t*.42;core.rotation.x=t*.2;halo.rotation.z=t*.35;rocket.position.y=1+Math.sin(t*1.7)*.12;renderer.render(scene,camera);requestAnimationFrame(draw)}draw();
  }catch(e){canvas.remove();console.warn('3D scene unavailable',e)}
 }
 const nodes=document.querySelectorAll('.section,.page-hero,.service,.industry,.project,.step,.visual-block,.contact-grid');
 if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});nodes.forEach(n=>{n.classList.add('reveal');io.observe(n)})}
})();