const mammoth = require('mammoth');
const fs = require('fs');

mammoth.extractRawText({ path: '简历底板.docx' })
  .then(result => {
    fs.writeFileSync('resume-content.txt', result.value, 'utf8');
    console.log('已保存到 resume-content.txt');
    console.log('内容长度:', result.value.length);
  })
  .catch(err => {
    console.error('错误:', err.message);
  });
