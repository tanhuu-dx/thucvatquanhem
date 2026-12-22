# Tranh Vùng 4: ánh sáng, khí, phân bón, chuỗi thức ăn. Chạy: python3 cong-cu/ve-vung-4.py
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ve-vung-3.py')).read().split('# CÀ RỐT')[0])
random.seed(4)
la3=lambda c,s=1,v='#cfe8a6':P('M0 0V-16','none','#7ba544',3)+''.join(g(0,-14,a,P('M0 0C-15 -8 -15 -26 0 -40 15 -26 15 -8 0 0z',c)+P('M0 0V-34','none',v,1.6),s) for a in(-78,0,78))
# ĐẬU XANH: lá ba lá chét, hoa vàng, quả dài
b=P('M200 402Q194 280 202 130M200 330Q160 300 134 262M200 290Q244 262 268 222M201 220Q170 200 152 172','none','#7ba544',8)
for i,(x,y,a) in enumerate(((134,262,-40),(150,276,-100),(268,222,40),(250,240,100),(152,172,-36),(202,136,0),(200,340,70),(200,300,-60),(202,210,66),(202,170,-70),(202,160,60),(170,300,-120))):b+=g(x,y,a,la3((G1,G2,G3)[i%3]),1.25)
qd=P('M0 0Q10 34 2 74Q-8 36 -6 2z','#7a8f3a')+P('M0 8Q4 36 1 64','none','#a9bb62',2);hd=E(-6,0,9,7,'#f4d13d',-20)+E(6,0,9,7,'#f7dd62',20)+E(0,4,5,6,'#d9b024')
b+=''.join(g(x,y,a,qd) for x,y,a in((196,250,18),(206,252,-10),(262,236,-16),(142,276,14),(206,186,-24)))+''.join(g(x,y,0,hd,1.1) for x,y in((180,196),(226,268),(212,150),(166,248)))
out('dau-xanh',b,reto()+''.join(f'<circle cx="{x}" cy="{y}" r="6" fill="#e7b98f"/>' for x,y in((150,440),(172,424),(242,430),(262,452),(196,462),(214,446))),'60 50 290 460')
# CẢI XANH
lacai=lambda L,c:P(f'M-6 0L-4 {-L*.5:.0f}h8L6 0z','#dcebb4')+P(f'M0 {-L*.28:.0f}C-20 {-L*.3:.0f} -36 {-L*.44:.0f} -34 {-L*.58:.0f} -46 {-L*.68:.0f} -34 {-L*.8:.0f} -28 {-L*.86:.0f} -20 {-L} 20 {-L} 28 {-L*.86:.0f} 34 {-L*.8:.0f} 46 {-L*.68:.0f} 34 {-L*.58:.0f} 36 {-L*.44:.0f} 20 {-L*.3:.0f} 0 {-L*.28:.0f}z',c)+P(f'M0 -6V{-L*.92:.0f}M0 {-L*.5:.0f}l-22 -16M0 {-L*.5:.0f}l22 -16M0 {-L*.68:.0f}l-18 -14M0 {-L*.68:.0f}l18 -14','none','#dcebb4',3)
b=''.join(g(200,402,a,lacai(L,c)) for a,L,c in((-64,150,G2),(64,150,G2),(-44,185,G1),(44,185,G1),(-24,212,G3),(24,212,G3),(0,226,'#7dbd63')))
out('cai-xanh',b,reto(200,398),'30 160 340 350')
# HƯỚNG DƯƠNG
lahd=lambda c:P('M0 0C-34 -10 -42 -44 0 -86 42 -44 34 -10 0 0z',c)+P('M0 0V-76M0 -16l-20 -12M0 -16l20 -12M0 -36l-18 -14M0 -36l18 -14','none','#bfe194',2.2)
b=P('M200 402Q194 260 200 130','none','#6f9a3f',13)+''.join(g(x,y,a,lahd(c),s) for x,y,a,c,s in((200,360,-70,G2,1.05),(200,346,70,G1,1.05),(198,300,-62,G1,1),(198,284,62,G2,1),(198,236,-54,G3,.8),(198,224,54,G1,.8)))
b+=g(200,104,0,''.join(f'<path d="M0 -26C-13 -42 -9 -68 0 -80 9 -68 13 -42 0 -26z" transform="rotate({i*20})" fill="#f0b323"/>' for i in range(18))+''.join(f'<path d="M0 -24C-11 -38 -8 -60 0 -70 8 -60 11 -38 0 -24z" transform="rotate({i*20+10})" fill="#fbd044"/>' for i in range(18))+'<circle r="36" fill="#6d4429"/>'+''.join(f'<circle cx="{math.sqrt(i)*4.6*math.cos(i*2.4):.1f}" cy="{math.sqrt(i)*4.6*math.sin(i*2.4):.1f}" r="2.2" fill="#c98f4a"/>' for i in range(50)))
out('huong-duong',b,reto(),'60 16 280 494')
# LƯỠI HỔ: lá dày, đứng, vằn ngang, viền vàng
def lh(L,w):
    d=f'M{-w*.7:.0f} 0C{-w} {-L*.4:.0f} {-w} {-L*.75:.0f} 0 {-L}C{w} {-L*.75:.0f} {w} {-L*.4:.0f} {w*.7:.0f} 0z'
    return P(d,'#4a7f45','#e3d06a',5)+''.join(P(f'M{-w*.62:.0f} {-y}q{w*.3:.0f} -8 {w*.6:.0f} 0t{w*.6:.0f} 0','none','#a9c79a',4) for y in range(18,int(L*.76),22))
