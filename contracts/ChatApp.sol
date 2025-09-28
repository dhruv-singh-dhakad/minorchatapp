// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract ChatApp {
    // Structure for a message
    struct Message {
        address sender;
        string content;
        uint256 timestamp;
    }

    // Event to emit when a new message is sent
    event MessageSent(address sender, string content, uint256 timestamp);

    // Array to store messages
    Message[] public messages;

    // Function to send a message
    function sendMessage(string memory _content) public {
        messages.push(Message(msg.sender, _content, block.timestamp));
        emit MessageSent(msg.sender, _content, block.timestamp);
    }

    // Function to get all messages
    function getAllMessages() public view returns (Message[] memory) {
        return messages;
    }

    // Simple test function to verify deployment
    function testConnection() public pure returns (string memory) {
        return "ChatApp Contract Connected!";
    }
}
