const unit=v=>{const length=Math.hypot(...v)||1;return v.map(x=>x/length);};

/** Send the exact cubic to Canvas instead of allocating and joining hundreds of samples. */
export function traceCubicPath(path,nodes,offsetY=0){
  path.moveTo(nodes[0][0],nodes[0][1]+offsetY);
  for(let i=1;i+2<nodes.length;i+=3)path.bezierCurveTo(
    nodes[i][0],nodes[i][1]+offsetY,
    nodes[i+1][0],nodes[i+1][1]+offsetY,
    nodes[i+2][0],nodes[i+2][1]+offsetY);
}

/** Cubic handles leave each physical edge along the local wrap, without overshooting short gaps. */
export function connectThread(a,b,outA,outB){
  const distance=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const reach=Math.min(180,distance*.34);
  const ta=unit(outA),tb=unit(outB);
  // Foreshortened edges need short handles to avoid a loop during the flip.
  const reachA=Math.min(reach,8+Math.hypot(...outA)*16);
  const reachB=Math.min(reach,8+Math.hypot(...outB)*16);
  return [a,a.map((v,k)=>v+ta[k]*reachA),b.map((v,k)=>v+tb[k]*reachB),b];
}

/** Normal offsets taper to zero at a tied end, so the halo cannot look like a loose second strand. */
export function fibreOffset(distance,length,time,side){
  const envelope=Math.min(1,distance/28,(length-distance)/28);
  return side*(.85+Math.sin(distance*.024-time*.8)*.35)*Math.max(0,envelope);
}

/** A narrow specular edge follows the local normal, tapering into the physical ties. */
export function silkHighlight(points,offset=.3){
  const distances=[0];
  for(let i=1;i<points.length;i++)distances.push(distances[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
  const length=distances.at(-1)||0;
  return points.map((point,i)=>{
    let before=i,after=i;
    while(before>0&&Math.hypot(points[before][0]-point[0],points[before][1]-point[1])<.001)before--;
    while(after<points.length-1&&Math.hypot(points[after][0]-point[0],points[after][1]-point[1])<.001)after++;
    const dx=points[after][0]-points[before][0],dy=points[after][1]-points[before][1],size=Math.hypot(dx,dy)||1;
    const edge=Math.max(0,Math.min(1,distances[i]/8,(length-distances[i])/8));
    return [point[0]+dy/size*offset*edge,point[1]-dx/size*offset*edge];
  });
}

/** Frame-rate independent settling keeps the light continuous across scroll/idle changes. */
export function silkEnergyGain(current,busy,seconds){
  const target=busy?.45:1;
  return current+(target-current)*(1-Math.exp(-Math.max(0,seconds)/.18));
}
// Keep routes connected while batching equal-opacity fibres into continuous strokes.
export function silkStrokeRuns(points,fadeHead=0){
  if(points.length<2)return [];
  const runs=[];
  for(let i=1;i<points.length;i++){
    const t=Math.min(1,(i/(points.length-1))/.22),smooth=t*t*(3-2*t);
    const alpha=Math.round((1-fadeHead*(1-smooth))*32)/32;
    const last=runs.at(-1);
    if(last&&last.alpha===alpha)last.points.push(points[i]);
    else runs.push({alpha,points:[points[i-1],points[i]]});
  }
  return runs;
}


/* Screen-space anchor projection. Card and traveller frames are derived from the
   same pose math as motion.js, so the rope never reads layout during a frame. */
const DEG=Math.PI/180;
// Keep in sync with .traveller/.game-card aspect-ratio:2/3 in art.css and the tie anchor at 60% of card height.
export const CARD_ASPECT=1.5;
function tiePoints(W,H){
  const innerW=W-2,innerH=H-2,left=1,right=W-1,top=1+.6*innerH;
  return {
    left:[left,top,.65], right:[right,top,.65],
    leftInner:[left+.01*innerW,1+.6002*innerH,.65],
    rightInner:[right-.01*innerW,1+.5998*innerH,.65],
  };
}
function cardProject(px,py,pz,W,H,tx,ty,rotate,yaw,perspX,perspY){
  const cx=W/2,cy=H/2;
  let x=px-cx,y=py-cy,z=pz;
  const cyaw=Math.cos(yaw*DEG),syaw=Math.sin(yaw*DEG);
  const rx=x*cyaw+z*syaw,rz=-x*syaw+z*cyaw;
  const cr=Math.cos(rotate*DEG),sr=Math.sin(rotate*DEG);
  const qx=tx+rx*cr-y*sr,qy=ty+rx*sr+y*cr;
  // The card sits in both the deck (1400px) and stage (1500px) perspective.
  const factor=(1-rz/1400)*(1-rz/1500);
  return [perspX+(qx-perspX)/factor,perspY+(qy-perspY)/factor];
}
export function cardAnchorEdges(pose,yaw,w,h,perspX,perspY){
  const W=pose.width,H=W*CARD_ASPECT,tx=pose.x*w,ty=pose.y*h;
  const ties=tiePoints(W,H);
  const project=p=>cardProject(p[0],p[1],p[2],W,H,tx,ty,pose.rotate,yaw,perspX,perspY);
  const left=project(ties.left),right=project(ties.right);
  const leftInner=project(ties.leftInner),rightInner=project(ties.rightInner);
  return [
    {point:left,out:[left[0]-leftInner[0],left[1]-leftInner[1]]},
    {point:right,out:[right[0]-rightInner[0],right[1]-rightInner[1]]},
  ].sort((a,b)=>a.point[0]-b.point[0]);
}
export function travellerAnchorEdges(pose,w,h){
  const W=pose.width,H=W*CARD_ASPECT,cx=W/2,cy=H/2,tx=pose.x*w,ty=pose.y*h;
  const ties=tiePoints(W,H),back=pose.flip>90;
  const cf=Math.cos(pose.flip*DEG),sf=Math.sin(pose.flip*DEG);
  const cr=Math.cos(pose.rotate*DEG),sr=Math.sin(pose.rotate*DEG);
  const project=p=>{
    let x=p[0];const y=p[1];
    if(back)x=W-x;
    const dx=x-cx,dz=0;
    const rx=dx*cf+dz*sf,rz=-dx*sf+dz*cf;
    const f=1-rz/1300;
    const qx=rx/f,qy=(y-cy)/f;
    const sx=qx*pose.scale,sy=qy*pose.scale;
    return [tx+sx*cr-sy*sr,ty+sx*sr+sy*cr];
  };
  const left=project(ties.left),right=project(ties.right);
  const leftInner=project(ties.leftInner),rightInner=project(ties.rightInner);
  return [
    {point:left,out:[left[0]-leftInner[0],left[1]-leftInner[1]]},
    {point:right,out:[right[0]-rightInner[0],right[1]-rightInner[1]]},
  ].sort((a,b)=>a.point[0]-b.point[0]);
}
