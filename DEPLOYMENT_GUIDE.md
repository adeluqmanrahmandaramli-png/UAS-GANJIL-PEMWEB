# Panduan Deployment Smart Contract

## Menggunakan Remix IDE (Recommended)

### Step 1: Buka Remix
- Akses https://remix.ethereum.org/

### Step 2: Create File
- Klik icon "+" untuk create file baru
- Nama file: `DonationContract.sol`
- Copy paste code dari `/contracts/DonationContract.sol`

### Step 3: Compile
- Pilih tab "Solidity Compiler" (icon kedua dari kiri)
- Compiler version: `0.8.19`
- Klik tombol "Compile DonationContract.sol"
- Pastikan tidak ada error (✓ hijau muncul)

### Step 4: Deploy ke Testnet

#### 4.1 Setup MetaMask
- Pastikan MetaMask sudah terinstall
- Switch ke **Sepolia Test Network**
- Pastikan wallet memiliki test ETH (dapatkan dari faucet)

#### 4.2 Deploy
- Pilih tab "Deploy & Run Transactions" (icon ketiga)
- Environment: **Injected Provider - MetaMask**
- Account: wallet address Anda akan muncul otomatis
- Contract: pilih "DonationContract"
- Klik tombol **"Deploy"**
- MetaMask popup akan muncul, klik **"Confirm"**
- Tunggu ~15 detik untuk transaction confirmed

#### 4.3 Verifikasi Deployment
- Setelah sukses, contract akan muncul di "Deployed Contracts"
- Copy **Contract Address** (0x...)
- Buka https://sepolia.etherscan.io/
- Paste contract address untuk lihat detail

### Step 5: Test Contract di Remix

#### 5.1 Test Function donate()
- Expand deployed contract
- Isi field "VALUE" dengan jumlah Wei (misalnya: 100000000000000000 = 0.1 ETH)
- Klik tombol "donate" (orange)
- Confirm di MetaMask
- Tunggu confirmation

#### 5.2 Test Function getDonorCount()
- Klik tombol "getDonorCount" (blue)
- Hasil akan muncul (contoh: "uint256: 1")

#### 5.3 Test Variable totalDonations
- Klik tombol "totalDonations" (blue)
- Hasil dalam Wei (contoh: "uint256: 100000000000000000")

## Menggunakan Hardhat (Advanced)

### Prerequisites
```bash
npm install --save-dev hardhat @nomiclabs/hardhat-ethers ethers
```

### Setup Hardhat
```bash
npx hardhat
# Pilih: Create a JavaScript project
```

### Deploy Script
Create `scripts/deploy.js`:
```javascript
const hre = require("hardhat");

async function main() {
  const DonationContract = await hre.ethers.getContractFactory("DonationContract");
  const donation = await DonationContract.deploy();
  await donation.deployed();
  
  console.log("DonationContract deployed to:", donation.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

### Configure hardhat.config.js
```javascript
require("@nomiclabs/hardhat-ethers");

module.exports = {
  solidity: "0.8.19",
  networks: {
    sepolia: {
      url: "https://sepolia.infura.io/v3/YOUR_INFURA_KEY",
      accounts: ["YOUR_PRIVATE_KEY"]
    }
  }
};
```

### Deploy
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

## Integrasi dengan Frontend

Setelah deploy, update frontend untuk connect ke contract:

### 1. Simpan Contract Address
Copy contract address dari deployment

### 2. Simpan ABI
Copy ABI dari Remix (tab "Solidity Compiler" → "Compilation Details" → "ABI")

### 3. Update Frontend Code
```javascript
import { ethers } from 'ethers';

const CONTRACT_ADDRESS = "0xYourContractAddress";
const CONTRACT_ABI = [...]; // Paste ABI

const contract = new ethers.Contract(
  CONTRACT_ADDRESS,
  CONTRACT_ABI,
  provider
);

// Call function
await contract.donate({ value: ethers.parseEther("0.1") });
```

## Troubleshooting

### Error: "Gas estimation failed"
- Pastikan wallet memiliki ETH cukup
- Check function logic (require statement)
- Coba gas limit manual

### Error: "Nonce too low"
- Reset MetaMask account (Settings → Advanced → Reset Account)

### Transaction Pending Lama
- Check gas price (mungkin terlalu rendah)
- Speed up transaction di MetaMask
- Atau tunggu (bisa sampai 5-10 menit)

## Best Practices

1. **Selalu test di testnet dulu**
2. **Verify contract di Etherscan** untuk transparency
3. **Audit code** sebelum deploy ke mainnet
4. **Backup private key** dengan aman
5. **Document contract address** untuk reference

## Resources

- Remix IDE: https://remix.ethereum.org/
- Sepolia Faucet: https://sepoliafaucet.com/
- Sepolia Etherscan: https://sepolia.etherscan.io/
- Hardhat Docs: https://hardhat.org/getting-started
