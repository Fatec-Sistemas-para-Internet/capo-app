// gerar-imagens.js — rodar uma vez para criar placeholders
const fs = require('fs');
const path = require('path');

// PNG mínimo válido 1x1 pixel laranja (#DB7619) codificado em base64
// Expo aceita qualquer PNG válido — o tamanho real não importa para desenvolvimento
const PNG_1x1_LARANJA = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108020000009001' +
  '2e00000000c4944415478016360f8cf' + 'c0c0c000000000' + 'ffdb761900000000' +
  '0000000000000000000000000000000000000049454e44ae426082',
  'hex'
);

// PNG laranja sólido gerado com Buffer direto (método simples e confiável)
function criarPNG() {
  // Cabeçalho PNG mínimo funcional (1x1px, cor laranja)
  return Buffer.from([
    0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a, // PNG signature
    0x00,0x00,0x00,0x0d,0x49,0x48,0x44,0x52, // IHDR length + type
    0x00,0x00,0x00,0x01,0x00,0x00,0x00,0x01, // width=1, height=1
    0x08,0x02,0x00,0x00,0x00,0x90,0x77,0x53, // bit depth, color type, crc...
    0xde,0x00,0x00,0x00,0x0c,0x49,0x44,0x41, // IDAT
    0x54,0x08,0xd7,0x63,0xf8,0xcf,0x80,0x00, // compressed data
    0x00,0x00,0x02,0x00,0x01,0xe2,0x21,0xbc, // ...
    0x33,0x00,0x00,0x00,0x00,0x49,0x45,0x4e, // IEND
    0x44,0xae,0x42,0x60,0x82               // IEND CRC
  ]);
}

const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir);

const arquivos = ['icon.png', 'splash.png', 'adaptive-icon.png', 'favicon.png'];
const png = criarPNG();

arquivos.forEach(nome => {
  const caminho = path.join(assetsDir, nome);
  fs.writeFileSync(caminho, png);
  console.log(`✅ Criado: assets/${nome}`);
});

console.log('\n✅ Todas as imagens placeholder criadas com sucesso!');
console.log('⚠️  Lembre-se: substitua por imagens reais antes de publicar o app.');