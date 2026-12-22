# Tranh Vùng 5: nấm, men, mốc, bảo quản thức ăn. Chạy: python3 cong-cu/ve-vung-5.py
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ve-vung-4.py')).read().split('# ĐẬU XANH')[0])
random.seed(5)
mu=lambda r,c,v,cao=1.0:P(f'M{-r} 0C{-r} {-r*1.15*cao:.0f} {r} {-r*1.15*cao:.0f} {r} 0Q0 {r*.28:.0f} {-r} 0z',c)+P(f'M{-r} 0Q0 {r*.28:.0f} {r} 0Q0 {r*.62:.0f} {-r} 0z',v)
cuong=lambda h,w,c='#efe3cd':P(f'M{-w*.42:.0f} {-h}C{-w*.4:.0f} {-h*.4:.0f} {-w*.7:.0f} -8 {-w*.62:.0f} 0H{w*.62:.0f}C{w*.7:.0f} -8 {w*.4:.0f} {-h*.4:.0f} {w*.42:.0f} {-h}z',c)
def namr(h,r,s=1):return g(0,0,0,cuong(h,r*.42)+P(f'M{-r*.45:.0f} 0Q{-r*.5:.0f} -26 {-r*.2:.0f} -20Q0 -10 {r*.2:.0f} -20Q{r*.5:.0f} -26 {r*.45:.0f} 0z','#b7a58e')+g(0,-h,0,mu(r,'#9a8573','#e0b6a0')+P(f'M{-r*.5:.0f} {-r*.5:.0f}Q0 {-r*.95:.0f} {r*.4:.0f} {-r*.6:.0f}','none','#b9a592',3)),s)
trung=lambda s=1:g(0,0,0,P('M-20 0C-24 -30 -12 -46 0 -46 12 -46 24 -30 20 0z','#a08d7a')+P('M-14 -14C-14 -30 -6 -38 0 -39','none','#c2b09c',3),s)
rom=lambda y0,y1,n:''.join(P(f'M{x} {y}l{dx} {dy}','none',c,5) for x,y,dx,dy,c in((random.randint(10,330),random.randint(y0,y1),random.randint(34,80),random.randint(-14,14),random.choice(('#d9b95a','#e6cb74','#c2a145'))) for _ in range(n)))
soi=lambda x,y,s=1:g(x,y,0,P('M0 0q-20 20 -50 26M0 0q-6 26 -24 50M0 0q4 30 0 60M0 0q14 26 34 44M0 0q26 16 56 20M-24 26q-20 4 -30 20M20 26q4 18 0 34','none','#fbf6ea',3),s)
# NẤM RƠM
b=P('M10 380Q200 350 390 380V404H10z','#d9b95a')+rom(362,400,46)+g(150,386,-6,namr(120,54))+g(262,388,8,namr(84,40))+g(206,392,0,trung(1.1))+g(312,392,6,trung(.85))+g(88,394,-4,trung(.9))
out('nam-rom',b,P('M10 396H390V500H10z','#a9853c')+rom(404,494,50)+soi(150,400,1.3)+soi(262,400,1.1),'10 156 380 344')
# MỘC NHĨ
tai=lambda r,c,v:P(f'M0 0C{-r} {-r*.1:.0f} {-r*1.15:.0f} {-r*.9:.0f} {-r*.35:.0f} {-r:.0f} {-r*.1:.0f} {-r*1.15:.0f} {r*.3:.0f} {-r*1.1:.0f} {r*.55:.0f} {-r*.85:.0f} {r*1.15:.0f} {-r*.6:.0f} {r*.8:.0f} {-r*.05:.0f} 0 0z',c)+P(f'M0 {-r*.1:.0f}C{-r*.6:.0f} {-r*.2:.0f} {-r*.8:.0f} {-r*.7:.0f} {-r*.3:.0f} {-r*.78:.0f} {r*.1:.0f} {-r*.9:.0f} {r*.8:.0f} {-r*.6:.0f} 0 {-r*.1:.0f}z',v)+P(f'M0 {-r*.15:.0f}Q{-r*.2:.0f} {-r*.5:.0f} {-r*.25:.0f} {-r*.7:.0f}M0 {-r*.15:.0f}Q{r*.2:.0f} {-r*.4:.0f} {r*.35:.0f} {-r*.6:.0f}','none',c,3)
b=P('M20 330H380V402H20z','#8a6a4a')+E(380,366,16,36,'#c9a57a')+E(380,366,9,22,'none',0,' stroke="#a07a50" stroke-width="3"')+P('M40 346h90M170 360h120M70 384h140M250 386h90M310 344h40','none','#6d5038',4)
b+=''.join(g(x,y,a,tai(r,c,v)) for x,y,a,r,c,v in((90,346,-14,58,'#5e3f34','#8a6252'),(250,342,10,66,'#6b4639','#99705e'),(170,350,-4,76,'#543629','#83594a'),(320,350,16,48,'#5e3f34','#8a6252'),(60,372,-20,34,'#6b4639','#99705e'),(212,376,6,42,'#6b4639','#99705e')))
out('moc-nhi',b,'','10 150 390 260')
# DƯƠNG XỈ
def tauxi(L,c,k):
    s=P(f'M0 0Q{k*L*.1:.0f} {-L*.7:.0f} {k*L*.55:.0f} {-L}','none','#6f8f3a',5)
    for i in range(2,18):
        t=i/18;x=k*(2*(1-t)*t*L*.1+t*t*L*.55);y=-(2*(1-t)*t*L*.7+t*t*L);w=(1-abs(t-.35)*1.25)*L*.26
        if w>4:s+=E(x-w*.5,y-w*.12,w*.52,5.5,c,14+k*22*t)+E(x+w*.5,y-w*.12,w*.52,5.5,c,-14+k*22*t)
    return s
