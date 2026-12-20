/* 3D hero scene and refined scroll interactions */
(async()=>{
 const host=document.querySelector('.hero-art');
 if(host){
  const canvas=document.createElement('canvas');canvas.className='studio-canvas';host.prepend(canvas);
  try{
   const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
   const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
   renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);
   const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(38,host.clientWidth/host.clientHeight,.1,100);camera.position.set(0,0,8);
   scene.add(new THREE.AmbientLight(0xffffff,1.5));
   const key=new THREE.PointLight(0xa8ff60,35,30);key.position.set(4,4,5);scene.add(key);
   const blue=new THREE.PointLight(0x647dff,30,30);blue.position.set(-4,-2,3);scene.add(blue);
   const group=new THREE.Group();scene.add(group);
   const geo=new THREE.TorusKnotGeometry(1.28,.34,220,28,2,5);
   const mat=new THREE.MeshPhysicalMaterial({color:0x9ca9ff,metalness:.78,roughness:.19,clearcoat:1,clearcoatRoughness:.12, iridescence:.75});
   const knot=new THREE.Mesh(geo,mat);group.add(knot);
   const ringMat=new THREE.MeshBasicMaterial({color:0xa8ff60,transparent:true,opacity:.68});
   for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.05+i*.16,.008,8,180),ringMat);ring.rotation.set(.7+i*.5,.4+i*.7,.2);group.add(ring)}
   const points=[];for(let i=0;i<650;i++){const r=2.5+Math.random()*2.2,a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1);points.push(r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a),r*Math.cos(b))}
   const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
   const stars=new THREE.Points(pg,new THREE.PointsMaterial({color:0xb8c5ff,size:.018,transparent:true,opacity:.75}));group.add(stars);
   let px=0,py=0;host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*.45;py=((e.clientY-r.top)/r.height-.5)*.35});
   const resize=()=>{renderer.setSize(host.clientWidth,host.clientHeight);camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix()};new ResizeObserver(resize).observe(host);
   const clock=new THREE.Clock();function frame(){const t=clock.getElapsedTime();group.rotation.y=t*.13+px;group.rotation.x=Math.sin(t*.22)*.12+py;knot.rotation.z=t*.12;stars.rotation.y=-t*.025;renderer.render(scene,camera);requestAnimationFrame(frame)}frame();
  }catch(e){canvas.remove()}
 }
 const nodes=document.querySelectorAll('.section,.page-hero,.service,.industry,.project,.step,.visual-block,.contact-grid');
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach((e,i)=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});nodes.forEach(n=>{n.classList.add('reveal');io.observe(n)})}
})();