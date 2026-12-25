// Phóng liền mạch theo một giọt nước: từ cây con và bộ rễ, tới đầu rễ, sợi lông hút, qua các lớp tế bào, vào mạch gỗ ở giữa.
// Hệ tọa độ thật: 1 đơn vị = 1 micrômét. Gốc là chỗ rễ bị cắt ngang (y = 0), trục rễ là y, chóp rễ ở y = -9600.
import { T, V, vl, bong, mang, ong, khoi, ban, phien, vanLa, vanVe, tron, buoc, kep, gop, TAU } from '../do-nghe.js';

const R0 = 350, DAY = -9600, DAT = 100; // bán kính rễ, đáy chóp rễ (µm), mặt đất (mm)
const XH = 335, DH = 900, YH = -9; // lông hút được chọn: gốc, dài, cao
const DI = [
  [0, 540000, [-35000, 96000, 0], [0.28, 0.2, 1]], [0.09, 230000, [-32000, 32000, 0], [0.22, 0.12, 1]], [0.19, 40000, [-2500, 2500, 0], [0.18, 0.14, 1]], [0.28, 12500, [0, -5000, 0], [0.16, 0.12, 1]],
  [0.36, 3300, [0, -8150, 0], [0.14, 0.14, 1]], [0.45, 2700, [380, -250, 0], [0.2, 0.62, 1]], [0.54, 620, [1010, 0, 0], [0.12, 0.42, 1]], [0.62, 105, [800, YH, 0], [0.1, 0.3, 1]],
  [0.71, 860, [30, -20, 0], [0.12, 1.3, 1]], [0.8, 150, [112, -6, 0], [0.12, 1.0, 1]], [0.89, 260, [0, 6, 0], [0.12, 0.95, 1]], [1, 230, [0, 46, 0], [0.16, 0.42, 1]],
];
function cho(u) {
  let i = DI.findIndex(d => d[0] >= u - 1e-9); if (i < 1) i = 1; const a = DI[i - 1], b = DI[i], x = kep((u - a[0]) / (b[0] - a[0]));
  const W = Math.exp(tron(Math.log(a[1]), Math.log(b[1]), x)), n = buoc(0, 1, x), f = a[1] / b[1] > 1.6 ? (a[1] - W) / (a[1] - b[1]) : b[1] / a[1] > 1.6 ? (W - a[1]) / (b[1] - a[1]) : n;
  return { W, k: 10 / W, tam: a[2].map((v, j) => tron(v, b[2][j], f)), huong: V(...a[3]).normalize().lerp(V(...b[3]).normalize(), n).normalize() };
}
const bk = y => { const d = kep((y - DAY) / 1500); return R0 * Math.pow(1 - (1 - d) ** 2.2, 0.62); };
const NHIEU = `
vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i).x,h2(i+vec2(1,0)).x,f.x),mix(h2(i+vec2(0,1)).x,h2(i+vec2(1,1)).x,f.x),f.y); }
float fb(vec2 p){ return nh(p)*.5+nh(p*2.03+7.)*.27+nh(p*4.1+3.)*.15+nh(p*8.3)*.08; }
vec3 oO(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,s=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)),h=h2(i+g); vec2 d=g+.15+h*.7-f; float e=dot(d,d); if(e<a){b=a;a=e;s=h.x;}else if(e<b)b=e; } a=sqrt(a); b=sqrt(b); return vec3((b-a)*.5,s,a); }`;
const GO = `{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), R1=cross(sy,normal), R2=cross(normal,sx); float det=dot(sx,R1); vec2 dh=vec2(dFdx(hv),dFdy(hv))*uK*AMP; normal=normalize(abs(det)*normal-sign(det)*(dh.x*R1+dh.y*R2)); }`;

