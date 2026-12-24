#!/usr/bin/env python3
"""Ghép hình cho ba lựa chọn ở nhịp Đoán: tranh/doan/<trạm>-<0..2>.webp, từ các ảnh 3D đã có.
Chạy: python3 cong-cu/ghep-doan.py [trạm...]   (cần Pillow)
Mỗi hình là một nền và danh sách món; toạ độ trên khung 360 x 270, y là đáy của món."""
import sys, math, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

GOC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
R, C, K = 360, 270, 2
THU = {'c': 'cay/{}-vuon', 'r': 'cay/{}', 'm': 'mon/{}', 'h': 'chau/{}', 'n': 'noi/{}', 'o': 'hoa/{}', 'k': 'canh/{}', '': '{}'}


def doc(ma):
    thu, _, ten = ma.rpartition('/')
    im = Image.open(f'{GOC}/tranh/{THU[thu].format(ten)}.webp').convert('RGBA')
    return im.crop(im.getbbox())


def doc_dai(mau):  # dải màu dọc: [(vị trí 0..1, màu), ...]
    im = Image.new('RGB', (1, C))
    for y in range(C):
        t = y / C
        for (a, ma), (b, mb) in zip(mau, mau[1:]):
            if a <= t <= b:
                p = (t - a) / (b - a or 1)
                im.putpixel((0, y), tuple(round(x + (z - x) * p) for x, z in zip(ma, mb)))
    return im.resize((R * K, C * K), Image.BICUBIC).convert('RGBA')


TROI, TROI2, CO, CO2, DAT, DAT2 = (143, 211, 245), (226, 244, 252), (150, 211, 92), (112, 184, 66), (134, 87, 52), (101, 62, 36)
NEN = {
    'troi': [(0, TROI), (.72, TROI2), (.72, CO), (1, CO2)],
    'dat': [(0, TROI), (.44, TROI2), (.44, CO), (.5, CO2), (.5, DAT), (1, DAT2)],
    'nuoc': [(0, TROI), (.38, TROI2), (.38, (104, 190, 222)), (.86, (44, 124, 178)), (.86, (110, 84, 62)), (1, (84, 62, 46))],
    'bun': [(0, TROI), (.6, TROI2), (.6, (128, 104, 88)), (1, (92, 72, 60))],
    'doi': [(0, TROI), (.62, (250, 238, 214)), (.62, (214, 160, 104)), (1, (176, 118, 72))],
    'dem': [(0, (24, 32, 82)), (.72, (58, 74, 138)), (.72, (52, 104, 62)), (1, (34, 74, 44))],
    'toi': [(0, (46, 46, 66)), (.74, (66, 64, 88)), (.74, (84, 66, 60)), (1, (62, 48, 44))],
    'phong': [(0, (253, 240, 212)), (.74, (249, 228, 188)), (.74, (206, 152, 98)), (1, (180, 124, 74))],
    'lanh': [(0, (214, 236, 250)), (1, (170, 210, 238))],
    'trang': [(0, (255, 252, 243)), (1, (250, 240, 216))],
    'nang': [(0, (255, 214, 130)), (.72, (255, 243, 210)), (.72, (222, 196, 120)), (1, (196, 164, 92))],
}


class Khung:
    def __init__(s, nen):
        s.im = doc_dai(NEN[nen])

    def lop(s, ve, mo=0):
        l = Image.new('RGBA', s.im.size)
        ve(ImageDraw.Draw(l))
        s.im.alpha_composite(l.filter(ImageFilter.GaussianBlur(mo * K)) if mo else l)

    def mon(s, ma, x, y, cao, rong=None, xoay=0, lat=False, mo=1, xam=0, cat=None, bong=True):
        im = doc(ma)
        if cat: im = im.crop([round(v * (im.width if i % 2 == 0 else im.height)) for i, v in enumerate(cat)])
        if lat: im = im.transpose(Image.FLIP_LEFT_RIGHT)
        t = min(cao / im.height, (rong or 340) / im.width) * K
        im = im.resize((max(1, round(im.width * t)), max(1, round(im.height * t))), Image.LANCZOS)
        if xam:
            a = im.getchannel('A'); im = ImageEnhance.Color(im.convert('RGB')).enhance(1 - xam).convert('RGBA'); im.putalpha(a)
        if xoay: im = im.rotate(xoay, expand=True, resample=Image.BICUBIC)
        if mo < 1: im.putalpha(im.getchannel('A').point(lambda v: round(v * mo)))
        if bong: s.bau(x, y - 2, im.width / K * .36, 6, (30, 50, 20, 70), 4)
        s.im.alpha_composite(im, (max(0, round(x * K - im.width / 2)), max(0, round(y * K - im.height)))) if im.width <= R * K else None

    def bau(s, x, y, a, b, mau, mo=0):
        s.lop(lambda d: d.ellipse([(x - a) * K, (y - b) * K, (x + a) * K, (y + b) * K], fill=mau), mo)

    def cheo(s, x=180, y=135, r=62):
        for w, m in ((26, (255, 255, 255, 235)), (16, (211, 47, 47, 255))):
            def ve(d):
                for a, b in ((-1, 1), (1, -1)):
                    p = [((x + a * -r) * K, (y - r) * K), ((x + a * r) * K, (y + r) * K)]
                    d.line(p, fill=m, width=w * K)
                    for q in p: d.ellipse([q[0] - w * K / 2, q[1] - w * K / 2, q[0] + w * K / 2, q[1] + w * K / 2], fill=m)
            s.lop(ve)

    def ten(s, x1, y1, x2, y2, mau=(255, 138, 0, 255), day=11):  # mũi tên
        g = math.atan2(y2 - y1, x2 - x1); r = day * 2.3
        for them, m in ((5, (255, 255, 255, 235)), (0, mau)):
            def ve(d):
                xc, yc = x2 - math.cos(g) * r, y2 - math.sin(g) * r
                d.line([(x1 * K, y1 * K), (xc * K, yc * K)], fill=m, width=(day + them) * K)
                q = r + them
                d.polygon([((x2 + math.cos(g) * them) * K, (y2 + math.sin(g) * them) * K)] + [((xc + math.cos(g + e) * q) * K, (yc + math.sin(g + e) * q) * K) for e in (1.75, -1.75)], fill=m)
            s.lop(ve)

    def chu(s, c, x, y, co=90, mau=(46, 94, 44, 255)):
        f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', co * K)
        s.lop(lambda d: d.text((x * K, y * K), c, font=f, fill=mau, anchor='mm', stroke_width=5 * K, stroke_fill=(255, 255, 255, 240)))

    def kinh(s, x, y, r=48):  # kính lúp
        def ve(d):
            d.line([((x + r * .7) * K, (y + r * .7) * K), ((x + r * 1.7) * K, (y + r * 1.7) * K)], fill=(120, 72, 40, 255), width=16 * K)
            d.ellipse([(x - r) * K, (y - r) * K, (x + r) * K, (y + r) * K], outline=(120, 72, 40, 255), width=9 * K, fill=(210, 240, 255, 60))
        s.lop(ve)

    def net(s, diem, day, mau):  # nét cong tròn đầu
        def ve(d):
            for (a, b), (c, e) in zip(diem, diem[1:]):
                d.line([(a * K, b * K), (c * K, e * K)], fill=mau, width=round(day * K))
                for u, v in ((a, b), (c, e)): d.ellipse([(u - day / 2) * K, (v - day / 2) * K, (u + day / 2) * K, (v + day / 2) * K], fill=mau)
        s.lop(ve)

    def hop(s, x, y, a, b, mau, bo=14, vien=None):
        s.lop(lambda d: d.rounded_rectangle([x * K, y * K, (x + a) * K, (y + b) * K], bo * K, fill=mau, outline=vien, width=4 * K))


