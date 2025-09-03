const fs = require('fs');
const https = require('https');
const path = require('path');
const nodemailer = require('nodemailer');

// URL do CSV
const url = 'https://www.stats.govt.nz/assets/Uploads/.../annual-enterprise-survey-2024-financial-year-provisional.csv';

// Pasta e arquivo
const downloadDir = path.join(__dirname, 'downloads');
if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir);
const filePath = path.join(downloadDir, 'teste2000.csv');

// Função para baixar o CSV
function downloadFile(url, dest, callback) {
  const file = fs.createWriteStream(dest);
  https.get(url, (response) => {
    response.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('✅ Arquivo baixado com sucesso em', dest);
      callback(); // chama a função de envio de e-mail
    });
  }).on('error', (err) => {
    fs.unlink(dest, () => {});
    console.error('❌ Erro ao baixar o arquivo:', err.message);
  });
}

// Função para enviar e-mail
function sendEmail(filePath) {
  const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.mail.yahoo.com',
  port: 465,          // porta SSL
  secure: true,       // true porque usa SSL
  auth: {
    user: 'caoy.rafael@yahoo.com',
    pass: 'Ca2296677!',  // senha normal da conta Yahoo
  }
});

  const mailOptions = {
    from: 'caoy.rafael@yahoo.com',
    to: 'cayonauta@gmail.com',
    subject: 'CSV Baixado',
    text: 'Segue o arquivo CSV em anexo.',
    attachments: [
      { path: filePath }
    ]
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return console.log('❌ Erro ao enviar e-mail:', error);
    }
    console.log('✅ E-mail enviado com sucesso:', info.response);
  });
}

// Executa o download e envia o e-mail ao terminar
downloadFile(url, filePath, () => sendEmail(filePath));
