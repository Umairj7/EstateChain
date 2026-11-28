// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;
contract EstateChain {
    enum Status { Pending, Approved, Rejected }
    struct Property { string id; string title; string location; string kind; bytes32 documentHash; address submitter; uint256 timestamp; Status status; }
    address public immutable authority;
    mapping(string => Property) private records;
    string[] private ids;
    event Registered(string id, address indexed submitter, bytes32 documentHash);
    event Reviewed(string id, Status status);
    constructor() { authority = msg.sender; }
    function register(string calldata id, string calldata title, string calldata location, string calldata kind, bytes32 documentHash) external {
        require(bytes(id).length > 0 && bytes(id).length <= 64, "Invalid ID");
        require(records[id].submitter == address(0), "ID already registered");
        require(bytes(title).length > 0 && bytes(title).length <= 120 && bytes(location).length > 0 && bytes(location).length <= 120 && bytes(kind).length > 0 && bytes(kind).length <= 64, "Invalid details");
        require(documentHash != bytes32(0), "Invalid hash");
        records[id] = Property(id,title,location,kind,documentHash,msg.sender,block.timestamp,Status.Pending);
        ids.push(id); emit Registered(id,msg.sender,documentHash);
    }
    function review(string calldata id, bool approve) external {
        require(msg.sender == authority, "Authority only");
        require(records[id].submitter != address(0), "Unknown ID");
        require(records[id].status == Status.Pending, "Already reviewed");
        records[id].status = approve ? Status.Approved : Status.Rejected;
        emit Reviewed(id,records[id].status);
    }
    function getProperty(string calldata id) external view returns (Property memory) { require(records[id].submitter != address(0), "Unknown ID"); return records[id]; }
    function count() external view returns (uint256) { return ids.length; }
    function getIds(uint256 offset, uint256 limit) external view returns (string[] memory result) {
        require(limit <= 50, "Maximum 50");
        if (offset >= ids.length) return new string[](0);
        uint256 size = ids.length - offset; if (size > limit) size = limit;
        result = new string[](size); for(uint256 i=0;i<size;i++) result[i]=ids[offset+i];
    }
    function matches(string calldata id, bytes32 hash) external view returns (bool) { return records[id].submitter != address(0) && records[id].documentHash == hash; }
}
