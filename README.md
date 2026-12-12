# Protocol Explorer — Afghan Pashto Edition (پښتو)

د کمپیوټري شبکو پروتوکولونه په انځوریز او تعاملي ډول زده کړئ: هر پاکټ وګورئ چې څنګه لېږل کېږي، او هر بایټ یې ولولئ.

An interactive, visual learning tool for computer networking protocols, packet lifecycles and network architecture, in **Afghan Pashto** and **English**.

- **Pashto edition:** Khairullah Ibrahim Khail
- **Based on:** Protocol Explorer by [Dilum Sanjaya](https://github.com/dilums), and its enhanced edition by [Ali Shafiee](https://github.com/AliShafiee2003/protocol-explorer)

---

## 🌐 Live Site

👉 **[https://protocol-explorer-nine.vercel.app/](https://protocol-explorer-nine.vercel.app/)**

Mirror on GitHub Pages: [https://khairullah-ibrahim-khail.github.io/protocol-explorer/](https://khairullah-ibrahim-khail.github.io/protocol-explorer/)

The site opens in Pashto (right-to-left). English is available from the language menu.

---

## 🇦🇫 Pashto (پښتو)

- Standard Afghan (Kabul-style) Pashto, written for students: every lesson explains the idea first, then the technical detail.
- The whole app is translated: the interface, all 21 lessons, the interactive simulations and the packet inspector.
- Technical names stay in English where students meet them in practice (field names, commands, protocol names, packet data).
- Right-to-left layout with the bundled Vazirmatn font, which covers every Pashto letter: ټ ډ ړ ږ ښ څ ځ ګ ڼ ې ۍ.

---

## 📚 Protocols Covered (21)

- **Application Layer:** HTTP/1.1, HTTPS, HTTP/2, HTTP/3 (QUIC), WebSocket, MQTT, Server-Sent Events (SSE), Chunked Transfer, gRPC, DNS, DHCP, SMTP, POP3, IMAP, FTP, SSH
- **Transport Layer:** TCP, UDP, TLS 1.3
- **Network Layer:** IPv4, ICMP, ARP

### What the lessons show
- **Modern protocols:** HTTP/2 multiplexing, HTTP/3 over QUIC with 1-RTT setup and connection migration, WebSocket, MQTT with QoS 0 and 1, SSE with automatic reconnect, chunked transfer and gRPC with trailer status codes.
- **Realistic timing:** for example, 1-RTT QUIC compared with TCP + TLS 1.3 handshakes.
- **Failures and recovery:** packet loss, duplicate ACKs and SACK, retransmission, head-of-line blocking, TCP resets and gRPC error codes.
- **Byte-level packet inspector:** Ethernet, IPv4, TCP/UDP and application layers, with hex dumps and decoded headers.

---

## 🚀 Running Locally (Offline)

### Windows
Double-click `start.bat` or run:
```bat
start.bat
```

### Any OS (Python / Node)
```bash
python serve.py
```
Or using Python's standard library:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your web browser.

---

## 🛠️ Editing the Pashto Text

The Pashto lives in `localization/chunk_1_ps.json` … `chunk_5_ps.json` (interface and lessons) and `localization/dictionary_ps.json` (the newer protocol lessons). The English source keys are in `localization/chunk_*.json`.

After editing, rebuild from the repository root:
```bash
python localization/build_dictionary.py
node localization/build_ps_module.js
node localization/inject_translations.js
node localization/register_ps.js
node localization/keep_ps_en.js
```
