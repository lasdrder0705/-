"""由 paper.md 生成 Word 与 PDF。依赖 pandoc、LibreOffice、python-docx。"""
import re
import subprocess
from pathlib import Path

from docx import Document
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.text import WD_ALIGN_PARAGRAPH as AL, WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

HERE = Path(__file__).parent
OUT = HERE / "从看似相切到判定相切_中职数学论文.docx"
CJK = re.compile(r"[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]")


def font(style, size, east="宋体", bold=False):
    style.font.name, style.font.size, style.font.bold = "Times New Roman", Pt(size), bold
    style.font.italic, style.font.color.rgb = False, RGBColor(0, 0, 0)
    rf = style.element.get_or_add_rPr().get_or_add_rFonts()
    for a in ("asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme"):
        rf.attrib.pop(qn("w:" + a), None)
    rf.set(qn("w:eastAsia"), east)


def para(style, align=None, indent=0.0, before=0, after=0, line=1.35, keep=False):
    f = style.paragraph_format
    f.alignment, f.first_line_indent = align, Pt(indent)
    f.space_before, f.space_after, f.line_spacing, f.keep_with_next = Pt(before), Pt(after), line, keep


def border(parent, edges):
    b = OxmlElement("w:tcBorders")
    for edge, size in edges.items():
        e = OxmlElement("w:" + edge)
        for k, v in (("val", "single"), ("sz", str(size)), ("space", "0"), ("color", "000000")):
            e.set(qn("w:" + k), v)
        b.append(e)
    parent.append(b)


subprocess.run(["pandoc", "-f", "markdown-inline_notes-implicit_figures", "paper.md", "-o", str(OUT)], cwd=HERE, check=True)
doc = Document(OUT)
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21), Cm(29.7)
sec.left_margin = sec.right_margin = Cm(2.6)
sec.top_margin = sec.bottom_margin = Cm(2.5)

S = doc.styles
for st in S:  # pandoc 写作 "Heading n"，python-docx 按 Word 内部名 "heading n" 查找
    nm = st.element.find(qn("w:name"))
    if nm is not None and nm.get(qn("w:val"), "").startswith("Heading "):
        nm.set(qn("w:val"), nm.get(qn("w:val")).lower())
for name in ("Normal", "Body Text", "First Paragraph", "Compact"):
    font(S[name], 10.5)
for name in ("Body Text", "First Paragraph"):
    para(S[name], AL.JUSTIFY, 21)
para(S["Compact"], AL.CENTER, line=1.15)
font(S["Heading 1"], 14, "黑体", True); para(S["Heading 1"], AL.LEFT, before=14, after=6, keep=True)
font(S["Heading 2"], 12, "黑体", True); para(S["Heading 2"], AL.LEFT, before=9, after=4, keep=True)
SPEC = {
    "论文题目": (18, "黑体", True, AL.CENTER, 0, 0, 2), "副题目": (13, "黑体", False, AL.CENTER, 0, 0, 10),
    "作者": (12, "宋体", False, AL.CENTER, 0, 0, 2), "单位": (10, "宋体", False, AL.CENTER, 0, 0, 10),
    "摘要": (10, "宋体", False, AL.JUSTIFY, 0, 0, 4), "图题": (9, "黑体", False, AL.CENTER, 0, 2, 8),
    "表题": (9, "黑体", False, AL.CENTER, 0, 8, 3), "参考文献标题": (11, "黑体", True, AL.CENTER, 0, 14, 6),
    "参考文献": (9, "宋体", False, AL.JUSTIFY, 0, 0, 2), "英文题目": (13, "宋体", True, AL.CENTER, 0, 16, 8),
    "公式": (12, "宋体", False, AL.LEFT, 0, 4, 4),
    "英文摘要": (10, "宋体", False, AL.JUSTIFY, 0, 0, 4),
}
for name, (size, east, bold, align, ind, before, after) in SPEC.items():
    st = S[name] if name in [x.name for x in S] else S.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
    font(st, size, east, bold); para(st, align, ind, before, after, 1.25, name in ("表题", "参考文献标题", "英文题目"))
tabs = S["公式"].paragraph_format.tab_stops
tabs.add_tab_stop(Cm(7.9), WD_TAB_ALIGNMENT.CENTER); tabs.add_tab_stop(Cm(15.8), WD_TAB_ALIGNMENT.RIGHT)
ref = S["参考文献"].paragraph_format
ref.left_indent, ref.first_line_indent = Pt(20), Pt(-20)

