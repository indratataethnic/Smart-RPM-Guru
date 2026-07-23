/**
 * Utility for exporting HTML content to Microsoft Word (.doc) format
 * and opening clean print preview windows.
 */

export function exportToWord(elementId: string, filename: string = "Dokumen_Kurikulum_Merdeka.doc") {
  const element = document.getElementById(elementId);
  if (!element) {
    alert("Elemen dokumen tidak ditemukan untuk diekspor.");
    return;
  }

  const htmlContent = element.outerHTML;

  const header = `<html xmlns:o='urn:schemas-microsoft-office:office' 
        xmlns:w='urn:schemas-microsoft-office:word' 
        xmlns='http://www.w3.org/TR/REC-html40'>
        <head>
          <meta charset='utf-8'>
          <title>${filename}</title>
          <style>
            body { font-family: 'Calibri', 'Times New Roman', Arial, sans-serif; font-size: 11pt; line-height: 1.3; }
            table { border-collapse: collapse; width: 100%; margin-bottom: 15px; }
            th, td { border: 1px solid #000; padding: 6px 8px; text-align: left; vertical-align: top; font-size: 10pt; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .kop-header { text-align: center; font-weight: bold; margin-bottom: 20px; border-bottom: 3px double #000; padding-bottom: 10px; }
            .title-doc { text-align: center; font-size: 14pt; font-weight: bold; margin-bottom: 15px; text-transform: uppercase; }
            .signature-table { border: none !important; margin-top: 30px; }
            .signature-table td { border: none !important; text-align: center; }
            .badge { border: 1px solid #666; padding: 2px 6px; border-radius: 4px; font-size: 9pt; }
            .section-title { font-weight: bold; background-color: #e6f2ff; padding: 6px; border-left: 4px solid #1a73e8; margin-top: 15px; margin-bottom: 8px; }
          </style>
        </head>
        <body>`;

  const footer = "</body></html>";
  const sourceHTML = header + htmlContent + footer;

  const source = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML);
  const fileDownload = document.createElement("a");
  document.body.appendChild(fileDownload);
  fileDownload.href = source;
  fileDownload.download = filename.endsWith(".doc") ? filename : `${filename}.doc`;
  fileDownload.click();
  document.body.removeChild(fileDownload);
}

export function printDocument(elementId: string) {
  const element = document.getElementById(elementId);
  if (!element) {
    alert("Elemen dokumen tidak ditemukan untuk dicetak.");
    return;
  }

  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Pop-up terblokir oleh peramban. Harap izinkan pop-up untuk mencetak dokumen.");
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Cetak Dokumen Smart RPM</title>
        <style>
          @page { size: A4; margin: 15mm; }
          body { font-family: 'Calibri', 'Segoe UI', sans-serif; font-size: 10pt; line-height: 1.3; color: #000; }
          table { border-collapse: collapse; width: 100%; margin-bottom: 12px; }
          th, td { border: 1px solid #333; padding: 5px 8px; text-align: left; vertical-align: top; }
          th { background-color: #f0f0f0; font-weight: bold; text-align: center; }
          .kop-header { text-align: center; border-bottom: 3px double #000; padding-bottom: 8px; margin-bottom: 15px; }
          .title-doc { text-align: center; font-size: 13pt; font-weight: bold; margin: 10px 0 15px 0; text-transform: uppercase; }
          .no-print { display: none !important; }
          .signature-section { margin-top: 25px; page-break-inside: avoid; }
          .signature-table { border: none !important; width: 100%; }
          .signature-table td { border: none !important; text-align: center; vertical-align: top; width: 50%; }
        </style>
      </head>
      <body>
        ${element.outerHTML}
        <script>
          window.onload = function() {
            window.print();
            setTimeout(function() { window.close(); }, 500);
          }
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}
