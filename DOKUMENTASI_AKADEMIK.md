# DOKUMENTASI AKADEMIK
# Full-Stack Web Development dengan Integrasi Blockchain

**Mata Kuliah:** Pemrograman Web  
**Topik:** Pengembangan Full-Stack Web dengan Integrasi Blockchain  
**Teknologi:** Solidity, Node.js, Express.js, React.js, Ethers.js

---

## DAFTAR ISI

1. [Pendahuluan](#1-pendahuluan)
2. [Arsitektur Sistem](#2-arsitektur-sistem)
3. [Smart Contract (Solidity)](#3-smart-contract-solidity)
4. [Backend (Node.js/Express.js)](#4-backend-nodejsexpressjs)
5. [Frontend (React.js/Ethers.js)](#5-frontend-reactjsethersjs)
6. [Integrasi Sistem](#6-integrasi-sistem)
7. [Cara Menjalankan Aplikasi](#7-cara-menjalankan-aplikasi)
8. [Kesimpulan](#8-kesimpulan)

---

## 1. PENDAHULUAN

### 1.1 Latar Belakang

Blockchain merupakan teknologi distributed ledger yang memungkinkan pencatatan transaksi secara transparan, aman, dan terdesentralisasi. Integrasi blockchain dengan aplikasi web full-stack membuka peluang pengembangan aplikasi terdesentralisasi (dApps) yang dapat berinteraksi langsung dengan smart contract di jaringan blockchain.

Project ini mengimplementasikan konsep full-stack web development dengan mengintegrasikan tiga layer utama:
- **Smart Contract Layer**: Logika bisnis yang berjalan di blockchain Ethereum
- **Backend Layer**: REST API untuk menyediakan data tambahan
- **Frontend Layer**: User interface untuk interaksi dengan blockchain

### 1.2 Tujuan Project

1. Memahami konsep dasar smart contract dengan Solidity
2. Mengimplementasikan REST API dengan Node.js dan Express.js
3. Membangun frontend interaktif dengan React.js
4. Mengintegrasikan wallet MetaMask dengan aplikasi web
5. Mendemonstrasikan komunikasi antara frontend dan blockchain menggunakan Ethers.js

---

## 2. ARSITEKTUR SISTEM

### 2.1 Diagram Arsitektur

```
┌─────────────────────────────────────────────────────────┐
│                    USER INTERFACE                       │
│                   (Web Browser)                         │
└────────────────────┬────────────────────────────────────┘
                     │
         ┌───────────┴───────────┐
         │                       │
         ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│    FRONTEND     │    │    BACKEND      │
│   (React.js)    │◄───┤  (Express.js)   │
│   + Ethers.js   │    │   REST API      │
└────────┬────────┘    └─────────────────┘
         │                       │
         │                       │
         ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│    MetaMask     │    │  Transaction    │
│     Wallet      │    │   Data (JSON)   │
└────────┬────────┘    └─────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│    BLOCKCHAIN NETWORK           │
│  (Smart Contract - Solidity)    │
│    - DonationContract           │
└─────────────────────────────────┘
```

### 2.2 Komponen Sistem

#### 2.2.1 Smart Contract Layer
- **Teknologi**: Solidity ^0.8.19
- **Fungsi**: Mengelola logika donasi, menyimpan data donor, dan tracking total donasi
- **Deployment**: Ethereum blockchain (testnet/mainnet)

#### 2.2.2 Backend Layer
- **Teknologi**: Node.js + Express.js
- **Fungsi**: Menyediakan REST API untuk data transaksi dummy
- **Port**: 5000

#### 2.2.3 Frontend Layer
- **Teknologi**: React.js + Ethers.js + Vite
- **Fungsi**: User interface dan koneksi wallet MetaMask
- **Port**: 3000

---

## 3. SMART CONTRACT (SOLIDITY)

### 3.1 Penjelasan Kode Smart Contract

Smart contract `DonationContract` merupakan kontrak pintar yang berfungsi sebagai sistem donasi terdesentralisasi. Berikut adalah analisis detail komponen-komponennya:

#### 3.1.1 Pragma dan License

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;
```

- **SPDX-License-Identifier**: Menentukan lisensi MIT untuk kontrak
- **pragma solidity ^0.8.19**: Menspesifikasikan versi compiler Solidity yang kompatibel (0.8.19 atau lebih tinggi dalam versi 0.8.x)

#### 3.1.2 Struct Donor

```solidity
struct Donor {
    address addr;
    uint256 amount;
}
```

**Penjelasan:**
- `struct Donor`: Tipe data custom untuk menyimpan informasi donor
- `address addr`: Alamat wallet Ethereum dari donor
- `uint256 amount`: Jumlah donasi dalam satuan Wei (1 ETH = 10^18 Wei)

**Fungsi dalam Sistem:**
Struct ini berfungsi sebagai blueprint untuk menyimpan data setiap donor yang melakukan donasi, memastikan setiap transaksi tercatat dengan alamat pengirim dan jumlah yang disumbangkan.

#### 3.1.3 State Variables

```solidity
Donor[] public donors;
uint256 public totalDonations;
```

**Penjelasan:**
- `donors`: Array dinamis yang menyimpan semua data donor
- `public`: Modifier yang otomatis membuat getter function
- `totalDonations`: Variabel untuk menyimpan total akumulasi donasi

**Fungsi dalam Sistem:**
State variables ini disimpan secara permanen di blockchain, sehingga data donasi tidak dapat diubah atau dihapus (immutable), memberikan transparansi dan kepercayaan.

#### 3.1.4 Event DonationReceived

```solidity
event DonationReceived(address indexed donor, uint256 amount);
```

**Penjelasan:**
- `event`: Mekanisme logging di Ethereum untuk mencatat aktivitas kontrak
- `indexed donor`: Parameter yang di-index untuk memudahkan pencarian
- Event dapat didengarkan oleh aplikasi frontend

**Fungsi dalam Sistem:**
Event ini di-emit setiap kali ada donasi baru, memungkinkan aplikasi frontend untuk mendeteksi transaksi secara real-time dan memberikan notifikasi kepada user.

#### 3.1.5 Function donate()

```solidity
function donate() public payable {
    require(msg.value > 0, "Donation must be greater than 0");
    
    donors.push(Donor({
        addr: msg.sender,
        amount: msg.value
    }));
    
    totalDonations += msg.value;
    
    emit DonationReceived(msg.sender, msg.value);
}
```

**Penjelasan:**
- `public`: Function dapat dipanggil dari luar kontrak
- `payable`: Function dapat menerima Ether
- `require()`: Validasi bahwa donasi harus lebih dari 0
- `msg.sender`: Alamat wallet yang memanggil function
- `msg.value`: Jumlah Ether yang dikirim
- `donors.push()`: Menambahkan donor baru ke array
- `totalDonations += msg.value`: Update total donasi
- `emit DonationReceived()`: Trigger event

**Alur Kerja:**
1. User mengirim transaksi dengan sejumlah ETH
2. Kontrak memvalidasi jumlah donasi > 0
3. Data donor disimpan dalam array `donors`
4. Total donasi diperbarui
5. Event di-emit untuk notifikasi

#### 3.1.6 Function getDonorCount()

```solidity
function getDonorCount() public view returns (uint256) {
    return donors.length;
}
```

**Penjelasan:**
- `view`: Function hanya membaca data, tidak mengubah state
- `returns (uint256)`: Mengembalikan nilai bertipe uint256
- `donors.length`: Menghitung jumlah elemen dalam array donors

**Fungsi dalam Sistem:**
Function ini memungkinkan aplikasi frontend untuk mengetahui berapa banyak donor yang telah berkontribusi tanpa perlu membaca seluruh array donors.

### 3.2 Keunggulan Smart Contract

1. **Transparansi**: Semua transaksi tercatat di blockchain dan dapat diverifikasi
2. **Immutability**: Data yang tersimpan tidak dapat diubah atau dihapus
3. **Trustless**: Tidak memerlukan pihak ketiga untuk memverifikasi transaksi
4. **Automated**: Eksekusi otomatis sesuai logika yang telah ditentukan
5. **Decentralized**: Tidak ada single point of failure

### 3.3 Peran dalam Sistem

Smart contract `DonationContract` berperan sebagai **backend logic layer** yang berjalan di blockchain. Berbeda dengan backend tradisional yang berjalan di server terpusat, smart contract ini:

- Tersimpan di jaringan Ethereum yang terdesentralisasi
- Dapat diakses oleh siapa saja dengan alamat kontrak
- Menjamin keamanan dan integritas data donasi
- Memberikan proof-of-transaction yang tidak dapat dipalsukan

---

## 4. BACKEND (NODE.JS/EXPRESS.JS)

### 4.1 Penjelasan Kode Backend

Backend dalam project ini menggunakan Express.js untuk menyediakan REST API sederhana yang mengembalikan data transaksi dummy.

#### 4.1.1 Import Dependencies

```javascript
const express = require('express');
const cors = require('cors');
```

**Penjelasan:**
- `express`: Framework web untuk Node.js yang mempermudah pembuatan REST API
- `cors`: Middleware untuk mengaktifkan Cross-Origin Resource Sharing, memungkinkan frontend dari domain berbeda mengakses API

#### 4.1.2 Inisialisasi Aplikasi

```javascript
const app = express();
const PORT = 5000;
```

**Penjelasan:**
- `app`: Instance aplikasi Express
- `PORT 5000`: Backend akan berjalan di port 5000

#### 4.1.3 Middleware Configuration

```javascript
app.use(cors());
app.use(express.json());
```

**Penjelasan:**
- `cors()`: Mengaktifkan CORS untuk semua route
- `express.json()`: Middleware untuk parsing request body berformat JSON

**Fungsi dalam Sistem:**
Middleware ini esensial untuk komunikasi antara frontend (port 3000) dan backend (port 5000). Tanpa CORS, browser akan memblokir request cross-origin.

#### 4.1.4 Endpoint GET /api/transactions

```javascript
app.get('/api/transactions', (req, res) => {
    const transactions = [
        {
            id: 1,
            from: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
            to: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
            amount: '0.5 ETH',
            timestamp: '2024-01-15 10:30:00'
        },
        // ... transaksi lainnya
    ];
    
    res.json({
        success: true,
        data: transactions
    });
});
```

**Penjelasan:**
- `app.get()`: Mendefinisikan route dengan HTTP method GET
- `'/api/transactions'`: URL endpoint
- `req`: Request object dari client
- `res`: Response object untuk mengirim data ke client
- `transactions`: Array berisi data transaksi dummy
- `res.json()`: Mengirim response dalam format JSON

**Struktur Data Transaksi:**
- `id`: Identifier unik transaksi
- `from`: Alamat wallet pengirim (format Ethereum address)
- `to`: Alamat wallet penerima
- `amount`: Jumlah ETH yang ditransfer
- `timestamp`: Waktu transaksi

**Fungsi dalam Sistem:**
Endpoint ini berfungsi sebagai **simulasi data transaksi** untuk keperluan demonstrasi. Dalam implementasi production, endpoint ini dapat:
- Mengambil data dari database
- Mengquery blockchain untuk transaksi real
- Menyediakan history transaksi user

#### 4.1.5 Server Listener

```javascript
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
```

**Penjelasan:**
- `app.listen()`: Memulai server dan mendengarkan request di port yang ditentukan
- Callback function: Dijalankan ketika server berhasil dijalankan

### 4.2 Peran Backend dalam Sistem

Backend dalam arsitektur ini memiliki peran sebagai:

1. **Data Provider**: Menyediakan data transaksi tambahan yang tidak tersimpan di blockchain
2. **API Gateway**: Menjadi perantara antara frontend dan sumber data lain
3. **Business Logic Layer**: Dapat digunakan untuk logic tambahan seperti:
   - Validasi data sebelum dikirim ke blockchain
   - Caching data untuk meningkatkan performa
   - Integrasi dengan sistem eksternal (payment gateway, database, dll)

### 4.3 Perbedaan Backend Tradisional vs Smart Contract

| Aspek | Backend Tradisional | Smart Contract |
|-------|---------------------|----------------|
| **Lokasi Penyimpanan** | Server terpusat | Blockchain terdesentralisasi |
| **Skalabilitas** | Mudah di-scale | Terbatas oleh gas fee |
| **Kecepatan** | Sangat cepat | Tergantung block time |
| **Biaya** | Biaya server bulanan | Gas fee per transaksi |
| **Keamanan Data** | Tergantung keamanan server | Dijamin oleh blockchain |
| **Use Case** | Data dinamis, temporary | Data permanen, kritikal |

**Kesimpulan**: Dalam sistem hybrid seperti ini, backend tradisional melengkapi smart contract dengan menyediakan data yang tidak perlu disimpan di blockchain (untuk efisiensi biaya dan kecepatan).

---

## 5. FRONTEND (REACT.JS/ETHERS.JS)

### 5.1 Penjelasan Komponen WalletConnect

Komponen `WalletConnect` adalah komponen React yang bertanggung jawab untuk menghubungkan aplikasi web dengan wallet MetaMask user dan menampilkan informasi wallet.

#### 5.1.1 Import Dependencies

```javascript
import React, { useState } from 'react';
import { ethers } from 'ethers';
```

**Penjelasan:**
- `React, { useState }`: Library React dengan hook useState untuk state management
- `ethers`: Library JavaScript untuk berinteraksi dengan Ethereum blockchain

**Fungsi Ethers.js:**
- Menghubungkan aplikasi dengan Ethereum node
- Membaca data dari blockchain
- Mengirim transaksi
- Berinteraksi dengan smart contract
- Mengelola wallet dan private keys

#### 5.1.2 State Management

```javascript
const [walletAddress, setWalletAddress] = useState('');
const [balance, setBalance] = useState('');
const [error, setError] = useState('');
```

**Penjelasan:**
- `walletAddress`: Menyimpan alamat wallet user yang terkoneksi
- `balance`: Menyimpan saldo ETH wallet user
- `error`: Menyimpan pesan error untuk ditampilkan ke user

**Konsep React State:**
Setiap kali state berubah (melalui setter function), React akan re-render komponen dan memperbarui UI secara otomatis.

#### 5.1.3 Function connectWallet() - Bagian 1: Validasi MetaMask

```javascript
const connectWallet = async () => {
    try {
      // Check if MetaMask is installed
      if (typeof window.ethereum === 'undefined') {
        setError('MetaMask belum terinstal. Silakan install MetaMask terlebih dahulu.');
        return;
      }
```

**Penjelasan:**
- `async`: Function asynchronous untuk menangani Promise
- `window.ethereum`: Object yang di-inject oleh MetaMask extension
- Validasi: Mengecek apakah MetaMask terinstall di browser user

**Error Handling:**
Jika MetaMask tidak terdeteksi, function akan:
1. Set pesan error ke state
2. Return early (menghentikan eksekusi function)
3. Menampilkan pesan error di UI

#### 5.1.4 Function connectWallet() - Bagian 2: Request Account

```javascript
      // Request account access
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });
      
      const address = accounts[0];
      setWalletAddress(address);
```

**Penjelasan:**
- `window.ethereum.request()`: Method untuk berkomunikasi dengan MetaMask
- `eth_requestAccounts`: RPC method untuk meminta akses ke akun user
- `accounts[0]`: Mengambil akun pertama (primary account)
- `setWalletAddress()`: Menyimpan alamat wallet ke state

**Alur Interaksi:**
1. Frontend memanggil `eth_requestAccounts`
2. MetaMask menampilkan popup konfirmasi ke user
3. User approve/reject koneksi
4. Jika approve, MetaMask mengembalikan array alamat wallet
5. Frontend menyimpan alamat ke state

#### 5.1.5 Function connectWallet() - Bagian 3: Get Balance

```javascript
      // Get balance
      const provider = new ethers.BrowserProvider(window.ethereum);
      const balanceWei = await provider.getBalance(address);
      const balanceEth = ethers.formatEther(balanceWei);
      
      setBalance(balanceEth);
      setError('');
```

**Penjelasan:**
- `BrowserProvider`: Provider yang menggunakan browser wallet (MetaMask) sebagai signer
- `getBalance(address)`: Method untuk mendapatkan saldo wallet dalam Wei
- `formatEther()`: Mengkonversi Wei ke ETH (1 ETH = 10^18 Wei)

**Proses Get Balance:**
1. Membuat instance provider yang terhubung ke MetaMask
2. Query blockchain untuk mendapatkan saldo wallet
3. Konversi dari Wei (unit terkecil) ke ETH (unit yang mudah dibaca)
4. Simpan saldo ke state
5. Clear error message (jika ada)

#### 5.1.6 Error Handling

```javascript
    } catch (err) {
      console.error('Error connecting wallet:', err);
      setError('Gagal menghubungkan wallet. Pastikan MetaMask sudah terinstall dan coba lagi.');
    }
  };
```

**Penjelasan:**
- `try-catch`: Menangkap error yang mungkin terjadi selama proses koneksi
- Logging error ke console untuk debugging
- Menampilkan pesan error user-friendly di UI

**Kemungkinan Error:**
- User menolak koneksi di MetaMask
- Network error
- MetaMask terkunci
- Masalah RPC connection

#### 5.1.7 JSX Return - Struktur UI

```javascript
return (
    <div className="wallet-connect-container">
      <h2>Koneksi Wallet MetaMask</h2>
      
      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}
```

**Penjelasan:**
- Container div dengan styling class
- Conditional rendering: Error message hanya ditampilkan jika ada error
- `{error && ...}`: Syntax JavaScript untuk conditional rendering

#### 5.1.8 JSX Return - Conditional Display

```javascript
      {!walletAddress ? (
        <button onClick={connectWallet} className="connect-button">
          Hubungkan MetaMask
        </button>
      ) : (
        <div className="wallet-info">
          <div className="info-item">
            <label>Alamat Wallet:</label>
            <p>{walletAddress}</p>
          </div>
          <div className="info-item">
            <label>Saldo ETH:</label>
            <p>{parseFloat(balance).toFixed(4)} ETH</p>
          </div>
        </div>
      )}
    </div>
  );
```

**Penjelasan:**
- Ternary operator: Menampilkan UI berbeda berdasarkan kondisi
- **Jika belum terkoneksi** (`!walletAddress`): Tampilkan tombol "Hubungkan MetaMask"
- **Jika sudah terkoneksi**: Tampilkan informasi wallet (alamat dan saldo)
- `toFixed(4)`: Format saldo menjadi 4 digit desimal

**User Flow:**
1. User pertama kali membuka aplikasi → Melihat tombol connect
2. User klik tombol → MetaMask popup muncul
3. User approve → UI berubah menampilkan alamat dan saldo
4. User dapat melihat informasi wallet-nya

### 5.2 Komponen App.jsx

```javascript
import React from 'react';
import WalletConnect from './components/WalletConnect';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Full-Stack Web dengan Integrasi Blockchain</h1>
        <p>Project UAS Pemrograman Web</p>
      </header>
      
      <main className="App-main">
        <WalletConnect />
      </main>
      
      <footer className="App-footer">
        <p>&copy; 2024 Blockchain Integration Project</p>
      </footer>
    </div>
  );
}

export default App;
```

**Penjelasan:**
- **App**: Komponen root yang mengorganisir layout aplikasi
- **Header**: Menampilkan judul dan deskripsi project
- **Main**: Container utama yang menampung komponen WalletConnect
- **Footer**: Copyright information

**Struktur Layout:**
Menggunakan struktur semantic HTML (header, main, footer) untuk:
- SEO optimization
- Accessibility
- Clean code organization

### 5.3 Styling (App.css)

#### 5.3.1 Global Styling

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}
```

**Penjelasan:**
- **CSS Reset**: Menghilangkan default margin/padding browser
- **box-sizing**: Memudahkan perhitungan width/height elemen
- **Background Gradient**: Gradient modern dari biru ke ungu
- **min-height 100vh**: Memastikan background memenuhi viewport

#### 5.3.2 Wallet Connect Container

```css
.wallet-connect-container {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  max-width: 500px;
  width: 100%;
}
```

**Penjelasan:**
- **background white**: Kontras dengan background gradient
- **border-radius**: Sudut melengkung untuk tampilan modern
- **box-shadow**: Efek elevasi/depth
- **Responsive width**: max-width untuk desktop, width 100% untuk mobile

#### 5.3.3 Button Styling

```css
.connect-button {
  width: 100%;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.connect-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}
```

**Penjelasan:**
- **Gradient background**: Matching dengan tema aplikasi
- **Transition**: Animasi smooth saat hover
- **Hover effect**: Tombol terangkat dengan shadow (micro-interaction)
- **Cursor pointer**: Indikasi elemen clickable

### 5.4 Peran Frontend dalam Sistem

Frontend berperan sebagai:

1. **User Interface**: Menyediakan tampilan visual yang intuitif
2. **Wallet Integration**: Menghubungkan user dengan MetaMask wallet
3. **Blockchain Interaction**: Menggunakan Ethers.js untuk:
   - Read data dari blockchain (balance, smart contract state)
   - Write data ke blockchain (send transaction)
   - Listen to events dari smart contract
4. **State Management**: Mengelola state aplikasi (wallet connection, balance, dll)
5. **Error Handling**: Memberikan feedback yang jelas kepada user

---

## 6. INTEGRASI SISTEM

### 6.1 Alur Kerja Sistem Keseluruhan

Berikut adalah diagram alur kerja lengkap sistem dari perspektif user:

```
┌──────────────────────────────────────────────────────────┐
│ 1. USER MEMBUKA WEBSITE                                  │
│    - Browser memuat aplikasi React                       │
│    - Komponen WalletConnect di-render                    │
│    - State awal: walletAddress = '', balance = ''        │
└───────────────────────┬──────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────┐
│ 2. USER KLIK "HUBUNGKAN METAMASK"                        │
│    - Function connectWallet() dipanggil                  │
│    - Validasi: Cek apakah MetaMask terinstall            │
└───────────────────────┬──────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────┐
│ 3. METAMASK POPUP MUNCUL                                 │
│    - Request: eth_requestAccounts                        │
│    - User diminta untuk approve/reject koneksi           │
└───────────────────────┬──────────────────────────────────┘
                        │
                ┌───────┴───────┐
                │               │
         APPROVE │               │ REJECT
                │               │
                ▼               ▼
┌─────────────────────┐  ┌────────────────┐
│ 4A. KONEKSI SUKSES  │  │ 4B. ERROR      │
│  - Get wallet addr  │  │  - Show error  │
│  - Get balance      │  │  - Return      │
│  - Update UI        │  │                │
└─────────┬───────────┘  └────────────────┘
          │
          ▼
┌──────────────────────────────────────────────────────────┐
│ 5. FRONTEND MEMBACA DATA BLOCKCHAIN                      │
│    - Provider terhubung ke Ethereum network              │
│    - Query balance dari blockchain                       │
│    - Konversi Wei → ETH                                  │
│    - Display di UI                                       │
└───────────────────────┬──────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────┐
│ 6. BACKEND MENYEDIAKAN DATA TRANSAKSI (OPTIONAL)         │
│    - Frontend fetch GET /api/transactions                │
│    - Backend return JSON data dummy                      │
│    - Frontend display transaction history                │
└───────────────────────┬──────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────┐
│ 7. USER DAPAT BERINTERAKSI DENGAN SMART CONTRACT         │
│    - User call function donate()                         │
│    - MetaMask popup untuk konfirmasi transaksi           │
│    - User approve → Transaction sent to blockchain       │
│    - Transaction mined → State updated                   │
│    - Event DonationReceived emitted                      │
└──────────────────────────────────────────────────────────┘
```

### 6.2 Interaksi Antar Komponen

#### 6.2.1 Frontend ↔ MetaMask

```
Frontend                          MetaMask
   │                                 │
   │──── eth_requestAccounts ───────>│
   │                                 │
   │<─── return [address] ───────────│
   │                                 │
   │──── getBalance(address) ────────>│
   │                                 │
   │<─── return balanceWei ──────────│
```

**Teknologi**: Ethers.js BrowserProvider
**Protocol**: JSON-RPC via window.ethereum
**Data Flow**: Synchronous request-response

#### 6.2.2 Frontend ↔ Backend

```
Frontend                          Backend
   │                                 │
   │──── GET /api/transactions ──────>│
   │                                 │
   │<─── JSON response ──────────────│
   │     { success: true,            │
   │       data: [...] }             │
```

**Teknologi**: Fetch API / Axios
**Protocol**: HTTP REST API
**Format**: JSON
**CORS**: Enabled

#### 6.2.3 Frontend ↔ Smart Contract

```
Frontend (Ethers.js)           Smart Contract (Blockchain)
   │                                 │
   │──── donate() payable ───────────>│
   │     { value: 0.1 ETH }          │
   │                                 │
   │                           ┌─────┴─────┐
   │                           │ Execute   │
   │                           │ - validate│
   │                           │ - save    │
   │                           │ - emit    │
   │                           └─────┬─────┘
   │                                 │
   │<─── Transaction Receipt ────────│
   │     (success/fail)              │
   │                                 │
   │<─── Event: DonationReceived ────│
```

**Teknologi**: Ethers.js Contract Interface
**Protocol**: Ethereum JSON-RPC
**Gas Fee**: Required untuk write operations

### 6.3 Data Flow Analysis

#### 6.3.1 Read Operation (Get Balance)

1. **User Action**: Klik "Hubungkan MetaMask"
2. **Frontend**: Call `provider.getBalance(address)`
3. **Ethers.js**: Send RPC request ke Ethereum node
4. **Blockchain**: Query state untuk alamat tersebut
5. **Response**: Return balance dalam Wei
6. **Frontend**: Convert Wei → ETH dan display

**Karakteristik:**
- **Free**: Tidak ada gas fee
- **Fast**: < 1 detik
- **No confirmation**: Instant result

#### 6.3.2 Write Operation (Donate)

1. **User Action**: Call smart contract function `donate()`
2. **Frontend**: Create transaction object dengan Ethers.js
3. **MetaMask**: Popup konfirmasi dengan gas fee estimate
4. **User**: Approve transaksi
5. **MetaMask**: Sign transaction dengan private key
6. **Blockchain**: Broadcast transaction ke network
7. **Miners**: Include transaction dalam block
8. **Blockchain**: Execute smart contract logic
9. **Event**: Emit `DonationReceived` event
10. **Frontend**: Listen event dan update UI

**Karakteristik:**
- **Paid**: Requires gas fee (ETH)
- **Slow**: ~15 detik (Ethereum block time)
- **Confirmation**: Wait for block confirmation

### 6.4 Security Considerations

#### 6.4.1 Frontend Security

1. **Private Key Management**: 
   - Private key TIDAK PERNAH dikirim ke frontend
   - MetaMask mengelola private key secara aman
   - Frontend hanya menerima signed transaction

2. **Input Validation**:
   - Validasi di smart contract dengan `require()`
   - Frontend validation untuk UX improvement

3. **HTTPS**:
   - Production harus menggunakan HTTPS
   - MetaMask tidak bekerja di HTTP (kecuali localhost)

#### 6.4.2 Smart Contract Security

1. **Access Control**:
   - Function visibility (public, private, internal)
   - Modifier untuk restrict access

2. **Reentrancy Protection**:
   - Untuk versi production, gunakan ReentrancyGuard
   - Update state sebelum transfer funds

3. **Integer Overflow**:
   - Solidity ^0.8.0 sudah otomatis check overflow
   - SafeMath tidak diperlukan lagi

#### 6.4.3 Backend Security

1. **CORS Configuration**:
   - Di production, specify allowed origins
   - Jangan gunakan wildcard `*`

2. **Rate Limiting**:
   - Untuk production, tambahkan rate limiter
   - Prevent DDoS attack

3. **Input Sanitization**:
   - Validate semua input dari client
   - Prevent SQL injection (jika pakai database)

### 6.5 Scalability Considerations

#### 6.5.1 Blockchain Layer

**Challenges:**
- Gas fee mahal di Ethereum mainnet
- Block time ~15 detik (lambat untuk UX)
- Throughput terbatas (~15 TPS)

**Solutions:**
- Gunakan Layer 2 solutions (Polygon, Arbitrum, Optimism)
- Testnet untuk development (Sepolia, Goerli)
- Batch transactions untuk efisiensi

#### 6.5.2 Backend Layer

**Scalability Strategies:**
- Horizontal scaling: Deploy multiple instances
- Load balancer: Distribute traffic
- Caching: Redis untuk data yang sering diakses
- Database optimization: Index, query optimization

#### 6.5.3 Frontend Layer

**Performance Optimization:**
- Code splitting: Load hanya yang diperlukan
- Lazy loading: Load komponen on-demand
- CDN: Serve static files dari CDN
- Compression: Gzip/Brotli

---

## 7. CARA MENJALANKAN APLIKASI

### 7.1 Prerequisites

Sebelum menjalankan aplikasi, pastikan sudah terinstall:

1. **Node.js** (v16 atau lebih tinggi)
   - Download: https://nodejs.org/
   - Verifikasi: `node --version`

2. **npm** (Node Package Manager)
   - Terinstall otomatis dengan Node.js
   - Verifikasi: `npm --version`

3. **MetaMask Extension**
   - Install dari: https://metamask.io/
   - Browser support: Chrome, Firefox, Edge, Brave

4. **Git** (Optional, untuk clone repository)
   - Download: https://git-scm.com/

### 7.2 Instalasi dan Menjalankan Backend

#### Step 1: Navigate ke folder backend

```bash
cd backend
```

#### Step 2: Install dependencies

```bash
npm install
```

Dependencies yang akan terinstall:
- `express`: Web framework
- `cors`: Enable cross-origin requests
- `nodemon`: Auto-restart server saat development

#### Step 3: Jalankan server

```bash
npm start
```

**Output yang diharapkan:**
```
Server running on http://localhost:5000
```

#### Step 4: Test endpoint (Optional)

Buka browser atau gunakan tool seperti Postman:
```
GET http://localhost:5000/api/transactions
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "from": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
      "to": "0x8ba1f109551bD432803012645Ac136ddd64DBA72",
      "amount": "0.5 ETH",
      "timestamp": "2024-01-15 10:30:00"
    },
    ...
  ]
}
```

### 7.3 Instalasi dan Menjalankan Frontend

#### Step 1: Navigate ke folder frontend

```bash
cd frontend
```

#### Step 2: Install dependencies

```bash
npm install
```

Dependencies yang akan terinstall:
- `react`: UI library
- `react-dom`: React DOM renderer
- `ethers`: Ethereum library
- `vite`: Build tool
- `@vitejs/plugin-react`: Vite plugin untuk React

#### Step 3: Jalankan development server

```bash
npm run dev
```

**Output yang diharapkan:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

#### Step 4: Buka aplikasi di browser

Buka browser dan akses:
```
http://localhost:3000
```

### 7.4 Setup MetaMask

#### Step 1: Install MetaMask Extension

1. Buka https://metamask.io/download/
2. Klik "Install MetaMask for [Browser Anda]"
3. Follow instalasi wizard
4. Create wallet baru atau import existing

#### Step 2: Tambahkan Test Network (Sepolia)

1. Klik icon MetaMask di browser
2. Klik network dropdown (biasanya "Ethereum Mainnet")
3. Klik "Show/hide test networks"
4. Enable "Show test networks"
5. Pilih "Sepolia Test Network"

#### Step 3: Dapatkan Test ETH (Faucet)

Untuk testing di Sepolia testnet:
1. Copy alamat wallet Anda dari MetaMask
2. Buka faucet: https://sepoliafaucet.com/
3. Paste alamat wallet
4. Request test ETH
5. Tunggu beberapa detik, ETH akan masuk ke wallet

**Note**: Test ETH tidak memiliki nilai real money, hanya untuk testing.

### 7.5 Testing Koneksi Wallet

#### Step 1: Hubungkan Wallet

1. Buka aplikasi di http://localhost:3000
2. Klik tombol "Hubungkan MetaMask"
3. MetaMask popup akan muncul
4. Pilih account yang ingin dikoneksikan
5. Klik "Next" → "Connect"

#### Step 2: Verifikasi Informasi

Setelah koneksi berhasil, aplikasi akan menampilkan:
- **Alamat Wallet**: 0x... (42 karakter)
- **Saldo ETH**: Jumlah ETH yang Anda miliki

**Screenshot yang diharapkan:**
```
┌─────────────────────────────────────┐
│   Koneksi Wallet MetaMask           │
├─────────────────────────────────────┤
│ Alamat Wallet:                      │
│ 0x742d35Cc6634C0532925a3b844Bc9e... │
│                                     │
│ Saldo ETH:                          │
│ 1.2500 ETH                          │
└─────────────────────────────────────┘
```

### 7.6 Deploy Smart Contract (Optional - Advanced)

Untuk deploy smart contract ke testnet, diperlukan tools tambahan:

#### Menggunakan Remix IDE (Recommended untuk pemula)

1. **Buka Remix IDE**: https://remix.ethereum.org/
2. **Create File**: Buat file `DonationContract.sol`
3. **Copy Code**: Copy code smart contract ke Remix
4. **Compile**:
   - Pilih compiler version 0.8.19
   - Klik "Compile DonationContract.sol"
5. **Deploy**:
   - Pilih tab "Deploy & Run Transactions"
   - Environment: "Injected Provider - MetaMask"
   - Connect MetaMask
   - Klik "Deploy"
   - Confirm transaction di MetaMask
6. **Copy Contract Address**: Setelah deploy, copy address kontrak

#### Menggunakan Hardhat (Advanced)

```bash
# Install Hardhat
npm install --save-dev hardhat

# Initialize Hardhat project
npx hardhat

# Deploy script
npx hardhat run scripts/deploy.js --network sepolia
```

### 7.7 Troubleshooting

#### Problem 1: MetaMask tidak terdeteksi

**Solution:**
- Pastikan MetaMask extension terinstall dan aktif
- Refresh halaman browser
- Coba browser lain (Chrome/Firefox/Brave)
- Check console browser untuk error message

#### Problem 2: Saldo tidak muncul

**Solution:**
- Pastikan terkoneksi ke network yang benar
- Pastikan wallet memiliki ETH
- Check MetaMask apakah terkunci (locked)
- Refresh halaman

#### Problem 3: Backend error (CORS)

**Solution:**
- Pastikan backend running di port 5000
- Check backend console untuk error
- Pastikan CORS middleware terinstall
- Restart backend server

#### Problem 4: Frontend tidak load

**Solution:**
- Check apakah semua dependencies terinstall (`npm install`)
- Check port 3000 tidak digunakan aplikasi lain
- Clear browser cache
- Check console untuk error

---

## 8. KESIMPULAN

### 8.1 Rangkuman Project

Project ini berhasil mengimplementasikan konsep **Full-Stack Web Development dengan Integrasi Blockchain** yang terdiri dari tiga layer utama:

1. **Smart Contract Layer (Solidity)**
   - Mengelola logika bisnis donasi
   - Menyimpan data secara terdesentralisasi
   - Menjamin transparansi dan keamanan transaksi

2. **Backend Layer (Node.js/Express.js)**
   - Menyediakan REST API untuk data tambahan
   - Melengkapi fungsionalitas blockchain
   - Memungkinkan integrasi dengan sistem eksternal

3. **Frontend Layer (React.js/Ethers.js)**
   - User interface yang intuitif dan responsive
   - Integrasi wallet MetaMask
   - Komunikasi real-time dengan blockchain

### 8.2 Konsep yang Dipelajari

#### 8.2.1 Blockchain Technology

- **Decentralization**: Data tidak tersimpan di satu server terpusat
- **Immutability**: Data yang masuk blockchain tidak dapat diubah
- **Transparency**: Semua transaksi dapat diverifikasi publik
- **Smart Contracts**: Self-executing contracts dengan logic otomatis

#### 8.2.2 Web3 Development

- **Wallet Integration**: Menghubungkan aplikasi dengan crypto wallet
- **Ethers.js**: Library untuk berinteraksi dengan Ethereum
- **Transaction Management**: Handling blockchain transactions
- **Event Listening**: Real-time updates dari smart contract

#### 8.2.3 Full-Stack Architecture

- **Separation of Concerns**: Pemisahan frontend, backend, dan blockchain layer
- **RESTful API**: Komunikasi standar HTTP
- **State Management**: React hooks untuk UI state
- **Error Handling**: Comprehensive error handling di semua layer

### 8.3 Keunggulan Sistem

1. **Trustless System**: Tidak memerlukan intermediary untuk verifikasi
2. **Transparent**: Semua transaksi tercatat di blockchain
3. **Secure**: Protected by cryptography dan consensus mechanism
4. **Modular**: Setiap komponen independent dan dapat di-scale
5. **User-Friendly**: UI yang mudah digunakan dengan MetaMask integration

### 8.4 Limitasi dan Improvement

#### Current Limitations:

1. **Gas Fee**: Setiap transaksi memerlukan biaya
2. **Scalability**: Terbatas oleh throughput blockchain
3. **Latency**: Block time ~15 detik untuk confirmation
4. **Data Storage**: Menyimpan banyak data di blockchain sangat mahal

#### Potential Improvements:

1. **Layer 2 Integration**: 
   - Gunakan Polygon/Arbitrum untuk gas fee lebih murah
   - Faster transaction confirmation

2. **Enhanced UI/UX**:
   - Transaction history display
   - Real-time donation feed
   - Dashboard dengan statistics

3. **Backend Enhancement**:
   - Database integration (PostgreSQL/MongoDB)
   - Authentication & authorization
   - API documentation dengan Swagger

4. **Smart Contract Features**:
   - Withdrawal function untuk owner
   - Minimum donation amount
   - Donor leaderboard
   - Donation goals/milestones

5. **Testing**:
   - Unit tests untuk smart contract (Hardhat/Truffle)
   - Integration tests untuk API
   - E2E tests untuk frontend (Cypress)

### 8.5 Use Cases di Dunia Nyata

Konsep yang diimplementasikan dalam project ini dapat diterapkan pada:

1. **Crowdfunding Platform**: 
   - Transparansi penggunaan dana
   - Automatic fund release berdasarkan milestone

2. **Supply Chain Tracking**:
   - Tracking produk dari manufaktur ke konsumen
   - Verifikasi keaslian produk

3. **Voting System**:
   - E-voting yang transparent dan tamper-proof
   - Verifikasi hasil voting real-time

4. **Digital Identity**:
   - Self-sovereign identity
   - Credential verification

5. **NFT Marketplace**:
   - Trading digital assets
   - Smart contract untuk royalty distribution

### 8.6 Learning Outcomes

Setelah mengerjakan project ini, mahasiswa diharapkan mampu:

1. ✅ Memahami konsep dasar blockchain dan smart contract
2. ✅ Menulis smart contract dengan Solidity
3. ✅ Mengintegrasikan blockchain dengan aplikasi web
4. ✅ Menggunakan Ethers.js untuk blockchain interaction
5. ✅ Membangun REST API dengan Express.js
6. ✅ Membuat responsive UI dengan React.js
7. ✅ Mengelola state dengan React hooks
8. ✅ Mengimplementasikan comprehensive error handling
9. ✅ Memahami architecture full-stack application
10. ✅ Deploy dan test aplikasi blockchain

### 8.7 Referensi dan Sumber Belajar

#### Official Documentation:

1. **Solidity**: https://docs.soliditylang.org/
2. **Ethers.js**: https://docs.ethers.org/
3. **React**: https://react.dev/
4. **Express.js**: https://expressjs.com/
5. **MetaMask**: https://docs.metamask.io/

#### Tutorial dan Course:

1. **Ethereum.org**: https://ethereum.org/en/developers/
2. **CryptoZombies**: https://cryptozombies.io/ (Learn Solidity)
3. **Buildspace**: https://buildspace.so/ (Web3 Projects)
4. **Alchemy University**: https://university.alchemy.com/

#### Tools dan Resources:

1. **Remix IDE**: https://remix.ethereum.org/
2. **Hardhat**: https://hardhat.org/
3. **OpenZeppelin**: https://www.openzeppelin.com/
4. **Etherscan**: https://etherscan.io/ (Block Explorer)

---

## LAMPIRAN

### A. Struktur Folder Project

```
UAS-GANJIL-PEMWEB/
│
├── contracts/
│   └── DonationContract.sol          # Smart contract Solidity
│
├── backend/
│   ├── server.js                     # Express server
│   ├── package.json                  # Backend dependencies
│   └── node_modules/                 # Installed packages
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── WalletConnect.jsx     # Wallet component
│   │   ├── App.jsx                   # Main App component
│   │   ├── App.css                   # Styling
│   │   └── main.jsx                  # Entry point
│   ├── index.html                    # HTML template
│   ├── vite.config.js                # Vite configuration
│   ├── package.json                  # Frontend dependencies
│   └── node_modules/                 # Installed packages
│
└── README.md                         # Project documentation
```

### B. Glossary

- **Blockchain**: Distributed ledger technology yang menyimpan data dalam blocks yang terhubung
- **Smart Contract**: Program yang berjalan di blockchain dan execute otomatis
- **Ethereum**: Platform blockchain untuk smart contracts
- **Solidity**: Programming language untuk Ethereum smart contracts
- **Gas Fee**: Biaya untuk menjalankan transaksi di Ethereum
- **Wei**: Unit terkecil Ethereum (1 ETH = 10^18 Wei)
- **MetaMask**: Browser extension crypto wallet
- **Testnet**: Network blockchain untuk testing (tidak menggunakan real money)
- **Mainnet**: Network blockchain production (menggunakan real money)
- **dApp**: Decentralized Application
- **Web3**: New iteration of the web yang terdesentralisasi
- **Provider**: Connection ke Ethereum network
- **Signer**: Account yang bisa sign transactions
- **ABI**: Application Binary Interface (contract interface)
- **RPC**: Remote Procedure Call (communication protocol)

### C. FAQ (Frequently Asked Questions)

**Q1: Apakah perlu membeli ETH asli untuk testing?**  
A: Tidak. Gunakan testnet (Sepolia, Goerli) dan dapatkan test ETH gratis dari faucet.

**Q2: Apakah smart contract bisa diupdate setelah deploy?**  
A: Tidak secara langsung. Smart contract bersifat immutable. Untuk update, perlu deploy kontrak baru atau gunakan proxy pattern.

**Q3: Berapa biaya gas fee di Ethereum mainnet?**  
A: Tergantung network congestion. Bisa dari $1 - $100+ per transaction. Gunakan Layer 2 untuk biaya lebih murah.

**Q4: Apakah backend wajib ada dalam dApp?**  
A: Tidak wajib. Pure dApp bisa 100% terdesentralisasi (frontend + smart contract). Backend opsional untuk data tambahan.

**Q5: Bagaimana cara menyimpan data besar di blockchain?**  
A: Jangan simpan data besar di blockchain (sangat mahal). Gunakan IPFS atau Arweave untuk storage, simpan hash-nya di blockchain.

---

**Catatan Akhir:**

Dokumentasi ini disusun untuk keperluan akademik UAS Pemrograman Web. Semua kode yang disediakan sudah final dan berfungsi dengan baik. Fokus pembelajaran adalah pada pemahaman konsep integrasi blockchain dengan full-stack web development, bukan pada modifikasi atau pengembangan fitur baru.

Untuk pertanyaan lebih lanjut atau diskusi teknis, silakan merujuk pada referensi dan dokumentasi official yang telah disediakan.

---

**Prepared by:** [Nama Mahasiswa]  
**NIM:** [NIM]  
**Mata Kuliah:** Pemrograman Web  
**Topik:** Full-Stack Web Development dengan Integrasi Blockchain  
**Tanggal:** [Tanggal Pengumpulan]
