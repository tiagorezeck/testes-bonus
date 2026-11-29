import { jsPDF } from 'jspdf';
import type {
  AssessmentSessionRecord,
  InstrumentCatalogEntry,
} from '../types/psychometrics.ts';

function pdfSafe(text: string): string {
  return text
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/[—–]/g, '-')
    .replace(/·/g, '|')
    .replace(/→/g, '->')
    .replace(/“|”/g, '"')
    .replace(/‘|’/g, "'")
    .replace(/•/g, '-');
}

function drawSlideChrome(
  doc: jsPDF,
  session: AssessmentSessionRecord,
  instrument: InstrumentCatalogEntry,
  slideNumber: number,
  totalSlides: number,
  slideTitle: string
) {
  const W = 297;
  const H = 167;

  // Clean high-contrast light paper canvas for reliable printing & reading
  doc.setFillColor(250, 250, 252);
  doc.rect(0, 0, W, H, 'F');

  // Top header bar (graphite dark)
  doc.setFillColor(15, 18, 24);
  doc.rect(0, 0, W, 17, 'F');

  // Orange accent strip
  doc.setFillColor(249, 115, 22);
  doc.rect(0, 17, W, 1.2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('COMET BONUS', 12, 10.8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  const libText =
    session.library === 'professional'
      ? 'Biblioteca Profissional (Uso Especializado)'
      : 'Biblioteca de Autoconhecimento Psicografico';
  doc.text(pdfSafe(`${libText}  |  ${instrument.code}`), 44, 10.8);

  doc.setTextColor(249, 115, 22);
  doc.setFont('helvetica', 'bold');
  doc.text(pdfSafe(slideTitle), W - 12, 10.8, { align: 'right' });

  // Sub-header metadata line
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  const dateStr = new Date(session.createdAt).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const profMeta = session.professionalContext
    ? `  |  Resp. tecnico: ${session.professionalContext.professionalName} (${session.professionalContext.registryId})`
    : '';
  doc.text(
    pdfSafe(`Participante: ${session.respondentName}  |  Data: ${dateStr}${profMeta}`),
    12,
    24
  );

  // Footer
  doc.setDrawColor(226, 232, 240);
  doc.line(12, H - 12, W - 12, H - 12);
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  const footerLines = doc.splitTextToSize(pdfSafe(session.report.methodologyFooter), 240);
  doc.text(footerLines[0] ?? '', 12, H - 6.5);
  doc.setFont('helvetica', 'bold');
  doc.text(`Lamina ${slideNumber} de ${totalSlides}`, W - 12, H - 6.5, { align: 'right' });
}

function drawVectorChartInPdf(
  doc: jsPDF,
  session: AssessmentSessionRecord,
  instrument: InstrumentCatalogEntry,
  x: number,
  y: number,
  w: number,
  h: number
) {
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(x, y, w, h, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text(pdfSafe(instrument.chartTitle), x + 6, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  const descLines = doc.splitTextToSize(pdfSafe(instrument.chartDescription), w - 12);
  doc.text(descLines.slice(0, 2), x + 6, y + 13);

  const areaTop = y + 23;
  const dims = session.dimensions;

  if (instrument.chartType === 'oejts_bipolar') {
    const barW = w - 64;
    const barX = x + 32;
    dims.slice(0, 4).forEach((d, idx) => {
      const rowY = areaTop + idx * 17;
      const leftPct = d.extra?.leftPct ?? 50;
      const rightPct = d.extra?.rightPct ?? 50;
      const rightDom = rightPct > 50;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(rightDom ? 100 : 234, rightDom ? 116 : 88, rightDom ? 139 : 12);
      doc.text(pdfSafe(`${d.extra?.leftPole ?? ''}`), x + 6, rowY + 4);
      doc.text(pdfSafe(`${d.extra?.rightPole ?? ''}`), x + w - 6, rowY + 4, { align: 'right' });

      // Track
      doc.setFillColor(241, 245, 249);
      doc.rect(barX, rowY + 6.5, barW, 4.5, 'F');

      // Center tick
      doc.setDrawColor(148, 163, 184);
      doc.line(barX + barW / 2, rowY + 5.5, barX + barW / 2, rowY + 12);

      // Diverging fill
      doc.setFillColor(249, 115, 22);
      const offsetRatio = (rightPct - 50) / 50;
      const fillLen = Math.abs(offsetRatio) * (barW / 2);
      if (rightPct >= 50) {
        doc.rect(barX + barW / 2, rowY + 6.5, Math.max(2, fillLen), 4.5, 'F');
      } else {
        doc.rect(barX + barW / 2 - fillLen, rowY + 6.5, Math.max(2, fillLen), 4.5, 'F');
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(71, 85, 105);
      doc.text(
        pdfSafe(`${leftPct}% / ${rightPct}% (${d.extra?.clarity ?? ''})`),
        barX + barW / 2,
        rowY + 15,
        { align: 'center' }
      );
    });
    return;
  }

  if (instrument.chartType === 'via_ranking') {
    const topDims = dims.slice(0, 6);
    const botDims = dims.slice(-4);
    const list = [...topDims, ...botDims];
    list.forEach((d, idx) => {
      const rowY = areaTop + idx * 7.1;
      const isTop = (d.extra?.rank ?? 99) <= 5;
      doc.setFont('helvetica', isTop ? 'bold' : 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(isTop ? 15 : 100, isTop ? 23 : 116, isTop ? 42 : 139);
      doc.text(pdfSafe(`${d.extra?.rank}o ${d.shortName}`), x + 6, rowY + 3.8);

      const trackX = x + 52;
      const trackW = w - 74;
      doc.setFillColor(241, 245, 249);
      doc.rect(trackX, rowY + 1, trackW, 3.6, 'F');
      doc.setFillColor(isTop ? 249 : 148, isTop ? 115 : 163, isTop ? 22 : 184);
      doc.rect(trackX, rowY + 1, Math.max(2, (d.percentage / 100) * trackW), 3.6, 'F');

      doc.setFont('helvetica', 'bold');
      doc.text(`${d.score}/20`, x + w - 6, rowY + 3.8, { align: 'right' });
    });
    return;
  }

  // Multi-bar or single-scale horizontal display
  dims.slice(0, 4).forEach((d, idx) => {
    const rowY = areaTop + idx * 17;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text(pdfSafe(d.shortName), x + 6, rowY + 4);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(234, 88, 12);
    doc.text(pdfSafe(`${d.score}/${d.maxScore} (${d.percentage}%)`), x + w - 6, rowY + 4, {
      align: 'right',
    });

    const trackX = x + 6;
    const trackW = w - 12;
    doc.setFillColor(241, 245, 249);
    doc.rect(trackX, rowY + 6.5, trackW, 5, 'F');

    doc.setFillColor(
      d.bandTone === 'alert' ? 220 : 249,
      d.bandTone === 'alert' ? 38 : 115,
      d.bandTone === 'alert' ? 38 : 22
    );
    doc.rect(trackX, rowY + 6.5, Math.max(2, (d.percentage / 100) * trackW), 5, 'F');

    if (d.bandLabel) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(71, 85, 105);
      doc.text(pdfSafe(d.bandLabel), x + 6, rowY + 15.2);
    }
  });
}

function drawSectionBlock(
  doc: jsPDF,
  title: string,
  items: string[],
  x: number,
  y: number,
  w: number,
  accentOrange = false
): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(accentOrange ? 234 : 15, accentOrange ? 88 : 23, accentOrange ? 12 : 42);
  doc.text(pdfSafe(title.toUpperCase()), x, y);

  doc.setDrawColor(accentOrange ? 249 : 203, accentOrange ? 115 : 213, accentOrange ? 22 : 225);
  doc.line(x, y + 1.8, x + w, y + 1.8);

  let cursorY = y + 6.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(30, 41, 59);

  for (const rawItem of items) {
    const wrapped = doc.splitTextToSize(pdfSafe(`- ${rawItem}`), w);
    doc.text(wrapped, x, cursorY);
    cursorY += wrapped.length * 4 + 1.8;
  }
  return cursorY;
}

export function exportSessionToPdf16x9(
  session: AssessmentSessionRecord,
  instrument: InstrumentCatalogEntry
): void {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [297, 167],
  });

  const rep = session.report;

  // =========================================================================
  // LÂMINA 1: Resultado, Gráfico visual, O que significa, Características
  // =========================================================================
  drawSlideChrome(
    doc,
    session,
    instrument,
    1,
    3,
    'Visao Geral e Leitura Grafica'
  );

  // Headline card
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(12, 28, 273, 24, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(234, 88, 12);
  doc.text('1. RESULTADO PRINCIPAL', 18, 35);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14.5);
  doc.setTextColor(15, 23, 42);
  const headLines = doc.splitTextToSize(pdfSafe(rep.headlineResult), 195);
  doc.text(headLines[0] ?? '', 18, 43.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(
    pdfSafe(`${rep.primaryMetricLabel}: ${rep.primaryMetricValue}`),
    280,
    43.5,
    { align: 'right' }
  );

  // Left: Vector chart
  drawVectorChartInPdf(doc, session, instrument, 12, 56, 134, 94);

  // Right: 2. O que isso significa + 3. Principais características
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(151, 56, 134, 94, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(234, 88, 12);
  doc.text('2. O QUE ISSO SIGNIFICA', 157, 63.5);
  doc.setDrawColor(249, 115, 22);
  doc.line(157, 65.2, 279, 65.2);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(30, 41, 59);
  const meaningLines = doc.splitTextToSize(pdfSafe(rep.whatItMeans), 122);
  doc.text(meaningLines.slice(0, 8), 157, 70);

  drawSectionBlock(
    doc,
    '3. Principais caracteristicas',
    rep.mainCharacteristics.slice(0, 4),
    157,
    105,
    122,
    false
  );

  // =========================================================================
  // LÂMINA 2: Pontos fortes, Pontos de atenção, Como aparece na prática
  // =========================================================================
  doc.addPage([297, 167], 'landscape');
  drawSlideChrome(
    doc,
    session,
    instrument,
    2,
    3,
    'Dinamica Comportamental e Aplicacao'
  );

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(12, 30, 134, 62, 2, 2, 'FD');
  drawSectionBlock(doc, '4. Pontos fortes', rep.strengths.slice(0, 5), 18, 38, 122, true);

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(151, 30, 134, 62, 2, 2, 'FD');
  drawSectionBlock(doc, '5. Pontos de atencao', rep.attentionPoints.slice(0, 5), 157, 38, 122, false);

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(12, 96, 273, 54, 2, 2, 'FD');
  const practiceList = rep.practicalAppearances.map((p) => `${p.domain}: ${p.text}`);
  drawSectionBlock(doc, '6. Como isso aparece na pratica', practiceList, 18, 104, 261, false);

  // =========================================================================
  // LÂMINA 3: Como desenvolver, Resumo final, Avisos e Encaminhamento
  // =========================================================================
  doc.addPage([297, 167], 'landscape');
  drawSlideChrome(
    doc,
    session,
    instrument,
    3,
    3,
    'Plano de Desenvolvimento e Conclusao'
  );

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(12, 30, 134, 80, 2, 2, 'FD');
  drawSectionBlock(doc, '7. Como desenvolver', rep.howToDevelop.slice(0, 4), 18, 38, 122, true);

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(151, 30, 134, 80, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('8. RESUMO FINAL', 157, 38);
  doc.setDrawColor(203, 213, 225);
  doc.line(157, 39.8, 279, 39.8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(30, 41, 59);
  const sumLines = doc.splitTextToSize(pdfSafe(rep.finalSummary), 122);
  doc.text(sumLines, 157, 45);

  // Alert / Disclaimer box at bottom of slide 3
  const hasAlert = rep.sentinelAlerts.length > 0 || Boolean(rep.professionalDisclaimer);
  if (hasAlert) {
    doc.setFillColor(rep.sentinelAlerts.length > 0 ? 254 : 248, rep.sentinelAlerts.length > 0 ? 242 : 250, rep.sentinelAlerts.length > 0 ? 242 : 252);
    doc.setDrawColor(rep.sentinelAlerts.length > 0 ? 239 : 203, rep.sentinelAlerts.length > 0 ? 68 : 213, rep.sentinelAlerts.length > 0 ? 68 : 225);
    doc.roundedRect(12, 114, 273, 36, 2, 2, 'FD');

    const alertTextParts: string[] = [];
    for (const a of rep.sentinelAlerts) {
      alertTextParts.push(`${a.title}: ${a.message}`);
    }
    if (rep.professionalDisclaimer) {
      alertTextParts.push(rep.professionalDisclaimer);
    }
    if (rep.referralNote) {
      alertTextParts.push(`Orientacao de encaminhamento: ${rep.referralNote}`);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(rep.sentinelAlerts.length > 0 ? 185 : 71, rep.sentinelAlerts.length > 0 ? 28 : 85, rep.sentinelAlerts.length > 0 ? 28 : 105);
    const alertWrapped = doc.splitTextToSize(pdfSafe(alertTextParts.join('  |  ')), 261);
    doc.text(alertWrapped.slice(0, 6), 18, 121);
  }

  const slug = instrument.code.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const participantSlug = session.respondentName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24) || 'participante';
  doc.save(`comet-bonus-${slug}-${participantSlug}.pdf`);
}