def day(k, ma, xs, y, cao, **t):
    for x in xs: k.mon(ma, x, y, cao, **t)


RE = (226, 190, 138, 255)
VE = {}


def don(ma, nen, *mon):  # hình chỉ gồm các món xếp cạnh nhau
    def ve(k):
        for m in mon: k.mon(*m[:4], **(m[4] if len(m) > 4 else {}))
    VE[ma] = (nen, ve)


# Vùng 1
don('1-1-0', 'troi', ('c/dam-but', 180, 236, 170)); don('1-1-1', 'troi', ('c/tre', 180, 236, 200)); don('1-1-2', 'troi', ('c/rau-muong', 180, 236, 150))


def ve(ma, nen, f): VE[ma] = (nen, f)


ve('1-2-0', 'troi', lambda k: (k.mon('m/l-dam-but', 125, 205, 150, xoay=25, bong=False), k.mon('m/l-dam-but', 235, 220, 150, xoay=-25, bong=False)))
ve('1-2-1', 'dat', lambda k: k.mon('r/ca-chua', 180, 258, 245, bong=False))
ve('1-2-2', 'troi', lambda k: (k.mon('m/qua-ca-chua', 125, 225, 120), k.mon('m/qua-ca-chua', 245, 240, 120)))
ve('1-3-0', 'troi', lambda k: (k.mon('m/xoai', 125, 225, 140), k.mon('m/xoai', 245, 240, 140)))
ve('1-3-1', 'troi', lambda k: (k.bau(180, 236, 110, 18, (30, 70, 20, 120), 5), k.mon('c/me', 180, 236, 190, bong=False), k.mon('ong-dung', 262, 250, 92)))
ve('1-3-2', 'troi', lambda k: (k.bau(140, 232, 110, 18, (30, 70, 20, 120), 5), k.mon('c/xoai', 140, 234, 200, bong=False), k.mon('m/xoai', 300, 244, 96)))
ve('1-4-0', 'troi', lambda k: (k.mon('h/khoe', 180, 258, 130), day(k, 'm/h-tuoi', (70, 180, 290), 110, 92, bong=False)))
ve('1-4-1', 'troi', lambda k: k.mon('m/b-lap', 180, 250, 210))
def tuan(k):
    for i in range(7): k.hop(18 + i * 47, 24, 40, 46, (255, 255, 255, 255), 8, (120, 160, 90, 255))
    k.mon('m/y-nuoc', 38, 66, 34, bong=False); k.mon('m/b-tuoi', 180, 258, 170)
ve('1-4-2', 'troi', tuan)
def cham(k):
    k.mon('c/truc-dao', 225, 246, 220); k.mon('m/hai-sen', 98, 170, 74, cat=(.42, .1, 1, .62), lat=True, bong=False)
ve('1-5-0', 'troi', cham)
ve('1-5-1', 'troi', lambda k: k.mon('m/p-hoi', 180, 256, 225, bong=False))
def hai(k):
    k.mon('m/hai-sen', 110, 180, 90, cat=(.42, .1, 1, .62), lat=True, bong=False); k.mon('m/bo-hoa', 245, 246, 190)
ve('1-5-2', 'troi', hai)
ve('1-6-0', 'troi', lambda k: k.mon('c/cau', 180, 246, 230)); ve('1-6-1', 'troi', lambda k: k.mon('c/chuoi', 180, 246, 210)); ve('1-6-2', 'troi', lambda k: k.mon('c/xa-cu', 180, 246, 210))
def giay(k): k.hop(50, 26, 260, 218, (255, 255, 255, 255), 6, (205, 195, 170, 255))
ve('1-7-0', 'phong', lambda k: (giay(k), k.mon('m/l-dam-but', 180, 226, 180, bong=False)))
def gan(k):
    giay(k); m = (214, 96, 60, 255)
    k.net([(180, 224), (180, 48)], 7, m)
    for i in range(5):
        y = 196 - i * 32; a = 66 - abs(i - 1) * 13
        for s in (-1, 1): k.net([(180, y), (180 + s * a, y - 30)], 4, m)
