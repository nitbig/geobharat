const fs = require('fs');
const path = require('path');

const dirs = [
  'src/components/ui',
  'src/components/map',
  'src/components/soil',
  'src/components/foundation',
  'src/components/highway',
  'src/components/lab',
  'src/components/casestudy',
  'src/components/quiz',
  'src/components/animations',
  'src/pages',
  'src/sections',
  'src/data',
  'src/hooks',
  'src/utils'
];

dirs.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`Created ${dir}`);
  }
});

// Now run the create-pages logic
const pagesDir = path.join(__dirname, 'src', 'pages');

const pages = [
  'Home',
  'SoilMap',
  'SoilTypes',
  'SoilDetail',
  'EngineeringProperties',
  'Foundations',
  'Highway',
  'VirtualLab',
  'CaseStudies',
  'LearningHub'
];

pages.forEach(page => {
  const content = `import React from 'react';\n\nconst ${page} = () => {\n  return (\n    <div className="section-padding container-max mx-auto min-h-screen pt-32">\n      <h1 className="text-4xl font-display text-cream mb-6">${page}</h1>\n      <p className="text-slate-400">Module under construction...</p>\n    </div>\n  );\n};\n\nexport default ${page};\n`;
  fs.writeFileSync(path.join(pagesDir, `${page}.jsx`), content);
});

console.log('Created placeholder pages.');
