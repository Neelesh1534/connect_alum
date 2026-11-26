"""
Master Assembly Script to generate the complete ~50-page Industrial Training Report
for Neelesh Pathak on ConnectAlum Full-Stack Web Development.
Graphic Era Hill University, Bhimtal Campus.
"""

import os
import sys
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

# Ensure syno directory is in sys.path
current_dir = os.path.dirname(os.path.abspath(__file__))
if current_dir not in sys.path:
    sys.path.insert(0, current_dir)

from report_helpers import add_header_footer
from build_full_report import build_report as build_preliminary
from chapters_1_2_3 import add_chapter_1, add_chapter_2, add_chapter_3
from chapter_4_project import add_chapter_4
from chapters_5_6_and_end import add_chapter_5, add_chapter_6, add_references, add_appendices

def assemble():
    print("Beginning Master Report Assembly...")
    
    # 1. Start with clean document and generate preliminary pages in memory
    doc = docx.Document()
    
    # Configure A4 Margins: Left: 1.5 inch, Right: 1.0 inch, Top: 1.0 inch, Bottom: 1.0 inch
    section = doc.sections[0]
    section.page_width = Inches(8.27)
    section.page_height = Inches(11.69)
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.5)
    section.right_margin = Inches(1.0)
    
    # Import preliminary builder helper that takes doc as argument
    import build_full_report
    # Temporarily divert save in build_full_report
    
    # We will build preliminary directly using the function
    # Let's call the updated build_preliminary logic
    print("Generating preliminary pages with GEHU official logo...")
    build_full_report.build_into_doc(doc)
    
    print("Assembling Chapter 1 (Introduction to Organization)...")
    add_chapter_1(doc)
    
    print("Assembling Chapter 2 (Training Overview & Schedule 19/01/2026 - 19/06/2026)...")
    add_chapter_2(doc)
    
    print("Assembling Chapter 3 (Technologies & Tools Studied)...")
    add_chapter_3(doc)
    
    print("Assembling Chapter 4 (Project Work - ConnectAlum Platform)...")
    add_chapter_4(doc)
    
    print("Assembling Chapter 5 (Results and Discussion)...")
    add_chapter_5(doc)
    
    print("Assembling Chapter 6 (Conclusion and Future Scope)...")
    add_chapter_6(doc)
    
    print("Assembling References (IEEE Format)...")
    add_references(doc)
    
    print("Assembling Appendices (Code, Data Dictionary, Logbook, Certificate)...")
    add_appendices(doc)
    
    # Add page numbers only in footer
    print("Configuring footers with page numbers only...")
    add_header_footer(doc)
    
    # Save targets
    target_primary = os.path.join(current_dir, "Industrial_Training_Report_Neelesh_Pathak_GEHU.docx")
    target_original = os.path.join(current_dir, "Industrial_Training_Report_Neelesh_Pathak_ConnectAlum.docx")
    
    doc.save(target_primary)
    print(f"Master Industrial Training Report successfully saved at: {target_primary}")
    
    # Attempt to overwrite the original file if not locked
    try:
        doc.save(target_original)
        print(f"Also updated original document at: {target_original}")
    except PermissionError:
        print(f"Notice: {target_original} is currently open in Word. Saved to {target_primary}!")
    
    # Quick statistics
    print(f"Total Paragraphs: {len(doc.paragraphs)}")
    print(f"Total Tables: {len(doc.tables)}")
    print(f"File Size: {os.path.getsize(target_primary) / 1024:.2f} KB")

if __name__ == "__main__":
    assemble()
