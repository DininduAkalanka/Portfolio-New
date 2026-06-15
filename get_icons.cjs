const fs = require('fs');
const https = require('https');

const skills = [
  { key: 'typescript', name: 'TypeScript', color: '#3178C6' },
  { key: 'java', name: 'Java', color: '#007396' },
  { key: 'expo', name: 'Expo', color: '#000020' },
  { key: 'angular', name: 'Angular', color: '#DD0031' },
  { key: 'fastapi', name: 'FastAPI', color: '#009688' },
  { key: 'api', name: 'OpenAPI Initiative', color: '#6BA539' },
  { key: 'jwt', name: 'JSON Web Tokens', color: '#000000' },
  { key: 'pytorch', name: 'PyTorch', color: '#EE4C2C' },
  { key: 'tensorflow', name: 'TensorFlow', color: '#FF6F00' },
  { key: 'docker', name: 'Docker', color: '#2496ED' },
  { key: 'git', name: 'Git', color: '#F05032' },
  { key: 'github', name: 'GitHub', color: '#181717' },
  { key: 'postman', name: 'Postman', color: '#FF6C37' },
  { key: 'linux', name: 'Linux', color: '#FCC624' },
  { key: 'cicd', name: 'GitHub Actions', color: '#2088FF' },
  { key: 'vscode', name: 'Visual Studio Code', color: '#007ACC' },
  { key: 'antigravity', name: 'SpaceX', color: '#005288' } // Fallback for antigravity
];

https.get('https://raw.githubusercontent.com/simple-icons/simple-icons/develop/_data/simple-icons.json', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const iconsData = JSON.parse(data).icons;
    const fetchPromises = skills.map(s => {
      const icon = iconsData.find(i => i.title === s.name || i.title.toLowerCase() === s.name.toLowerCase());
      if (icon) {
        return new Promise((resolve) => {
          https.get('https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/' + icon.slug + '.svg', (svgRes) => {
            let svgData = '';
            svgRes.on('data', chunk => svgData += chunk);
            svgRes.on('end', () => {
              const pathMatch = svgData.match(/<path d=\"([^\"]+)\"/);
              if (pathMatch) {
                resolve(`  ${s.key}: (
    <svg viewBox="0 0 24 24" {...iconSize}>
      <path fill="${s.color}" d="${pathMatch[1]}"/>
    </svg>
  ),`);
              } else resolve('');
            });
          });
        });
      }
      return Promise.resolve('');
    });
    
    Promise.all(fetchPromises).then(results => {
      fs.writeFileSync('new_icons.txt', results.filter(Boolean).join('\n\n'));
      console.log('Done');
    });
  });
});
