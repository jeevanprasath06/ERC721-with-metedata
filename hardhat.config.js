require("@nomicfoundation/hardhat-toolbox");
require("@nomicfoundation/hardhat-verify");
require("dotenv").config();

const {
  RPC,                
  PRIVATE_KEY,
  ETHERSCAN_API,
  HOLESKY_RPC,       
} = process.env;

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.30",
  networks: {
    sepolia: {
      url: RPC,
      accounts: [PRIVATE_KEY],
    },
    holesky: {
      url: HOLESKY_RPC ,
      chainId: 17000,
      accounts: [PRIVATE_KEY],
    },
  },
  etherscan: {
    apiKey: {
      sepolia: ETHERSCAN_API,
      holesky: ETHERSCAN_API, // Etherscan now supports Holesky verification
    },
  },
  sourcify: {
    enabled: true,
  },
};