ve('1-7-1', 'phong', gan); ve('1-7-2', 'phong', lambda k: (giay(k), k.chu('?', 180, 135, 80, (170, 160, 140, 255))))
ve('1-8-0', 'troi', lambda k: k.mon('c/sung', 180, 250, 225))
ve('1-8-1', 'troi', lambda k: (k.mon('c/sung', 150, 250, 215), k.mon('m/t-chimsau', 290, 120, 72, bong=False)))
ve('1-8-2', 'troi', lambda k: (k.mon('c/sung', 180, 246, 210, mo=.55), k.mon('m/t-cu', 70, 130, 90, bong=False), k.mon('m/t-soc', 292, 150, 92, bong=False), k.mon('m/t-ech', 82, 250, 80), k.mon('m/t-doi', 190, 80, 56, bong=False), k.mon('m/t-chimsau', 280, 240, 70)))
def cbong(k, xs, nang):
    for x, m in xs: k.bau(180 + x, 236, 62, 13, (24, 56, 16, m), 3)
    k.mon('c/me', 180, 234, 170, bong=False)
    for x, y in nang: k.mon('m/y-nang', x, y, 56, bong=False)
ve('1-9-0', 'troi', lambda k: cbong(k, [(66, 170)], [(46, 70)]))
ve('1-9-1', 'troi', lambda k: (cbong(k, [(88, 150), (0, 90), (-88, 150)], [(40, 80), (320, 80)]), k.ten(90, 22, 270, 22)))
ve('1-9-2', 'troi', lambda k: cbong(k, [(0, 170)], [(180, 58)]))
# Vùng 2
ve('2-1-0', 'doi', lambda k: day(k, 'c/lua', (95, 265, 180), 246, 165))
ve('2-1-1', 'nang', lambda k: (k.mon('c/lua', 180, 246, 165, xam=.75), k.mon('m/y-nang', 310, 80, 66, bong=False)))
ve('2-1-2', 'doi', lambda k: (k.mon('c/lua', 78, 240, 130), k.ten(140, 170, 205, 170), k.mon('c/xuong-rong', 282, 246, 165)))
ve('2-2-0', 'nuoc', lambda k: (k.mon('r/sen', 180, 252, 215, bong=False), k.mon('m/y-khi', 298, 92, 60, bong=False), k.cheo(298, 62, 24)))
ve('2-2-1', 'nuoc', lambda k: (k.mon('r/sen', 180, 252, 215, bong=False), k.ten(236, 60, 236, 226, (66, 165, 245, 255)), k.mon('m/y-khi', 300, 78, 56, bong=False)))
def cu_sen(k):
    k.mon('c/sen', 95, 236, 170, bong=False); k.mon('m/khoai-tay', 262, 128, 56, bong=False)
    for x in (246, 278): k.bau(x, 98, 7, 9, (40, 30, 20, 255))
    k.ten(262, 220, 262, 144, (66, 165, 245, 255))
ve('2-2-2', 'nuoc', cu_sen)
ve('2-3-0', 'nang', lambda k: k.mon('c/hung-que', 180, 246, 210)); ve('2-3-1', 'nang', lambda k: k.mon('c/nha-dam', 180, 246, 170))
ve('2-3-2', 'nang', lambda k: (k.mon('c/hung-que', 100, 246, 180, xam=.85), k.mon('c/nha-dam', 255, 246, 140, xam=.85)))
ve('2-4-0', 'bun', lambda k: day(k, 'c/duoc', (70, 180, 290), 240, 130))
ve('2-4-1', 'bun', lambda k: (k.mon('c/duoc', 110, 244, 170), k.mon('m/y-nuoc', 236, 120, 80, bong=False), k.mon('m/e-ca', 290, 190, 56, bong=False), k.mon('m/e-cua', 250, 252, 56)))
ve('2-4-2', 'bun', lambda k: (k.mon('c/duoc', 180, 246, 190, xam=1, mo=.6), k.cheo(180, 145, 58)))
ve('2-5-0', 'troi', lambda k: (k.mon('c/bang', 180, 252, 215), k.kinh(130, 105)))
ve('2-5-1', 'troi', lambda k: (k.mon('c/bang', 180, 252, 215, mo=.8), *[k.bau(x, y, 21, 21, (255, 193, 7, 255)) for x, y in ((180, 46), (90, 110), (265, 110), (120, 205), (240, 205))], *[k.chu(str(i + 1), x, y, 22) for i, (x, y) in enumerate(((180, 46), (90, 110), (265, 110), (120, 205), (240, 205)))])[0])
ve('2-5-2', 'troi', lambda k: (k.mon('c/bang', 180, 252, 215, mo=.7), k.mon('m/chim-an', 80, 100, 70, bong=False), k.mon('m/la-rung', 72, 246, 74), k.mon('m/s-giun', 296, 256, 40), k.mon('m/t-sau', 290, 110, 50, bong=False), k.kinh(185, 130, 36))[0])
def than(k, re):
    k.mon('c/ban', 180, 176, 165, cat=(0, 0, 1, .82), bong=False)
    for r in re: k.net(r, 9, (120, 80, 50, 255))
