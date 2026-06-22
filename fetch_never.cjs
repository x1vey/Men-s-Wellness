const https = require('https');
https.get('https://escape.cafe/', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    const sectionIndex = data.indexOf('never run out');
    if(sectionIndex > -1) {
      const startIndex = data.lastIndexOf('<section', sectionIndex);
      const endIndex = data.indexOf('</section>', sectionIndex);
      console.log(data.substring(startIndex, endIndex + 10));
    }
    
    // Also find the logo placement
    const logoIndex = data.indexOf('logo');
    if(logoIndex > -1) {
      const logoStart = Math.max(0, logoIndex - 200);
      const logoEnd = Math.min(data.length, logoIndex + 200);
      console.log('--- LOGO HTML ---');
      console.log(data.substring(logoStart, logoEnd));
    }
  });
});