for p in doc.paragraphs:
    if p.style.name == "公式":
        for x in p.runs:
            x.text = x.text.replace("制表位", "\t")
    if p.text.startswith("附录"):
        p.paragraph_format.page_break_before = True
    prev = p._p.getprevious()
    if prev is not None and prev.tag == qn("w:tbl"):
        p.paragraph_format.space_before = Pt(7)
    if p._p.findall(".//" + qn("w:drawing")):
        p.alignment, p.paragraph_format.first_line_indent = AL.CENTER, Pt(0)
        p.paragraph_format.space_before, p.paragraph_format.keep_with_next = Pt(6), True
        p.paragraph_format.line_spacing = 1.0

WIDTHS = {4: [2.6, 7.6, 5.6], 5: [2.2, 4.8, 4.6, 4.2], 6: [2.2, 5.6, 4.8, 3.2]}
for i, t in enumerate(doc.tables, 1):
    t.alignment = 1
    n = len(t.rows)
    t.rows[0]._tr.get_or_add_trPr().append(OxmlElement("w:tblHeader"))
    for ri, row in enumerate(t.rows):
        cs = OxmlElement("w:cantSplit"); row._tr.get_or_add_trPr().append(cs)
        for ci, c in enumerate(row.cells):
            pr = c._tc.get_or_add_tcPr()
            for old in pr.findall(qn("w:tcBorders")):
                pr.remove(old)
            edges = {}
            if ri == 0: edges = {"top": 12, "bottom": 6}
            if ri == n - 1: edges = {"bottom": 12}
            if i in WIDTHS: c.width = Cm(WIDTHS[i][ci])
            if edges: border(pr, edges)
            c.vertical_alignment = 1
            for p in c.paragraphs:
                p.alignment = AL.CENTER if i not in WIDTHS or ri == 0 else AL.LEFT
                p.paragraph_format.first_line_indent = Pt(0)
                p.paragraph_format.space_before = p.paragraph_format.space_after = Pt(1.5)
                p.paragraph_format.keep_with_next = ri < n - 1 and i not in (4, 5)
                for r in p.runs:
                    r.font.size = Pt(9)
    if i in WIDTHS:
        t.autofit = False
        for g, w in zip(t._tbl.tblGrid.findall(qn("w:gridCol")), WIDTHS[i]):
            g.set(qn("w:w"), str(int(Cm(w).twips)))
        w = t._tbl.tblPr.find(qn("w:tblW"))
        if w is not None:
            w.set(qn("w:type"), "dxa"); w.set(qn("w:w"), str(int(Cm(sum(WIDTHS[i])).twips)))
    if i == 4:
        for a, b in ((1, 5), (6, 8)):
            m = t.cell(a, 0).merge(t.cell(b, 0))
            for p in m.paragraphs[1:]:
                p._p.getparent().remove(p._p)

for r in doc.element.body.iter(qn("w:r")):
    text = "".join(x.text or "" for x in r.findall(qn("w:t")))
    par = r.getparent()
    while par.tag != qn("w:p"):
        par = par.getparent()
    if CJK.search("".join(x.text or "" for x in par.iter(qn("w:t")))) and re.search(r"[“”‘’—…·、\u4e00-\u9fff\uff00-\uffef]", text):
        pr = r.get_or_add_rPr()
        rf = pr.find(qn("w:rFonts"))
        if rf is None:
            rf = OxmlElement("w:rFonts"); pr.insert(1 if pr.find(qn("w:rStyle")) is not None else 0, rf)
        rf.set(qn("w:hint"), "eastAsia")

fp = sec.footer.paragraphs[0]
fp.alignment = AL.CENTER
for kind, txt in (("begin", None), (None, "PAGE"), ("end", None)):
    r = fp.add_run()
    if kind:
        e = OxmlElement("w:fldChar"); e.set(qn("w:fldCharType"), kind)
    else:
        e = OxmlElement("w:instrText"); e.text = txt
    r._r.append(e)
doc.core_properties.title = "从“看似相切”到“判定相切”：中职数学数字课程资源的设计研究"
doc.core_properties.author = ""
doc.save(OUT)
subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(HERE), str(OUT)], check=True, stdout=subprocess.DEVNULL)
