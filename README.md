# Full-Stack Web dengan Integrasi Blockchain

Project UAS Pemrograman Web - Demonstrasi integrasi blockchain (Ethereum) dengan aplikasi web full-stack.

## 📋 Deskripsi Project

Project ini mengimplementasikan sistem donasi terdesentralisasi yang menggabungkan:
- **Smart Contract** (Solidity) untuk logika bisnis di blockchain
- **Backend** (Node.js/Express.js) untuk REST API
- **Frontend** (React.js/Ethers.js) untuk user interface dan integrasi wallet

## 🏗 Struktur Project

```
├── contracts/              # Smart Contract Solidity
│   └── DonationContract.sol
├── backend/               # REST API Server
│   ├── server.js
│   └── package.json
└── frontend/              # React Application
    ├── src/
    └── package.json
```

## 🚀 Cara Menjalankan

### 1. Backend

```bash
cd backend
npm install
npm start
```

Server akan berjalan di `http://localhost:5000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

### 3. MetaMask Setup

1. Install [MetaMask Extension](https://metamask.io/)
2. Pilih network Sepolia Testnet
3. Dapatkan test ETH dari [Sepolia Faucet](https://sepoliafaucet.com/)
4. Hubungkan wallet di aplikasi

## 📚 Dokumentasi Lengkap

Untuk penjelasan detail dan dokumentasi akademik lengkap, lihat:
**[DOKUMENTASI_AKADEMIK.md](./DOKUMENTASI_AKADEMIK.md)**

Dokumentasi mencakup:
- Penjelasan detail setiap komponen kode
- Arsitektur dan alur kerja sistem
- Konsep blockchain dan Web3
- Tutorial deployment
- Troubleshooting

## 🛠 Teknologi yang Digunakan

### Smart Contract
- Solidity ^0.8.19
- Ethereum Blockchain

### Backend
- Node.js
- Express.js
- CORS

### Frontend
- React 18
- Ethers.js 6
- Vite
- CSS3

## 📖 Fitur Utama

✅ Koneksi wallet MetaMask  
✅ Display alamat wallet dan saldo ETH  
✅ Smart contract untuk sistem donasi  
✅ REST API untuk data transaksi  
✅ Error handling comprehensive  
✅ UI responsive dan modern  

## 🎯 Tujuan Pembelajaran

1. Memahami konsep blockchain dan smart contract
2. Implementasi full-stack web development
3. Integrasi Web3 dengan aplikasi tradisional
4. Wallet integration dengan MetaMask
5. Komunikasi frontend-blockchain menggunakan Ethers.js

## 📝 Catatan

- Kode dalam project ini sudah final dan tidak perlu dimodifikasi
- Gunakan testnet untuk testing (JANGAN gunakan mainnet)
- Test ETH tidak memiliki nilai uang asli
- Pastikan MetaMask terinstall sebelum menjalankan aplikasi

## 👨‍💻 Author

**Mata Kuliah:** Pemrograman Web  
**Topik:** Full-Stack Web Development dengan Integrasi Blockchain

## 📄 License

MIT License - Project untuk keperluan akademik