ve('2-6-0', 'bun', lambda k: than(k, [[(180, 170), (180, 222)]]))
ve('2-6-1', 'bun', lambda k: k.mon('c/duoc', 180, 258, 235, bong=False))
ve('2-6-2', 'bun', lambda k: (than(k, []), k.cheo(180, 222, 24)))
ve('2-7-0', 'nuoc', lambda k: (k.mon('c/beo-tay', 180, 140, 125, bong=False), *[k.bau(x, y, r, r, (255, 255, 255, 190)) for x, y, r in ((128, 122, 11), (232, 120, 11), (150, 104, 8), (212, 102, 8), (180, 130, 10))]))
ve('2-7-1', 'nuoc', lambda k: (*[k.net([(180 + d, 128), (180 + d * 2.2, 240)], 6, (90, 60, 90, 255)) for d in (-24, -8, 8, 24)], k.mon('c/beo-tay', 180, 140, 125, bong=False)))
ve('2-7-2', 'nuoc', lambda k: (k.mon('c/beo-tay', 180, 140, 125, bong=False), k.mon('m/e-ca', 130, 200, 62, bong=False), k.mon('m/e-ca', 236, 200, 62, bong=False)))
ve('2-8-0', 'nang', lambda k: (k.mon('c/duong-xi', 180, 246, 120), k.mon('m/y-nang', 180, 100, 90, bong=False)))
ve('2-8-1', 'troi', lambda k: (k.mon('m/e-nha', 110, 226, 190), k.hop(0, 200, 360, 70, (20, 50, 30, 95), 0), k.mon('c/duong-xi', 258, 252, 110)))
ve('2-8-2', 'nuoc', lambda k: k.mon('c/duong-xi', 180, 228, 115, bong=False))
def lan(k, lop): k.mon('c/phong-lan', 190, 262, 250, bong=False); lop(k)
ve('2-9-0', 'troi', lambda k: lan(k, lambda k: (k.mon('m/g-matngot', 108, 160, 74, bong=False), k.ten(150, 130, 205, 130))))
ve('2-9-1', 'troi', lambda k: lan(k, lambda k: k.mon('m/y-nang', 306, 92, 88, bong=False)))
ve('2-9-2', 'troi', lambda k: (k.mon('c/phong-lan', 170, 266, 230, xoay=28, bong=False), k.ten(320, 90, 250, 90)))
# Vùng 3
ve('3-1-0', 'troi', lambda k: k.mon('c/cau', 180, 254, 245)); 
def cut(k): k.mon('c/xoai', 180, 134, 125, bong=False); k.net([(180, 130), (180, 158)], 14, RE); k.cheo(180, 210, 32)
ve('3-1-1', 'dat', cut)
def rau(k):
    k.mon('c/ngo', 180, 134, 128, bong=False)
    for i in range(11): a = (i - 5) * 15; k.net([(180, 130), (180 + a * .6, 175), (180 + a * 1.5, 236 - abs(a) * .25)], 4, RE)
ve('3-1-2', 'dat', rau)
def cuc(k, canh, xe=0):
    k.net([(180 + xe, 90), (180, 170), (180, 235)], 8, (106, 160, 70, 255)); x, y = 180 + xe, 84
    for i in range(14):
        a = i * math.pi / 7; k.bau(x + math.cos(a) * 34, y + math.sin(a) * 34, 15, 15, (150, 160, 170, 90)); k.bau(x + math.cos(a) * 34, y + math.sin(a) * 34, 13, 13, canh)
    k.bau(x, y, 24, 24, canh); k.bau(x, y, 19, 19, (250, 196, 40, 255)); k.hop(128, 166, 104, 84, (52, 120, 230, 190), 10, (225, 240, 250, 255))
ve('3-2-0', 'phong', lambda k: cuc(k, (255, 255, 255, 255))); ve('3-2-1', 'phong', lambda k: cuc(k, (150, 190, 255, 255)))
ve('3-2-2', 'phong', lambda k: (k.net([(180, 170), (170, 110), (110, 100), (84, 138)], 8, (150, 150, 80, 255)), *[k.net([(84, 138), (84 + d, 176)], 10, (196, 178, 140, 255)) for d in (-24, -12, 0, 12, 24)], k.bau(84, 140, 14, 14, (190, 150, 50, 255)), k.hop(128, 166, 104, 84, (52, 120, 230, 190), 10, (225, 240, 250, 255))))
LA6 = ['m/l-tre', 'm/l-dam-but', 'm/l-hoa-hong', 'm/l-ngo', 'm/l-phuong', 'm/l-xoai']
def la6(k, o, vien=()):
    for (x, y, a, b) in vien: k.hop(x, y, a, b, (255, 255, 255, 255), 14, (120, 170, 80, 255))
    for m, (x, y) in zip(LA6, o): k.mon(m, x, y, 74, 90, bong=False)
O6 = [(70, 120), (180, 120), (290, 120), (70, 232), (180, 232), (290, 232)]
ve('3-3-0', 'trang', lambda k: la6(k, [(60, 122), (285, 122), (285, 232), (60, 232), (225, 232), (125, 178)], [(16, 26, 150, 222), (190, 26, 154, 222)]))
ve('3-3-1', 'trang', lambda k: la6(k, O6, [(16, 26, 102, 100), (128, 26, 102, 100), (240, 26, 102, 100), (16, 140, 102, 100), (128, 140, 102, 100), (240, 140, 102, 100)]))
ve('3-3-2', 'trang', lambda k: (la6(k, [(150, 140), (200, 150), (220, 190), (130, 195), (180, 220), (240, 140)]), k.chu('?', 60, 70, 60)))
ve('3-4-0', 'troi', lambda k: (k.mon('c/bo-cong-anh', 80, 246, 150), k.mon('m/c-bo-cong-anh', 200, 130, 80, bong=False), k.mon('m/c-bo-cong-anh', 290, 100, 70, bong=False), k.mon('m/y-khi', 230, 200, 60, bong=False)))
ve('3-4-1', 'troi', lambda k: (k.mon('m/c-bo-cong-anh', 80, 110, 86, bong=False), k.mon('m/q-dua', 270, 120, 90, bong=False), k.mon('m/chim-an', 90, 244, 100), k.mon('m/c-bong-nuoc', 265, 246, 100, bong=False)))
ve('3-4-2', 'troi', lambda k: (k.mon('c/xoai', 180, 226, 180), day(k, 'm/h-bong-nuoc', (110, 250), 256, 40)))
ve('3-5-0', 'troi', lambda k: (k.mon('c/cao-su', 110, 250, 225), k.mon('m/v-dep', 275, 246, 110)))
ve('3-5-1', 'troi', lambda k: (k.mon('m/t-trau', 115, 240, 130), k.mon('m/v-dep', 278, 246, 110)))
def da(k):
    for x, y, a, b in ((80, 226, 58, 34), (140, 238, 44, 24)): k.bau(x, y, a, b, (120, 126, 134, 255)); k.bau(x - 10, y - 9, a * .65, b * .5, (164, 170, 178, 255), 5)
    k.mon('m/v-dep', 268, 246, 120)
