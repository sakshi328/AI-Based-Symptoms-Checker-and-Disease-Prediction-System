import { jsPDF } from 'jspdf';
import { PredictionResult } from './predictionEngine';

export async function generatePDFReport(
  results: PredictionResult[],
  selectedSymptomNames: string[]
): Promise<void> {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = 20;

  // Helper function to add text with wrapping
  const addWrappedText = (text: string, x: number, y: number, maxWidth: number, lineHeight: number = 6): number => {
    const lines = doc.splitTextToSize(text, maxWidth);
    lines.forEach((line: string) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, x, y);
      y += lineHeight;
    });
    return y;
  };

  // Title
  doc.setFontSize(22);
  doc.setTextColor(13, 148, 136); // Teal color
  doc.text('MedAI Health Report', pageWidth / 2, yPos, { align: 'center' });
  yPos += 10;

  // Subtitle
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text('AI-Powered Symptom Analysis Report', pageWidth / 2, yPos, { align: 'center' });
  yPos += 8;

  // Date
  doc.text(`Generated on: ${new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })}`, pageWidth / 2, yPos, { align: 'center' });
  yPos += 15;

  // Disclaimer box
  doc.setFillColor(255, 243, 205);
  doc.roundedRect(margin, yPos, pageWidth - 2 * margin, 25, 3, 3, 'F');
  doc.setFontSize(9);
  doc.setTextColor(133, 100, 4);
  yPos += 8;
  doc.text('IMPORTANT DISCLAIMER', margin + 5, yPos);
  yPos += 6;
  doc.setFontSize(8);
  yPos = addWrappedText(
    'This report is generated for educational and demonstration purposes only. It should NOT be used for actual medical diagnosis. Always consult a qualified healthcare professional for medical advice.',
    margin + 5,
    yPos,
    pageWidth - 2 * margin - 10,
    4
  );
  yPos += 10;

  // Selected Symptoms Section
  doc.setFontSize(14);
  doc.setTextColor(13, 148, 136);
  doc.text('Selected Symptoms', margin, yPos);
  yPos += 8;

  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  const symptomsText = selectedSymptomNames.join(', ');
  yPos = addWrappedText(symptomsText, margin, yPos, pageWidth - 2 * margin);
  yPos += 10;

  // Divider line
  doc.setDrawColor(220, 220, 220);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 10;

  // Analysis Results Section
  doc.setFontSize(14);
  doc.setTextColor(13, 148, 136);
  doc.text('Analysis Results', margin, yPos);
  yPos += 10;

  if (results.length === 0) {
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('No matching conditions found for the selected symptoms.', margin, yPos);
  } else {
    results.forEach((result, index) => {
      // Check if we need a new page
      if (yPos > 230) {
        doc.addPage();
        yPos = 20;
      }

      // Disease box
      const boxHeight = 70 + (result.disease.precautions.length * 5) + (result.disease.suggestedMedicines.length * 12);

      // Severity color bar
      const severityColors = {
        low: [34, 197, 94],
        medium: [234, 179, 8],
        high: [239, 68, 68]
      };
      const color = severityColors[result.disease.severity];
      doc.setFillColor(color[0], color[1], color[2]);
      doc.roundedRect(margin, yPos, 4, Math.min(boxHeight, 270 - yPos), 2, 2, 'F');

      // Disease name and confidence
      doc.setFontSize(12);
      doc.setTextColor(30, 30, 30);
      doc.text(`${index + 1}. ${result.disease.name}`, margin + 8, yPos + 6);

      doc.setFontSize(10);
      doc.setTextColor(13, 148, 136);
      doc.text(`Match: ${result.confidence}%`, pageWidth - margin - 40, yPos + 6);
      yPos += 12;

      // Risk Level & Severity
      doc.setFontSize(9);
      doc.setTextColor(60, 60, 60);

      const riskText = result.riskLevel ? `RISK: ${result.riskLevel.toUpperCase()}` : '';
      const severityText = `SEVERITY: ${result.disease.severity.toUpperCase()}`;

      doc.text(`${severityText}   |   ${riskText}`, margin + 8, yPos);
      yPos += 8;

      // Description
      doc.setFontSize(9);
      doc.setTextColor(60, 60, 60);
      yPos = addWrappedText(result.disease.description, margin + 8, yPos, pageWidth - 2 * margin - 16, 5);
      yPos += 5;

      // Explainable AI Reasoning
      if (result.reasoning) {
        doc.setFontSize(9);
        doc.setTextColor(13, 148, 136);
        doc.text('AI Analysis:', margin + 8, yPos);
        doc.setTextColor(80, 80, 80);
        doc.setFontSize(8);
        const reasoningText = result.reasoning;
        yPos = addWrappedText(reasoningText, margin + 8 + doc.getTextWidth('AI Analysis: '), yPos, pageWidth - 2 * margin - 40, 4);
        yPos += 6;
      }

      // Recommended Doctor
      doc.setFontSize(9);
      doc.setTextColor(13, 148, 136);
      doc.text('Recommended Specialist: ', margin + 8, yPos);
      doc.setTextColor(60, 60, 60);
      doc.text(result.disease.recommendedDoctor, margin + 8 + doc.getTextWidth('Recommended Specialist: '), yPos);
      yPos += 8;

      // Precautions
      doc.setFontSize(9);
      doc.setTextColor(13, 148, 136);
      doc.text('Precautions:', margin + 8, yPos);
      yPos += 5;

      doc.setFontSize(8);
      doc.setTextColor(60, 60, 60);
      result.disease.precautions.forEach((precaution) => {
        if (yPos > 270) {
          doc.addPage();
          yPos = 20;
        }
        doc.text(`• ${precaution}`, margin + 12, yPos);
        yPos += 5;
      });
      yPos += 3;

      // Suggested Medicines
      doc.setFontSize(9);
      doc.setTextColor(13, 148, 136);
      doc.text('Suggested Medicines (for reference only):', margin + 8, yPos);
      yPos += 5;

      doc.setFontSize(8);
      result.disease.suggestedMedicines.forEach((medicine) => {
        if (yPos > 265) {
          doc.addPage();
          yPos = 20;
        }
        doc.setTextColor(30, 30, 30);
        doc.text(`• ${medicine.name} (${medicine.type})`, margin + 12, yPos);
        yPos += 4;
        doc.setTextColor(100, 100, 100);
        doc.text(`  Dosage: ${medicine.dosage}`, margin + 12, yPos);
        yPos += 4;
        if (medicine.note) {
          doc.text(`  Note: ${medicine.note}`, margin + 12, yPos);
          yPos += 4;
        }
      });

      yPos += 10;
    });
  }

  // Footer on last page
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(
      `Page ${i} of ${pageCount} | MedAI Symptom Checker - Final Year Engineering Project`,
      pageWidth / 2,
      285,
      { align: 'center' }
    );
  }

  // Save the PDF
  doc.save(`MedAI-Health-Report-${new Date().toISOString().split('T')[0]}.pdf`);
}
