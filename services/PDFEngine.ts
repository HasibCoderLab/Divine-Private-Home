import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

export class PDFEngine {
  /**
   * Generates a beautiful 15-day local PDF report and instantly prompts to share.
   */
  public async generateReport(studentName: string, batchName: string, attendanceHtmlRows: string, marksHtmlRows: string) {
    const html = `
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #333; }
            h1 { color: #2c3e50; font-size: 28px; border-bottom: 2px solid #3498db; padding-bottom: 10px; }
            h2 { color: #2980b9; margin-top: 30px; font-size: 20px; }
            .header { text-align: center; margin-bottom: 40px; }
            .sub-header { color: #7f8c8d; font-size: 16px; margin-top: -10px; }
            table { width: 100%; border-collapse: collapse; margin-top: 15px; }
            th, td { border: 1px solid #bdc3c7; padding: 12px; text-align: left; }
            th { background-color: #ecf0f1; color: #2c3e50; }
            tr:nth-child(even) { background-color: #f9f9f9; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Divine Private Home</h1>
            <p class="sub-header">15-Day Performance Report</p>
          </div>
          
          <p><strong>Student Name:</strong> ${studentName}</p>
          <p><strong>Batch:</strong> ${batchName}</p>
          <p><strong>Date Generated:</strong> ${new Date().toLocaleDateString()}</p>
          
          <h2>Attendance Record</h2>
          <table>
            <tr><th>Date</th><th>Topic</th><th>Status</th></tr>
            ${attendanceHtmlRows}
          </table>

          <h2>Marks & Assessments</h2>
          <table>
            <tr><th>Date</th><th>Topic</th><th>Score</th></tr>
            ${marksHtmlRows}
          </table>
          
          <div style="margin-top: 50px; text-align: center; font-size: 14px; color: #95a5a6;">
            <p>Automatically generated via Divine Private Home App</p>
          </div>
        </body>
      </html>
    `;

    try {
      const { uri } = await Print.printToFileAsync({ html });
      console.log('PDF Generated at:', uri);
      
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: \`Share \${studentName}'s Report\`,
          UTI: 'com.adobe.pdf'
        });
      } else {
        console.warn('Sharing is not available on this platform. The file is saved at:', uri);
      }
    } catch (error) {
      console.error('Error generating or sharing PDF:', error);
    }
  }
}

export const pdfEngine = new PDFEngine();
