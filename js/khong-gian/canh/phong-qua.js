// Phóng liền mạch từ quả cà chua trên cành, bổ đôi, tới một hạt trong khoang quả, mở hạt gặp cây con đang ngủ, vào một tế bào của lá mầm.
// Hệ tọa độ thật: 1 đơn vị = 1 micrômét, gốc ở giữa hạt được chọn. Quả bổ ở mặt z = 0, hạt cũng mở ở z = 0.
import { T, V, vl, bong, mang, ong, khoi, ban, phien, vanLa, vanVe, tron, buoc, kep, TAU } from '../do-nghe.js';

const QX = -16.5, QY = 1.5, RQ = 33, OM = [0, -0.62, 0]; // tâm quả (mm), bán kính; chỗ tế bào được chọn trên phôi (mm)
const canhQ = a => RQ * (1 - 0.1 * Math.abs(Math.sin(a)) ** 2 - 0.13 * Math.max(0, Math.sin(a)) ** 14 - 0.04 * Math.max(0, -Math.sin(a)) ** 20);
const DI = [
  [0, 185000, [-17000, 4000, 0], [0.34, 0.3, 1]], [0.11, 104000, [-17000, 1500, 0], [0.28, 0.26, 1]], [0.23, 78000, [-16500, 1000, 0], [0.14, 0.16, 1]], [0.34, 27000, [-1500, 500, 0], [0.12, 0.2, 1]],
  [0.45, 6400, [0, 0, 0], [0.16, 0.24, 1]], [0.57, 4300, [0, 0, 0], [0.12, 0.22, 1]], [0.69, 1500, [320, 60, 0], [0.12, 0.3, 1]], [0.8, 620, [OM[0] * 1000, OM[1] * 1000, 120], [0.12, 0.3, 1]], [1, 74, [OM[0] * 1000, OM[1] * 1000, 130], [0.16, 0.34, 1]],
];
function cho(u) {
  let i = DI.findIndex(d => d[0] >= u - 1e-9); if (i < 1) i = 1; const a = DI[i - 1], b = DI[i], x = kep((u - a[0]) / (b[0] - a[0]));
  const W = Math.exp(tron(Math.log(a[1]), Math.log(b[1]), x)), n = buoc(0, 1, x), f = a[1] / b[1] > 1.6 ? (a[1] - W) / (a[1] - b[1]) : n;
  return { W, k: 10 / W, tam: a[2].map((v, j) => tron(v, b[2][j], f)), huong: V(...a[3]).normalize().lerp(V(...b[3]).normalize(), n).normalize() };
}
const NHIEU = `
vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i).x,h2(i+vec2(1,0)).x,f.x),mix(h2(i+vec2(0,1)).x,h2(i+vec2(1,1)).x,f.x),f.y); }
float fb(vec2 p){ return nh(p)*.5+nh(p*2.03+7.)*.27+nh(p*4.1+3.)*.15+nh(p*8.3)*.08; }
vec3 oO(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,s=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)),h=h2(i+g); vec2 d=g+.15+h*.7-f; float e=dot(d,d); if(e<a){b=a;a=e;s=h.x;}else if(e<b)b=e; } a=sqrt(a); b=sqrt(b); return vec3((b-a)*.5,s,a); }
float mo_(vec2 q){ return 1.-smoothstep(.2,.8,max(length(dFdx(q)),length(dFdy(q)))); }`;
const GO = `{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), R1=cross(sy,normal), R2=cross(normal,sx); float det=dot(sx,R1); vec2 dh=vec2(dFdx(hv),dFdy(hv))*uK*AMP; normal=normalize(abs(det)*normal-sign(det)*(dh.x*R1+dh.y*R2)); }`;