ve('3-5-2', 'troi', da)
def leo(k): k.mon('c/trau-khong', 180, 262, 245, bong=False)
ve('3-6-0', 'troi', lambda k: (leo(k), *[k.bau(x, y, 15, 17, (255, 255, 255, 235)) for x, y in ((150, 90), (212, 140), (150, 195))], *[k.bau(x, y, 9, 11, (190, 225, 255, 255)) for x, y in ((150, 90), (212, 140), (150, 195))]))
ve('3-6-1', 'troi', lambda k: (k.mon('c/muop', 72, 246, 150, 116), k.mon('c/bim-bim', 186, 246, 170, 110), k.mon('c/trau-khong', 296, 250, 200, 110)))
ve('3-6-2', 'troi', lambda k: (leo(k), *[k.net([(140, y), (180, y + 6), (222, y)], 8, (214, 60, 50, 255)) for y in (90, 150, 210)], k.mon('ong-dung', 300, 256, 120)))
def daira(k, ten): k.mon('c/xa-cu', 150, 250, 205); ten(k)
ve('3-7-0', 'troi', lambda k: daira(k, lambda k: k.ten(300, 110, 300, 24)))
ve('3-7-1', 'troi', lambda k: daira(k, lambda k: k.ten(300, 246, 300, 160)))
ve('3-7-2', 'troi', lambda k: daira(k, lambda k: [k.ten(300, a, 300, a - 58) for a in (252, 174, 96)]))
ve('3-8-0', 'trang', lambda k: (k.mon('m/l-dam-but', 85, 200, 130, bong=False), k.ten(150, 135, 205, 135), k.mon('m/r-giay', 285, 215, 150)))
def go(k):
    k.hop(18, 90, 120, 74, (140, 92, 54, 255), 30); k.bau(120, 127, 26, 37, (226, 184, 130, 255)); k.bau(120, 127, 16, 24, (196, 148, 96, 255)); k.bau(120, 127, 8, 12, (226, 184, 130, 255))
    k.ten(158, 135, 210, 135); k.mon('m/r-giay', 288, 215, 150)
ve('3-8-1', 'trang', go)
ve('3-8-2', 'trang', lambda k: (k.mon('m/h-dambut', 85, 200, 130, bong=False), k.ten(150, 135, 205, 135), k.mon('m/r-giay', 285, 215, 150)))
HOA = [('c/hoa-quynh', 70), ('c/muoi-gio', 180), ('c/bim-bim', 292)]
def canhhoa(k): [k.mon(m, x, 246, 130, 108) for m, x in HOA]
ve('3-9-0', 'troi', lambda k: (canhhoa(k), k.mon('m/y-nang', 180, 92, 80, bong=False)))
def moigio(k):
    for (m, x), n in zip(HOA, ((24, 32, 82, 255), (255, 214, 90, 255), (255, 176, 130, 255))): k.hop(x - 54, 14, 108, 242, n, 14); k.mon(m, x, 246, 120, 100, bong=False)
    k.mon('m/e-trang', 70, 74, 50, bong=False); k.mon('m/y-nang', 180, 78, 58, bong=False); k.mon('m/y-nang', 292, 100, 44, cat=(0, 0, 1, .55), bong=False)
ve('3-9-1', 'troi', moigio)
ve('3-9-2', 'troi', lambda k: (canhhoa(k), k.mon('m/k-ngaydem', 180, 100, 86, bong=False)))
# Vùng 4
ve('4-1-0', 'toi', lambda k: k.mon('h/toi', 180, 246, 210))
def hai_chau(k, them):
    k.hop(180, 0, 180, 270, (30, 30, 52, 200), 0); k.mon('h/khoe', 92, 250, 150); k.mon('h/toi', 268, 250, 150); k.mon('m/y-nang', 58, 74, 60, bong=False); k.mon('m/e-trang', 306, 72, 46, bong=False); them(k)
