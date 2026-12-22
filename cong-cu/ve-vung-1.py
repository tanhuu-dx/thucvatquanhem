import re,random
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ve-cay.py')).read().split('# CHUỐI')[0])
def ruot(p,bo=()):
    s=open(f'{R}/{p}.svg').read();s=s[s.index('>')+1:s.rindex('</svg>')];s=re.sub(r'<view[^>]*/>','',s);return re.sub(r' id="[^"]*"','',s)
def mon(id,b):open(f'{R}/mon/{id}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">{b}</svg>\n')
# TRÚC ĐÀO: lá hẹp dài, chùm hoa hồng
htd=''.join(f'<path d="M0 0C-12 -6 -12 -20 -4 -22 4 -24 12 -14 0 0z" transform="rotate({i*72})" fill="#f49ab6" stroke="#d76a8e" stroke-width="1"/>' for i in range(5))+'<circle r="4" fill="#fbe3a0"/>'
lhep=lambda c:P('M0 0Q-9 -36 0 -76 9 -36 0 0z',c)+P('M0 0V-68','none','#b6da8a',1.8)
b=P('M194 402Q176 290 130 170M200 402Q200 280 200 130M206 402Q226 290 272 170','none','#7d6a45',9)
for x0,y0,x1,y1 in((182,330,130,170),(200,330,200,130),(218,330,272,170)):
    for n in range(5):
        x=x0+(x1-x0)*n/4;y=y0+(y1-y0)*n/4;b+=g(round(x),round(y),-62+n*4,lhep((G1,G2)[n%2]))+g(round(x),round(y),62-n*4,lhep((G2,G1)[n%2]))