b=''.join(g(x,402,a,lh(L,w)) for x,a,L,w in((160,-13,200,22),(244,14,190,22),(182,-5,275,25),(222,6,250,25),(202,1,310,26),(140,-24,120,17),(264,25,130,17)))
out('luoi-ho',b,P('M120 412Q200 396 284 412','none','#d9a45a',14)+reco(200,404,1),'70 80 260 430')
# CỎ GÀ: bò sát đất, chạm đất là ra rễ, bông xòe như ngón tay
lco=lambda L,c:P(f'M-3 0Q-4 {-L*.6:.0f} 6 {-L}Q5 {-L*.5:.0f} 4 0z',c)
b=P('M30 398Q120 380 200 398T372 396','none','#a58a4a',6)
for i,x in enumerate((50,96,142,200,246,300,350)):b+=''.join(g(x,397,a,lco(L,(G1,G2,G3)[(i+k)%3]),1) for k,(a,L) in enumerate(((-46,56),(-20,76),(6,86),(30,70),(54,52))))
for x,h in((96,120),(200,150),(300,126)):b+=P(f'M{x} 396V{396-h}','none','#8fae4a',4)+''.join(g(x,396-h,a,P('M0 0Q3 -26 0 -52','none','#8a6a8a',5)+P('M0 0Q3 -26 0 -52','none','#b79ab0',5,' stroke-dasharray="1 7"')) for a in(-66,-26,18,60))
out('co-ga',b,''.join(P(f'M{x} 398q-8 30 -20 52M{x} 398q0 36 2 70M{x} 398q8 30 22 50','none','#dcb983',3.5) for x in(50,96,142,200,246,300,350)),'10 150 380 330')
# CHẬU ĐẬU ở nhiều tình trạng (dùng cho 4.1 và 4.4)
def chau(id,h=150,n=6,mau=lambda i:(G1,G2,G3)[i%3],ru=0,ng=0,s=1,day=6,than='#7ba544',dat='#6d4429',them='',mep='',cuong=6):
    y0=238;b=''
    pt=lambda t:(120+ng*t*t,y0-h*t)
    x1,y1=pt(1);b+=P(f'M120 {y0}Q{120+ng*.05:.0f} {y0-h*.55:.0f} {x1:.0f} {y1:.0f}','none',than,day)
    for i in range(n):
        t=(i+1)/n;x,y=pt(t);k=(-1,1)[i%2];a=k*(58-22*t+ru) if i<n-1 else ru*.8
        cu=0 if i==n-1 else cuong;l=P(f'M0 0V{-cu}','none',than,3)+g(0,-cu,0,la3(mau(i),s*(1.12-.25*t)))
        if mep:l+=''.join(g(0,-14-cu,q,P(f'M-9 {-30*s:.0f}Q0 {-46*s:.0f} 9 {-30*s:.0f} 0 {-34*s:.0f} -9 {-30*s:.0f}z',mep)) for q in(-78,0,78))
        b+=g(round(x,1),round(y,1),a,l)
    b+=E(120,231,56,8,dat)+them+P('M64 236H176L164 306H76z','#c8703f')+P('M58 231Q120 247 182 231V248H58z','#d98452')
    open(f'{R}/chau/{id}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 312">{b}</svg>\n')