ve('4-1-1', 'troi', lambda k: hai_chau(k, lambda k: day(k, 'm/y-nuoc', (140, 220), 80, 44, bong=False)))
ve('4-1-2', 'troi', lambda k: (k.hop(180, 0, 180, 270, (30, 30, 52, 200), 0), k.mon('h/khoe', 92, 250, 170), k.mon('c/xuong-rong', 268, 250, 130), k.mon('m/y-nang', 52, 74, 58, bong=False), k.mon('m/y-nuoc', 128, 72, 44, bong=False), k.mon('m/x-nuocngot', 226, 84, 62, bong=False), k.mon('m/e-trang', 306, 72, 46, bong=False)))
ve('4-2-0', 'dat', lambda k: (k.mon('r/ca-chua', 180, 258, 245, bong=False), [k.ten(x, 250, x + d, 180, (66, 165, 245, 255), 8) for x, d in ((90, 40), (270, -40))]))
ve('4-2-1', 'troi', lambda k: (k.mon('m/l-dam-but', 180, 250, 230, bong=False), k.mon('m/m-noi', 180, 190, 100, bong=False)))
ve('4-2-2', 'troi', lambda k: (k.mon('h/khoe', 100, 250, 190), k.mon('ong-dung', 215, 252, 170), k.mon('m/y-khoang', 308, 246, 52)))
ve('4-3-0', 'troi', lambda k: (k.mon('c/huong-duong', 140, 250, 190), k.mon('m/y-nang', 290, 110, 90, bong=False)))
ve('4-3-1', 'dem', lambda k: (k.mon('c/huong-duong', 140, 250, 190), k.mon('m/e-trang', 290, 110, 80, bong=False)))
ve('4-3-2', 'troi', lambda k: (k.hop(180, 0, 180, 270, (24, 32, 82, 205), 0), k.mon('c/huong-duong', 180, 250, 190), k.mon('m/y-nang', 62, 100, 74, bong=False), k.mon('m/e-trang', 302, 98, 64, bong=False)))
ve('4-4-0', 'troi', lambda k: (k.mon('h/vang', 105, 252, 190), day(k, 'm/y-khoang', (240, 306), 246, 54), k.mon('m/y-khoang', 273, 206, 54, bong=False)))
ve('4-4-1', 'troi', lambda k: (k.mon('h/vang', 180, 256, 160), day(k, 'm/h-tuoi', (72, 288), 120, 100, bong=False)))
ve('4-4-2', 'troi', lambda k: (k.mon('h/vang', 160, 254, 215), k.kinh(150, 100, 44)))
ve('4-5-0', 'troi', lambda k: k.mon('m/t-dieuhau', 180, 200, 150, bong=False))
ve('4-5-1', 'nang', lambda k: (k.mon('m/t-dieuhau', 180, 236, 120, xam=.6), k.hop(200, 20, 120, 78, (255, 255, 255, 240), 30), k.mon('m/t-chauchau', 260, 84, 44, bong=False), k.cheo(260, 60, 20)))
ve('4-5-2', 'troi', lambda k: (k.mon('m/t-dieuhau', 105, 130, 110, bong=False), k.mon('m/t-ech', 270, 244, 86), k.ten(160, 130, 232, 178)))
ve('4-6-0', 'troi', lambda k: (k.mon('c/ngo', 180, 254, 235), day(k, 'm/y-nuoc', (166, 194), 180, 34, bong=False), day(k, 'm/y-nuoc', (180,), 130, 34, bong=False), day(k, 'm/y-nuoc', (180,), 226, 34, bong=False)))
ve('4-6-1', 'troi', lambda k: (k.mon('m/n-hoi', 180, 250, 225, bong=False),))
ve('4-6-2', 'dat', lambda k: (k.mon('r/ngo', 150, 258, 245, bong=False), k.ten(270, 60, 270, 225, (66, 165, 245, 255))))
def cua(k): k.hop(18, 24, 104, 130, (200, 234, 252, 255), 6, (255, 255, 255, 255)); k.mon('m/y-nang', 70, 116, 62, bong=False)
def mam_dau(k, d, x=230):
    k.net([(x, 200), (x + d * .25, 160), (x + d * .7, 120), (x + d * 1.2, 96)], 9, (120, 186, 70, 255))
    ex, ey = x + d * 1.2, 94
    for s in (-1, 1): k.mon('m/l-dam-but', ex + s * 22, ey + 20, 52, xoay=-s * 60, bong=False)
    k.mon('m/e-chau', x, 262, 82)
ve('4-7-0', 'phong', lambda k: (cua(k), mam_dau(k, 0))); ve('4-7-1', 'phong', lambda k: (cua(k), mam_dau(k, -52))); ve('4-7-2', 'phong', lambda k: (cua(k), k.hop(296, 0, 64, 270, (40, 36, 60, 170), 0), mam_dau(k, 52)))
# Vùng 5
ve('5-1-0', 'troi', lambda k: (k.mon('c/xoai', 120, 246, 215), k.mon('m/e-nam', 285, 250, 50)))
ve('5-1-1', 'troi', lambda k: (k.mon('m/m-namrom', 180, 252, 130), k.mon('m/m-noi', 180, 110, 90, bong=False), k.cheo(180, 66, 30)))
ve('5-1-2', 'troi', lambda k: (k.mon('m/e-nam', 115, 250, 160), k.mon('m/h-dao', 268, 190, 120, bong=False), k.cheo(268, 130, 44)))
ve('5-2-0', 'troi', lambda k: k.mon('m/x-mau', 180, 246, 190)); ve('5-2-1', 'troi', lambda k: (k.mon('m/m-la1', 180, 256, 215), k.kinh(170, 100, 50))); ve('5-2-2', 'troi', lambda k: (k.mon('m/m-la1', 120, 252, 175), k.chu('?', 278, 130, 130)))
def coclanh(k):
    k.mon('m/m-buoc-men', 140, 250, 150, cat=(0, .28, 1, 1))
    for x, y in ((96, 150), (182, 146), (140, 128)): k.mon('m/e-duong', x, y + 24, 46, mo=.85, bong=False)
    k.chu('*', 292, 120, 130, (66, 150, 230, 255))
ve('5-3-0', 'lanh', coclanh); ve('5-3-1', 'phong', lambda k: (k.mon('m/m-buoc-men', 130, 250, 215), k.mon('m/y-am', 280, 246, 190))); ve('5-3-2', 'phong', lambda k: k.mon('m/m-noi', 180, 254, 225))
ve('5-4-0', 'phong', lambda k: k.mon('m/m-banhtui', 180, 252, 225)); 
def tulanh(k): k.hop(110, 14, 140, 244, (236, 244, 250, 255), 18, (160, 185, 205, 255)); k.net([(112, 96), (248, 96)], 4, (160, 185, 205, 255)); k.net([(130, 60), (130, 84)], 7, (140, 165, 185, 255)); k.net([(130, 112), (130, 150)], 7, (140, 165, 185, 255)); k.mon('m/m-lat', 196, 226, 84, bong=False); k.chu('*', 200, 62, 50, (66, 150, 230, 255))
ve('5-4-1', 'phong', tulanh); ve('5-4-2', 'nang', lambda k: (k.mon('m/m-lat', 150, 246, 170), k.mon('m/y-nang', 300, 100, 84, bong=False)))
ve('5-5-0', 'troi', lambda k: (k.mon('m/y-khi', 110, 150, 110, bong=False), k.mon('m/la-rung', 262, 130, 100, bong=False), k.mon('m/la-rung', 220, 240, 84, bong=False)))
ve('5-5-1', 'dat', lambda k: (k.mon('m/la-rung', 95, 122, 72, bong=False), k.mon('m/m-namrom', 250, 128, 80, bong=False), k.ten(180, 140, 180, 190), k.mon('m/s-mun', 180, 264, 74, cat=(0, .4, 1, 1), bong=False)))
ve('5-5-2', 'troi', lambda k: [k.mon('m/la-rung', x, y, 96, bong=False) for x, y in ((80, 160), (180, 170), (285, 160), (70, 256), (180, 262), (290, 256))])
# Vùng 6
ve('6-1-0', 'troi', lambda k: k.mon('m/bo-hoa', 180, 252, 220)); ve('6-1-1', 'troi', lambda k: (k.mon('m/h-dao', 82, 200, 130, bong=False), k.ten(152, 135, 200, 135), k.mon('m/p-bodoi', 282, 204, 130, bong=False))); ve('6-1-2', 'troi', lambda k: (k.mon('m/h-dao', 130, 240, 180, bong=False), k.mon('m/y-nang', 292, 104, 88, bong=False)))
ve('6-2-0', 'troi', lambda k: (k.mon('m/h-muopduc', 180, 250, 215, xam=.6, bong=False), k.mon('m/x-bo', 290, 110, 56, cat=(.6, 0, 1, .45), bong=False)))
ve('6-2-1', 'troi', lambda k: (k.mon('m/h-muopduc', 125, 240, 190, bong=False), k.mon('m/lh-nhuy', 296, 220, 140, bong=False), k.cheo(296, 150, 36)))
def muon(k):
    k.mon('m/h-muopduc', 120, 240, 175, bong=False); k.bau(285, 100, 54, 54, (90, 110, 90, 255)); k.bau(285, 100, 46, 46, (255, 255, 255, 255)); k.net([(285, 100), (285, 66)], 6, (60, 70, 60, 255)); k.net([(285, 100), (308, 112)], 6, (60, 70, 60, 255))
