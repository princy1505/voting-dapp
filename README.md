🗳 Voting DApp
A simple Blockchain-based Voting DApp built using Solidity, Ganache, MetaMask, Node.js, Web3.js, Express, HTML, and JavaScript.
This project allows users to connect their wallet, cast a vote for their favorite programming language, and view real-time results stored securely on blockchain.

⚡ Tools & Requirements
Before running this project, make sure you have installed:
Node.js
Ganache
 (Local Ethereum Blockchain)
MetaMask
 (Browser Wallet)
Remix IDE
 (Smart Contract Deployment)

🚀 Setup & Deployment Guide
Step 1: Deploy Smart Contract
Open Remix IDE.
Create a new file Vote.sol and paste the smart contract code.
In the Remix Deploy & Run Transactions tab:
Select Injected Provider (MetaMask) as the environment.
Make sure MetaMask is connected to your Ganache network.

In MetaMask:
Import Ganache accounts using private key (copy from Ganache → paste into MetaMask).
Deploy the contract in Remix.
Copy the generated Contract Address and ABI.

Step 2: Connect Contract with Frontend
Open your project folder.
Paste the Contract Address and ABI inside your JavaScript file (index.js or similar).
const contractAddress = "YOUR_CONTRACT_ADDRESS";
const contractABI = [ ... ]; // paste ABI here

Step 3: Run the Frontend
Open index.html in your browser.
Connect MetaMask → Select Ganache Network.
Now you can cast a vote and see vote counts update.

🎯 Features
🔹 MetaMask integration (connect wallet)
🔹 Vote for your favorite language (Solidity, Rust, Python, JavaScript)
🔹 Results stored on blockchain
🔹 Real-time voting count refresh

📌 Tech Stack
Solidity → Smart Contract
Ganache → Local Blockchain Network
MetaMask → Wallet Integration
Remix IDE → Contract Deployment
Node.js + Express → Backend
Web3.js → Blockchain Interaction
HTML + JavaScript → Frontend

🙌 Learning Outcomes
This project helped me understand:
How to write and deploy Solidity contracts
How to connect blockchain with frontend using Web3.js
End-to-end DApp development with MetaMask integration