export default function ({ canh, nang, troi, vien, ngau, bongRong, mayTinh }) {
  bongRong(9); const r = ngau(83), g = new T.Group(); canh.add(g); const uZ = { value: 1e6 }, uMo = { value: 1e6 }, uK = { value: 1 }, uDay = { value: 0.01 }, uKh = { value: 0 };
  const tang = [], nhom = (goc, dv, tu, den) => { const n = new T.Group(); g.add(n); tang.push({ n, goc, dv, tu, den }); return n; };
  const chen = (m, ten, than, amp = 0) => { m.onBeforeCompile = s => { Object.assign(s.uniforms, { uK, uZ, uMo, uKh }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP; uniform float uK,uZ,uMo,uKh;${NHIEU}`).replace('#include <map_fragment>', `#include <map_fragment>\n${than}`); if (amp) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${GO.replace('AMP', amp.toFixed(5))}`); }; m.customProgramCacheKey = () => ten; return m; };

  // ---- Vườn nhòe ----
  const nenVan = vanVe(1024, 512, (c, w, h) => { const n = c.createLinearGradient(0, 0, 0, h); [[0, '#e9f4d4'], [0.4, '#a9cf8a'], [0.65, '#5f9455'], [1, '#2a4f33']].forEach(x => n.addColorStop(...x)); c.fillStyle = n; c.fillRect(0, 0, w, h);
    const q = ngau(9); for (let i = 0; i < 160; i++) { const y = q() * h, R = 14 + q() * 56, x = q() * w; for (const dx of [-w, 0, w]) { const v = c.createRadialGradient(x + dx, y, R * 0.2, x + dx, y, R), m = i % 11 === 0 ? '225,96,66' : y < h * 0.45 ? ['255,250,215', '212,238,165'][i % 2] : ['116,172,84', '46,92,50'][i % 2]; v.addColorStop(0, `rgba(${m},.34)`); v.addColorStop(0.82, `rgba(${m},.26)`); v.addColorStop(1, `rgba(${m},0)`); c.fillStyle = v; c.fillRect(x + dx - R, y - R, R * 2, R * 2); } } });
  const nen = new T.Mesh(new T.SphereGeometry(140, 40, 24), new T.MeshBasicMaterial({ map: nenVan, side: T.BackSide, depthTest: false, depthWrite: false })); nen.renderOrder = -10; nen.frustumCulled = false; canh.add(nen);
  const MAU_NEN = [[0, '#ffffff'], [0.25, '#d9d2b0'], [0.45, '#c08a5c'], [0.7, '#a89064'], [1, '#9a8a5c']].map(([u, m]) => [u, new T.Color(m)]);

  // ---- Quả, cuống, lá, đơn vị milimét, tâm quả là gốc ----
  const qua = nhom([QX * 1000, QY * 1000, 0], 1000, 5000, 1e9), cay = nhom([QX * 1000, QY * 1000, 0], 1000, 30000, 1e9), hQua = new T.SphereGeometry(1, 120, 90);
  { const p = hQua.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = Math.hypot(x, z), a = Math.atan2(y, n), R = canhQ(a), t = Math.atan2(z, x), mui = 1 + 0.018 * Math.cos(t * 5) * Math.abs(Math.sin(a)) ** 1.5 * (Math.abs(z) > 1e-6 ? Math.min(1, Math.abs(z) * 6) : 0); p.setXYZ(i, x * R * mui, y * R, z * R * mui); } hQua.computeVertexNormals(); }
  const mQua = (ten, mau, dam) => chen(bong('#ffffff', { side: T.DoubleSide, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08 }), ten, `if(vP.z>uZ*.001) discard; float cao=vP.y/${RQ}.; float hv=fb(vP.xy*3.+vP.z*2.); vec3 mq=mix(vec3(${mau}),vec3(${dam}),smoothstep(.45,.95,cao+(fb(vP.xz*.2)-.5)*.3)); mq*=.95+.1*fb(vP.xy*.4+vP.z*.3); mq+=vec3(.10,.07,.03)*(1.-smoothstep(.0,.12,oO(vP.xy*1.1+vP.zx*.9).z))*.8; diffuseColor.rgb=mq;`, 0.003);
  const vo = khoi(hQua, mQua('quaDo', '.72,.035,.012', '.74,.12,.02')); qua.add(vo);
  const mXanh = bong('#5c9440', { roughness: 0.55, side: T.DoubleSide }), dai = (n, y0) => { for (let i = 0; i < 6; i++) { const k = new T.Group(), m = khoi(phien(25, 8, { dang: u => Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.14)) ** 0.8, cong: -0.9 - (i % 2) * 0.35, gap: 0.2, nu: 22, nv: 6 }), mXanh); m.rotation.x = 1.12; k.rotation.y = i / 6 * TAU + 0.25; k.add(m); k.position.y = y0 + 2.2; n.add(k); } n.add(khoi(ong([V(0, y0 - 4, 0), V(1, y0 + 9, 0), V(6, y0 + 17, -5), V(16, y0 + 24, -14), V(20, y0 + 36, -20)], 2, 2.4, 40, 14), mXanh), khoi(new T.SphereGeometry(3.1, 20, 14), mXanh, 3.4, y0 + 14, -2)); };
  const cuong = new T.Group(); dai(cuong, 25.4); cay.add(cuong);
  for (const [x, y, z, s, m] of [[58, 14, -46, 0.86, mQua('quaCam', '.80,.22,.02', '.58,.36,.05')], [-62, -4, -58, 0.78, mQua('quaXanh', '.30,.46,.10', '.16,.32,.07')]]) { const n = new T.Group(); n.add(khoi(hQua, m)); dai(n, 25.4); n.position.set(x, y, z); n.scale.setScalar(s); cay.add(n); }
  cay.add(khoi(ong([V(-120, 58, -40), V(-50, 66, -34), V(20, 60, -24), V(90, 74, -44), V(150, 70, -60)], 3.4, 3, 60, 14), mXanh)); { const mLa = new T.MeshPhysicalMaterial({ map: vanLa('#24602c', '#4a8f3e', '#a9d07c'), side: T.DoubleSide, roughness: 0.5, clearcoat: 0.2 }), hL = phien(54, 34, { dang: u => Math.sin(Math.PI * u ** 0.62) * (1 + 0.16 * Math.abs(Math.sin(u * 19))), cong: 0.8, gap: 0.2, nu: 60, nv: 8 }); for (let i = 0; i < 15; i++) { const k = khoi(hL, mLa, -110 + i * 17 + r() * 8, 60 + r() * 8, -38 - r() * 26); k.rotation.set(1.3 + r() * 1.2, r() * TAU, 0, 'YXZ'); k.scale.setScalar(0.8 + r() * 0.6); cay.add(k); } }

  // Mặt bổ: vỏ, thịt quả, khoang chứa hạt, lõi
  const matCat = (() => { const s = new T.Shape(); for (let i = 0; i <= 160; i++) { const a = i / 160 * TAU, R = canhQ(a) - 0.05; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * R, Math.sin(a) * R); } return khoi(new T.ShapeGeometry(s, 1), chen(bong('#ffffff', { side: T.DoubleSide, roughness: 0.25, clearcoat: 0.9, clearcoatRoughness: 0.15 }), 'quaCat', `
vec2 p=vP.xy; float si=normalize(p+1e-5).y, ed=${RQ}.*(1.-.1*si*si-.13*pow(max(0.,si),14.)-.04*pow(max(0.,-si),20.)), w=ed-length(p), sau=w+(fb(p*.35)-.5)*1.6;
float lx=abs(p.x), loiR=5.2+2.2*sin(p.y*.19+1.2)+(fb(p*.3+4.)-.5)*2.4; float k1=min(sau-6.2,(lx-loiR)*.9); float khoang=smoothstep(-.25,.35,k1);
vec2 c1=p*3.2, c2=p*vec2(5.5,3.4); vec3 o1=oO(c1), o2=oO(c2); float m1=mo_(c1); vec3 thit=mix(vec3(.86,.16,.07),vec3(.95,.42,.26),fb(p*.5)*.8); thit=mix(thit,thit*(.84+.3*o1.y)*mix(.86,1.08,smoothstep(.0,.2,o1.x)),m1);
vec3 loi=mix(vec3(.97,.74,.55),vec3(.93,.40,.25),smoothstep(1.,6.,lx+abs(p.y)*.05)); loi=mix(loi,loi*(.86+.26*o2.y),mo_(c2)); vec3 mt=mix(thit,loi,1.-smoothstep(4.,9.,lx)*1.); mt=mix(mt,thit,1.-smoothstep(4.5,7.5,sau));
float soi=abs(sau-3.4+(fb(p*.5+9.)-.5)*1.2); mt=mix(mt,vec3(.98,.78,.52),(1.-smoothstep(.1,.34,soi))*.55*step(.35,fract(atan(p.y,p.x)*4.))); 
vec3 gel=mix(vec3(.95,.72,.22),vec3(.95,.42,.14),fb(p*.28)); gel=mix(gel,vec3(.70,.66,.18),smoothstep(.55,.8,fb(p*.22+8.))*.7); mt=mix(mt,gel,khoang); mt=mix(mt,vec3(.70,.10,.04),(1.-smoothstep(.0,.5,abs(k1)))*.55); mt=mix(mt,vec3(.62,.03,.01),1.-smoothstep(.18,.5,w));
float hv=(1.-khoang)*1.1+fb(p*1.2)*.35*khoang+smoothstep(0.,.2,o1.x)*.10*m1*(1.-khoang); diffuseColor.rgb=pow(mt,vec3(1.2));`, 0.35)); })(); qua.add(matCat);
  // Hạt nằm trong khoang, mỗi hạt có lớp nhầy
  const hatDs = []; for (let i = 0; i < 6000 && hatDs.length < 30; i++) { const b = r() < 0.5 ? -1 : 1, x = b * (9 + r() * 14.5), y = (r() - 0.5) * 42, a = Math.atan2(y, x); if (canhQ(a) - Math.hypot(x, y) < 9 || Math.hypot(x + QX, y + QY) < 5.6 || hatDs.some(h => Math.hypot(h[0] - x, h[1] - y) < 4.7)) continue; hatDs.push([x, y, r() * TAU, 0.85 + r() * 0.3]); }
  const mHat = bong('#e2c07c', { roughness: 0.6 }), mNhay = mang('#e3d65c', { nen: 0.24, vien: 0.8, mu: 1.5, roughness: 0.04, metalness: 0 }); qua.add(ban(new T.SphereGeometry(1, 26, 18), mHat, hatDs.length, (i, o) => { const [x, y, a, s] = hatDs[i]; o.position.set(x, y, 0.1); o.rotation.set(0.2 * Math.sin(i), 0.3 * Math.cos(i * 2), a); o.scale.set(1.75 * s, 1.35 * s, 0.5 * s); return new T.Color().setHSL(0.11, 0.5, 0.62 + r() * 0.12); }), ban(new T.SphereGeometry(1, 26, 18), mNhay, hatDs.length, (i, o) => { const [x, y, a, s] = hatDs[i]; o.position.set(x, y, 0.15); o.rotation.z = a; o.scale.set(2.45 * s, 2.0 * s, 0.95 * s); }, false));

  // ---- Hạt được chọn, đơn vị milimét ----
  const hat = nhom([0, 0, 0], 1000, 200, 60000), HX = 1.75, HY = 1.4, HZ = 0.46;
  hat.add(khoi(new T.SphereGeometry(1, 90, 60).scale(HX, HY, HZ), chen(bong('#ffffff', { roughness: 0.6, clearcoat: 0.3, side: T.DoubleSide }), 'hatVo', `if(vP.z>uMo) discard; vec3 ov=oO(vP.xy*9.); float hv=fb(vP.xy*7.)*.7+smoothstep(0.,.25,ov.x)*.4*mo_(vP.xy*9.); diffuseColor.rgb=pow(mix(vec3(.70,.50,.26),vec3(.95,.82,.54),hv),vec3(1.5));`, 0.03)));
  const nhay = khoi(new T.SphereGeometry(1, 60, 40).scale(HX * 1.42, HY * 1.48, HZ * 2.1), mang('#dfe06a', { nen: 0.2, vien: 0.85, mu: 1.4, roughness: 0.02 }), 0, 0, 0.05, false); nhay.renderOrder = 6; hat.add(nhay);
  // Lông tơ của vỏ hạt
  const mLong = new T.MeshStandardMaterial({ color: '#fff3cf', roughness: 0.5, emissive: '#c9ae74', emissiveIntensity: 0.25 }); mLong.onBeforeCompile = s => { s.uniforms.uDay = uDay; s.uniforms.uMo = uMo; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uDay,uMo;').replace('#include <project_vertex>', 'if(instanceMatrix[3].z>uMo) transformed*=0.;\n#include <project_vertex>\nif(instanceMatrix[3].z<=uMo){ mvPosition.xyz+=normalize(transformedNormal)*uDay; gl_Position=projectionMatrix*mvPosition; }'); };
  hat.add(ban(ong([V(0, 0, 0), V(0.1, 0.4, 0), V(0.05, 0.75, 0.08), V(0.25, 1, 0)], 0.0004, 0.0004, 9, 5), mLong, mayTinh ? 1500 : 900, (i, o) => { const a = r() * TAU, b = (r() - 0.5) * Math.PI * (i % 3 ? 0.5 : 1), n = V(Math.cos(a) * Math.cos(b) / HX, Math.sin(a) * Math.cos(b) / HY, Math.sin(b) / HZ).normalize(); o.position.set(Math.cos(a) * Math.cos(b) * HX, Math.sin(a) * Math.cos(b) * HY, Math.sin(b) * HZ); o.quaternion.setFromUnitVectors(V(0, 1, 0), n); o.rotateY(r() * 6); o.scale.setScalar(0.16 + r() * 0.16); }, false));
  // Mặt mở của hạt: vỏ hạt và nội nhũ
  hat.add(khoi(new T.CircleGeometry(1, 100).scale(HX - 0.004, HY - 0.004, 1), chen(bong('#ffffff', { roughness: 0.5, clearcoat: 0.2, emissive: '#b08a4a', emissiveIntensity: 0.28 }), 'hatCat', `vec2 e=vP.xy/vec2(${HX},${HY}); float rr=length(e), vh=(1.-rr)*1.5; vec2 cn=vP.xy*21.; vec3 on=oO(cn); float mn=mo_(cn); vec3 nn=vec3(1.,.95,.80); nn=mix(nn,nn*(.84+.22*on.y)*mix(.80,1.06,smoothstep(0.,.2,on.x)),mn); vec2 cs=vP.xy*110.; vec3 os=oO(cs); nn*=mix(1.,.9+.14*os.y,mo_(cs));
float hv=smoothstep(0.,.2,on.x)*.5*mn; vec3 mv=mix(vec3(.52,.33,.15),vec3(.80,.58,.30),smoothstep(.02,.08,vh)); nn=mix(mv,nn,smoothstep(.085,.115,vh+(fb(vP.xy*9.)-.5)*.02)); diffuseColor.rgb=pow(nn,vec3(1.5));`, 0.02), 0, 0, 0));
  // Phôi cuộn tròn: rễ mầm, thân mầm, hai lá mầm, chồi mầm
  const vPhoi = (ten, khoet) => chen(bong('#ffffff', { roughness: 0.38, emissive: '#6d6a20', emissiveIntensity: 0.12 }), ten, `${khoet ? '' : '//'}if(uKh>0.&&vP.y<-.40&&vP.z>mix(.2,.130,uKh)+smoothstep(.13,.225,length(vP.xy-vec2(${OM[0]}.,${OM[1]})))*.08) discard;
vec2 cp=vec2(vP.x+vP.z*.4,vP.y+vP.z*.6)*26.; vec3 op=oO(cp); float mp=mo_(cp), hv=smoothstep(0.,.25,op.x)*mp; diffuseColor.rgb=pow(mix(vec3(.93,.90,.58),vec3(.80,.86,.45),smoothstep(-.9,.3,-vP.y)*.5)*mix(1.,.86+.12*op.y+.1*hv,mp),vec3(1.35));`, 0.006), mPhoi = vPhoi('phoi', true), mTruc = vPhoi('phoiTruc', false);
  const xoan = (a, k) => V(Math.cos(a) * 1.18 * k * (1 + 0.02 * Math.cos(a)), Math.sin(a) * 0.9 * k, 0.06), dgPhoi = new T.CatmullRomCurve3(Array.from({ length: 26 }, (_, i) => { const f = i / 25; return xoan(2.7 - f * 5.2, tron(1.08, 0.98, f)); })), RP = 0.185;
  hat.add(khoi(ong(dgPhoi, u => RP * Math.min(1, 0.34 + Math.sqrt(u * 9)) * (1 + 0.05 * u), 0, 130, 26), mTruc)); { const d = khoi(new T.SphereGeometry(RP * 0.36, 20, 14), mPhoi); d.position.copy(dgPhoi.getPointAt(0)); hat.add(d); }
  const goc = dgPhoi.getPointAt(1), laM = b => new T.CatmullRomCurve3(b > 0 ? [goc, V(-0.72, -0.6, 0.12), V(-0.4, -0.68, 0.1), V(OM[0], OM[1] - 0.02, 0.06), V(0.42, -0.5, 0.07), V(0.7, -0.14, 0.08), V(0.6, 0.24, 0.08), V(0.3, 0.42, 0.07)] : [goc, V(-0.72, -0.36, 0.12), V(-0.42, -0.31, 0.12), V(0, -0.22, 0.08), V(0.24, -0.04, 0.08), V(0.18, 0.18, 0.08), V(-0.1, 0.24, 0.07)]);
  for (const b of [1, -1]) { const c = laM(b), k = khoi(ong(c, u => (b > 0 ? 0.135 : 0.12) * Math.sqrt(Math.min(1, (1 - u) * 9 + 0.03)) * (1 - 0.1 * u), 0, 110, 22), mPhoi); hat.add(k); }
  { const d = khoi(new T.SphereGeometry(RP * 1.05, 28, 20), mTruc); d.position.copy(goc); hat.add(d); }
  const choi = khoi(new T.SphereGeometry(0.062, 26, 18).scale(1.3, 0.8, 1), bong('#a8cc55', { roughness: 0.35, emissive: '#5c7a1c', emissiveIntensity: 0.25 }), -0.7, -0.485, 0.17); hat.add(choi);

  // ---- Mảng tế bào của lá mầm, đơn vị micrômét, gốc ở mặt trước lá mầm ----
  const PZ = 154, te = nhom([OM[0] * 1000, OM[1] * 1000, PZ - 24], 1, 0, 900), ds = [{ x: 0, y: 0, s: 21 }]; for (let i = 0; i < 16000 && ds.length < 420; i++) { const a = r() * TAU, R = Math.sqrt(r()) * 215, x = Math.cos(a) * R, y = Math.sin(a) * R * 0.5, s = i < 3000 ? 14 + r() * 3 : i < 8000 ? 8 + r() * 3 : 4.5 + r() * 2; if (ds.every(d => Math.hypot(d.x - x, d.y - y) > (d.s + s) * 0.97)) ds.push({ x, y, s }); }
  const cat3 = [[0, -1.3], [0.62, -1.24], [0.86, -0.95], [0.89, -0.09], [0.92, 0], [0.97, 0], [1, -0.07], [1, -1.8]].map(q => new T.Vector2(...q)); te.add(khoi(new T.CircleGeometry(1, 60).scale(225, 122, 1), vl('#bdb46a', { roughness: 0.8 }), 0, 0, -11), ban(new T.LatheGeometry(cat3, 40).rotateX(Math.PI / 2), bong('#ffffff', { side: T.DoubleSide, roughness: 0.35 }), ds.length, (i, o) => { const d = ds[i]; o.position.set(d.x, d.y, 0); o.scale.setScalar(d.s); return new T.Color().setHSL(0.16 + r() * 0.03, 0.6, 0.64 + r() * 0.08); }));
  // Trong tế bào: nhân, túi dự trữ to, giọt dầu nhỏ
  const trong = []; for (const [k, d] of ds.entries()) { const chinh = !k; const o = []; for (let i = 0; i < (chinh ? 5000 : 260) && o.length < (chinh ? 78 : 13); i++) { const s = (o.length < (chinh ? 16 : 5) ? 0.17 + r() * 0.07 : 0.055 + r() * 0.03) * d.s, a = r() * TAU, R = Math.sqrt(r()) * (d.s * 0.84 - s), p = V(Math.cos(a) * R, Math.sin(a) * R, -d.s * (0.42 + r() * 0.62)); if (chinh && p.distanceTo(V(-5, 4, -9)) < 7.4 + s) continue; if (o.some(q => q.p.distanceTo(p) < (q.s + s) * 0.96)) continue; o.push({ p, s, to: s > d.s * 0.12 }); } o.forEach(q => trong.push({ p: q.p.add(V(d.x, d.y, 0)), s: q.s, to: q.to })); }
  te.add(ban(new T.SphereGeometry(1, 20, 14), bong('#ffffff', { roughness: 0.25 }), trong.length, (i, o) => { const q = trong[i]; o.position.copy(q.p); o.scale.setScalar(q.s); return new T.Color(q.to ? '#e9b98a' : '#ffd23f'); }));
  const nhan = khoi(new T.SphereGeometry(6.6, 34, 24), mang('#b25a9c', { nen: 0.62, vien: 0.95, roughness: 0.15 }), -5, 4, -9); nhan.renderOrder = 4; const nhanC = khoi(new T.SphereGeometry(2.3, 20, 14), bong('#7a2a6c'), -4, 4.6, -7.5); te.add(nhanC, nhan);

  let c = cho(0), uu = 0; const tai = (x, y, z = 0) => () => V((x - c.tam[0]) * c.k, (y - c.tam[1]) * c.k, (z - c.tam[2]) * c.k), D = (vt, a, b, k) => ({ o: vt, nhin: [0, 0, 0], r: 5, an: () => uu < a || uu > b || !!k?.() }), Q = (x, y, z = 0) => tai((QX + x) * 1000, (QY + y) * 1000, z * 1000), CT = [OM[0] * 1000, OM[1] * 1000, PZ - 24];
  return {
    goc: { nhin: [0, 0, 0], huong: DI[0][3], r: 5 }, gioiHan: Math.PI * 0.8, dungYen: true, khongDom: true, phongTheo: 'phong', tenDau: 'Quả trên cành',
    diem: {
      qua: D(Q(6, -4, 31), -1, 0.135), 'cuong-dai': D(Q(-8, 29, 12), -1, 0.14), 'thit-qua': D(Q(-24, -14), 0.2, 0.28), khoang: D(Q(-17, 5), 0.2, 0.28), loi: D(Q(0, -6), 0.2, 0.29),
      'lop-nhay': D(tai(-1900, 900, 600), 0.41, 0.49), 'vo-hat': D(tai(500, 300, 460), 0.4, 0.49), 'noi-nhu': D(tai(120, 640), 0.54, 0.61), 're-mam': D(() => { const p = dgPhoi.getPointAt(0.05); return tai(p.x * 1000, p.y * 1000, 240)(); }, 0.54, 0.62), 'choi-mam': D(tai(-700, -485, 235), 0.54, 0.645), 'la-mam': D(tai(690, -100, 210), 0.54, 0.735),
      'du-tru': D(tai(CT[0] + 9, CT[1] - 6, CT[2] - 8), 0.93, 1), nhan: D(tai(CT[0] - 5, CT[1] + 4, CT[2] - 3), 0.9, 1),
    },
    huongTheo: () => c.huong, thuoc: () => ({ that: 1 / c.k, lan: DI[0][1] / c.W }),
    tin: mt => ['canh', 'qua', 'bo', 'khoang', 'hat', 'mo', 'phoi', 'gan', 'te-bao'][[0.05, 0.14, 0.285, 0.39, 0.495, 0.63, 0.745, 0.88, 2].findIndex(x => mt.phong < x)],
    capNhat(t, dt, s) {
      const u = kep(s.phong); uu = u; c = cho(u); const W = c.W;
      for (const x of tang) { x.n.visible = W >= x.tu && W <= x.den; x.n.scale.setScalar(c.k * x.dv); x.n.position.set((x.goc[0] - c.tam[0]) * c.k, (x.goc[1] - c.tam[1]) * c.k, (x.goc[2] - c.tam[2]) * c.k); }
      uK.value = c.k * 1000; uZ.value = u < 0.13 ? 1e6 : (1 - buoc(0.13, 0.215, u)) * 34000; matCat.visible = u > 0.13; uMo.value = u < 0.49 ? 1e6 : (1 - buoc(0.49, 0.55, u)) * 0.5; uDay.value = Math.max(5 * c.k, 0.006); cay.visible &&= u < 0.32; nhay.visible = u < 0.52; nhay.material.opacity = 1 - buoc(0.485, 0.52, u); qua.children.forEach((k, i) => { if (i > 1) k.visible = u > 0.13; }); te.visible &&= u > 0.73; te.rotation.z = 0.24; uKh.value = buoc(0.73, 0.785, u);
      const dua = Math.sin(t * 0.9) * 0.012 * (1 - buoc(0.05, 0.12, u)); qua.rotation.z = cay.rotation.z = hat.rotation.z = dua;
      let i = MAU_NEN.findIndex(m => m[0] >= u); if (i < 1) i = 1; const [u0, m0] = MAU_NEN[i - 1], [u1, m1] = MAU_NEN[i]; nen.material.color.lerpColors(m0, m1, kep((u - u0) / (u1 - u0)));
      const tr = buoc(0.13, 0.3, u); nang.position.set(tron(7, 5, tr), tron(9, 7, tr), tron(8, 10, tr)); nang.intensity = tron(2.8, 2.1, tr); vien.position.set(-7, 5, tron(-7, 3, tr)); vien.intensity = tron(1, 0.6, tr); troi.intensity = tron(0.85, 1.05, tr);
    },
  };
}