b=''.join(g(200,402,a,tauxi(L,c,k)) for a,L,c,k in((-46,190,G2,-1),(46,190,G2,1),(-20,230,G1,-1),(20,230,G1,1),(0,250,G3,1)))
b+=P('M192 402Q172 330 176 300a14 14 0 1 1 14 14a7 7 0 1 1 -3 -10','none','#8fae4a',7)+P('M210 402Q226 350 224 334a11 11 0 1 0 -11 11','none','#8fae4a',6)
out('duong-xi',b,reco(200,398,.8),'-20 130 440 360')
# LÚA MÌ
bong=P('M0 0V-86','none','#c9a03c',4)+''.join(E(k*8,-y,6.5,12,('#e8b94a','#d9a636')[(y//13)%2],k*24)+P(f'M{k*10} {-y-8}l{k*14} -34','none','#d9b95a',2) for y in range(8,86,13) for k in(-1,1))+E(0,-92,6,12,'#e8b94a')+P('M0 -100v-34','none','#d9b95a',2)
b=''.join(P(f'M200 402Q{200+d*.3:.0f} 300 {200+d} {y}','none','#c2ab4a',5)+g(200+d,y,d*.18,bong) for d,y in((-110,220),(-58,180),(0,160),(58,184),(112,226)))+''.join(g(200,398,a,lco(L,c),1.5) for a,L,c in((-60,90,'#a9b04a'),(-30,120,'#c2b552'),(28,116,'#a9b04a'),(58,96,'#c2b552')))if 'lco' in globals() else ''
lla=lambda a,L,c:g(200,400,a,P(f'M-6 0Q-10 {-L*.6:.0f} 14 {-L}Q10 {-L*.5:.0f} 6 0z',c))
b=''.join(P(f'M200 402Q{200+d*.3:.0f} 300 {200+d} {y}','none','#c2ab4a',5)+g(200+d,y,d*.18,bong) for d,y in((-110,220),(-58,180),(0,160),(58,184),(112,226)))+lla(-58,130,'#a9b04a')+lla(-28,170,'#c2b552')+lla(26,166,'#a9b04a')+lla(56,134,'#c2b552')
out('lua-mi',b,reco(),'30 20 340 480')
# HÌNH NHỎ
nho=lambda b,x,y,s:f'<g transform="translate({x} {y}) scale({s})">{b}</g>'
mon('m-namrom',P('M4 100Q60 86 116 100V116H4z','#d9b95a')+g(48,102,-4,namr(56,28))+g(88,104,0,trung(.8)))
mon('m-mocnhi',P('M4 78H116V108H4z','#8a6a4a')+P('M14 88h30M56 98h44','none','#6d5038',3)+g(36,86,-10,tai(32,'#5e3f34','#8a6252'))+g(78,84,8,tai(42,'#6b4639','#99705e')))
mon('m-duongxi',nho(''.join(g(200,402,a,tauxi(L,c,k)) for a,L,c,k in((-46,190,G2,-1),(46,190,G2,1),(-20,230,G1,-1),(20,230,G1,1))),-4,-20,.32))
mon('m-reu',P('M8 92Q30 66 60 72T112 92V112H8z','#8d8f8a')+''.join(P(f'M{x} {y}v-14M{x} {y-6}l-6 -5M{x} {y-6}l6 -5M{x} {y-1}l-6 -4M{x} {y-1}l6 -4','none',(G2,G1,G3)[x%3],3.5) for x,y in((20,88),(31,80),(42,76),(53,75),(64,75),(75,78),(86,82),(97,88),(37,86),(58,84),(80,88))))
mon('m-men','<circle cx="60" cy="60" r="54" fill="#dfeef4" stroke="#7a6a4a" stroke-width="5"/>'+''.join(E(x,y,r,r*.86,'#f0d9a0',a,' stroke="#b5893e" stroke-width="2.5"')+f'<circle cx="{x+2}" cy="{y}" r="{r*.3:.0f}" fill="#d3a95a"/>' for x,y,r,a in((40,46,15,10),(54,34,7,0),(76,52,14,-20),(50,78,14,0),(66,88,7,0),(84,78,10,20))))
moc=lambda x,y,r,c='#6f9a7a':f'<circle cx="{x}" cy="{y}" r="{r*1.25:.0f}" fill="#eef2ea" opacity=".9"/><circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'+''.join(f'<circle cx="{x+math.cos(i*1.1)*r*.6:.0f}" cy="{y+math.sin(i*1.1)*r*.6:.0f}" r="{max(1.5,r*.13):.1f}" fill="#3f5a48"/>' for i in range(6))
lat=P('M18 40C6 22 26 10 60 10 94 10 114 22 102 40V104H18z','#c98a45')+P('M25 42C14 28 32 17 60 17 88 17 106 28 95 42V97H25z','#fbe7bd')+''.join(E(x,y,3,2,'#e8cd95') for x,y in((40,36),(62,30),(80,40),(46,60),(70,56),(84,70),(38,80),(60,82)))
mon('m-moc',lat+moc(44,48,13)+moc(76,70,16,'#7f8f9a')+moc(50,82,8))
mon('m-lat',lat)
def lm(n):
    pts=((44,48,11),(78,72,14),(52,82,8),(76,36,9),(34,68,8),(62,58,10),(88,52,7),(40,90,6))
    return lat+''.join(moc(x,y,r*(.7+.08*n),('#6f9a7a','#7f8f9a')[i%2]) for i,(x,y,r) in enumerate(pts[:n]))
for i,n in enumerate((0,1,3,5,8)):mon(f'm-moc{i}',lm(n))
# lát bánh cắt ngang: sợi nấm ăn sâu
mon('m-soi','<circle cx="60" cy="60" r="55" fill="#fbe7bd" stroke="#7a6a4a" stroke-width="5"/>'+P('M10 38Q60 26 110 38','none','#c98a45',7)+moc(60,28,12)+P('M60 40q-10 20 -30 26M60 40q-4 24 -14 50M60 40q6 26 4 56M60 40q12 22 34 30M44 62q-14 8 -18 24M72 62q14 10 20 26M52 78q-2 12 -14 20M66 74q8 14 6 26','none','#8aa390',2.6))
# nấm lạ: hai cây giống nhau, không phải loài thật
def nl(c):return P('M10 104Q60 92 110 104V116H10z','#7a5a3e')+g(60,104,0,cuong(58,20,'#efe6d4')+g(0,-56,0,mu(40,c,'#f3e6d0',.95)))
mon('m-la1',nl('#c9a98a'));mon('m-la2',nl('#c8a789'))
mon('m-lagio',P('M20 60H100L90 108H30z','#b98a45')+P('M26 72h68M30 86h60M32 98h56','none','#8f6a30',3)+P('M24 60Q60 4 96 60','none','#8f6a30',6)+g(42,62,-12,nho(cuong(26,12)+g(0,-24,0,mu(18,'#c9a98a','#f3e6d0')),0,0,1))+g(76,62,14,nho(cuong(24,12)+g(0,-22,0,mu(16,'#d9c9b0','#f3e6d0')),0,0,1)))
mon('m-noi',P('M22 50H98V92a14 14 0 0 1 -14 14H36a14 14 0 0 1 -14 -14z','#7d8f98')+P('M14 48H106','none','#5d6a70',9)+P('M10 66h12M98 66h12','none','#5d6a70',8)+P('M42 36q-9 -11 0 -22M60 36q-9 -11 0 -22M78 36q-9 -11 0 -22','none','#a9b3b8',5))
mon('m-goi',P('M36 10H84a8 8 0 0 1 8 8V102a8 8 0 0 1 -8 8H36a8 8 0 0 1 -8 -8V18a8 8 0 0 1 8 -8z','#3a4650')+P('M34 22H86V92H34z','#dff0f6')+P('M46 40h10l5 13 -7 5q5 11 15 15l6 -7 12 6v9q-2 6 -10 5 -34 -6 -37 -38 0 -7 6 -8z','#b8334f')+'<circle cx="60" cy="101" r="4" fill="#dff0f6"/>')
# LÀM BÁNH MÌ
to_=P('M12 58H108Q104 104 76 108H44Q16 104 12 58z','#7fb0c4')+P('M8 58H112','none','#5f8fa3',8)
mon('m-buoc-men',P('M30 34H90L84 108H36z','#dff0f6','#8aa4b0',4)+P('M33 60H87L83 104H37z','#e3cf9c')+''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff8e2"/>' for x,y,r in((46,62,6),(60,60,8),(74,62,6),(52,74,4),(68,80,4)))+P('M46 24q-7 -8 0 -16M62 24q-7 -8 0 -16M78 24q-7 -8 0 -16','none','#e0a05a',4))
mon('m-buoc-tron',E(60,54,40,16,'#fdf6e6')+to_+E(60,56,36,7,'#fdf6e6')+P('M72 50L100 8','none','#b07a45',8))
mon('m-buoc-nhao',P('M6 96H114V108H6z','#b07a45')+P('M20 96C14 66 40 58 60 62 86 56 106 70 100 96z','#f3dfb0')+P('M14 26Q36 30 48 62M106 26Q84 30 72 62','none','#f2c39b',16)+P('M42 62q10 8 14 0M64 62q8 8 14 0','none','#d9a07a',3))
mon('m-buoc-u',P('M20 60C12 14 108 14 100 60z','#f3dfb0')+''.join(f'<circle cx="{x}" cy="{y}" r="4" fill="#fff8e2"/>' for x,y in((44,42),(60,34),(78,42)))+to_+P('M104 34V10M96 18l8 -10 8 10','none','#b8334f',5))
mon('m-buoc-nuong',P('M8 14H112V108H8z','#6a7780')+P('M18 34H102V98H18z','#4a2a1a')+P('M22 92H98','none','#f08a3c',5)+P('M30 82C26 58 94 58 90 82z','#d9953f')+P('M44 70l8 8M58 67l8 9M72 69l7 8','none','#f6d9a0',4)+''.join(f'<circle cx="{x}" cy="24" r="4" fill="#dfe6ea"/>' for x in(28,44,60)))
mon('m-buoc-chin',P('M8 78C4 44 40 30 76 34 108 36 118 62 108 80 80 98 30 98 8 78z','#d9953f')+P('M30 48q8 12 6 24M52 42q8 14 6 28M74 42q8 14 6 26','none','#f6d9a0',7)+P('M40 24q-6 -8 0 -16M64 22q-6 -8 0 -16','none','#c9b78e',4))
# BẢO QUẢN
ca=lambda c,v:P('M8 60Q44 26 86 52L112 34 106 60 112 86 86 68Q44 94 8 60z',c)+'<circle cx="28" cy="56" r="4" fill="#22160f"/>'+P('M44 44q8 16 0 32M58 44q8 16 0 32M72 48q6 12 0 24','none',v,3)
mon('m-cakho',P('M6 14H114','none','#8f5f33',6)+P('M60 14V26','none','#7a6a4a',3)+g(0,0,0,nho(ca('#c9a06a','#9a7440'),6,16,.9))+mt(100,100,9) if 'mt' in globals() else '')
tuyet=lambda x,y,r:P(''.join(f'M{x-math.cos(a)*r:.0f} {y-math.sin(a)*r:.0f}L{x+math.cos(a)*r:.0f} {y+math.sin(a)*r:.0f}' for a in(0,1.047,2.094)),'none','#4fa9d8',3.5)
nangn=lambda x,y,r:f'<circle cx="{x}" cy="{y}" r="{r}" fill="#f6b92c"/>'+P(''.join(f'M{x+math.cos(a)*r*1.3:.0f} {y+math.sin(a)*r*1.3:.0f}L{x+math.cos(a)*r*1.7:.0f} {y+math.sin(a)*r*1.7:.0f}' for a in [i*math.pi/4 for i in range(8)]),'none','#f6b92c',3)
mon('m-cakho',P('M6 34H114','none','#8f5f33',5)+P('M60 34V48','none','#7a6a4a',3)+nho(ca('#c9a06a','#9a7440'),6,26,.9)+nangn(98,16,8))
mon('m-namkho',E(60,88,50,18,'#b98a45')+E(60,84,42,13,'#e0c08a')+''.join(g(x,y,a,mu(17,'#6b4a34','#d9b98a')) for x,y,a in((40,82,-14),(66,86,8),(86,80,18),(54,70,4)))+nangn(98,22,9))
mon('m-mut',P('M28 34H92V98a10 10 0 0 1 -10 10H38a10 10 0 0 1 -10 -10z','#d8425a')+P('M24 18H96V36H24z','#f2e6c8','#cdb27a',2)+P('M36 54H84V86H36z','#fffdf7')+'<circle cx="60" cy="70" r="9" fill="#d8425a"/>'+P('M60 61q4 -8 10 -7','none',G1,4))
mon('m-ruocmuoi',P('M30 30H90V96a12 12 0 0 1 -12 12H42a12 12 0 0 1 -12 -12z','#dff0f6','#8aa4b0',4)+P('M34 46H86V94a10 10 0 0 1 -10 10H44a10 10 0 0 1 -10 -10z','#cfd98a')+''.join(P(f'M{x} {y}q10 -10 20 0t18 2','none',c,6) for x,y,c in((38,60,'#8fae4a'),(42,76,'#6f8f3a'),(38,90,'#a9bb62')))+P('M26 14H94V32H26z','#c8463c'))
mon('m-thitda',P('M14 30H106V104H14z','#d8ecf6','#8ab4c9',4)+P('M34 60C40 42 82 44 88 62 92 82 70 92 52 88 38 86 30 74 34 60z','#d8606a')+P('M46 66q14 -10 30 0','none','#fbdada',5)+tuyet(28,18,9)+tuyet(60,16,9)+tuyet(92,18,9))
mon('m-sua',P('M10 10H110V112H10z','#eef3f5','#9fb4bd',4)+P('M42 48L52 34H72L82 48V100H42z','#fff','#8aa4b0',3)+P('M42 62H82V84H42z','#4fa9d8')+tuyet(26,28,8)+tuyet(96,28,8))
mon('m-comthiu',P('M14 60H106Q100 100 74 104H46Q20 100 14 60z','#5b7fa8')+P('M18 60Q30 36 60 38T102 60z','#fffdf7')+nangn(96,20,10)+P('M30 28q-6 -7 0 -14M46 26q-6 -7 0 -14','none','#e0a05a',4))
mon('m-banhtui',nho(lat,24,26,.6)+P('M16 24Q60 34 104 24L108 108Q60 116 12 108z','#cfe6f0','#8aa4b0',3,' opacity=".6"')+P('M36 22Q60 6 84 22','none','#8aa4b0',4)+''.join(P(f'M{x} {y}q-5 7 0 10 5 -3 0 -10z','#4fa9d8') for x,y in((26,50),(94,60),(30,86),(90,90))))
# CẢNH
def hang(b):return CSS+'<rect width="640" height="360" fill="#5b5348"/>'+P('M0 0H640V120Q600 60 560 96T470 70 380 92 280 54 190 96 100 66 0 124z','#473f36')+E(330,170,250,120,'#8a7c66')+E(330,176,190,88,'#b3a283')+P('M0 280Q160 250 330 272T640 262V360H0z','#6d5a42')+''.join(P(f'M{x} {y}l10 {h} 10 {-h}z','#473f36') for x,y,h in((150,82,44),(250,60,54),(420,78,40),(520,82,50)))+b
nr=lambda x,y,s:nho(g(0,0,0,namr(120,54)),x,y,s)
ongc=f'<g transform="translate(46 156) scale(1.12)">{ruot("ong")}</g>'
canh('5-1',hang(P('M250 306Q420 280 620 306V330H250z','#d9b95a')+nr(360,308,.95)+nr(470,312,.7)+nho(trung(),420,312,1)+nho(trung(),540,314,.8)+ongc))
canh('5-2',nen('#a9dcf2','#5f9c4a')+cay('thong',540,300,.62)+cay('thong',450,290,.5)+f'<g transform="translate(330 226) scale(.95)">{ruot("mon/m-la1")}</g>'+nv('dom',90,130,1.45))
canh('5-3','<rect width="640" height="360" fill="#fbeccb"/>'+CSS+P('M0 286H640V360H0z','#c98f5a')+P('M0 280H640V290H0z','#a87d4e')+''.join(f'<g transform="translate({x} {y}) scale({s})">{ruot("mon/"+i)}</g>' for i,x,y,s in(('m-buoc-u',250,182,.95),('m-buoc-chin',390,196,.95),('m-buoc-men',520,176,.95)))+nv('mam',60,140,1.45))
canh('5-4','<rect width="640" height="360" fill="#e9eef0"/>'+CSS+P('M0 286H640V360H0z','#c98f5a')+P('M0 280H640V290H0z','#a87d4e')+f'<g transform="translate(300 150) scale(1.15)">{ruot("mon/m-lat")}</g><g transform="translate(460 150) scale(1.15)">{ruot("mon/m-moc")}</g>'+ongc)
