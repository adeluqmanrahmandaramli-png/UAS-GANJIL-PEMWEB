import React, { useState } from 'react';
import { ethers } from 'ethers';

const WalletConnect = () => {
    const [walletAddress, setWalletAddress] = useState('');
    const [balance, setBalance] = useState('');
    const [error, setError] = useState('');

    const connectWallet = async () => {
        try {
            // Check if MetaMask is installed
            if (typeof window.ethereum === 'undefined') {
                setError('MetaMask belum terinstal. Silakan install MetaMask terlebih dahulu.');
                return;
            }

            // Request account access
            const accounts = await window.ethereum.request({
                method: 'eth_requestAccounts'
            });

            const address = accounts[0];
            setWalletAddress(address);

            // Get balance
            const provider = new ethers.BrowserProvider(window.ethereum);
            const balanceWei = await provider.getBalance(address);
            const balanceEth = ethers.formatEther(balanceWei);

            setBalance(balanceEth);
            setError('');

        } catch (err) {
            console.error('Error connecting wallet:', err);
            setError('Gagal menghubungkan wallet. Pastikan MetaMask sudah terinstall dan coba lagi.');
        }
    };

    return (
        <div className="wallet-connect-container">
            <h2>Koneksi Wallet MetaMask</h2>

            {error && (
                <div className="error-message">
                    <p>{error}</p>
                </div>
            )}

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
};

export default WalletConnect;
