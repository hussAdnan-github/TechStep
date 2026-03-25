const fs = require('fs');
const path = require('path');

const files = [
  'src/app/student/page.tsx',
  'src/app/student/profile/page.tsx',
  'src/app/student/roadmap/page.tsx',
  'src/app/student/achievements/page.tsx',
  'src/app/student/dashboard/page.tsx',
  'src/app/student/challenge/page.tsx',
  'src/app/admin/roadmaps/page.tsx',
  'src/app/admin/requests/page.tsx',
  'src/app/admin/page.tsx',
  'src/app/admin/content/page.tsx'
];

files.forEach(f => {
  const p = path.join(__dirname, f);
  if (!fs.existsSync(p)) return;
  
  let content = fs.readFileSync(p, 'utf8');
  
  // Remove import
  content = content.replace(/import Sidebar from ["']@\/components\/Sidebar["'];\r?\n?/, '');
  
  // Remove <div className="flex min-h-screen bg-[#060e20]"><Sidebar ... />
  // Keep the <main ...> part
  content = content.replace(/<div className="flex min-h-screen bg-\[#060e20\]">\s*<Sidebar [^>]*\/>\s*(<main[^>]*>)/, '$1');
  content = content.replace(/<div className="flex min-h-screen bg-\[#060e20\]">\s*<Sidebar\s*\/>\s*(<main[^>]*>)/, '$1');

  // Replace closing </div> before );
  // Since we removed the opening div, we need to remove the matching closing div.
  // It's usually the very last </div> before `);`
  content = content.replace(/<\/main>\s*<\/div>\s*\);\s*\}\s*$/, '</main>\n  );\n}');
  
  fs.writeFileSync(p, content);
  console.log('Fixed', f);
});
