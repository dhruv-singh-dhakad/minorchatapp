const hre = require("hardhat");

async function main() {
  const ChatApp = await hre.ethers.deployContract("ChatApp");

  await ChatApp.waitForDeployment();

  console.log("ChatApp deployed to:", ChatApp.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