export default function ({ canh, nang, troi, vien, ngau, bongRong, mayTinh }) {
  bongRong(9); const r = ngau(71), g = new T.Group(); canh.add(g); const uXe = { value: 1e6 }, uCat = { value: 1e6 }, uK = { value: 1 }, uDay = { value: 0.01 };
  const tang = [], nhom = (goc, dv, tu, den) => { const n = new T.Group(); g.add(n); tang.push({ n, goc, dv, tu, den }); return n; };
  const chen = (m, ten, than, { amp = 0, dau = '' } = {}) => { m.onBeforeCompile = s => { Object.assign(s.uniforms, { uK, uXe, uCat }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP; uniform float uK,uXe,uCat;${NHIEU}${dau}`).replace('#include <map_fragment>', `#include <map_fragment>\n${than}`); if (amp) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${GO.replace('AMP', amp.toFixed(5))}`); }; m.customProgramCacheKey = () => ten; return m; };

  // ---- Nền ----
  const nenVan = vanVe(1024, 512, (c, w, h) => { const n = c.createLinearGradient(0, 0, 0, h); [[0, '#cfe9f4'], [0.4, '#e6f3da'], [0.52, '#a9cc86'], [1, '#6a8f4c']].forEach(x => n.addColorStop(...x)); c.fillStyle = n; c.fillRect(0, 0, w, h);
    const q = ngau(12); for (let i = 0; i < 120; i++) { const y = h * (0.25 + q() * 0.7), R = 12 + q() * 50, x = q() * w; for (const dx of [-w, 0, w]) { const v = c.createRadialGradient(x + dx, y, R * 0.2, x + dx, y, R), m = ['196,224,150', '150,195,120', '236,246,210'][i % 3]; v.addColorStop(0, `rgba(${m},.32)`); v.addColorStop(0.82, `rgba(${m},.24)`); v.addColorStop(1, `rgba(${m},0)`); c.fillStyle = v; c.fillRect(x + dx - R, y - R, R * 2, R * 2); } } });
  const nen = new T.Mesh(new T.SphereGeometry(140, 40, 24), new T.MeshBasicMaterial({ map: nenVan, side: T.BackSide, depthTest: false, depthWrite: false })); nen.renderOrder = -10; nen.frustumCulled = false; canh.add(nen);
  const MAU_NEN = [[0, '#ffffff'], [0.15, '#c9c0a4'], [0.3, '#6b5238'], [0.6, '#5b4632'], [0.75, '#4a5548'], [1, '#3d5a63']].map(([u, m]) => [u, new T.Color(m)]);

  // ---- Đất cắt đứng và cây con, đơn vị milimét ----
  const xa = nhom([0, 0, 0], 1000, 1500, 1e9), cay = nhom([0, 0, 0], 1000, 9000, 1e9);
  const vatDat = (ten, ax) => chen(vl('#ffffff', { roughness: 0.95 }), ten, `vec2 pd=vP.${ax}; float sau=${ten === 'reDat' ? `(${DAT}.-vP.y)` : '0.'}; vec3 a=oO(pd*.085+fb(pd*.05)*.7), b=oO(pd*.42+5.), e=oO(pd*2.1+9.), z=oO(pd*9.); float px=length(fwidth(pd)); float hv=smoothstep(0.,.3,a.x)*.5+smoothstep(0.,.3,b.x)*.28+(smoothstep(0.,.3,e.x)*.16)*(1.-smoothstep(.2,.7,px*2.1))+smoothstep(0.,.3,z.x)*.05*(1.-smoothstep(.2,.7,px*9.));
vec3 md=mix(vec3(.17,.105,.065),vec3(.42,.28,.17),hv*.85+fb(pd*.9)*.25+(fb(pd*4.)-.5)*.3+(fb(pd*17.)-.5)*.3*(1.-smoothstep(.02,.08,px))); md=mix(md,md*vec3(1.3,1.05,.75),smoothstep(40.,170.,sau)); md*=.78+.5*b.y; float da=step(.86,a.y)*smoothstep(.10,.2,a.x); md=mix(md,vec3(.55,.50,.43)*(.75+.5*fb(pd*.6)),da); md=mix(md,md*.55,1.-smoothstep(0.,14.,sau+fb(pd*.2)*6.)); diffuseColor.rgb=pow(md,vec3(1.5));`, { amp: 0.0016 });
  xa.add(khoi(new T.PlaneGeometry(1500, 700).translate(-35, DAT - 350, -3), vatDat('reDat', 'xy'))); const matDat = khoi(new T.PlaneGeometry(1500, 700).rotateX(-Math.PI / 2).translate(-35, DAT, -353), vatDat('reMat', 'xz')); xa.add(matDat);
  { const hCo = new T.ConeGeometry(0.9, 1, 4, 1).translate(0, 0.5, 0); cay.add(ban(hCo, vl('#fff', { roughness: 0.8 }), 900, (i, o) => { o.position.set(-35 + (r() - 0.5) * 900, DAT - 1, -5 - r() ** 1.6 * 330); if (Math.abs(o.position.x + 35) < 18 && o.position.z > -40) o.position.x += 60; o.rotation.set((r() - 0.5) * 0.7, r() * 6, (r() - 0.5) * 0.7); o.scale.set(1, 10 + r() * 26, 1); return new T.Color().setHSL(0.24 + r() * 0.06, 0.5, 0.26 + r() * 0.16); }, false)); }
  // Thân lá: cây đậu con
  { const mThan = bong('#7fae4e', { roughness: 0.5 }), mLa = new T.MeshPhysicalMaterial({ map: vanLa('#2c7a33', '#58a845', '#b7dc8a'), side: T.DoubleSide, roughness: 0.45, clearcoat: 0.3 }), G = V(-35, DAT - 6, 0); const d = [G, V(-34, DAT + 45, 0), V(-37, DAT + 95, 2), V(-33, DAT + 150, -2), V(-35, DAT + 178, 0)]; cay.add(khoi(ong(d, 2.7, 1.3, 40, 14), mThan)); const hL = phien(46, 34, { dang: u => Math.sin(Math.PI * Math.pow(u, 0.62)), cong: 0.6, gap: 0.16, nu: 24, nv: 8 });
    const c = new T.CatmullRomCurve3(d); [[0.42, 0.4], [0.42, 3.5], [0.62, 1.9], [0.62, 5.0], [0.82, 0.3], [0.82, 3.2], [0.98, 1.7], [0.98, 4.6]].forEach(([f, a], i) => { const p = c.getPointAt(f), h = V(Math.cos(a), 0.55, Math.sin(a) * 0.7), L = i > 5 ? 10 : 24, e = p.clone().addScaledVector(h, L); cay.add(khoi(ong([p, p.clone().addScaledVector(h, L * 0.5).add(V(0, 3, 0)), e], 0.9, 0.7, 10, 7), mThan)); for (const b of i < 2 ? [0] : [-1, 0, 1]) { const k = khoi(hL, mLa); k.position.copy(e); k.rotation.set(1.05 + (b ? 0.12 : 0), Math.PI / 2 - a + b * 1.05, 0, 'YXZ'); k.scale.setScalar((i > 5 ? 0.55 : 0.85) * (b ? 0.85 : 1)); cay.add(k); } }); }
  // Bộ rễ: rễ cái và rễ con, nằm sát trước mặt đất cắt
  const mRe = chen(bong('#f1e2bd', { roughness: 0.55, emissive: '#8a7448', emissiveIntensity: 0.18 }), 'reXa', 'diffuseColor.rgb*=.84+.26*fb(vP.xy*vec2(1.2,.5)+vP.z);'), re = nhom([0, 0, 0], 1000, 5200, 1e9), C0 = new T.CatmullRomCurve3([V(-35, DAT - 4, 0), V(-34, 72, 0.5), V(-37, 30, 0), V(-34, -25, 1), V(-39, -85, 0), V(-37, -150, 0)]);
  re.add(khoi(ong(C0, u => tron(3.1, 0.35, u ** 0.6), 0, 90, 16), mRe)); const nhoG = [], them = (d, a, b, n = 34, v = 8) => nhoG.push([ong(d, a, b, n, v), '#ffffff']);
  const moc = (p, a, L, R, bac) => { const d = [p.clone()], q = p.clone(); let h = a; for (let k = 0; k < 6; k++) { h += (r() - 0.5) * 0.5 + (-Math.PI / 2 - h) * 0.1; q.add(V(Math.cos(h) * L / 6, Math.sin(h) * L / 6, 0)); q.z = kep(q.z + (r() - 0.45) * 1.6, -1.2, 5); d.push(q.clone()); } if (d.some(x => Math.abs(x.x) < 7 && x.y > -16 && x.y < 22)) return; them(d, R, R * 0.35, 30, 7); if (bac) for (let k = 1; k < 6; k++) if (r() < 0.75) moc(d[k], h + (k % 2 ? 1 : -1) * (0.6 + r() * 0.5), L * (0.28 + r() * 0.2), R * 0.55, bac - 1); };
  for (let i = 0; i < 34; i++) { const f = 0.05 + i / 34 * 0.8, b = i % 2 ? 1 : -1; moc(C0.getPointAt(f), -Math.PI / 2 + b * (0.95 + r() * 0.45), (105 - f * 70) * (0.7 + r() * 0.6), 0.75 - f * 0.3, 1); }
  re.add(khoi(gop(nhoG), mRe)); const reTren = nhom([0, 0, 0], 1000, 3200, 1e9); reTren.add(khoi(ong([V(-35.5, 48, 0), V(-24, 45, 0.6), V(-9, 32, 0.6), V(-1, 17, 0), V(0, 6.5, 0), V(0, 5.8, 0)], 0.72, R0 / 1000, 60, 18), mRe));

  // ---- Đoạn rễ dựng kỹ, đơn vị micrômét ----
  const than = nhom([0, 0, 0], 1, 100, 90000), ho = [], MNG = `float dv=(vP.y+9600.)/9600.; `;
  const mDa = chen(bong('#f4e7c6', { roughness: 0.5, side: T.DoubleSide, emissive: '#a58c58', emissiveIntensity: 0.16 }), 'reDa', `${MNG} if(vP.y>uCat) discard; if(vP.z>uXe&&vP.y<-2600.&&vP.y>-9600.) discard; vec2 pc=vec2(atan(vP.z,vP.x)*11.,vP.y/mix(26.,130.,smoothstep(-9000.,-5000.,vP.y))); vec3 oc=oO(pc); float pxc=max(length(dFdx(pc)),length(dFdy(pc))); float hv=smoothstep(0.,.25,oc.x)*(1.-smoothstep(.3,1.,pxc)); diffuseColor.rgb*=mix(1.,.82+.2*hv+.12*oc.y,1.-smoothstep(.3,1.,pxc)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.60,.30),1.-smoothstep(-9250.,-8500.,vP.y));`, { amp: 0.004 });
  { const d = []; for (let i = 0; i <= 110; i++) { const f = i / 110, y = DAY + (f < 0.4 ? (f / 0.4) ** 1.6 * 1900 : 1900 + (f - 0.4) / 0.6 * 14100); d.push(new T.Vector2(Math.max(0.5, bk(y)), y)); } than.add(khoi(new T.LatheGeometry(d, 72), mDa)); }
  // Mặt bổ dọc đầu rễ: hàng tế bào, bé ở vùng phân chia, dài dần lên trên
  { const n = 90, p = [], ix = [], y0 = DAY + 2, y1 = -2600; for (let i = 0; i <= n; i++) { const y = tron(y0, y1, (i / n) ** 1.4), w = bk(y) - 1; p.push(-w, y, 0, w, y, 0); if (i < n) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(p, 3)); h.setAttribute('normal', new T.Float32BufferAttribute(p.map((_, i) => +(i % 3 === 2)), 3)); h.setAttribute('uv', new T.Float32BufferAttribute(new Array(p.length / 3 * 2).fill(0), 2)); h.setIndex(ix);
    const m = chen(bong('#ffffff', { side: T.DoubleSide, roughness: 0.42, emissive: '#6a5a3a', emissiveIntensity: 0.18 }), 'reDoc', `
float dd=vP.y+9600., Rr=350.*pow(1.-pow(1.-clamp(dd/1500.,0.,1.),2.2),.62), s=vP.x/max(Rr,1.), kz=clamp(-uXe/1.,0.,1.);
float cap=vP.y+9270.-s*s*420.; float cot=s*15.; vec2 id; float len=mix(20.,190.,smoothstep(1300.,5200.,dd)); float ld=dd; // toạ độ dọc: tích phân của 1/len
float q=dd<1300.?dd/20.:dd<5200.?65.+ (3900./170.)*log(1.+ (dd-1300.)/3900.*170./20.) : 65.+(3900./170.)*log(9.5)+(dd-5200.)/190.;
float cg=cot+.5; vec2 gc=vec2(cg,0.); gc.y=q+h2(vec2(floor(cg),3.)).x*5.; vec2 o=vec2(floor(gc.x),floor(gc.y)), fr=fract(gc);
float px=max(fwidth(cg),1e-4), py=max(fwidth(gc.y),1e-4); if(cap<0.){ vec3 vc=oO(vec2(vP.x,vP.y)/26.); fr=vec2(vc.x,.5); }
float vx=min(fr.x,1.-fr.x), vy=min(fr.y,1.-fr.y); float wa=cap<0.?1.-smoothstep(.05,.05+fwidth(fr.x)*1.5+.05,fr.x):max(1.-smoothstep(.05,.05+px*1.4,vx),(1.-smoothstep(.04,.04+py*1.4,vy)))*(1.-smoothstep(.5,1.2,max(px,py)));
float as=abs(s); vec3 vo=vec3(.97,.89,.62), tru=mix(vec3(.55,.78,.92),vec3(.98,.76,.42),step(.5,fract(floor(cg)*.5))), chia=vec3(.95,.55,.66), dai_=vec3(.99,.84,.48);
vec3 m=mix(chia,dai_,smoothstep(1150.,1700.,dd)); m=mix(m,vo,smoothstep(3600.,4700.,dd)); m=mix(m,tru,(1.-smoothstep(.24,.27,as))*smoothstep(2600.,4600.,dd)); m*=.86+.26*h2(o+7.).x; if(cap<0.) m=vec3(.86,.66,.34)*(.85+.3*fb(vP.xy*.02));
float nr=length((fr-.5)*vec2(1.,len/46.)); if(cap>=0.) m=mix(m,m*vec3(.55,.30,.52),(1.-smoothstep(.20,.26,nr))*(1.-smoothstep(.25,.7,max(px,py)))*(1.-smoothstep(3000.,5000.,dd)));
float hv=(1.-wa)*.8; m=mix(m,vec3(1.,.97,.84),wa*.75); m=mix(m,vec3(.72,.48,.22),(1.-smoothstep(0.,30.,abs(cap)))*.5); diffuseColor.rgb=pow(m,vec3(1.6));`, { amp: 0.0035 }); const k = khoi(h, m); than.add(k); ho.push(k); }
  // Tế bào chóp rễ bong ra
  than.add(ban(new T.SphereGeometry(1, 14, 10), bong('#dcb364', { roughness: 0.5 }), 46, (i, o) => { const a = r() * TAU, y = DAY - 130 + r() * 900, R = bk(Math.max(DAY + 40, y)) + 20 + r() * 90; o.position.set(Math.cos(a) * R, y, Math.sin(a) * R - 30); o.rotation.set(r() * 6, r() * 6, 0); o.scale.set(24, 15, 19); }));
  // Lông hút
  const soi = (m, ten) => { m.onBeforeCompile = s => { s.uniforms.uCat = uCat; s.uniforms.uDay = uDay; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uCat,uDay;').replace('#include <project_vertex>', `if(instanceMatrix[3].y>uCat-22.) transformed*=0.;\n#include <project_vertex>\nif(instanceMatrix[3].y<=uCat-22.){ mvPosition.xyz+=normalize(transformedNormal)*uDay; gl_Position=projectionMatrix*mvPosition; }`); }; m.customProgramCacheKey = () => ten; return m; };
  const NL = mayTinh ? 3300 : 1900, longK = [], mLong = soi(new T.MeshStandardMaterial({ color: '#fff8e4', roughness: 0.35, emissive: '#d9cda6', emissiveIntensity: 0.3 }), 'reLong'), hLong = [0, 1, 2].map(k => ong([V(0, 0, 0), V(0.35, 0.03 * (k - 1), 0.03), V(0.7, 0.05 - 0.05 * k, -0.05 * (k - 1)), V(1, 0.1 * (k - 1), 0.03)], 0.0004, 0.0004, 18, 6));
  hLong.forEach(h => longK.push(ban(h, mLong, Math.floor(NL / 3), (i, o) => { const y = -5100 + r() ** 0.9 * 11300; let a = r() * TAU; if (y > -260 && y < 40 && (Math.abs(a) < 0.35 || a > TAU - 0.35)) a = 2 + r(); const R = bk(y) - 3; o.position.set(Math.cos(a) * R, y, Math.sin(a) * R); o.rotation.y = -a + (r() - 0.5) * 0.5; o.rotation.z = (r() - 0.5) * 0.4; o.scale.setScalar(Math.max(20, (520 + r() * 640) * buoc(-5200, -3300, y))); }, false))); than.add(...longK);
  // Hạt đất và màng nước
  const datG = nhom([0, 0, 0], 1, 60, 26000), hat = []; for (let i = 0; hat.length < (mayTinh ? 520 : 320) && i < 9000; i++) { const p = V((r() - 0.5) * 9500, DAY - 1400 + r() * 14500, -250 - r() * 2100), s = 70 + r() ** 2.4 * 520; if (Math.hypot(p.x, p.z) < R0 + s + 70 || hat.some(q => q[0].distanceTo(p) < (q[1] + s) * 0.72)) continue; hat.push([p, s]); }
  for (const [x, y, z, s] of [[1330, -95, -60, 120], [1080, -150, -70, 95], [1500, 90, -170, 150], [860, -170, -130, 110], [1190, 120, -210, 110], [980, 70, -190, 75], [640, -200, -190, 105], [1420, -300, 0, 110]]) hat.push([V(x, y, z), s]);
  const hD = new T.SphereGeometry(1, 30, 20); { const p = hD.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.16 * Math.sin(v.x * 3 + 1) * Math.cos(v.y * 2.6) + 0.1 * Math.sin(v.z * 5 + v.y * 4); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } hD.computeVertexNormals(); }
  const mHat = chen(vl('#ffffff', { roughness: 0.85 }), 'reHat', `float hv=fb(vP.xy*3.+vP.zx*2.)*.7+fb(vP.yx*11.+vP.zy*7.)*.5; diffuseColor.rgb*=.45+.8*hv;`, { amp: 0.016 }); mHat.color.set('#fff');
  datG.add(ban(hD, mHat, hat.length, (i, o) => { const [p, s] = hat[i]; o.position.copy(p); o.rotation.set(r() * 6, r() * 6, r() * 6); o.scale.set(s, s * (0.75 + r() * 0.25), s * (0.8 + r() * 0.3)); return new T.Color().setHSL(0.065 + r() * 0.04, 0.42 + r() * 0.15, 0.17 + r() * 0.17); }));
  datG.add(ban(new T.IcosahedronGeometry(1, 3), mang('#6cc4ff', { nen: 0.06, vien: 0.8, roughness: 0.05 }), hat.length, (i, o) => { const [p, s] = hat[i]; o.position.copy(p); o.scale.setScalar(s * 1.17); }, false));

  // ---- Mặt cắt ngang: từng tế bào là một chiếc cốc thật ----
  const cat = nhom([0, 0, 0], 1, 40, 5200), te = [], MAU = { vo: '#f6e3ae', nhu: '#f3d08a', noi: '#e79a4e', tru: '#f2c9b0', go: '#5fb0ea', ray: '#f0a63a', nen: '#f5e0c0' };
  const vong = (R, n, s, loai, dep = 1, lech = 0) => { for (let i = 0; i < n; i++) { const a = (i + lech) / n * TAU; te.push({ x: Math.cos(a) * R, z: Math.sin(a) * R, a, s, d: dep, loai }); } };
  vong(XH, 72, 14.2, 'vo', 0.95); vong(296, 40, 22.6, 'nhu'); vong(250, 34, 22.6, 'nhu', 1, 0); vong(204, 28, 22.4, 'nhu', 1, 0); vong(160, 22, 22.2, 'nhu', 1, 0); vong(121.5, 28, 13.2, 'noi', 1.12); vong(99, 34, 8.8, 'tru');
  const trong = (x, z, s, loai) => { if (te.every(t => t.R0 || Math.hypot(t.x - x, t.z - z) > t.s * 0.98 + s * 0.98)) te.push({ x, z, a: Math.atan2(z, x), s, d: 1, loai }); };
  trong(0, 0, 21, 'go'); for (let k = 0; k < 4; k++) { const a = k * TAU / 4; trong(Math.cos(a) * 37, Math.sin(a) * 37, 15, 'go'); trong(Math.cos(a) * 62, Math.sin(a) * 62, 10.5, 'go'); trong(Math.cos(a) * 80, Math.sin(a) * 80, 7, 'go'); const b = a + TAU / 8; for (const [R, e, s] of [[62, 0, 8], [62, 0.27, 7.5], [62, -0.27, 7.5], [77, 0.12, 7.5], [77, -0.12, 7.5], [77, 0.33, 6.5], [77, -0.33, 6.5]]) trong(Math.cos(b + e) * R, Math.sin(b + e) * R, s, 'ray'); }
  for (let i = 0; i < 9000; i++) { const a = r() * TAU, R = Math.sqrt(r()) * 88; trong(Math.cos(a) * R, Math.sin(a) * R, i < 4000 ? 6.2 : 4.6, 'nen'); }
  const coc = (day, sau, n = 22) => new T.LatheGeometry([[0, -sau], [day * 0.7, -sau], [day, -sau * 0.8], [day, -0.07], [day + 0.03, 0], [0.97, 0], [1, -0.05], [1, -7]].map(q => new T.Vector2(...q)), n);
  const mCoc = bong('#ffffff', { side: T.DoubleSide, roughness: 0.42 }), dv = loai => te.filter(t => (loai === 'go') === (t.loai === 'go')), ds1 = dv(''), ds2 = dv('go'), datCoc = ds => (i, o) => { const t = ds[i]; o.position.set(t.x, 0, t.z); o.rotation.y = -t.a; o.scale.set(t.s * t.d, t.s, t.s); return new T.Color(MAU[t.loai]).offsetHSL((r() - 0.5) * 0.015, 0, (r() - 0.5) * 0.05); };
  cat.add(ban(coc(0.9, 1.25), mCoc, ds1.length, datCoc(ds1))); cat.add(ban(coc(0.8, 7, 34), mCoc, ds2.length, datCoc(ds2)));
  const dayC = khoi(new T.CircleGeometry(R0 - 3, 80).rotateX(-Math.PI / 2), vl('#a87a44', { roughness: 0.8 }), 0, -34, 0); cat.add(dayC);
  const vien_ = khoi(new T.TorusGeometry(R0 - 1.5, 2.4, 10, 160).rotateX(Math.PI / 2), bong('#e9d3a0'), 0, -1.5, 0); cat.add(vien_);
  // Không bào xanh nhạt và nhân trong tế bào vỏ
  const song = te.filter(t => ['nhu', 'vo'].includes(t.loai)), kb = ban(new T.SphereGeometry(1, 26, 18), mang('#7cc9ee', { nen: 0.3, vien: 0.85, roughness: 0.08 }), song.length, (i, o) => { const t = song[i]; o.position.set(t.x, -t.s * 0.5, t.z); o.scale.set(t.s * 0.68, t.s * 0.45, t.s * 0.68); }, false), nh = ban(new T.SphereGeometry(1, 14, 10), bong('#b86a9c', { roughness: 0.35 }), song.length, (i, o) => { const t = song[i], a = i * 2.4; o.position.set(t.x + Math.cos(a) * t.s * 0.68, -t.s * 0.38, t.z + Math.sin(a) * t.s * 0.68); o.scale.setScalar(t.s * 0.17); }); cat.add(kb, nh);
  // Đai chắn trên vách bên của lớp nội bì
  const DAI = 28, dai = ban(new T.BoxGeometry(13, 5, 3.6), bong('#d8322f', { roughness: 0.3, emissive: '#a01512', emissiveIntensity: 0.45 }), DAI, (i, o) => { const a = (i + 0.5) / DAI * TAU; o.position.set(Math.cos(a) * 121.5, -0.4, Math.sin(a) * 121.5); o.rotation.y = -a; }); cat.add(dai);

  // ---- Sợi lông hút được chọn ----
  const lh = nhom([0, 0, 0], 1, 40, 5200), dgH = new T.CatmullRomCurve3([V(XH + 5, YH, 0), V(XH + 200, YH - 2, 5), V(XH + 460, YH, 0), V(XH + 700, YH + 4, -6), V(XH + DH, YH - 3, 0)]), RH = 8.2, mVoH = mang('#ffe9b8', { nen: 0.16, vien: 0.95, mu: 1.7, roughness: 0.1 });
  const voH = khoi(ong(dgH, RH, RH, 160, 26), mVoH, 0, 0, 0, false), dauH = khoi(new T.SphereGeometry(RH, 26, 18), mVoH, ...dgH.getPointAt(1).toArray(), false); voH.renderOrder = dauH.renderOrder = 6; lh.add(voH, dauH);
  const dgK = new T.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => dgH.getPointAt(i / 11 * 0.955).add(V(0, 0.6, -0.8)))), kbH = khoi(ong(dgK, u => 5.4 * Math.min(1, Math.sqrt(Math.min(u, 1 - u) * 60)), 0, 160, 18), mang('#5bb8ef', { nen: 0.5, vien: 0.9, roughness: 0.05, emissive: '#2a7ab8', emissiveIntensity: 0.25 }), 0, 0, 0, false); kbH.renderOrder = 4; lh.add(kbH);
  const nhanH = khoi(new T.SphereGeometry(1, 30, 22), bong('#b0578f', { roughness: 0.3, emissive: '#6d2a58', emissiveIntensity: 0.25 }), ...dgH.getPointAt(0.545).add(V(0, -2, 5)).toArray()); nhanH.scale.set(6.4, 2.9, 2.4); lh.add(nhanH);
  const NT = 420, hatT = Array.from({ length: NT }, () => [r(), r() * TAU, 6.2 + r() * 1.2, r()]), kT = ban(new T.SphereGeometry(1, 8, 6), new T.MeshStandardMaterial({ color: '#e6b765', roughness: 0.5 }), NT, () => {}, false); lh.add(kT);

  // ---- Nước và chất khoáng: từ đất, qua vách lông hút, qua từng tế bào, vào ống giữa rồi lên ----
  const dong = nhom([0, 0, 0], 1, 40, 5200), quaO = [V(XH, -5, 0), V(296, -8, 0), V(250, -8, 0), V(204, -8, 0), V(160, -8, 0), V(121.5, -5, 0), V(99, -4, 0), V(80, -3, 0), V(62, -4, 0)];
  const duong = Array.from({ length: 26 }, (_, i) => { const f = 0.12 + r() * 0.85, p = dgH.getPointAt(f), a = r() * TAU, n = V(0, Math.sin(a), Math.cos(a) * 0.8), ra = [V(62, 0, 0), V(37, 0, 0), V(0, 0, 0)][i % 3]; const d = [p.clone().addScaledVector(n, 46 + r() * 50).add(V(r() * 30, 0, -20)), p.clone().addScaledVector(n, 14), p.clone()]; if (f > 0.4) d.push(dgH.getPointAt(f * 0.5)); d.push(dgH.getPointAt(0.03)); quaO.slice(0, 8).forEach(x => d.push(x.clone().add(V(0, (r() - 0.5) * 5, (r() - 0.5) * 7)))); d.push(ra.clone().setY(-14)); d.push(ra.clone().setY(30), ra.clone().setY(120), ra.clone().setY(260)); return new T.CatmullRomCurve3(d, false, 'centripetal'); });
  const duong2 = Array.from({ length: 26 }, (_, i) => { const t = [[0, 0, 21], ...[0, 1, 2, 3].flatMap(k => [[Math.cos(k * TAU / 4) * 37, Math.sin(k * TAU / 4) * 37, 15], [Math.cos(k * TAU / 4) * 62, Math.sin(k * TAU / 4) * 62, 10.5]])][i % 9], a = r() * TAU, R = r() * t[2] * 0.6, x = t[0] + Math.cos(a) * R, z = t[1] + Math.sin(a) * R; return [x, z, r()]; });
  const N1 = mayTinh ? 520 : 340, h1 = Array.from({ length: N1 }, (_, i) => [duong[i % 26], r(), 0.8 + r() * 0.4, i % 9 === 0]), hGiot = new T.SphereGeometry(1, 12, 9), mGiot = bong('#ffffff', { roughness: 0.1, emissive: '#2c8fe0', emissiveIntensity: 0.35 }), k1 = ban(hGiot, mGiot, N1, () => {}, false); dong.add(k1); k1.datLai(i => new T.Color(h1[i][3] ? '#ffcf3a' : '#4fb4ff'));
  const N2 = 190, h2_ = Array.from({ length: N2 }, (_, i) => [duong2[i % 26], r(), 0.8 + r() * 0.4]), k2 = ban(hGiot, mGiot, N2, () => {}, false); dong.add(k2); k2.datLai(i => new T.Color(i % 11 ? '#4fb4ff' : '#ffcf3a'));

  // Thành ống hiện mờ ở đoạn cuối, để thấy đường nước đi lên
  const mLen = mang('#7cc6f2', { nen: 0.07, vien: 0.6, side: T.DoubleSide, roughness: 0.05 }), lenO = ban(new T.CylinderGeometry(1, 1, 1, 34, 1, true).translate(0, 0.5, 0), mLen, ds2.length, (i, o) => { const t = ds2[i]; o.position.set(t.x, 0, t.z); o.scale.set(t.s * 0.94, 240, t.s * 0.94); }, false); lenO.renderOrder = 8; dong.add(lenO);

  let c = cho(0), uu = 0; const tai = (x, y, z = 0) => () => V((x - c.tam[0]) * c.k, (y - c.tam[1]) * c.k, (z - c.tam[2]) * c.k), D = (vt, a, b, k) => ({ o: vt, nhin: [0, 0, 0], r: 5, an: () => uu < a || uu > b || !!k?.() });
  return {
    goc: { nhin: [0, 0, 0], huong: DI[0][3], r: 5 }, gioiHan: Math.PI * 0.8, dungYen: true, khongDom: true, phongTheo: 'phong', tenDau: 'Cả cây con',
    diem: {
      'cay-con': D(tai(-35000, 180000, 0), -1, 0.05), 're-cai': D(tai(-36000, 40000, 3000), -1, 0.13), 're-con': D(tai(-9000, 32000, 1000), 0.07, 0.15), 'long-hut': D(() => tai(uu < 0.4 ? 700 : 640, uu < 0.4 ? -2200 : YH + 9, 0)(), 0.24, 0.31),
      chop: D(tai(60, -9430, 20), 0.3, 0.385), 'vung-chia': D(tai(-60, -8850, 10), 0.33, 0.385), 'vung-dai': D(tai(120, -7300, 10), 0.33, 0.375), 'giot-dat': D(tai(1080, -60, 20), 0.5, 0.575), 'trong-long': D(tai(790, YH + 3, 4), 0.595, 0.64),
      'nhu-mo': D(tai(-227, 2, 60), 0.68, 0.745), 'dai-chan': D(tai(118, 3, 13.5), 0.77, 0.845), 'mach-go': D(tai(0, 2, 0), 0.7, 0.93, () => uu > 0.735 && uu < 0.85), 'len-than': D(tai(37, 74, 0), 0.94, 1),
    },
    huongTheo: () => c.huong, thuoc: () => ({ that: 1 / c.k, lan: DI[0][1] / c.W }),
    tin: mt => ['cay', 'bo-re', 'soi', 'long', 'dau', 'cat', 'dat', 'trong', 'lop', 'gac', 'giua', 'len'][[0.045, 0.14, 0.235, 0.31, 0.4, 0.49, 0.585, 0.655, 0.75, 0.84, 0.94, 2].findIndex(x => mt.phong < x)],
    capNhat(t, dt, s) {
      const u = kep(s.phong); uu = u; c = cho(u); const W = c.W;
      for (const x of tang) { x.n.visible = W >= x.tu && W <= x.den; x.n.scale.setScalar(c.k * x.dv); x.n.position.set((x.goc[0] - c.tam[0]) * c.k, (x.goc[1] - c.tam[1]) * c.k, (x.goc[2] - c.tam[2]) * c.k); }
      uK.value = c.k * 1000; uDay.value = Math.max(8 * c.k, 0.008); uXe.value = u < 0.28 ? 1e6 : (1 - buoc(0.28, 0.335, u)) * 360; ho.forEach(k => { k.visible = u > 0.28 && u < 0.44; }); const cn = buoc(0.385, 0.43, u); uCat.value = u < 0.385 ? 1e6 : (1 - cn) * 6000 - 3; cat.visible &&= cn > 0.98; lh.visible &&= cn > 0.5; dong.visible &&= cn > 0.98; reTren.visible &&= u < 0.4; cay.visible &&= u < 0.3; xa.visible &&= u < 0.5; datG.visible &&= u < 0.7; than.visible &&= u < 0.995;
      longK.forEach(k => { k.visible = u < 0.575 || u > 0.665; }); mLen.opacity = buoc(0.9, 0.98, u); lenO.visible = u > 0.9;
      if (dong.visible) { const co = Math.min(3.2, Math.max(1.35, W * 0.0045)); k1.datLai((i, o) => { const [d, f, z] = h1[i], p = (f + t * 0.016 * z) % 1; d.getPoint(p, o.position); o.scale.setScalar(co * z * Math.min(1, p * 25, (1 - p) * 12) * (o.position.x > XH + 20 && u > 0.76 ? 0.01 : 1)); }); k2.datLai((i, o) => { const [d, f, z] = h2_[i], p = (f + t * 0.07 * z) % 1; o.position.set(d[0], -60 + p * 300, d[1]); o.scale.setScalar(co * 1.15 * z * Math.min(1, p * 10, (1 - p) * 6) * buoc(0.7, 0.78, u) + 1e-5); o.scale.y *= 1.3; }); }
      if (lh.visible) kT.datLai((i, o) => { const [f, a, R, z] = hatT[i], x = (f + t * 0.004 * (i % 2 ? 1 : -1) + 1) % 1; dgH.getPointAt(x, o.position); const b = a + t * 0.1; o.position.y += Math.sin(b) * R; o.position.z += Math.cos(b) * R; o.scale.setScalar(0.35 + z * 0.5); });
      let i = MAU_NEN.findIndex(m => m[0] >= u); if (i < 1) i = 1; const [u0, m0] = MAU_NEN[i - 1], [u1, m1] = MAU_NEN[i]; nen.material.color.lerpColors(m0, m1, kep((u - u0) / (u1 - u0)));
      const tr = buoc(0.12, 0.3, u), ng = buoc(0.4, 0.5, u); nang.position.set(tron(6, 5, ng), tron(9, 11, ng), tron(9, 7, ng)); nang.intensity = tron(2.8, 2.2, tr); vien.position.set(-7, 5, tron(-6, 3, tr)); vien.intensity = tron(0.8, 0.7, tr); troi.intensity = tron(0.85, 1.1, tr);
    },
  };
}
