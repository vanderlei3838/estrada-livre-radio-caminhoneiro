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

## 📡 Servidor ligado — rádio de verdade entre celulares

As mensagens, áudios push-to-talk e alertas viajam **em tempo real entre aparelhos** pelo **Supabase Realtime** (plano gratuito, sem cartão): broadcast por canal (`estrada-livre:geral`, `estrada-livre:br116`, `estrada-livre:sp255`…) + presença (quantos estão online no canal).

Sendo honesto sobre os limites:

- **Sem histórico no servidor**: só recebe quem estiver online no canal na hora. O que você viu fica salvo no seu celular (`localStorage`).
- **Sem cadastro/senha**: o apelido é livre — qualquer um pode usar qualquer apelido. Confere quem tá falando.
- **Áudio até 30 segundos** por transmissão (limite do broadcast).
- Plano gratuito tem teto de conexões/mensagens; se a turma crescer muito, migra pra um servidor próprio — o código dele está em [`servidor/`](servidor/) (Node.js + WebSocket, MIT).

Quem quiser ajudar, é só abrir uma *issue* ou *pull request*. 🤝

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

## 🔔 Alertas e som de radinho walkie-talkie (v10)

- Botão **🔔 Ativar alertas** na aba Perfil, com preferência: **só SOS**,
  **SOS + alertas da estrada**, **SOS + alertas + mensagens do canal** ou
  **tudo** (inclui áudios).
- Som de **radinho walkie-talkie** de verdade (`assets/radinho-chega-v10.mp3`:
  squelch abrindo + bip roger agudo + squelch fechando; apertar =
  squelch + bip curto, soltar = roger beep duplo igual PX) ao chegar mensagem/áudio/alerta,
  respeitando a preferência; bip ao apertar e ao soltar o falar; botão
  **📻 Testar som walkie-talkie** no Perfil. Áudio que chega toca sozinho
  depois do bip (app aberto/segundo plano; se o navegador bloquear, aparece
  botão grande ▶️ OUVIR ÁUDIO). SOS mantém três buzinas fortes + vibração.
- Honesto: com o app **totalmente fechado**, a notificação do Android usa o
  som padrão do celular — som customizado garantido só aberto/segundo plano.
- Com o app aberto ou em segundo plano, o aviso chega pelo tempo real com
  som e notificação. A assinatura Web Push (VAPID) é criada no aparelho.
- **Envio com o app totalmente fechado** precisa de dois passos no Supabase
  (grátis): rodar `servidor/push.sql` no SQL Editor e publicar
  `servidor/estrada-push.ts` como Edge Function `estrada-push` com os
  segredos VAPID. O app já chama essa função ao publicar alerta/SOS/mensagem
  e já tenta guardar a assinatura na tabela; enquanto isso não é publicado,
  vale o aviso local/em segundo plano — sem fingir que o push fechado existe.
