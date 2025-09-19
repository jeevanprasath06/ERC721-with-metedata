require("dotenv").config();
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log(" Deploying contract with account:", deployer.address);

  // 1️ Get the contract factory
  const MyNFT = await hre.ethers.getContractFactory("MyNFT");

  // 2️ Deploy the contract (no constructor args needed)
  const nft = await MyNFT.deploy();
  await nft.waitForDeployment();

  console.log(" MyNFT deployed to:", await nft.getAddress());

  const tokenURI = "ipfs://bafkreig4esfygy4ux2mdkbbim46t3e6vfzi2u4wougjfzx32xu4psfdvmi";
  const mintTx = await nft.mintNFT(deployer.address,tokenURI);
  await mintTx.wait();
  console.log(" NFT minted to", deployer.address);


  // 3️ Optional: verify contract on Etherscan
  try {
    console.log(" Verifying contract...");
    await hre.run("verify:verify", {
      address: await nft.getAddress(),
      constructorArguments: [], // empty because no args
    });
    console.log(" Contract verified!");
  } catch (err) {
    console.error(" Verification failed:", err);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
