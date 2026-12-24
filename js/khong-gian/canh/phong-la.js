// Phóng liền mạch từ cả chiếc lá vào tới chất diệp lục. Mọi thứ đặt đúng chỗ, đúng cỡ trong cùng một hệ tọa độ thật
// (gốc là điểm P trên mặt lá, 1 đơn vị = 1 micrômét, y hướng lên), khi phóng chỉ đổi tỉ lệ chứ không đổi cảnh.
// Mặt lá do một hàm trong shader vẽ ra ở độ nét nào cũng được, nên các mảnh nét dần khớp nhau mà không lộ mép.
import { T, V, vl, bong, mang, hopTron, ong, khoi, ban, vanVe, lamDom, quang, tron, buoc, kep, TAU } from '../do-nghe.js';

// ---- Hành trình: u trên thanh kéo, khung hình cao bao nhiêu micrômét, nhìn vào đâu, từ hướng nào ----
const DI = [
  [0, 112000, [5000, 0, -5000], [0.3, 1, 0.8]], [0.1, 34000, [0, 0, 0], [0.22, 0.95, 0.8]], [0.2, 5600, [0, 0, 0], [0.16, 1, 0.75]], [0.3, 900, [0, 0, 0], [0.1, 1, 0.55]],
  [0.4, 300, [12, 0, -40], [0.04, 1, 0.4]], [0.5, 240, [0, -98, 0], [0.24, 0.34, 1]], [0.6, 130, [0, -62, 0], [0.2, 0.2, 1]], [0.69, 84, [0, -54, 0], [0.14, 0.14, 1]],
  [0.79, 5, [0, -85.5, 0], [0.16, 0.26, 1]], [0.89, 1.5, [0.25, -85.5, -0.42], [0.18, 0.32, 1]], [1, 0.24, [0.25, -85.4, -0.36], [0.2, 0.5, 1]],
];
function cho(u) {
  let i = DI.findIndex(d => d[0] >= u - 1e-9); if (i < 1) i = 1; const a = DI[i - 1], b = DI[i], x = kep((u - a[0]) / (b[0] - a[0]));
  const W = Math.exp(tron(Math.log(a[1]), Math.log(b[1]), x)), f = a[1] / b[1] > 1.6 ? (a[1] - W) / (a[1] - b[1]) : buoc(0, 1, x), n = buoc(0, 1, x); // phóng sâu thì giữ điểm đích đứng yên trên màn
  return { W, k: 10 / W, tam: a[2].map((v, j) => tron(v, b[2][j], f)), huong: V(...a[3]).normalize().lerp(V(...b[3]).normalize(), n).normalize() };
}

// ---- Mặt lá trong shader, tọa độ milimét quanh P ----
const XOAY = 0.42, P0 = [46, 9.4], DAI = 100, cosX = Math.cos(XOAY), sinX = Math.sin(XOAY);
const veL = (x, z) => [cosX * x + sinX * z + P0[0], -sinX * x + cosX * z + P0[1]], veP = (l, n) => { const a = l - P0[0], b = n - P0[1]; return [cosX * a - sinX * b, sinX * a + cosX * b]; };
const LO = [0.062, -0.075], nuaRong = t => 29 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(t, 0.66))), 0.82) * (1 - 0.32 * t ** 5) * (1 + 0.012 * Math.sin(t * 90));
const SHADER = `
precision highp float; varying vec2 vUv; uniform vec4 uKhung; uniform float uPx, uLoai;
vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float nh(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i).x,h2(i+vec2(1,0)).x,f.x),mix(h2(i+vec2(0,1)).x,h2(i+vec2(1,1)).x,f.x),f.y); }
float fb(vec2 p){ return nh(p)*.5+nh(p*2.03+7.)*.27+nh(p*4.1+3.)*.15+nh(p*8.3)*.08; }
// Ô tổ ong ngẫu nhiên: x là khoảng cách tới mép ô, y là số riêng của ô, z là khoảng cách tới tâm
vec3 oO(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,s=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)),h=h2(i+g); vec2 d=g+.12+h*.76-f; float e=dot(d,d); if(e<a){b=a;a=e;s=h.x;}else if(e<b)b=e; } a=sqrt(a); b=sqrt(b); return vec3((b-a)*.5,s,a); }
float net(float d,float w){ float m=max(w,uPx*.75); return (1.-smoothstep(m*.35,m,d))*clamp(w/uPx,0.,1.); }
float ro(float w){ return 1.-smoothstep(.12,.45,uPx/w); }
float mat(vec2 p,out vec3 mau){
  vec2 L=vec2(${cosX.toFixed(6)}*p.x+${sinX.toFixed(6)}*p.y+${P0[0].toFixed(1)},${(-sinX).toFixed(6)}*p.x+${cosX.toFixed(6)}*p.y+${P0[1].toFixed(1)});
  vec2 M=L+(vec2(nh(L*.23),nh(L*.23+40.))-.5)*1.5+(vec2(nh(L*1.1),nh(L*1.1+20.))-.5)*.22; M.y=mix(L.y,M.y,smoothstep(0.,4.,abs(L.y)));
  float t=clamp(L.x/100.,0.,1.), b=abs(M.y), ben=sign(L.y), rong=max(1.,29.*pow(max(0.,sin(3.14159*pow(t,.66))),.82));
  // Gân giữa, gân bên cong về phía ngọn, rồi các mắt lưới nhỏ dần
  float dG=abs(L.y), wG=mix(.95,.12,t);
  float q=M.x-b*.62-b*b*.013+ben*2.6, n=q/9.5, dB=abs(fract(n)-.5)*9.5*.8, wB=mix(.34,.05,clamp(b/rong,0.,1.));
  vec3 o3=oO(vec2(q*.34,b*.24)), o4=oO(M*.95+11.), o5=oO(M*2.7+5.);
  float d3=o3.x/.3, d4=o4.x/.95, d5=o5.x/2.7, v1=net(dG,wG), v2=net(dB,wB), v3=net(d3,.12), v4=net(d4,.05), v5=net(d5,.022);
  float h=.15*smoothstep(0.,3.2,min(dB,dG))+.036*smoothstep(0.,.8,d3)+.013*smoothstep(0.,.3,d4)+.008*smoothstep(0.,.09,d5)*ro(.1)-.05*v1-.03*v2+.03*fb(L*.4);
  h+=.16*exp(-dG*dG/(wG*wG*.5))*(1.-t);
  float dom=fb(L*.16+3.), hat=nh(L*2.6);
  mau=mix(vec3(.13,.30,.075),vec3(.25,.45,.13),dom*.75+hat*.25); mau=mix(mau,vec3(.12,.27,.07),.35*smoothstep(0.,1.1,d3)*smoothstep(0.,.4,d4));
  mau*=.9+.2*o4.y; mau=mix(mau,vec3(.30,.47,.16),v5*.30); mau=mix(mau,vec3(.36,.54,.19),v4*.42); mau=mix(mau,vec3(.44,.61,.24),v3*.55); mau=mix(mau,vec3(.60,.72,.36),v2*.85); mau=mix(mau,vec3(.72,.79,.47),v1*.92);
  mau=mix(mau,vec3(.47,.50,.17),.5*smoothstep(.93,1.,abs(L.y)/rong)); float dn=oO(L*.21+9.).z; mau=mix(mau,vec3(.38,.36,.12),(1.-smoothstep(.03,.07,dn+.05*nh(L*5.)))*.75);
  // Da lá: tế bào khớp nhau như miếng ghép hình, bên dưới lộ các chấm xanh của mô giậu
  float r1=ro(.03); if(r1>0.){
    vec2 w=(vec2(nh(p*62.),nh(p*62.+31.))-.5)*.030+(vec2(nh(p*120.),nh(p*120.+9.))-.5)*.010; vec3 g=oO((p+w)*19.); float dg=g.x/19.; vec3 c=oO(p*52.+3.);
    float gan=max(v4,v5)*.6; mau=mix(mau,mix(vec3(.10,.30,.06),vec3(.30,.55,.16),smoothstep(.15,.6,c.z)),r1*.6*(1.-gan)); mau*=1.+r1*(g.y-.5)*.22;
    float vach=net(dg,.0022); mau=mix(mau,vec3(.56,.74,.36),vach*.75*r1); float phong=.0055*sqrt(smoothstep(0.,.016,dg))*r1;
    // Khí khổng: hai tế bào hạt đậu ôm một khe; mặt trên lá chỉ có thưa thớt
    vec2 i=floor(p/.26); float e=9.; vec2 lx=vec2(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 k=i+vec2(float(x),float(y)),hh=h2(k+77.),s=(k+.2+.6*hh)*.26; if(length(s)<.25)continue; float a=hh.x*6.28; vec2 d=mat2(cos(a),-sin(a),sin(a),cos(a))*(p-s); if(length(d)<e){e=length(d);lx=d;} }
    vec2 d0=p-vec2(${LO[0]},${LO[1]}); d0=mat2(.88,.47,-.47,.88)*d0; if(length(d0)<e)lx=d0;
    float ng=length(lx/vec2(.0135,.0185)), kh=length(lx/vec2(.0030,.0092)), th=1.-smoothstep(.96,1.04,ng);
    if(ng<1.6){ float vong=smoothstep(1.,1.12,ng)*(1.-smoothstep(1.12,1.5,ng)); phong=mix(phong,.0065*sqrt(max(0.,1.-ng*ng)),th)-.003*vong*r1; vec3 hc=mix(vec3(.34,.58,.20),vec3(.12,.36,.08),1.-smoothstep(.1,.42,oO(lx*330.).z)); hc=mix(hc,vec3(.66,.82,.45),1.-smoothstep(1.,1.5,kh)); hc=mix(hc,vec3(.015,.05,.02),1.-smoothstep(.72,1.,kh)); mau=mix(mau,hc,th*r1); mau*=1.-.25*vong*r1; phong-=.007*(1.-smoothstep(.6,1.1,kh))*r1; }
    h+=phong; }
  return h; }
void main(){ vec2 p=vec2(uKhung.x+vUv.x*uKhung.z,uKhung.y+(1.-vUv.y)*uKhung.w); vec3 m,x; float h=mat(p,m);
  if(uLoai<.5){ gl_FragColor=vec4(pow(m,vec3(2.2)),1.); return; }
  float e=uPx, a=mat(p+vec2(e,0.),x)-h, b=mat(p-vec2(0.,e),x)-h; gl_FragColor=vec4(normalize(vec3(-a,-b,e*.62))*.5+.5,1.); }`;

