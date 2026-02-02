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