ve('6-2-2', 'troi', muon)
ve('6-3-0', 'troi', lambda k: (k.mon('m/ong-phan', 120, 130, 90, bong=False), k.ten(180, 110, 236, 150), k.mon('m/h-dao', 286, 250, 120, bong=False)))
ve('6-3-1', 'troi', lambda k: (k.mon('m/ong-mat', 90, 110, 80, bong=False), k.mon('m/h-tuoi', 180, 150, 100, bong=False), k.mon('m/h-dao', 280, 252, 120, bong=False)))
ve('6-3-2', 'troi', lambda k: (k.mon('m/ong-mat', 90, 140, 90, bong=False), k.ten(150, 130, 200, 160), k.mon('m/t-sau', 275, 230, 80)))
ve('6-4-0', 'troi', lambda k: k.mon('m/lh-canh', 180, 200, 130, bong=False)); ve('6-4-1', 'troi', lambda k: k.mon('m/lh-bau', 180, 250, 215, bong=False)); ve('6-4-2', 'troi', lambda k: k.mon('m/lh-nhi', 180, 230, 160, bong=False))
def mohat(k, trong): k.mon('m/d-hat', 180, 240, 210, bong=False); k.bau(180, 140, 92, 62, (250, 246, 214, 255)); trong(k)
ve('6-5-0', 'trang', lambda k: mohat(k, lambda k: [k.bau(180 + math.cos(i * 2.4) * (i * 5 % 74), 140 + math.sin(i * 2.4) * (i * 5 % 46), 4, 4, (226, 208, 150, 255)) for i in range(70)]))
ve('6-5-1', 'trang', lambda k: k.mon('m/d-doi', 180, 240, 210, bong=False))
ve('6-5-2', 'trang', lambda k: mohat(k, lambda k: [k.mon('m/d-hat', x, y, 40, bong=False) for x, y in ((140, 146), (184, 132), (222, 158), (178, 182))]))
ve('6-6-0', 'troi', lambda k: (k.mon('m/d-hat', 88, 220, 100), k.ten(150, 170, 206, 170), k.mon('m/b-mam', 284, 246, 170)))
ve('6-6-1', 'troi', lambda k: (k.mon('m/w-mia', 66, 236, 150, 112, bong=False), k.mon('m/w-khoailang', 180, 236, 150, 112, bong=False), k.mon('m/w-labong', 294, 236, 150, 112, bong=False)))
ve('6-6-2', 'troi', lambda k: k.mon('m/w-labong', 180, 240, 210, bong=False))
ve('6-7-0', 'troi', lambda k: (k.mon('m/h-dambut', 180, 250, 225, bong=False),)); ve('6-7-1', 'troi', lambda k: (k.mon('m/g-ngo', 180, 254, 210, bong=False),)); ve('6-7-2', 'troi', lambda k: (k.mon('m/canh-hong', 135, 254, 215, bong=False), k.mon('m/g-matngot', 285, 200, 110, bong=False)))
# Vùng 7
ve('7-1-0', 'trang', lambda k: (k.mon('m/s-cat', 110, 170, 100), k.mon('m/s-set', 245, 236, 110)))
ve('7-1-1', 'trang', lambda k: (k.mon('m/s-mun', 105, 150, 120), k.mon('m/y-nuoc', 222, 118, 90, bong=False), k.mon('m/y-khi', 300, 108, 64, bong=False), k.mon('m/s-giun', 110, 244, 66), k.mon('m/s-vk', 260, 246, 110)))
ve('7-1-2', 'trang', lambda k: (k.mon('m/s-set', 115, 210, 130), k.mon('m/y-nuoc', 270, 214, 140, bong=False)))
def doitroc(k, f):
    k.mon('m/q-chattrui', 180, 246, 150, 330)
    for x in (60, 130, 200, 270, 320): k.mon('m/y-nuoc', x, 60 + x % 37, 30, bong=False)
    f(k)