function inMat(may, khung, co) {
  const s = new T.Scene(), cam = new T.PerspectiveCamera(), g = new T.PlaneGeometry(2, 2), ra = [];
  const m = new T.ShaderMaterial({ uniforms: { uKhung: { value: khung }, uPx: { value: Math.max(khung[2], khung[3]) / co }, uLoai: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: SHADER, depthTest: false, depthWrite: false });
  const k = new T.Mesh(g, m); k.frustumCulled = false; s.add(k); const cu = may.getRenderTarget();
  for (const loai of [0, 1]) {
    const t = new T.WebGLRenderTarget(co, Math.round(co * khung[3] / khung[2]), { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, depthBuffer: false, anisotropy: 8, ...(loai ? {} : { colorSpace: T.SRGBColorSpace }) });
    m.uniforms.uLoai.value = loai; may.setRenderTarget(t); may.render(s, cam); ra.push(t.texture);
  }
  may.setRenderTarget(cu); g.dispose(); m.dispose(); return ra;
}

export default function ({ canh, may, nang, troi, vien, ngau, bongRong, mayTinh }) {
  bongRong(9); const r = ngau(23), CO = mayTinh ? 2048 : 1024, g = new T.Group(); canh.add(g);
  const uCat = { value: 1e6 };
  // Cắt bỏ mọi thứ nằm trước lưỡi dao (mặt phẳng z trong khung nhìn)
  const cat = (m, vienCat = false) => { const cu = m.onBeforeCompile, khoa = m.customProgramCacheKey?.() ?? ''; m.onBeforeCompile = (s, x) => { cu?.call(m, s, x); s.uniforms.uCat = uCat;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vZ;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 tg=vec4(transformed,1.);\n#ifdef USE_INSTANCING\ntg=instanceMatrix*tg;\n#endif\nvZ=(modelMatrix*tg).z;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vZ; uniform float uCat;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vZ>uCat)discard;').replace('#include <opaque_fragment>', vienCat ? 'outgoingLight+=vec3(1.,.95,.6)*smoothstep(.16,0.,uCat-vZ)*step(.02,uCat)*.9;\n#include <opaque_fragment>' : '#include <opaque_fragment>'); };
    m.customProgramCacheKey = () => `${khoa}cat${vienCat}`; return m; };
  const tang = []; // các nhóm hình và khoảng độ phóng mà nhóm đó hiện ra
  const nhom = (goc, dv, tu, den) => { const n = new T.Group(); g.add(n); tang.push({ n, goc, dv, tu, den }); return n; };

  // ---- Nền: khu vườn nhòe phía sau, tối và xanh dần khi vào trong ----
  const nenVan = vanVe(1024, 512, (c, w, h) => {
    const n = c.createLinearGradient(0, 0, 0, h); [[0, '#dff0c8'], [0.3, '#a9cf86'], [0.55, '#5c9150'], [0.8, '#2f5c34'], [1, '#1d3d26']].forEach(x => n.addColorStop(...x)); c.fillStyle = n; c.fillRect(0, 0, w, h);
    const q = ngau(4); for (let i = 0; i < 190; i++) { const y = q() * h, R = 14 + q() * 62, x = q() * w, sang = y < h * 0.45; for (const dx of [-w, 0, w]) { const v = c.createRadialGradient(x + dx, y, R * 0.2, x + dx, y, R), m = sang ? ['255,250,205', '214,240,160', '178,220,130'][i % 3] : ['120,176,84', '40,84,44', '205,228,130'][i % 3]; v.addColorStop(0, `rgba(${m},.38)`); v.addColorStop(0.82, `rgba(${m},.30)`); v.addColorStop(1, `rgba(${m},0)`); c.fillStyle = v; c.fillRect(x + dx - R, y - R, R * 2, R * 2); } }
  });
  const nen = new T.Mesh(new T.SphereGeometry(140, 40, 24), new T.MeshBasicMaterial({ map: nenVan, side: T.BackSide, depthTest: false, depthWrite: false })); nen.renderOrder = -10; nen.frustumCulled = false; canh.add(nen);
  const MAU_NEN = [[0, '#ffffff'], [0.2, '#b9c8a6'], [0.4, '#55705a'], [0.5, '#35574a'], [0.7, '#4b7a52'], [0.8, '#3d7446'], [1, '#2c6b48']].map(([u, m]) => [u, new T.Color(m)]);

  // ---- Chiếc lá, đơn vị milimét ----
  const choCao = (l, n) => 0.17 * Math.sqrt(n * n + 14) - 0.0021 * (l - 50) ** 2 + 0.05 * Math.sin(l * 0.21 + n * 0.09) * (n / 12) ** 2 + 0.03 * Math.sin(l * 0.5) * Math.abs(n) * 0.16;
  const e0 = 0.01, c0 = choCao(...P0), gx = (choCao(...veL(e0, 0)) - c0) / e0, gz = (choCao(...veL(0, e0)) - c0) / e0, cao = (x, z) => { const [l, n] = veL(x, z); return choCao(l, n) - c0 - gx * x - gz * z; };
  function luoi(nu, nv, diem, khung) { // mặt cong theo dáng lá, tọa độ ảnh theo vị trí
    const p = [], uv = [], ix = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const [x, z] = diem(i / nu, j / nv); p.push(x, cao(x, z), z); uv.push((x - khung[0]) / khung[2], 1 - (z - khung[1]) / khung[3]); if (i < nu && j < nv) { const a = i * (nv + 1) + j; ix.push(a, a + 1, a + nv + 1, a + 1, a + nv + 2, a + nv + 1); } }
    const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(p, 3)); h.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); h.setIndex(ix); h.computeVertexNormals(); if (h.attributes.normal.getY(0) < 0) { for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]]; h.setIndex(ix); h.computeVertexNormals(); } return h;
  }
  const mep = (i, j) => { const t = 0.004 + i * 0.994; return veP(t * DAI, (j * 2 - 1) * nuaRong(t)); }, bao = [1e9, 1e9, -1e9, -1e9]; for (let i = 0; i <= 60; i++) for (const j of [0, 1]) { const [x, z] = mep(i / 60, j); bao[0] = Math.min(bao[0], x); bao[1] = Math.min(bao[1], z); bao[2] = Math.max(bao[2], x); bao[3] = Math.max(bao[3], z); }
  const KL = [bao[0] - 1, bao[1] - 1, bao[2] - bao[0] + 2, bao[3] - bao[1] + 2], vatLa = ([a, b], o = {}) => new T.MeshPhysicalMaterial({ map: a, normalMap: b, normalScale: new T.Vector2(1, 1), roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.42, envMapIntensity: 0.8, emissive: '#ffffff', emissiveMap: a, emissiveIntensity: 0.2, side: T.DoubleSide, ...o });
  const anhLa = inMat(may, KL, CO), hLa = luoi(110, 44, mep, KL), mLa = cat(vatLa(anhLa), true), la = nhom([0, 0, 0], 1000, 9000, 1e9);
  la.add(khoi(hLa, mLa));
  // Ba mảnh nét dần quanh P, mép nhòe để hòa vào mảnh lớn
  const manh = [[30, 17000, 11000], [10, 6200, 4000], [4, 2300, 1500], [0.9, 540, 380]].map(([co, tu, den], i) => {
    const kh = [-co / 2, -co / 2, co, co], anh = inMat(may, kh, CO), m = vatLa(anh, { transparent: true, depthWrite: false }), cu = m.onBeforeCompile;
    m.onBeforeCompile = (s, x) => { cu.call(m, s, x); s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\nvec2 xm=abs(vMapUv-.5)*2.; diffuseColor.a*=1.-smoothstep(.72,.98,max(xm.x,xm.y));'); }; m.customProgramCacheKey = () => 'manh';
    const k = khoi(luoi([90, 60, 40, 40][i], [90, 60, 40, 40][i], (a, b) => [(a - 0.5) * co, (b - 0.5) * co], kh), cat(m, true), 0, 0, 0); k.castShadow = false; k.renderOrder = 1 + i; const n = nhom([0, 0, 0], 1000, 40, tu); n.add(k); return { co, anh, m, tu, den, n: tang.at(-1) }; // mảnh thô nằm thấp hơn một chút để không trồi lên mảnh nét
  });
  // Cành và các lá bên cạnh, để thấy lá đang sống trên cây
  const canhCay = nhom([0, 0, 0], 1000, 9000, 1e9), xanhGoc = bong('#7da24e', { roughness: 0.5 }), [bx, bz] = veP(0, 0), gocLa = V(bx, cao(bx, bz), bz), nut = V(...(([x, z]) => [x, gocLa.y - 13, z])(veP(-32, 4)));
  canhCay.add(khoi(ong([gocLa, gocLa.clone().lerp(nut, 0.5).add(V(0, 2.5, 0)), nut], 0.75, 1.1, 24, 10), xanhGoc));
  { const [x1, z1] = veP(-22, -120), [x2, z2] = veP(-85, 260); canhCay.add(khoi(ong([V(x1, nut.y - 14, z1), nut, V(x2, nut.y + 10, z2)], 2.4, 1.6, 40, 12), bong('#6d7f42', { roughness: 0.6 }))); }
  const mSau = vatLa(anhLa, { color: '#a9bb9b', clearcoat: 0.15, emissiveIntensity: 0.1 });
  for (const [x, y, z, q, n, c] of [[-34, -30, 58, 0.75, 0.22, 0.92], [-40, -36, -62, -0.8, -0.2, 0.95], [30, -48, 30, 0.2, 0.1, 1.05], [-128, -26, 26, 2.5, 0.2, 0.9], [-120, -52, -40, 3.5, -0.25, 1]]) { const k = khoi(hLa, mSau, x, y, z); k.rotation.set(n, q, n * 0.6); k.scale.setScalar(c); canhCay.add(k); }
  // Giọt sương: mặt kính cong, nhìn xuyên qua thấy gân lá phóng to
  const suong = nhom([0, 0, 0], 1000, 420, 1e9), GIOT = [[1.75, -1.0, 0.72], [-1.5, 1.25, 0.34], [-2.3, -0.9, 0.5], [0.9, 1.7, 0.22], [-6.5, 4, 1.5], [7.5, 5, 1.9], [9, -6, 1.2], [-9, -5.5, 1.0], [3.5, -8, 0.8], [-16, 3, 2.1], [18, -2, 1.6], [26, 9, 2.2], [-34, 2, 1.4], [15, 14, 1.3], [-13, -14, 1.9], [36, 4, 1.4]];
  const hGiot = new T.SphereGeometry(1, 40, 20, 0, TAU, 0, Math.PI * 0.52), chieu = V(0.5, 0, 0.62).normalize();
  for (const [x, z, R] of GIOT) {
    const m = Math.max(Math.abs(x), Math.abs(z)) + R < 4.6 ? manh[1] : Math.max(Math.abs(x), Math.abs(z)) + R < 14 ? manh[0] : null, kh = m ? [-m.co / 2, -m.co / 2, m.co, m.co] : KL, h = hGiot.clone(), p = h.attributes.position, uv = h.attributes.uv, mau = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getZ(i), d = Math.hypot(a, b), l = 0.42 + d * d * 0.3; uv.setXY(i, (x + a * R * l - kh[0]) / kh[2], 1 - (z + b * R * l - kh[1]) / kh[3]); const s = 1.35 - (a * chieu.x + b * chieu.z) * 0.75 - d ** 6 * 0.45; mau.set([s, s, s].map(v => Math.max(0.12, v)), i * 3); }
    h.setAttribute('color', new T.BufferAttribute(mau, 3)); const k = khoi(h, new T.MeshPhysicalMaterial({ map: (m?.anh ?? anhLa)[0], vertexColors: true, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.1, emissive: '#ffffff', emissiveMap: (m?.anh ?? anhLa)[0], emissiveIntensity: 0.4 }), x, cao(x, z) - 0.03 * R, z); k.scale.set(R, R * 0.62, R); suong.add(k);
  }
  // Lông tơ
  const longTo = nhom([0, 0, 0], 1000, 520, 60000), nLong = mayTinh ? 520 : 260; longTo.add(ban(new T.ConeGeometry(0.011, 1, 5, 3).translate(0, 0.5, 0), new T.MeshStandardMaterial({ color: '#f4ffe2', transparent: true, opacity: 0.55, roughness: 0.3, emissive: '#cfe8b0', emissiveIntensity: 0.25 }), nLong, (i, o) => { const a = r() * TAU, d = 0.45 + Math.sqrt(r()) * 11; o.position.set(Math.cos(a) * d, cao(Math.cos(a) * d, Math.sin(a) * d), Math.sin(a) * d); o.rotation.set(0.5 + r() * 0.3, 0.5 + r() * 0.5, 0.3 - r() * 0.8); o.scale.set(1, 0.32 + r() * 0.3, 1); }, false));
  // Bọ rùa đứng làm thước đo
  const bo = new T.Group(); { const den = bong('#17110f', { roughness: 0.25 }), nua = khoi(new T.SphereGeometry(1, 40, 24, 0, TAU, 0, Math.PI / 2), bong('#d3261a', { roughness: 0.18, clearcoat: 1 })); nua.scale.set(2.7, 2.1, 2.2); bo.add(nua); const than = khoi(new T.SphereGeometry(1, 24, 14), den, 0.2, 0.25, 0); than.scale.set(2.6, 0.55, 2.05); bo.add(than); const co = khoi(new T.SphereGeometry(0.95, 24, 16), den, 2.55, 0.6, 0); co.scale.set(0.8, 0.8, 1.35); bo.add(co);
    for (const b of [-1, 1]) { bo.add(khoi(new T.SphereGeometry(0.26, 12, 10), bong('#fff6e0'), 2.85, 0.95, b * 0.8)); for (const [a, t] of [[0.55, 0.75], [-0.45, 0.95], [-0.05, 0.42]]) { const v = V(Math.sin(t) * Math.cos(a + (b > 0 ? 0.9 : -0.9 - 2 * a)) * 2.7, Math.cos(t) * 2.1, b * Math.abs(Math.sin(t) * Math.sin(0.9 + a)) * 2.2), d = khoi(new T.SphereGeometry(0.42, 14, 10), den, v.x, v.y, v.z); d.scale.set(1, 0.35, 1); d.quaternion.setFromUnitVectors(V(0, 1, 0), V(v.x / 7.3, v.y / 4.4, v.z / 4.8).normalize()); bo.add(d); } for (const x of [-1.2, 0.3, 1.6]) bo.add(khoi(ong([V(x, 0.3, b * 1.7), V(x + 0.15, 0.5, b * 2.6), V(x + 0.3, -0.05, b * 3.1)], 0.14, 0.07, 10, 6), den)); bo.add(khoi(ong([V(3.1, 0.9, b * 0.4), V(3.7, 1.35, b * 0.8), V(4.1, 1.2, b * 1.0)], 0.06, 0.05, 8, 5), den)); }
    const dg = khoi(new T.CylinderGeometry(0.05, 0.05, 5.2, 6).rotateZ(Math.PI / 2), den, 0, 0, 0); dg.position.set(-0.1, 2.08, 0); dg.scale.set(0.55, 1, 1); bo.add(dg); }
  const boNhom = nhom([0, 0, 0], 1000, 3000, 1e9); boNhom.add(bo);

  // ---- Lát cắt lá, đơn vị micrômét. Mặt cắt là z = 0 ----
  const lat = nhom([0, 0, 0], 1, 5, 620), X = mayTinh ? 340 : 240, GAN = [-88, -116, 27], LK = [104, -199];
  const vanTB = vanVe(256, 512, (c, w, h) => { c.fillStyle = '#b5d67e'; c.fillRect(0, 0, w, h); lamDom(c, w, h, 160, ['#a2ca6a', '#cbe59a'], 8, 26); const q = ngau(8); for (let i = 0; i < 120; i++) { const x = q() * w, y = q() * h, R = 15 + q() * 7; for (const dx of [-w, 0, w]) { const v = c.createRadialGradient(x + dx - 3, y - 3, 1, x + dx, y, R); v.addColorStop(0, 'rgba(70,150,48,.95)'); v.addColorStop(0.7, 'rgba(44,120,36,.85)'); v.addColorStop(1, 'rgba(60,130,40,0)'); c.fillStyle = v; c.beginPath(); c.ellipse(x + dx, y, R, R * 0.8, q(), 0, TAU); c.fill(); } } });
  const mTB = (o = {}) => new T.MeshPhysicalMaterial({ map: vanTB, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.25, emissive: '#3c6a24', emissiveIntensity: 0.22, side: T.DoubleSide, ...o }), mGiau = cat(mTB()), mSauLung = mTB({ side: T.FrontSide });
  const R0 = 9.25, H0 = 66, Y0 = -54.5, hCot = n => new T.CapsuleGeometry(R0, H0 - 2 * R0, 7, n, 1), cotTruoc = [], cotSau = [], lap = [];
  for (let k = 0; k < 6; k++) for (let i = -Math.ceil(X / 19.4); i <= X / 19.4; i++) { const x = i * 19.4 + (k % 2) * 9.7, z = -k * 16.9; if (!k && !i) continue; (k ? cotSau : cotTruoc).push([x, Y0 + (r() - 0.5) * 3, z, 0.97 + r() * 0.05, r() * TAU]); }
  const datCot = ds => (i, o) => { const c = ds[i]; o.position.set(c[0], c[1], c[2]); o.scale.y = c[3]; if (c[2]) o.rotation.y = c[4]; return new T.Color().setScalar(kep(1 + c[2] / 150, 0.35, 1)); };
  const truoc = ban(hCot(20), mGiau, cotTruoc.length, datCot(cotTruoc)); truoc.castShadow = false; lat.add(truoc, ban(hCot(12), mSauLung, cotSau.length, datCot(cotSau)));
  // Vành vách ở chỗ dao cắt qua
  const vanh = (ve, ve2) => { const s = new T.Shape(), l = new T.Path(); ve(s); ve2(l); s.holes.push(l); return new T.ShapeGeometry(s, 14); }, vien2 = (R, h) => s => { s.absarc(0, h, R, 0, Math.PI, false); s.absarc(0, -h, R, Math.PI, TAU, false); s.closePath(); }, mVach = vl('#eef6cf', { side: T.DoubleSide, roughness: 0.45, emissive: '#cfe2a0', emissiveIntensity: 0.3 });
  lat.add(ban(vanh(vien2(R0, H0 / 2 - R0), vien2(R0 - 0.75, H0 / 2 - R0)), mVach, cotTruoc.length, (i, o) => { const c = cotTruoc[i]; o.position.set(c[0], c[1], 0.02); o.scale.y = c[3]; }, false));
  const LAP = new T.SphereGeometry(1, 14, 10).scale(2.7, 1.25, 2.3), mLap = cat(bong('#3f9a34', { roughness: 0.28, emissive: '#1d6a1c', emissiveIntensity: 0.3, side: T.DoubleSide })), sangLap = () => new T.Color().setHSL(0.29 + r() * 0.05, 0.55, 0.42 + r() * 0.2);
  // Lục lạp nằm sát vách, dẹt về phía vách
  const satVach = (o, x, y, z, a, h, R) => { const ph = h > 1 ? (h - 1) * Math.PI / 2 : h < -1 ? (h + 1) * Math.PI / 2 : 0, n = V(Math.cos(a) * Math.cos(ph), Math.sin(ph), Math.sin(a) * Math.cos(ph)); o.position.set(x, y + kep(h, -1, 1) * (H0 / 2 - R0), z).addScaledVector(n, R); o.quaternion.setFromUnitVectors(V(0, 1, 0), n); };
  for (const c of cotTruoc) if (Math.abs(c[0]) < 210) for (let i = 0; i < (mayTinh ? 34 : 24); i++) lap.push([c[0], c[1], -(r() * 0.94 + 0.03) * Math.PI, (r() * 2 - 1) * 1.45]);
  const kLap = ban(LAP, mLap, lap.length, (i, o) => { const l = lap[i]; satVach(o, l[0], l[1], 0, l[2], l[3], R0 - 1.9); return sangLap(); }); kLap.castShadow = false; lat.add(kLap);
  // Biểu bì trong veo trên và dưới
  const HB = 19, trong_ = cat(mang('#e4f3c6', { nen: 0.2, vien: 0.75, mu: 1.6, side: T.DoubleSide, roughness: 0.12 })), oB = [], oD = [];
  for (let k = 0; k < 3; k++) for (let i = -Math.ceil(X / 44); i <= X / 44; i++) { oB.push([i * 44 + k * 17 + 6, -HB / 2 - 1.5, -k * 40]); if (Math.abs(i * 44 + k * 17 + 6 - LK[0]) > 32 || k) oD.push([i * 44 + k * 17 + 6, LK[1], -k * 40]); }
  const hB = hopTron(43.4, HB, 39.5, 7, 6); for (const ds of [oB, oD]) lat.add(ban(hB, trong_, ds.length, (i, o) => { o.position.set(...ds[i]); }, false));
  const chuNhat = (w, h, q) => s => { const a = w / 2, b = h / 2; s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.quadraticCurveTo(a, -b, a, -b + q); s.lineTo(a, b - q); s.quadraticCurveTo(a, b, a - q, b); s.lineTo(-a + q, b); s.quadraticCurveTo(-a, b, -a, b - q); s.lineTo(-a, -b + q); s.quadraticCurveTo(-a, -b, -a + q, -b); }, vB = [...oB, ...oD].filter(c => !c[2]);
  lat.add(ban(vanh(chuNhat(43.8, HB + 0.5, 7), chuNhat(41.8, HB - 2.4, 6)), mVach, vB.length, (i, o) => { o.position.set(vB[i][0], vB[i][1], 0.02); }, false));
  const mSap = new T.MeshPhysicalMaterial({ color: '#f7ffd8', roughness: 0.05, clearcoat: 1, emissive: '#dcefa0', emissiveIntensity: 0.35 }); lat.add(khoi(new T.PlaneGeometry(X * 40, 1.8), mSap, 0, -1, 0.05, false), khoi(new T.PlaneGeometry(X * 40, 1.2), mSap, 0, LK[1] - HB / 2 - 0.8, 0.05, false));
  // Mô xốp: tế bào tròn méo, nối tay với nhau, giữa là khoang khí
  const xop = []; for (let thu = 0; thu < 9000 && xop.length < (mayTinh ? 330 : 230); thu++) { const R = 9 + r() * 7.5, x = (r() * 2 - 1) * X, y = -98 - r() * 82, z = 6 - r() * 100; if (y - R > -186 && y + R < -86 && Math.hypot(x - GAN[0], y - GAN[1]) > GAN[2] + R + 1 && Math.hypot(x - LK[0], (y - LK[1]) * 0.9, z * 0.7) > 27 + R && xop.every(q => Math.hypot(q[0] - x, q[1] - y, q[2] - z) > (q[3] + R) * 0.98)) xop.push([x, y, z, R]); }
  const doiZ = z => new T.Color().setScalar(kep(1 + z / 130, 0.35, 1)), kXop = ban(new T.IcosahedronGeometry(1, 4), mGiau, xop.length, (i, o) => { const c = xop[i]; o.position.set(c[0], c[1], c[2]); o.scale.setScalar(c[3]); o.rotation.set(0, c[2] < -c[3] ? r() * 6 : 0, 0); return doiZ(c[2]); }); lat.add(kXop);
  const tay = []; xop.forEach((a, i) => xop.forEach((b, j) => { if (j > i && a[2] < -9 && b[2] < -9 && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < (a[3] + b[3]) * 1.32) tay.push([V(...a), V(...b)]); }));
  lat.add(ban(new T.CylinderGeometry(4.6, 4.6, 1, 10, 1, true), mSauLung, Math.max(1, tay.length), (i, o) => { const [a, b] = tay[i] ?? [V(), V(0, 0.01, 0)]; o.position.lerpVectors(a, b, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); o.scale.y = a.distanceTo(b); return doiZ(o.position.z); }));
  const bo2 = xop.filter(c => Math.abs(c[2]) < c[3] - 1).map(c => [...c, Math.sqrt(c[3] ** 2 - c[2] ** 2)]); lat.add(ban(new T.RingGeometry(0.93, 1, 44), mVach, bo2.length, (i, o) => { const c = bo2[i]; o.position.set(c[0], c[1], 0.02); o.scale.setScalar(c[4]); }, false));
  const lapX = []; for (const c of xop) if (c[2] > -c[3]) for (let i = 0; i < 11; i++) { const v = V(r() - 0.5, r() - 0.5, -r()).normalize(); if (c[2] + v.z * c[3] < -1) lapX.push([c, v]); }
  const kLapX = ban(LAP, mLap, lapX.length, (i, o) => { const [c, v] = lapX[i]; o.position.set(c[0], c[1], c[2]).addScaledVector(v, c[3] - 1.7); o.quaternion.setFromUnitVectors(V(0, 1, 0), v); return sangLap(); }); kLapX.castShadow = false; lat.add(kLapX);
  // Gân nhỏ: mạch gỗ có vòng xoắn chống bẹp ở trên, mạch rây ở dưới, bao bó mạch quanh ngoài
  const ongMach = (R, x, y, m, vong) => { const k = khoi(new T.CylinderGeometry(R, R, 104, 22, 1, true).rotateX(Math.PI / 2), m, GAN[0] + x, GAN[1] + y, -52); lat.add(k, khoi(new T.RingGeometry(R * 0.82, R * 1.02, 26), vong ? mGo2 : mVach, GAN[0] + x, GAN[1] + y, 0.03, false)); if (vong) lat.add(ban(new T.TorusGeometry(R * 0.93, R * 0.11, 6, 22), mGo2, 24, (i, o) => { o.position.set(GAN[0] + x, GAN[1] + y, -1 - i * 3.4); }, false)); };
  const mGo = bong('#d9e6ee', { side: T.DoubleSide, roughness: 0.3 }), mGo2 = bong('#7fb2d6', { side: T.DoubleSide, roughness: 0.3 }), mRay = bong('#e9c878', { side: T.DoubleSide, roughness: 0.4 });
  [[0, 11, 5.4], [-10, 8, 4.4], [10, 8, 4.6], [-5, 1, 3.4], [5.4, 1.2, 3.6]].forEach(q => ongMach(q[2], q[0], q[1], mGo, true)); [[0, -7, 3], [-6.5, -6.4, 2.6], [6.6, -6.2, 2.7], [-3.4, -12.4, 2.5], [3.4, -12.6, 2.6], [-9.6, -11.2, 1.9], [9.7, -11.4, 2]].forEach(q => ongMach(q[2], q[0], q[1], mRay, false));
  lat.add(khoi(new T.CircleGeometry(GAN[2] - 7, 40), vl('#9cbf6c', { roughness: 0.7 }), GAN[0], GAN[1], -3, false)); lat.add(ban(new T.CylinderGeometry(4.6, 4.6, 104, 14).rotateX(Math.PI / 2), mTB({ side: T.FrontSide }), 15, (i, o) => { const a = i / 15 * TAU; o.position.set(GAN[0] + Math.cos(a) * 22.2, GAN[1] + Math.sin(a) * 22.2, -52.5); })); lat.add(ban(new T.RingGeometry(0.86, 1, 26), mVach, 15, (i, o) => { const a = i / 15 * TAU; o.position.set(GAN[0] + Math.cos(a) * 22.2, GAN[1] + Math.sin(a) * 22.2, 0.05); o.scale.setScalar(4.6); }, false));
  // Phần lá nằm trước lưỡi dao, chỉ hiện trong lúc dao đang lướt qua
  const truocDao = new T.Group(), cotDao = [], xopDao = []; lat.add(truocDao);
  for (let k = 1; k < 8; k++) for (let i = -Math.ceil(X / 19.4); i <= X / 19.4; i++) cotDao.push([i * 19.4 + (k % 2) * 9.7, Y0, k * 16.9, 1]);
  for (let thu = 0; thu < 9000 && xopDao.length < (mayTinh ? 420 : 240); thu++) { const R = 9 + r() * 7.5, x = (r() * 2 - 1) * X, y = -98 - r() * 82, z = 18 + r() * 110; if (y - R > -186 && y + R < -86 && xopDao.every(q => Math.hypot(q[0] - x, q[1] - y, q[2] - z) > (q[3] + R) * 0.98)) xopDao.push([x, y, z, R]); }
  truocDao.add(ban(hCot(12), mGiau, cotDao.length, datCot(cotDao), false), ban(new T.IcosahedronGeometry(1, 3), mGiau, xopDao.length, (i, o) => { const c = xopDao[i]; o.position.set(c[0], c[1], c[2]); o.scale.setScalar(c[3]); }, false));
  // Khí khổng ở mặt dưới, dao cắt đúng giữa
  const mHat = cat(bong('#74bb54', { side: T.DoubleSide, roughness: 0.3 })); for (const [x, z] of [[LK[0], 0], [-30, -52], [40, -78], [180, -60], [-190, -40]]) for (const b of [-1, 1]) { const h = khoi(ong([V(0, 0, -17), V(b * 6, 0, -9), V(b * 8, 0, 0), V(b * 6, 0, 9), V(0, 0, 17)], u => 3.4 + Math.sin(u * Math.PI) * 2.7, 0, 26, 14), mHat, x, LK[1] - 3, z); lat.add(h); if (!z) lat.add(khoi(new T.RingGeometry(5.1, 6.2, 30), mVach, x + b * 8, LK[1] - 3, 0.05, false), khoi(new T.CircleGeometry(5.2, 30), vl('#5da544', { roughness: 0.5 }), x + b * 8, LK[1] - 3, 0.02, false)); }
  lat.add(khoi(new T.PlaneGeometry(X * 40, 204), vl('#18351d', { roughness: 1 }), 0, -104.5, -112, false));

  // ---- Một tế bào mô giậu, dựng kỹ hơn ----
  const tb = nhom([0, Y0, 0], 1, 0.9, 620), voTB = khoi(hCot(56), mGiau, 0, 0, 0); voTB.castShadow = false; tb.add(voTB, khoi(vanh(vien2(R0, H0 / 2 - R0), vien2(R0 - 0.6, H0 / 2 - R0)), mVach, 0, 0, 0.02, false));
  tb.add(khoi(vanh(vien2(R0 - 0.72, H0 / 2 - R0), vien2(R0 - 0.86, H0 / 2 - R0)), vl('#f0a860', { emissive: '#d88838', emissiveIntensity: 0.4 }), 0, 0, 0.03, false));
  const NHAN = V(-5.2, 13, -3.4), lapTB = []; for (let i = 0; i < 900 && lapTB.length < 58; i++) { const l = [-(r() * 0.94 + 0.03) * Math.PI, (r() * 2 - 1) * 1.5], o = new T.Object3D(); satVach(o, 0, 0, 0, l[0], l[1], R0 - 2.1); if (o.position.distanceTo(NHAN) > 5 && o.position.distanceTo(V(0, -31, 0)) > 5.4 && lapTB.every(q => q[2].distanceTo(o.position) > 3.9)) lapTB.push([...l, o.position.clone(), r()]); }
  const mLapTB = cat(bong('#3f9f33', { roughness: 0.22, emissive: '#226e1c', emissiveIntensity: 0.35, side: T.DoubleSide })), dat = t => (i, o) => { const l = lapTB[i]; satVach(o, 0, 0, 0, l[0] + Math.sin(t * 0.35 + l[3] * 6) * 0.05, l[1] + Math.sin(t * 0.28 + l[3] * 9) * 0.035, R0 - 2.05); }, kTB = ban(new T.SphereGeometry(1, 26, 18).scale(2.65, 1.2, 2.25), mLapTB, lapTB.length, (i, o) => { dat(0)(i, o); return sangLap(); }); kTB.castShadow = false; tb.add(kTB);
  const khongBao = khoi(new T.CapsuleGeometry(R0 - 3.4, H0 - 2 * R0 - 5, 10, 40), cat(mang('#bfe8f4', { nen: 0.07, vien: 0.5, mu: 2.4, side: T.DoubleSide, roughness: 0.05 })), 0, 1.6, 0, false); khongBao.renderOrder = 4; tb.add(khongBao);
  const nhan = khoi(new T.SphereGeometry(3.3, 36, 26), bong('#b98ac9', { roughness: 0.35 }), NHAN.x, NHAN.y, NHAN.z); nhan.scale.set(0.85, 1.1, 0.85); tb.add(nhan, khoi(new T.SphereGeometry(1.0, 20, 14), bong('#8a549f'), NHAN.x + 1.1, NHAN.y + 0.9, NHAN.z + 2.4)); tb.add(ban(new T.CapsuleGeometry(0.42, 1.1, 6, 12), bong('#ef9a5a'), 34, (i, o) => { const a = -(r() * 0.9 + 0.05) * Math.PI, h = (r() * 2 - 1) * 1.35; satVach(o, 0, 0, 0, a, h, R0 - 1.2 - r() * 2.4); o.rotateX(Math.PI / 2); o.rotateZ(r() * 3); }, false));

  // ---- Một hạt lục lạp bổ đôi ----
  const lp = nhom([0, -85.5, 0], 1, 0.01, 60), A = 2.7, B = 1.16, C = 2.1, DIA = [0.25, 0, -0.42], voLap = (k, m) => { const x = khoi(new T.SphereGeometry(1, 64, 32, Math.PI, Math.PI), m, 0, 0, 0, false); x.scale.set(A * k, B * k, C * k); lp.add(x); }, vienLap = (k1, k2, m) => { const x = khoi(new T.RingGeometry(k1, k2, 90), m, 0, 0, 0.004, false); x.scale.set(A, B, 1); lp.add(x); };
  voLap(1, bong('#4f9f3c', { side: T.DoubleSide })); voLap(0.955, bong('#7fbb4f', { side: T.DoubleSide, roughness: 0.6 })); vienLap(0.984, 1, bong('#dff0b0', { side: T.DoubleSide })); vienLap(0.95, 0.966, bong('#dff0b0', { side: T.DoubleSide })); vienLap(0.966, 0.984, vl('#5d9a45', { side: T.DoubleSide }));
  const chong = [], dia = []; for (let i = 0; i < 4000 && chong.length < 48; i++) { const x = (r() * 2 - 1) * 2.35, y = (r() * 2 - 1) * 0.86, z = -0.26 - r() * 1.35, n = 6 + Math.floor(r() * 8), R = 0.19 + r() * 0.06; if ((x / 2.45) ** 2 + (y / 0.98) ** 2 + (z / 1.95) ** 2 < 0.9 && Math.hypot(x - DIA[0], (y - DIA[1]) * 1.5, z - DIA[2]) > 0.56 && chong.every(c => Math.hypot(c.x - x, c.z - z) > c.R + R + 0.02 || Math.abs(c.y - y) > (c.n + n) * 0.0115 + 0.05)) chong.push({ x, y, z, n, R }); }
  chong.forEach((c, i) => { for (let k = 0; k < c.n; k++) dia.push([c.x, c.y + (k - (c.n - 1) / 2) * 0.022, c.z, c.R, i]); });
  const hDia = (n, day = 0.0088) => new T.LatheGeometry([[0, -day], [0.92, -day], [0.98, -day * 0.6], [1, 0], [0.98, day * 0.6], [0.92, day], [0, day]].map(p => new T.Vector2(...p)), n), mDia = bong('#2f9c3c', { roughness: 0.3, emissive: '#1c7a2a', emissiveIntensity: 0.3 });
  lp.add(ban(hDia(26), mDia, dia.length, (i, o) => { const d = dia[i]; o.position.set(d[0], d[1], d[2]); o.scale.set(d[3], 1, d[3]); return new T.Color().setHSL(0.33, 0.5, 0.5 + (d[4] % 4) * 0.05); }));
  const mNoi = bong('#63bd52', { side: T.DoubleSide }), het = [...chong, { x: DIA[0], y: DIA[1], z: DIA[2], n: 12, R: 0.24 }], noi = []; het.forEach((a, i) => het.forEach((b, k) => { if (k > i && Math.abs(a.y - b.y) < 0.1 && Math.hypot(a.x - b.x, a.z - b.z) < 0.85) noi.push([a, b]); }));
  lp.add(ban(new T.BoxGeometry(1, 0.012, 1), mNoi, noi.length * 2, (i, o) => { const [a, b] = noi[i >> 1], e = (i % 2 - 0.5) * 0.09, p = V(a.x, a.y + e, a.z), q = V(b.x, b.y + e, b.z), d = q.clone().sub(p); o.position.lerpVectors(p, q, 0.5); o.quaternion.setFromUnitVectors(V(1, 0, 0), d.clone().normalize()); o.scale.set(d.length(), 1, 0.2); }, false));
  lp.add(ban(new T.SphereGeometry(1, 26, 18), bong('#fbf6e2', { roughness: 0.3 }), 3, (i, o) => { const c = [[-1.35, -0.42, -0.35], [1.55, 0.36, -0.5], [0.6, 0.72, -0.9]][i]; o.position.set(...c); o.scale.set(0.4, 0.17, 0.24); })); lp.add(ban(new T.SphereGeometry(0.045, 14, 10), bong('#f2c14a'), 16, (i, o) => { const a = r() * TAU, d = Math.sqrt(r()) * 0.75; o.position.set(Math.cos(a) * d * A, Math.sin(a) * d * B, -0.12 - r() * 0.3); }));

  // ---- Chồng đĩa và các cụm giữ chất diệp lục ----
  const cd = nhom([DIA[0], -85.5 + DIA[1], DIA[2]], 1, 0.01, 60), ND = 12, BU = 0.022, RD = 0.24, dinh = (ND - 1) / 2 * BU + 0.0088; cd.add(ban(hDia(72), mDia, ND, (i, o) => { o.position.y = (i - (ND - 1) / 2) * BU; o.scale.set(RD, 1, RD); return new T.Color('#c9e8c0'); }));
  const cum = []; for (let i = 0; cum.length < (mayTinh ? 760 : 460); i++) { const R = 0.0095 * Math.sqrt(i * 1.35 + 0.5), a = i * 2.39996; if (R > RD * 0.93) break; cum.push([Math.cos(a) * R + (r() - 0.5) * 0.009, dinh, Math.sin(a) * R + (r() - 0.5) * 0.009, 1]); }
  for (let k = 0; k < ND; k++) for (let i = 0; i < 52; i++) { const a = (i + r() * 0.5) / 52 * Math.PI * 1.1 - 0.16; cum.push([Math.cos(a) * RD * 0.995, (k - (ND - 1) / 2) * BU + (r() - 0.5) * 0.004, Math.sin(a) * RD * 0.995, 0.72]); }
  cd.add(ban(new T.IcosahedronGeometry(0.0072, 1), bong('#7fe04e', { roughness: 0.3, emissive: '#4ec424', emissiveIntensity: 0.5 }), cum.length, (i, o) => { const c = cum[i]; o.position.set(c[0], c[1], c[2]); o.scale.set(1.15 * c[3], 0.8 * c[3], 1.0 * c[3]); o.rotation.y = r() * 6; return new T.Color().setHSL(0.27 + r() * 0.07, 0.7, 0.55 + r() * 0.15); }, false));
  const HAT = 16, tren = cum.filter(c => c[3] === 1 && Math.hypot(c[0], c[2]) < 0.17), chop = Array.from({ length: HAT }, (_, i) => { const q = quang(i % 2 ? '#fff0a0' : '#c8ff8a', 0.07, 0); q.renderOrder = 6; cd.add(q); return { q, p: i / HAT, c: tren[Math.floor(r() * tren.length)] }; });
  const hatNang = new T.InstancedMesh(new T.SphereGeometry(0.0048, 12, 9), new T.MeshBasicMaterial({ color: '#ffe27a', toneMapped: false }), HAT); hatNang.frustumCulled = false; cd.add(hatNang);

  let c = cho(0), zc = 1; const o = new T.Object3D(), trong = (a, b) => () => c.W < a || c.W > b, tai = (x, y, z) => () => V((x - c.tam[0]) * c.k, (y - c.tam[1]) * c.k, (z - c.tam[2]) * c.k), tren2 = (x, z) => tai(x * 1000, cao(x, z) * 1000, z * 1000), D = (vt, tu, den) => ({ o: vt, nhin: [0, 0, 0], r: 5, an: trong(tu, den) }), [mx, mz] = veP(39, 0), [bx2, bz2] = veP(24, -14);
  bo.position.set(bx2, cao(bx2, bz2) + 0.15, bz2); bo.rotation.y = 0.5;
  return {
    goc: { nhin: [0, 0, 0], huong: DI[0][3], r: 5 }, gioiHan: Math.PI * 0.8, dungYen: true, khongDom: true, phongTheo: 'phong',
    diem: {
      'mat-la': D(tren2(-14, 10), 20000, 1e9), 'gan-la': D(tren2(mx, mz), 14000, 90000), 'giot-suong': D(tren2(1.75, -1.0), 2600, 40000), 'manh-ghep': D(tai(-52, 0, -62), 245, 1000), 'khi-khong': D(tai(LO[0] * 1000, 0, LO[1] * 1000), 245, 1000),
      'mo-giau': D(tai(38.8, -46, 0), 120, 265), 'mo-xop': D(tai(34, -140, 0), 150, 265), 'gan-nho': D(tai(GAN[0], GAN[1], 0), 170, 265), 'te-bao': D(tai(0, -36, 0), 45, 140), 'luc-lap': D(tai(1.5, -84.9, 0), 4, 32), 'chong-dia': D(tai(DIA[0], -85.5 + DIA[1] + 0.13, DIA[2]), 0.62, 6), 'diep-luc': D(tai(DIA[0] + 0.03, -85.5 + dinh, DIA[2] + 0.06), 0.01, 0.6),
    },
    huongTheo: () => c.huong,
    // Thước: chiều dài thật (micrômét) của một đơn vị trên hình
    thuoc: () => ({ that: 1 / c.k, lan: DI[0][1] / c.W }),
    tin: mt => ['la', 'gan', 'suong', 'da', 'cat', 'te-bao', 'luc-lap', 'dia', 'diep-luc'][[0.06, 0.16, 0.27, 0.43, 0.62, 0.73, 0.85, 0.95, 2].findIndex(x => mt.phong < x)],
    capNhat(t, dt, s) {
      const u = kep(s.phong); c = cho(u);
      manh.forEach((m, i) => { m.n.goc[1] = (i - 3) * Math.max(0.45, c.W * 0.002); }); tang[0].goc[1] = -c.W * 0.008;
      for (const x of tang) { x.n.visible = c.W >= x.tu && c.W <= x.den; if (x.n.visible) { x.n.scale.setScalar(c.k * x.dv); x.n.position.set((x.goc[0] - c.tam[0]) * c.k, (x.goc[1] - c.tam[1]) * c.k, (x.goc[2] - c.tam[2]) * c.k); } }
      zc = u < 0.405 ? 1e6 : (1 - buoc(0.405, 0.435, u)) * 5 + (1 - buoc(0.42, 0.49, u)) * 4; truocDao.visible = u < 0.492; uCat.value = zc - c.tam[2] * c.k;
      let i = MAU_NEN.findIndex(m => m[0] >= u); if (i < 1) i = 1; for (const m of manh) m.m.opacity = 1 - buoc(m.den, m.tu, c.W);
      lat.visible = lat.visible && u > 0.404; const [u0, m0] = MAU_NEN[i - 1], [u1, m1] = MAU_NEN[i]; nen.material.color.lerpColors(m0, m1, kep((u - u0) / (u1 - u0))); nen.rotation.y = -0.6;
      const trongLa = buoc(0.42, 0.52, u); nang.position.set(tron(-5, 5, trongLa), 11, tron(-7, 9, trongLa)); nang.intensity = tron(2.9, 2.0, trongLa); vien.position.set(tron(6, -7, trongLa), tron(7, 4, trongLa), tron(8, -8, trongLa)); vien.intensity = tron(0.8, 0.9, trongLa); troi.intensity = tron(0.6, 0.95, trongLa);
      bo.position.y = cao(bx2, bz2) + 0.15 + Math.max(0, Math.sin(t * 5)) * 0.04;
      if (tb.visible && dt) kTB.datLai(dat(t));
      if (cd.visible) { chop.forEach((h, j) => { const p = (t * 0.32 + h.p) % 1; o.position.set(h.c[0] - (1 - Math.min(1, p / 0.6)) * 0.1, h.c[1] + 0.004 + (1 - Math.min(1, p / 0.6)) * 0.3, h.c[2] + (1 - Math.min(1, p / 0.6)) * 0.07); o.scale.setScalar(p < 0.6 ? 1 : 1e-4); o.updateMatrix(); hatNang.setMatrixAt(j, o.matrix); h.q.position.set(h.c[0], h.c[1] + 0.01, h.c[2] + 0.004); h.q.material.opacity = p < 0.6 ? 0 : (1 - (p - 0.6) / 0.4) * 0.8; }); hatNang.instanceMatrix.needsUpdate = true; }
    },
  };
}
