const { PDFParse } = require('pdf-parse');
const fs = require('fs');

const buf = fs.readFileSync('李宇豪 - 个人简介.pdf');
const parser = new PDFParse({ data: buf });

parser.getInfo().then(info => {
  console.log('PDF信息:', JSON.stringify(info.info, null, 2));
  console.log('页数:', info.total);
}).catch(err => {
  console.error('错误:', err.message);
});
