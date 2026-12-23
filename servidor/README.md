# Servidor Estrada Livre

O app publicado usa o **Supabase Realtime** (plano gratuito) como servidor:
broadcast por canal (`estrada-livre:<canal>`), presença (quem tá online),
sem histórico no servidor — só recebe quem estiver online na hora.

Esta pasta traz um servidor próprio equivalente, pra quem quiser rodar
independente: Node.js + WebSocket (`ws`), salas por canal, retransmite
mensagem/áudio/alerta pros outros aparelhos do mesmo canal.

```bash
npm install
node server.js        # porta 8080 (ou $PORT)
```

Pra apontar o app pra ele, troque a camada `connectServer()/broadcast()`
do `index.html` pelo protocolo `{canal, evento, dados}` deste servidor.
Licença MIT, igual ao resto do projeto.
