import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

doc = docx.Document()
section = doc.sections[0]
section.top_margin = Inches(1.0)
section.bottom_margin = Inches(1.0)
section.left_margin = Inches(1.5)
section.right_margin = Inches(1.0)

p = doc.add_paragraph('Test paragraph in Times New Roman.')
p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
table = doc.add_table(rows=2, cols=2)
cell = table.cell(0, 0)
cell.text = 'Header 1'
shading = parse_xml(r'<w:shd {} w:fill="1F4E79"/>'.format(nsdecls('w')))
cell._tc.get_or_add_tcPr().append(shading)
doc.save('syno/test_doc.docx')
print('Test docx saved successfully!')
