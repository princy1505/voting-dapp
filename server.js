require('dotenv').config();
const express = require('express');
const Web3 = require('web3');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const RPC = process.env.RPC_URL || 'http://127.0.0.1:7545'; // Ganache RPC
const web3 = new Web3(RPC);

const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS || '0x02c5784bb0D403f49a8cac6EA4ec7586D70d48b9';
const ABI = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "uint8",
				"name": "optionId",
				"type": "uint8"
			}
		],
		"name": "vote",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "voter",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "optionId",
				"type": "uint8"
			},
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "voterTotal",
				"type": "uint8"
			}
		],
		"name": "Voted",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "getAllVotes",
		"outputs": [
			{
				"internalType": "uint256[4]",
				"name": "",
				"type": "uint256[4]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "MAX_VOTES",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "options",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "voter",
				"type": "address"
			}
		],
		"name": "remainingVotes",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "votes",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "votesByAddress",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]; // tumhara ABI yahi rahega

const contract = new web3.eth.Contract(ABI, CONTRACT_ADDRESS);

// ✅ FIXED endpoint (was /counts, now /results)
app.get('/results', async (req, res) => {
  try {
    const votes = await contract.methods.getAllVotes().call();
    res.json({ options: ["Solidity","Rust","Python","JavaScript"], votes });
  } catch (e) {
    res.status(500).json({ error: e.toString() });
  }
});

// ✅ FIXED endpoint (was /remaining/:addr, now /remainingVotes/:account)
app.get('/remainingVotes/:account', async (req, res) => {
  try {
    const rem = await contract.methods.remainingVotes(req.params.account).call();
    res.json({ remaining: Number(rem) });
  } catch (e) {
    res.status(500).json({ error: e.toString() });
  }
});

app.get('/events', async (req, res) => {
  try {
    const events = await contract.getPastEvents('Voted', { fromBlock: 0, toBlock: 'latest' });
    res.json(events);
  } catch (e) {
    res.status(500).json({ error: e.toString() });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('API running on', PORT));
