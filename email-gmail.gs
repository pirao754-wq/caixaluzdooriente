/* ============================================================
   E-MAILS AUTOMÁTICOS — Luz do Oriente (pelo Gmail da própria loja)
   Cole este código em script.google.com, logado com grupowg13@gmail.com.
   Ele SÓ envia para a própria conta Google onde está instalado.
   ============================================================ */
const TOKEN = 'c23c0984164474eb98ee9fc7';   // igual ao "emailToken" do config.js

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.token !== TOKEN) return ContentService.createTextOutput('negado');
    const dono = Session.getEffectiveUser().getEmail();
    MailApp.sendEmail({
      to: dono,
      subject: String(d.assunto || 'Aviso do sistema').slice(0, 200),
      body: String(d.corpo || '').slice(0, 20000),
      name: 'Luz do Oriente — Sistema'
    });
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('erro: ' + err);
  }
}

// Rode esta função uma vez (botão ▶ Executar) para autorizar e testar.
function testar() {
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Teste — Luz do Oriente', 'Funcionou! Os avisos do sistema vão chegar aqui. ✨');
}
