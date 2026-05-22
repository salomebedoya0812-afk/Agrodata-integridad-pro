// scripts/setup-libs.js
const fs = require('fs');
const path = require('path');

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  console.log(`Copiado: ${src} -> ${dest}`);
}

// PapaParse
copyFile(
  path.join('node_modules', 'papaparse', 'papaparse.min.js'),
  path.join('vendor', 'papaparse.min.js')
);

// Chart.js
copyFile(
  path.join('node_modules', 'chart.js', 'dist', 'chart.umd.js'),
  path.join('vendor', 'chart.umd.js')
);

// SweetAlert2
copyFile(
  path.join('node_modules', 'sweetalert2', 'dist', 'sweetalert2.all.min.js'),
  path.join('vendor', 'sweetalert2.all.min.js')
);

// jsPDF
copyFile(
  path.join('node_modules', 'jspdf', 'dist', 'jspdf.umd.min.js'),
  path.join('vendor', 'jspdf.umd.min.js')
);

// Font Awesome
copyFile(
  path.join('node_modules', '@fortawesome', 'fontawesome-free', 'css', 'all.min.css'),
  path.join('vendor', 'fontawesome', 'css', 'all.min.css')
);
