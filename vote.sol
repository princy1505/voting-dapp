// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract CuteVoting {
    string[] public options;
    uint256[4] public votes;              // votes[0] => Solidity, etc.
    mapping(address => uint8) public votesByAddress;
    uint8 public constant MAX_VOTES = 7;

    event Voted(address indexed voter, uint8 optionId, uint8 voterTotal);

    constructor() {
        options.push("Solidity");
        options.push("Rust");
        options.push("Python");
        options.push("JavaScript");
    }

    function vote(uint8 optionId) external {
        require(optionId < options.length, "Invalid option");
        require(votesByAddress[msg.sender] < MAX_VOTES, "Max 7 votes allowed for this address");
        votes[optionId] += 1;
        votesByAddress[msg.sender] += 1;
        emit Voted(msg.sender, optionId, votesByAddress[msg.sender]);
    }

    // helpers (view)
    function getAllVotes() public view returns (uint256[4] memory) {
        return votes;
    }

    function remainingVotes(address voter) public view returns (uint8) {
        return MAX_VOTES - votesByAddress[voter];
    }
}
