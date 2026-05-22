const AgroReports = (() => {
  function buildReport(state) {
    const stats = state.stats || { total: 0, ok: 0, warning: 0, error: 0, integrity: 0 };
    const lines = [];
    lines.push('REPORTE DE INTEGRIDAD DE DATOS');
    lines.push('=================================');
    lines.push(`Fecha de generacion: ${new Date().toLocaleString()}`);
    lines.push('');
    lines.push(`Total de registros: ${stats.total}`);
    lines.push(`Registros validos: ${stats.ok}`);
    lines.push(`Advertencias: ${stats.warning}`);
    lines.push(`Errores: ${stats.error}`);
    lines.push(`Porcentaje de integridad: ${stats.integrity}%`);
    lines.push('');
    lines.push('Hallazgos principales:');

    const findings = state.findings || [];
    if (findings.length === 0) {
      lines.push('- No hay hallazgos registrados.');
    } else {
      findings.slice(0, 30).forEach((finding) => {
        lines.push(`- [${finding.status.toUpperCase()}] ${finding.source} fila ${finding.row}: ${finding.message}`);
      });
    }

    lines.push('');
    lines.push('TODO-ESTUDIANTE-07: Agrega una conclusion tecnica al reporte.');
    return lines.join('\n');
  }

  function downloadTextReport(content, filename = 'reporte_integridad.txt') {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function downloadPdfReport(content, filename = 'reporte_integridad.pdf') {
  if (window.jspdf) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const lines = content.split('\n');
    let y = 10;
    lines.forEach(line => {
      doc.text(line, 10, y);
      y += 10;
    });
    doc.save(filename);
  } else {
    alert('Error: jsPDF no está disponible. Verifica que la librería se cargó desde vendor/jspdf.umd.min.js');
  }
}


  return { buildReport, downloadTextReport, downloadPdfReport };
})();