for x,y in((130,160),(200,120),(272,160)):b+=''.join(g(x+dx,y+dy,dx*2,htd,1.1) for dx,dy in((-24,4),(22,2),(0,-20),(-12,20),(14,20),(0,2)))
out('truc-dao',b,reto(),'0 50 400 470')
# HÚNG QUẾ
lq=lambda c:P('M0 0C-20 -8 -20 -36 0 -48 20 -36 20 -8 0 0z',c)+P('M0 0V-40M0 -12l-9 -7M0 -12l9 -7M0 -24l-8 -7M0 -24l8 -7','none','#b9e08d',1.8)
b=P('M200 402V170M200 340Q170 320 140 250M200 330Q236 310 262 244M200 260Q180 240 166 196M200 254Q222 236 236 190','none','#7d5a7a',7)
for i,(x,y,a) in enumerate(((200,172,-55),(200,172,55),(200,176,0),(200,220,-75),(200,220,75),(140,250,-70),(142,252,0),(150,268,60),(262,244,70),(260,248,0),(252,262,-60),(166,196,-60),(166,200,10),(236,190,60),(236,196,-10),(200,300,-80),(200,300,80),(164,300,-90),(238,298,90),(180,226,-40),(222,222,40))):b+=g(x,y,a,lq((G1,G3,G2)[i%3]),1.05)
b+=P('M200 128v-52','none','#7d5a7a',5)+''.join(E(200+k*7,84+n*10,6,4.5,'#e9dcf5' if n%2 else '#fff') for n in range(5) for k in(-1,1))
out('hung-que',b,reco(200,400),'0 50 400 460')
# món / quà
mon('qua-ca-chua','<g transform="translate(-227 -227) scale(1)"/>'+'<circle cx="60" cy="68" r="42" fill="#dd3b2c"/><path d="M20 80C34 116 86 116 100 80 84 100 36 100 20 80z" fill="#b62a22" opacity=".6"/>'+g(60,32,0,''.join(f'<path d="M0 0Q-5 -12 0 -24 5 -12 0 0z" transform="rotate({i*72}) " fill="#4f8a35"/>' for i in range(5)))+E(40,58,6,12,'#fff',25,' opacity=".45"'))
mon('bat-com','<path d="M22 58Q28 26 60 24 92 26 98 58z" fill="#fffdf5" stroke="#d9cfb4" stroke-width="2"/>'+''.join(E(x,y,4,2.4,'#efe6cd',a) for x,y,a in((44,42,20),(60,34,0),(76,42,-30),(52,50,40),(70,52,10),(86,52,30),(36,53,0)))+'<path d="M14 58H106Q102 100 74 104H46Q18 100 14 58z" fill="#3f7fb0"/><path d="M18 70H102" stroke="#cfe6f5" stroke-width="4"/>')
mon('dia-rau',E(60,82,52,20,'#e9eef0')+E(60,79,42,13,'#cfd9dc')+''.join(P(f'M{x} 80Q{x+d} 60 {x+d*2} {y}','none','#8cbf5a',4)+g(x+d*2,y,d*4,P('M0 4Q-10 -10 0 -28 10 -10 0 4z',c)) for x,d,y,c in((40,-6,54,G1),(52,-3,42,G3),(62,2,38,G1),(72,5,46,G2),(80,8,58,G3),(56,-8,60,G2),(68,6,62,G1))))
hong='';s=open(f'{R}/cay/hoa-hong.svg').read()
hg=''.join(f'<path d="M0 0C-30 -6 -30 -40 0 -44 30 -40 30 -6 0 0z" transform="rotate({i*60})" fill="#e8718f" stroke="#c94b6d" stroke-width="1.5"/>' for i in range(6))+''.join(f'<path d="M0 0C-20 -4 -20 -27 0 -30 20 -27 20 -4 0 0z" transform="rotate({i*72+30})" fill="#f08fa8" stroke="#c94b6d" stroke-width="1.5"/>' for i in range(5))+P('M-9 2q0 -13 10 -12 11 2 9 12 -3 9 -12 8','none','#b93b5e',3)
mon('bo-hoa',P('M60 104L36 50M60 104L60 40M60 104L84 50','none','#4f8a35',5)+g(36,44,0,hg,.52)+g(84,44,0,hg,.52)+g(60,30,0,hg,.56)+P('M42 72h36l-10 38h-16z','#f6e2b8','#d9b978',2)+P('M44 82h32','none','#e2506f',6))
mon('qua-thanh-tra',P('M60 14C72 14 74 28 84 40 104 60 94 104 60 104 26 104 16 60 36 40 46 28 48 14 60 14z','#d9d34e')+P('M84 40C104 60 94 104 60 104 42 104 30 94 25 82 56 98 88 86 84 40z','#b3ae2f',o=' opacity=".6"')+P('M60 14v-8','none','#5f8f3a',5)+P('M62 10q16 -12 34 -2 -14 14 -34 2z',G1)+E(44,62,5,12,'#fff',20,' opacity=".5"'))
mon('bong-mat','<rect width="120" height="120" rx="16" fill="#d8eff9"/><circle cx="100" cy="18" r="11" fill="#ffd45c"/>'+P('M0 96h120v8a16 16 0 0 1-16 16H16A16 16 0 0 1 0 104z','#8ac766')+E(56,100,48,8,'#4f8f3c')+P('M50 98q4 -30 0 -48h12q-4 20 2 48z','#7a4f32')+E(56,42,46,20,G2)+E(56,30,36,17,G1)+P('M74 98v-14h26v14M74 84v-12','none','#b07a45',4))
mon('qua-chuoi',''.join(g(60,30,a,P('M-7 0C-10 30 -6 56 6 74 12 76 14 70 11 66 4 48 6 24 8 0z',c,'#c39a25',1.5)) for a,c in((38,'#f0c93a'),(18,'#f6d44c'),(-2,'#f0c93a'),(-22,'#f6d44c')))+P('M48 32q12 -8 24 0l-4 -20h-14z','#7f9142'))
mon('qua-la',P('M20 20Q60 40 100 26M50 32V58M78 32V52','none','#7a5a3a',5)+''.join(f'<circle cx="{x}" cy="{y}" r="15" fill="#c2203c"/><circle cx="{x-5}" cy="{y-5}" r="4" fill="#fff" opacity=".5"/>' for x,y in((50,72),(80,66),(64,92)))+g(34,26,-120,P('M0 0Q-14 -16 0 -36 14 -16 0 0z',G2))+g(96,28,110,P('M0 0Q-14 -16 0 -36 14 -16 0 0z',G1)))
random.seed(2)
mon('la-ngua',P('M60 112V88','none','#5f8f3a',6)+P('M60 92C20 88 10 50 28 26 40 34 50 22 60 8 70 22 80 34 92 26 110 50 100 88 60 92z','#5f9a4a')+P('M60 90V18M60 70L30 50M60 70L90 50M60 48L42 34M60 48L78 34','none','#cfe8a6',2.5)+''.join(P(f'M{x} {y}l{random.randint(-4,4)} -9','none','#fff8d8',1.8) for x,y in((30,40),(40,60),(50,40),(70,40),(80,60),(90,42),(26,60),(94,62),(52,78),(70,80),(38,78),(84,78),(60,34),(66,60),(48,56))))
mon('la-rung',''.join(g(x,y,a,P('M0 0Q-18 -22 0 -50 18 -22 0 0z',c)+P('M0 8V-42M0 -14l-8 -8M0 -14l8 -8M0 -26l-6 -7M0 -26l6 -7','none','#8a5a2b',2)) for x,y,a,c in((40,70,-30,'#e0a13a'),(76,66,40,'#cf7a34'),(68,108,80,'#e6bf52'),(52,108,-80,'#c96a3a'))))
mon('truc-dao',g(60,112,0,''.join(g(0,-10-n*12,s*(70-n*6),lhep((G1,G2)[n%2]),.7) for n in range(4) for s in(-1,1)))+P('M60 112V46','none','#7d6a45',5)+''.join(g(60+dx,38+dy,dx,htd,1) for dx,dy in((-18,4),(18,4),(0,-14),(0,10))))
mon('xuong-rong','<g transform="translate(2 -20) scale(.3)">'+ruot('cay/xuong-rong').split('stroke="#dcb983"')[0].rsplit('<path',1)[0]+'</g>' if 0 else E(60,82,24,32,'#5a9a56')+E(34,44,15,22,'#69aa62',-28)+E(86,42,16,23,'#74b46b',28)+''.join(P(f'M{x} {y}l-4 -6M{x} {y}v-8M{x} {y}l4 -6','none','#fdf6d8',2) for x,y in((50,70),(68,68),(60,86),(48,98),(72,98),(32,40),(38,56),(86,36),(84,54),(60,58)))+g(26,30,-24,''.join(f'<path d="M0 0Q-6 -8 0 -16 6 -8 0 0z" transform="rotate({a})" fill="#ffd13a"/>' for a in(-40,0,40))))
mon('canh-hong',P('M60 116Q56 80 60 44','none','#5f7f3a',7)+''.join(P(f'M60 {y-5}L{60+k*13} {y-3}L60 {y+7}z','#a5533f') for y,k in((100,1),(86,-1),(74,1)))+g(60,34,0,hg,.7)+g(60,92,-70,P('M0 0Q-12 -14 0 -30 12 -14 0 0z',G1))+g(60,80,70,P('M0 0Q-12 -14 0 -30 12 -14 0 0z',G2)))
# các bước gieo hạt
chau=lambda dat:P('M24 62H96L88 112H32z','#c4673f')+P('M20 54H100V66H20z','#d67c50')+(E(60,56,36,7,'#6d4429') if dat else E(60,56,36,7,'#8f4a2c'))
mon('b-dat',chau(1)+P('M66 8l34 12 -14 26 -26 -14z','#9aa5ab')+P('M94 14l16 -10','none','#8a5a3b',7)+''.join(f'<circle cx="{x}" cy="{y}" r="4" fill="#6d4429"/>' for x,y in((62,38),(54,46),(70,46),(60,50))))
mon('b-hat',chau(1)+E(60,53,9,5,'#3c2716')+E(60,28,9,6,'#e9c98a',20)+P('M60 36v8','none','#8a7a5a',2)+P('M92 6Q74 10 68 24','none','#f2c49b',9))
mon('b-lap',chau(1)+P('M34 54Q60 34 86 54z','#7d5232')+E(60,60,7,4,'#e9c98a',20)+P('M20 34Q40 34 48 44M100 34Q80 34 72 44','none','#f2c49b',10))
mon('b-tuoi',chau(1)+P('M58 12h32v28h-32z','#5b9fc4')+P('M58 30L38 20','none','#5b9fc4',8)+P('M90 16q14 2 12 12t-12 8','none','#5b9fc4',5)+''.join(P(f'M{x} {y}q-4 7 0 9 4 -2 0 -9z','#58b4e0') for x,y in((36,28),(44,36),(34,42),(42,48))))
mon('b-nang','<circle cx="94" cy="20" r="13" fill="#ffd45c"/>'+P('M74 22h-9M80 34l-7 6M94 40v9','none','#ffd45c',4)+chau(1))
mon('b-mam',chau(1)+P('M60 54Q58 40 60 28','none','#6fae4a',5)+P('M60 30Q40 14 26 28q14 14 34 2z',G3)+P('M60 30Q80 14 94 28q-14 14 -34 2z',G1))
# cảnh mở đầu
CSS='<style>.g{animation:d 4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes d{from{transform:rotate(-1.6deg)}to{transform:rotate(2deg)}}.m{animation:n 1.6s ease-in-out infinite alternate}@keyframes n{to{transform:translateY(-9px)}}.s{animation:s 6s ease-in-out infinite alternate}@keyframes s{to{transform:translateX(36px)}}@media(prefers-reduced-motion:reduce){.g,.m,.s{animation:none}}</style>'
def nen(troi='#a9dcf2',dat='#6cae52'):return CSS+f'<defs><linearGradient id="t" x2="0" y2="1"><stop offset="0" stop-color="{troi}"/><stop offset="1" stop-color="#fff1cf"/></linearGradient></defs><rect width="640" height="360" fill="url(#t)"/><circle cx="560" cy="62" r="50" fill="#ffd45c" opacity=".3"/><circle cx="560" cy="62" r="32" fill="#ffd45c"/><g class="s" fill="#fff" opacity=".9"><ellipse cx="180" cy="58" rx="50" ry="17"/><circle cx="164" cy="45" r="19"/><circle cx="194" cy="47" r="16"/></g><path d="M0 220Q160 150 340 208T640 180V360H0z" fill="#9ccf7a"/><path d="M0 280Q180 244 380 274T640 262V360H0z" fill="{dat}"/>'
def cay(id,x,y,s):
    # đặt gốc (200,402) tại x,y; bỏ rễ
    t=open(f'{R}/cay/{id}.svg').read();vb=re.search(r'id="vuon" viewBox="([^"]+)"',t)[1];a=list(map(float,vb.split()))
    return f'<g class="g"><svg x="{x-200*s:.0f}" y="{y-(402-a[1])*s:.0f}" width="{a[2]*s:.0f}" height="{a[3]*s:.0f}" viewBox="{vb}">{ruot("cay/"+id)}</svg></g>'
