"""复算论文中的全部数值结果（表 2～表 4 及 3.2 节的计数）。仅依赖 Python 标准库。"""
from decimal import Decimal, ROUND_HALF_UP
from fractions import Fraction as F
from math import acos, asin, atan2, cos, degrees, hypot, isqrt, sin, sqrt

R, SCALE = 20, 8  # 圆半径/mm；资源主视图比例/(px/mm)


def rnd(x, n):
    return float(Decimal(repr(x)).quantize(Decimal(1).scaleb(-n), ROUND_HALF_UP))


def rational_sqrt(q):
    a, b = isqrt(q.numerator), isqrt(q.denominator)
    return F(a, b) if a * a == q.numerator and b * b == q.denominator else None


print("表2 距离差 δ=r-d 与弦长（r=20）")
for t in (1, 0.1, 0.08, 0.01, 0.001):
    c = 2 * sqrt(2 * R * t - t * t)
    print(f"  δ={t:<6} 矢高={t*SCALE:.3f}px 弦长={c:.3f}mm={c*SCALE:.1f}px")
t = 1 / SCALE
c = 2 * sqrt(2 * R * t - t * t)
print(f"  矢高恰为 1px 时：δ={t} 弦长={c:.3f}mm={c*SCALE:.1f}px")

print("3.2 节 滑动条网格上恰好相切的参数（精确有理数运算）")
ks = [F(i, 20) for i in range(-60, 61)]
ms = [F(i, 10) for i in range(-600, 601)]
good = [(k, rational_sqrt(1 + k * k)) for k in ks if rational_sqrt(1 + k * k)]
print(f"  斜率共 {len(ks)} 个，√(1+k²) 为有理数的 {len(good)} 个：",
      [(str(k), str(s)) for k, s in good])
hits = [(k, m) for k in ks for m in ms if m * m == R * R * (1 + k * k)]
print(f"  r=20 时 (k,m) 组合 {len(ks)*len(ms)} 个，恰好相切 {len(hits)} 个，"
      f"占 {len(hits)/len(ks)/len(ms):.4%}：", [(str(k), str(m)) for k, m in hits])

print("表3 过 P(30,0) 的切线：斜率先舍入再联立")
k0 = -2 / sqrt(5)
for n in (1, 2, 3, 4):
    k = rnd(k0, n)
    d = abs(30 * k) / hypot(1, k)
    rel = "相交" if d < R else "相离"
    chord = f"{2*sqrt(R*R-d*d):.3f}" if d < R else "无交点"
    disc = 4 * (R * R * (1 + k * k) - 900 * k * k)
    # 垂足：过 O 作该直线的垂线
    hx, hy = 30 * k * k / (1 + k * k), -30 * k / (1 + k * k)
    tx, ty = 40 / 3, 20 * sqrt(5) / 3
    print(f"  n={n} k={k} d={d:.5f} d-r={d-R:+.5f} Δ={disc:+.3f} {rel} 弦长={chord}"
          f" 垂足偏离切点={hypot(hx-tx, hy-ty):.4f}"
          + (f" 交点处半径与直线夹角={degrees(asin(d/R)):.2f}°" if d < R else ""))

A, B, C = 1 + 0.894**2, -60 * 0.894**2, 900 * 0.894**2 - 400
xf = (-B - sqrt(B * B - 4 * A * C)) / (2 * A)
yf = -0.894 * (xf - 30)
print(f"  k=-0.894 时左侧交点≈({xf:.3f}, {yf:.3f})，距精确切点 {hypot(xf-40/3, yf-20*sqrt(5)/3):.3f} mm")

print("表4 切点坐标舍入（P(30,0)，r=20）")
th = atan2(0, 30) + acos(R / 30)
T = (R * cos(th), R * sin(th))
print(f"  精确切点≈({T[0]:.6f}, {T[1]:.6f})")
for n in range(5):
    x, y = rnd(T[0], n), rnd(T[1], n)
    print(f"  n={n} T'=({x},{y}) |OT'|-r={hypot(x,y)-R:+.6f} 上界={sqrt(2)/2*10**-n:.6f}")
