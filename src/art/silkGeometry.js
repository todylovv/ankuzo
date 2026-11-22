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