nv=lambda n,x,y,s:f'<g class="m"><g transform="translate({x} {y}) scale({s})">{ruot(n)}</g></g>'
suong=''.join(f'<g class="s"><ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*.3:.0f}" fill="#eef1f4" opacity=".72"/></g>' for x,y,r in((120,250,110),(330,210,120),(520,240,120),(420,290,150),(200,310,130)))
def canh(id,b):open(f'{R}/canh/{id}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">{b}</svg>\n')
canh('1-1',nen('#c3d5dc','#7fa678')+cay('phuong',470,290,.62)+cay('chuoi',330,290,.56)+cay('dam-but',220,316,.42)+suong+nv('dom',30,170,1.15))
canh('1-3',nen()+cay('xoai',470,296,.66)+cay('hoa-hong',330,322,.36)+cay('rau-muong',245,330,.34)+f'<g transform="translate(60 150) scale(1.15)">{ruot("ong")}</g>')
canh('1-4',nen()+nv('mam',90,170,1.15)+'<g transform="translate(300 90) scale(2)">'+P('M24 62H96L88 112H32z','#c4673f')+P('M20 54H100V66H20z','#d67c50')+'</g>'+g(420,204,0,P('M0 0Q-6 -50 14 -84','none','#7a8f4a',8)+g(2,-40,-140,lq('#a9ab52'),1.2)+g(4,-50,140,lq('#b5b052'),1.2)+g(14,-84,160,lq('#a9ab52'),1.2)+g(10,-80,-160,lq('#b5b052'),1.1)))
canh('1-5',nen()+cay('truc-dao',500,300,.55)+cay('xuong-rong',360,318,.42)+cay('hoa-hong',250,322,.38)+nv('dom',60,150,1.35))
