const fs = require('fs');
const path = require('path');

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
  const content = `import React from 'react';

const ${page} = () => {
  return (
    <div className="section-padding container-max mx-auto min-h-screen pt-32">
      <h1 className="text-4xl font-display text-cream mb-6">${page}</h1>
      <p className="text-slate-400">Module under construction...</p>
    </div>
  );
};

export default ${page};
`;
  fs.writeFileSync(path.join(pagesDir, `${page}.jsx`), content);
});

console.log('Created placeholder pages.');