ve('7-2-0', 'troi', lambda k: doitroc(k, lambda k: [k.ten(x, 130, x, 196, (66, 165, 245, 255), 9) for x in (130, 230)]))
ve('7-2-1', 'troi', lambda k: (k.mon('m/q-muatroc', 160, 240, 220, 290), k.ten(248, 176, 330, 246, (150, 92, 48, 255), 14)))
ve('7-2-2', 'troi', lambda k: doitroc(k, lambda k: None))
ve('7-3-0', 'troi', lambda k: (k.mon('m/la-rung', 180, 110, 90, bong=False), k.ten(180, 112, 180, 160), k.mon('m/s-mun', 180, 256, 130)))
ve('7-3-1', 'doi', lambda k: k.mon('m/q-dot', 180, 240, 200)); ve('7-3-2', 'doi', lambda k: (k.mon('m/y-khoang', 180, 150, 86, bong=False), k.mon('m/y-khoang', 100, 246, 96), k.mon('m/y-khoang', 258, 246, 96)))
ve('7-4-0', 'troi', lambda k: (k.mon('m/q-trongcay', 180, 246, 210, 330),))
def moingay(k):
    for i in range(7): k.hop(18 + i * 47, 24, 40, 46, (255, 255, 255, 255), 8, (120, 160, 90, 255)); k.mon('m/y-nuoc', 38 + i * 47, 64, 32, bong=False)
    k.mon('m/b-tuoi', 180, 258, 170)
ve('7-4-1', 'troi', moingay); ve('7-4-2', 'troi', lambda k: (k.mon('c/hoa-hong', 270, 246, 130), k.mon('ong-dung', 140, 254, 220)))
def thung(k, trong):
    k.hop(60, 116, 240, 134, (150, 98, 56, 255), 8); k.hop(74, 128, 212, 110, (92, 60, 38, 255), 4); trong(k)
    for y in (140, 178, 216): k.hop(54, y, 252, 20, (188, 130, 80, 255), 5)
ve('7-5-0', 'troi', lambda k: thung(k, lambda k: day(k, 'm/r-rau', (110, 180, 250), 140, 84, bong=False)))
ve('7-5-1', 'troi', lambda k: thung(k, lambda k: (k.mon('m/r-larung', 105, 138, 74, bong=False), k.mon('m/r-rau', 185, 138, 66, bong=False), k.mon('m/y-nuoc', 252, 92, 60, bong=False), k.mon('m/y-khi', 316, 84, 48, bong=False))))
ve('7-5-2', 'troi', lambda k: (thung(k, lambda k: None), k.hop(44, 92, 272, 30, (120, 78, 46, 255), 8), k.hop(160, 78, 40, 16, (120, 78, 46, 255), 6)))

# Đợt 8
ve('1-10-0', 'troi', lambda k: (k.mon('c/mai', 200, 246, 210), k.mon('m/la-rung', 88, 250, 84, bong=False), k.ten(120, 110, 82, 172)))
ve('1-10-1', 'troi', lambda k: (k.mon('c/xa-cu', 200, 246, 200), day(k, 'm/h-dao', (120, 200, 276), 150, 74, bong=False), k.mon('m/r-giay', 76, 250, 80)))
ve('1-10-2', 'troi', lambda k: (k.mon('c/xa-cu', 245, 246, 190), k.mon('mam', 100, 250, 140), k.chu('♪', 150, 70, 56), k.chu('♫', 186, 110, 44)))
ve('2-10-0', 'troi', lambda k: (k.mon('c/lua', 170, 246, 200, 330), k.ten(330, 40, 262, 96)))
ve('2-10-1', 'dat', lambda k: (k.mon('r/lua', 180, 262, 250), k.ten(330, 246, 238, 204)))
ve('2-10-2', 'troi', lambda k: (k.mon('c/lua', 170, 246, 200, 330), k.ten(326, 214, 200, 206)))
ve('3-10-0', 'trang', lambda k: (k.mon('m/q-suplo', 180, 240, 200), k.ten(330, 246, 262, 188)))
ve('3-10-1', 'trang', lambda k: (k.mon('m/q-suplo', 180, 250, 200), k.ten(320, 22, 246, 74)))
ve('3-10-2', 'dat', lambda k: (k.mon('m/q-suplo', 180, 142, 124), [k.net([(180, 138), (180 + d * .4, 170), (180 + d, 226)], 9, RE) for d in (-70, -30, 0, 32, 72)], k.ten(330, 246, 258, 204)))
ve('4-8-0', 'troi', lambda k: (k.mon('m/y-nang', 82, 110, 100, bong=False), k.mon('m/la-vang', 220, 246, 190), k.ten(128, 92, 170, 122)))
ve('4-8-1', 'trang', lambda k: (k.mon('m/la-xanh', 190, 256, 220), k.kinh(180, 130, 58), [k.bau(180 + math.cos(i * 2.4) * (i ** .5) * 13, 130 + math.sin(i * 2.4) * (i ** .5) * 13, 6, 6, (244, 190, 20, 255) if i % 2 else (52, 130, 60, 255)) for i in range(13)]))
ve('4-8-2', 'troi', lambda k: (k.mon('m/la-vang', 200, 250, 190), [k.bau(60 + (i * 67) % 250, 24 + (i * 41) % 96, 5, 5, (240, 190, 40, 255)) for i in range(20)]))
ve('6-8-0', 'trang', lambda k: (k.mon('m/t-sau', 110, 180, 130), [k.bau(236 + (i * 37) % 80, 120 + (i * 23) % 76, 13, 17, (206, 196, 120, 255)) for i in range(7)]))
ve('6-8-1', 'trang', lambda k: (k.mon('m/dx-motla', 130, 258, 240, bong=False), [k.bau(230 + (i * 47) % 116, 50 + (i * 31) % 160, 4 + i % 3, 4 + i % 3, (150, 86, 32, 255)) for i in range(18)]))
ve('6-8-2', 'trang', lambda k: (k.mon('m/la-xanh', 180, 256, 220), k.bau(170, 150, 34, 22, (110, 82, 60, 220), 4), k.bau(205, 104, 18, 13, (110, 82, 60, 220), 3)))

if __name__ == '__main__':
    os.makedirs(f'{GOC}/tranh/doan', exist_ok=True)
    chon = sys.argv[1:]
    for ma, (nen, f) in VE.items():
        if chon and ma.rsplit('-', 1)[0] not in chon: continue
        k = Khung(nen); f(k)
        k.im.convert('RGB').resize((R, C), Image.LANCZOS).save(f'{GOC}/tranh/doan/{ma}.webp', quality=82, method=6)
    print(len(VE), 'hình')
