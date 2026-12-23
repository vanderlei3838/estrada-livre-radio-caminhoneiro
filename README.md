# 🚛 Estrada Livre — Rádio Caminhoneiro

**Aplicativo de comunicação para caminhoneiros, de código aberto (licença MIT).**

👉 **Usar agora:** https://vanderlei3838.github.io/estrada-livre-radio-caminhoneiro/

Funciona no celular, instala na tela inicial (PWA) e abre **sem internet** depois da primeira vez.

## O que tem

- 📻 **Canais por rodovia e região** — Geral Brasil, BR-116, BR-101, BR-153, BR-262, BR-364, SP-255 (Avaré e região), Sul, Sudeste, Centro-Oeste, Nordeste, Norte e canal de Socorro
- 🎙️ **Push-to-talk** — segura o botão, fala, solta e o áudio vai pro canal (o microfone só é pedido ao apertar)
- ⚡ **Mensagens rápidas** — o código Q do rádio traduzido em português claro (QAP = estou escutando, QSL = entendido…)
- ⚠️ **Alertas da estrada** — acidente, fiscalização, trânsito parado, buraco, chuva/neblina, posto bom, borracharia, restaurante, pernoite e mecânica, com rodovia, km, sentido e confirmação da turma ("ainda está lá")
- 🗺️ **Pontos de apoio** — cadastro de postos, borracharias, restaurantes, pernoites e mecânicas, com abertura de rota no mapa e busca de posto/borracharia perto de você
- 🆘 **SOS** — botão de emergência (segurar 2 segundos) que publica o pedido de ajuda com localização, compartilha no WhatsApp e mostra os números oficiais: Polícia 190, Bombeiros 193, PRF 191
- 🧑‍✈️ **Perfil** — apelido no rádio (QRA), caminhão, rota e canal favorito, salvo só no aparelho, sem cadastro
- 🛣️ **Diário de viagem** — odômetro e abastecimentos
- 😴 **Cronômetro de descanso** e 🧰 **checklist de saída**
- 📴 **Offline** — PWA com service worker; os dados ficam no `localStorage` do celular

## ⚠️ Sendo honesto: o que falta pra ser rádio de verdade

Esta versão é **local/demonstração**: as mensagens, alertas e pontos ficam salvos **neste celular** e ainda **não** chegam a outros caminhoneiros em tempo real.

Pra virar comunicação de verdade entre vários aparelhos, falta ligar um **servidor**. O projeto já está estruturado pra isso:

1. Subir um backend de tempo real (ex.: Node.js + WebSocket, ou um serviço como Supabase/Firebase) com salas por canal (`geral`, `br116`, `sp255`…).
2. No `index.html`, trocar as funções `postMsg()` e o carregamento de `msgs`/`alerts`/`points` (hoje em `localStorage`) por envio/recebimento via WebSocket.
3. Áudio push-to-talk: enviar o blob do `MediaRecorder` pelo socket (ou WebRTC pra voz ao vivo) e tocar nos aparelhos do mesmo canal.
4. Moderação e segurança: limite de envio, bloqueio de abuso e nunca expor localização sem o caminhoneiro apertar o SOS.

Quem quiser ajudar a ligar o servidor, é só abrir uma *issue* ou *pull request*. 🤝

## Como rodar / contribuir

É um site estático, sem build:

```bash
# qualquer servidor estático serve
python3 -m http.server 8000
# abre http://localhost:8000
```

Arquivos: `index.html` (app inteiro), `manifest.webmanifest`, `sw.js` (offline) e `assets/` (ícones).

## Licença

[MIT](LICENSE) — pode usar, copiar, modificar e até vender, mantendo o aviso de copyright. De graça, pra sempre.

Feito por **Vanderlei Apps** (Avaré/SP) para a turma da estrada. Boa viagem! 🛣️
