"""绘制图 1（四类表征框架）。图 2、图 3 为 resource/index.html 的界面截图。"""
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch

plt.rcParams["font.family"] = "Noto Sans CJK SC"
fig, ax = plt.subplots(figsize=(7.2, 3.5), dpi=300)
ax.set_xlim(0, 100); ax.set_ylim(0, 50); ax.axis("off")
W, H = 27, 12
boxes = {
    "图形表征": (16, 40, "直线、圆的相对位置"),
    "代数表征": (84, 40, "方程、$d$ 与 $r$、$\\Delta$"),
    "坐标表征": (84, 10, "公共点、基点的坐标"),
    "工艺表征": (16, 10, "G01、G02、G03 程序段"),
}
for name, (x, y, sub) in boxes.items():
    dashed = name == "工艺表征"
    ax.add_patch(FancyBboxPatch((x - W/2, y - H/2), W, H, boxstyle="round,pad=0.3,rounding_size=1.5",
                                fc="#eef4f7" if not dashed else "#fbf0ec", ec="#1f6f8b" if not dashed else "#c8553d", lw=1.3))
    ax.text(x, y + 2.2, name, ha="center", va="center", fontsize=11.5, weight="bold")
    ax.text(x, y - 3, sub, ha="center", va="center", fontsize=9)
def arrow(p, q, text, at, rot=0):
    ax.annotate("", q, p, arrowprops=dict(arrowstyle="-|>", lw=1.2, color="#444"))
    ax.text(*at, text, ha="center", va="center", fontsize=9, rotation=rot, linespacing=1.5,
            bbox=dict(fc="white", ec="none", pad=1.5))
arrow((30.5, 40), (69.5, 40), "定性：看似相切，算后再定", (50, 43))
arrow((84, 33), (84, 17), "定位：求出切点", (84, 25))
arrow((69.5, 10), (30.5, 10), "表达：坐标写入程序段", (50, 13))
arrow((16, 17), (16, 33), "检验：轨迹是否平滑", (16, 25))
fig.savefig(Path(__file__).parent / "figures/fig1.png", bbox_inches="tight", pad_inches=0.05)
