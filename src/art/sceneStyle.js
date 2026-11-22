const smooth = (a, b, value) => {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// A single composition for Canvas and WebGL: distant prints, two suspended
// cards and cropped foreground wings. The main travelling card owns the stage.
export const backgroundCards = [
  { x:.025, y:.28, size:.045, angle:.38, depth:.12, z:-240, alpha:.18 },
  { x:.27, y:.13, size:.035, angle:-.31, depth:.15, z:-200, alpha:.19 },
  { x:.57, y:.12, size:.034, angle:.28, depth:.18, z:-170, alpha:.16 },
  { x:.39, y:.18, size:.074, angle:-.19, depth:.48, z:0, alpha:.46, tied:true },
  { x:.98, y:.42, size:.070, angle:.21, depth:.60, z:55, alpha:.40, tied:true },
  { x:.37, y:.84, size:.088, angle:-.33, depth:.55, z:45, alpha:.38 },
  { x:-.035, y:1.10, size:.25, angle:-.48, depth:1, z:180, alpha:.13, blur:9 },
  { x:1.065, y:.035, size:.19, angle:.30, depth:.85, z:150, alpha:.12, blur:7 },
  { x:.92, y:.76, size:.040, angle:.28, depth:.16, z:-200, alpha:.16 },
];

export function backgroundCardPose(card, index, time, _phase, width, height, pointerX=0, pointerY=0) {
  const mobile = width <= 760;
  const depth = card.depth;
  // Larger, nearer objects drift more slowly. Background never follows chapter progress.
  const pace = .12 - depth * .045;
  const x = card.x + Math.sin(time * pace + index * 1.7) * .0045
    + pointerX * depth * .012;
  const y = card.y + Math.cos(time * pace * .86 + index) * .004
    + pointerY * depth * .008;
  const size = card.size * (mobile ? (depth > .8 ? 1.1 : 1.25) : 1);
  // Soft exclusion field protects the copy, without measuring DOM every frame.
  const copyX = mobile ? .48 : .24;
  const copyY = mobile ? .26 : .43;
  const dx = (x - copyX) / (mobile ? .66 : .36);
  const dy = (y - copyY) / (mobile ? .22 : .30);
  const clearance = smooth(.65, 1.25, Math.hypot(dx, dy));
  const mobileWeight = mobile && [0,2,8].includes(index) ? .35 : 1;
  return {
    x:x*width, y:y*height, width:size*width,
    angle:card.angle + Math.sin(time * pace + index) * .022,
    yaw:Math.sin(time * pace * .72 + index * 1.3) * .13,
    pitch:Math.cos(time * pace * .8 + index) * .045,
    opacity:card.alpha * (.24 + .76 * clearance) * mobileWeight,
  };
}