Y=lambda i,n=2:('#e3c94a','#c9cf5a')[i%2] if i<n else (G3,'#8cc06a')[i%2]
kh='#c9a878'
chau('non',62,3,s=.72,day=5)
chau('khoe',178,6,s=1.02,cuong=20)
chau('toi',196,5,lambda i:('#dbe39a','#e6e6a4')[i%2],ng=34,s=.5,day=4,than='#d7dfa0')
chau('kho',104,5,lambda i:('#a8a04c','#b9a552')[i%2],ru=72,s=.85,than='#a3a24e',dat=kh,them=P('M84 229l14 5 10 -6M126 234l12 -6 16 4','none','#8a6a44',2))
chau('bi',84,4,lambda i:('#d9c95a','#b8b457')[i%2],ru=26,s=.72)
chau('doi',98,6,lambda i:Y(i,3),s=.62,day=4,dat='#b9b3a4',them=''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="#8f8a7c"/>' for x,y in((90,230),(108,233),(134,233),(152,230))))
chau('lanh',70,4,lambda i:('#6f8f5c','#7c9a5f')[i%2],ru=30,s=.62,them='')
chau('yeu',86,4,lambda i:('#d8cf86','#c4a95a')[i%2],ru=70,s=.6,day=4,than='#b9b56a',dat=kh)
chau('chay',120,6,lambda i:(G2,'#6f9a4a')[i%2],ru=20,s=.85,mep='#8a5a2f',them=''.join(E(x,y,5,2.4,'#fff') for x,y in((84,229),(100,233),(140,233),(156,229),(120,235))))
chau('vang',112,6,lambda i:Y(i,3),s=.72,day=5)
# BIỂU TƯỢNG
mt=lambda x,y,r:f'<circle cx="{x}" cy="{y}" r="{r}" fill="#f6b92c"/>'+P(''.join(f'M{x+math.cos(a)*r*1.3:.0f} {y+math.sin(a)*r*1.3:.0f}L{x+math.cos(a)*r*1.65:.0f} {y+math.sin(a)*r*1.65:.0f}' for a in [i*math.pi/4 for i in range(8)]),'none','#f6b92c',r*.22)
def bot(x,y,r,chu,c,v='#fff'):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{v}" stroke-width="3"/><text x="{x}" y="{y+r*.3:.0f}" font-family="Arial,sans-serif" font-weight="700" font-size="{r*.78:.0f}" text-anchor="middle" fill="#fff">{chu}</text>'
OX=lambda x,y,r=20:bot(x,y,r,'O₂','#2f6fb0');CO=lambda x,y,r=22:bot(x,y,r,'CO₂','#6a5a86')
mui=lambda d,c:P(d,'none',c,7)
laicon=P('M10 78C24 34 74 22 112 44 96 92 48 106 10 78z',G1)+P('M10 78Q56 72 104 50','none','#cfe8a6',3)
mon('y-nang',mt(60,60,28));mon('y-nuoc',P('M60 12C40 44 26 60 26 78a34 32 0 0 0 68 0C94 60 80 44 60 12z','#4fa9d8')+P('M42 76a18 18 0 0 0 14 18','none','#cfeaf7',6))
mon('y-khi',P('M12 44H74a15 15 0 1 0 -14 -20M12 64H96a14 14 0 1 1 -13 19M12 84H58a12 12 0 1 1 -11 16','none','#6aa6c4',7))
mon('y-khoang',P('M10 50Q60 30 110 50V104H10z','#7d5335')+''.join(f'<path d="M{x} {y}l7 -9 9 4 1 10 -9 5z" fill="{c}"/>' for x,y,c in((26,68,'#f6c445'),(52,60,'#e2506f'),(78,70,'#8fd0ea'),(36,92,'#b7e08a'),(64,90,'#f6c445'),(88,94,'#e2506f'))))
mon('y-am',P('M48 20a12 12 0 0 1 24 0V70a22 22 0 1 1 -24 0z','#fff','#7a6a4a',4)+'<circle cx="60" cy="88" r="14" fill="#e0533f"/>'+P('M60 84V40','none','#e0533f',8)+P('M78 30h10M78 44h10M78 58h10','none','#7a6a4a',4))
mon('x-keo',P('M36 60L10 42 14 60 8 78zM84 60l26 -18 -4 18 6 18z','#f49ab6')+'<circle cx="60" cy="60" r="28" fill="#e2506f"/>'+P('M42 46Q60 60 44 78M62 34Q80 60 64 86','none','#fff',6))
mon('x-nuocngot',P('M36 34H84L78 110H42z','#c8463c')+P('M34 26H86V36H34z','#e8ecef')+P('M62 26L74 4','none','#f6c445',6)+P('M40 60H81L79 82H42z','#fff')+'<circle cx="60" cy="71" r="7" fill="#c8463c"/>')
mon('x-ao',ruot('mon/v-ao'))
# Thí nghiệm công bằng: hai chậu nhỏ, biểu tượng kèm theo
def hc(id,a,b_):
    c1=lambda x:P(f'M{x-17} 84h34l-5 28h-24z','#c8703f')+P(f'M{x} 84V58','none','#7ba544',4)+E(x-9,60,10,5.5,G1,-24)+E(x+9,56,10,5.5,G3,24)
    t={'n':lambda x,y:mt(x,y,7),'d':lambda x,y:P(f'M{x-9} {y-9}h18v18h-18z','#3c3a4a'),'t':lambda x,y:g(x,y,0,P('M0 -10C-6 -2 -9 3 -9 6a9 8 0 0 0 18 0C9 3 6 -2 0 -10z','#4fa9d8'),.9),'k':lambda x,y:g(x,y,0,P('M0 -10C-6 -2 -9 3 -9 6a9 8 0 0 0 18 0C9 3 6 -2 0 -10z','#e4e4e0','#8d8a80',2)+P('M-11 12L11 -12','none','#b8334f',3.5),.9)}
    mon(id,P('M60 8V112','none','#cdbf9f',2,' stroke-dasharray="4 5"')+''.join(c1(x)+''.join(t[k](x-12+i*24,24) for i,k in enumerate(s)) for x,s in((30,a),(90,b_))))
hc('hc-1','nt','nk');hc('hc-2','nt','dt');hc('hc-3','nt','dk');hc('hc-4','nk','dt');
# Khí ra vào lá
mon('k-co2vao',laicon+CO(24,24,20)+mui('M44 40L62 56M48 57l15 1 -1 -15','#6a5a86'))
mon('k-oxyra',laicon+OX(94,20,18)+mui('M58 60L76 36M61 36l16 -1 1 15','#2f6fb0'))
mon('k-oxyvao',laicon+OX(24,24,18)+mui('M44 40L62 56M48 57l15 1 -1 -15','#2f6fb0'))
mon('k-co2ra',laicon+CO(94,22,20)+mui('M52 66L70 42M55 42l16 -1 1 15','#6a5a86'))
mon('k-nang',laicon+mt(30,24,14)+mui('M44 40l12 12','#f6b92c'))
mon('k-ngaydem',P('M60 6A54 54 0 0 0 60 114z','#bfe6f7')+P('M60 6A54 54 0 0 1 60 114z','#2f3a63')+mt(34,60,11)+P('M88 44a18 18 0 1 0 8 30 15 15 0 0 1 -8 -30z','#f4e6a8'))
mon('k-lokhi',P('M0 0H120V120H0z','#8cc06a')+P('M60 14C18 28 18 92 60 106 38 84 38 36 60 14zM60 14C102 28 102 92 60 106 82 84 82 36 60 14z','#5d9a4c','#3f7a37',3)+P('M60 20C46 40 46 80 60 100 74 80 74 40 60 20z','#22452a')+CO(60,60,15))
mon('k-luc',P('M0 0H120V120H0z','#cfe8a6')+''.join(E(x,y,17,10,'#3f8239',a,' stroke="#2f6b30" stroke-width="2"') for x,y,a in((30,30,20),(76,24,-16),(44,62,-20),(92,60,24),(28,94,10),(74,96,-12)))+mt(100,14,8))
mon('k-duong',''.join(P(f'M{x} {y}l18 -9 18 9v18l-18 9 -18 -9z','#fff','#c9b78e',2.5)+P(f'M{x} {y}l18 9 18 -9M{x+18} {y+9}v18','none','#c9b78e',2.5) for x,y in((24,68),(60,68),(42,40))))
# Thú trong chuỗi thức ăn
mat=lambda x,y,r=5:f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff"/><circle cx="{x+1}" cy="{y}" r="{r*.55:.1f}" fill="#22160f"/>'
mon('t-co',P('M4 104H116V116H4z','#8a5a3b')+''.join(g(x,106,a,lco(L,c)) for x,a,L,c in((16,-14,60,G2),(28,6,78,G1),(42,-6,90,G3),(56,8,72,G2),(68,-8,96,G1),(82,10,80,G3),(96,-4,64,G2),(106,14,54,G1))))
mon('t-chauchau',P('M46 74L80 28 104 92','none','#5c8f36',8)+P('M20 66C24 46 44 44 100 62 108 66 106 74 98 76 60 88 24 90 20 66z','#7fb54a')+P('M44 58Q78 54 112 70 80 82 48 74z','#a9cf6a','#5c8f36',2)+E(24,60,15,17,'#8fc458')+mat(20,54,5)+P('M18 44Q14 24 2 16M26 44Q28 24 20 10','none','#5c8f36',3)+P('M34 82l-8 20M56 84l-2 18','none','#5c8f36',5))
mon('t-ech',E(60,78,40,26,'#6fa844')+E(60,86,28,17,'#dfe9b4')+E(24,92,15,12,'#5f9438')+E(96,92,15,12,'#5f9438')+P('M12 104h26M82 104h26','none','#5f9438',8)+E(60,52,32,22,'#7fb952')+'<circle cx="40" cy="34" r="12" fill="#7fb952"/><circle cx="80" cy="34" r="12" fill="#7fb952"/>'+mat(40,33,7)+mat(80,33,7)+P('M38 58Q60 72 82 58','none','#3f6a26',3.5))
mon('t-ran',P('M12 104Q34 84 58 100T104 88Q118 66 92 60T50 48Q38 28 66 24','none','#a9743a',15)+P('M12 104Q34 84 58 100T104 88Q118 66 92 60T50 48Q38 28 66 24','none','#dcb06a',5,' stroke-dasharray="3 13"')+E(74,24,17,11,'#a9743a',4)+mat(78,20,4)+P('M90 26l14 2M104 28l7 -4M104 28l7 4','none','#b8334f',2.5))
mon('t-dieuhau',P('M60 44C40 14 14 12 2 24 14 28 14 34 10 40 24 40 24 48 22 54 40 50 50 62 60 66 70 62 80 50 98 54 96 48 96 40 110 40 106 34 106 28 118 24 106 12 80 14 60 44z','#8a5a34')+E(60,62,15,24,'#a9764a')+P('M50 82l-8 26 18 -8 18 8 -8 -26z','#7a4a28')+'<circle cx="60" cy="36" r="14" fill="#e9d6b4"/>'+mat(55,33,4)+mat(66,33,4)+P('M55 40h11l-5 11z','#e8a52c')+P('M52 88v8M68 88v8','none','#e8a52c',4))
mon('t-sau',''.join(f'<circle cx="{18+i*17}" cy="{74-(8 if i%2 else 0)}" r="14" fill="{("#9ccb4e","#7fb53c")[i%2]}"/>' for i in range(6))+mat(108,60,5)+mat(96,60,4)+P('M104 50l5 -14M95 50l-2 -14','none','#5c8f36',3)+P('M6 96Q60 84 114 98 60 112 6 96z',G2))
mon('t-trau',E(62,70,42,25,'#5b5560')+P('M34 86v24M50 90v20M76 90v20M92 86v24','none','#4a4550',10)+E(20,54,17,15,'#6a6470')+E(12,60,9,8,'#8d8792')+P('M20 42Q0 34 4 16M28 42Q46 30 40 14','none','#e5dcc4',6)+mat(20,50,4)+P('M104 62q10 14 4 30','none','#4a4550',5))
mon('t-chimsau',P('M30 60Q40 30 70 34 98 38 96 66 86 92 56 88 34 84 30 60z','#7fa84a')+P('M34 66L6 82 12 58z','#5f8636')+P('M52 56Q74 46 88 68 66 84 52 56z','#5f8636')+E(66,80,18,9,'#eef0d0')+'<circle cx="86" cy="42" r="15" fill="#8fb957"/>'+mat(90,38,4.5)+P('M99 42l17 4 -16 4z','#5b4a34')+P('M58 88v14M68 88v14','none','#a9763a',4))
mon('t-meo',E(56,82,34,24,'#e79a4a')+'<circle cx="80" cy="46" r="24" fill="#e79a4a"/>'+P('M60 34l0 -24 18 13zM100 34l0 -24 -18 13z','#e79a4a')+mat(72,44,5)+mat(90,44,5)+P('M77 56q4 5 8 0','none','#6b3f1a',2.5)+P('M24 90Q0 80 12 52','none','#e79a4a',10)+P('M44 62v16M56 60v14','none','#b86f2a',5)+P('M46 104h12M72 104h12','none','#c97f32',8))
mon('t-namdat',P('M4 92H116V116H4z','#6d4a30')+P('M12 98q20 -12 40 0t40 0','none','#e9dcc0',3)+P('M20 90Q50 70 96 84 70 100 20 90z','#a5703a')+''.join(P(f'M{x-6} 88L{x-4} {y}h8L{x+6} 88z','#f3e6cc')+P(f'M{x-r} {y+3}Q{x} {y-r*1.7:.0f} {x+r} {y+3}z','#c98a5a') for x,y,r in((44,58,20),(76,48,24))))
canh4=lambda:''
# CẢNH
def dc(id,x,y,s):return f'<g class="g"><svg x="{x-120*s:.0f}" y="{y-306*s:.0f}" width="{240*s:.0f}" height="{312*s:.0f}" viewBox="0 0 240 312">{ruot("chau/"+id)}</svg></g>'
ongc=f'<g transform="translate(50 150) scale(1.15)">{ruot("ong")}</g>'
bandai=P('M250 292H600V308H250z','#b07a45')+P('M270 308h16v40h-16zM566 308h16v40h-16z','#8f5f33')
canh('4-1',nen()+bandai+dc('khoe',340,292,.72)+dc('kho',500,292,.72)+ongc)
canh('4-2',nen()+g(420,330,0,lahd(G1),3.1)+P('M384 176h72v52h-72z','#fffdf7','#7a6a4a',4)+E(420,176,42,9,'#c9d8de')+P('M396 158q-8 -12 0 -22M420 156q-8 -12 0 -22M444 158q-8 -12 0 -22','none','#fff',5)+''.join(E(x,y,9,6,'#2f6b30',a) for x,y,a in((360,230,20),(480,226,-20),(400,256,0),(444,262,10)))+nv('mam',80,150,1.4))
canh('4-3',nen('#2f3a63','#3f6a4a').replace('#fff1cf','#6a6f9a').replace('fill="#ffd45c"/>','fill="#f4e6a8"/>').replace('#9ccf7a','#5a8060')+cay('huong-duong',470,300,.56)+cay('luoi-ho',330,310,.42)+OX(250,120,18)+CO(380,90,20)+nv('dom',60,120,1.45))
canh('4-4',nen()+bandai+dc('vang',330,292,.7)+dc('khoe',430,292,.7)+dc('chay',530,292,.7)+ongc)
canh('4-5',nen()+''.join(g(x,300+(x%3)*6,(x%7-3)*4,lco(46+x%5*8,(G1,G2,G3)[x%3]),1.2) for x in range(220,636,13))+''.join(f'<g transform="translate({x} {y}) scale({s})">{ruot("mon/"+i)}</g>' for i,x,y,s in(('t-chauchau',260,220,.6),('t-ech',360,250,.7),('t-ran',470,232,.8),('t-dieuhau',420,60,.95)))+nv('mam',60,150,1.3))
