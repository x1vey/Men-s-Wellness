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
  });
});
