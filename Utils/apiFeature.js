import { ether} from "ethers";
import Web3Modal from "web3modal";

import { ChatAppAddress, ChatAppABI } from "../Components/Context/constants";

export const ChechIfWalletIsConnected = async()=>{
    try {
        if(!window.ethereum) return console.log("Please install MetaMask");
        const accounts = await window.ethereum.request({
            method:"eth_accounts"});

            const firstAccount = accounts[0];
            return firstAccount;
        }
        catch (error) {
        console.log(error);
    }
};
export const connectWallet = async () => {
  try {
    if (!window.ethereum) {
      console.log("Please install MetaMask");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    const firstAccount = accounts[0];
    return firstAccount;
  } catch (error) {
    console.log(error);
  }
};

const fetchContract = (signerOrProvider) =>{
    new ethers.Contract(ChatAppABI,ChatAppAddress,signerOrProvider);
}
export const connectingWithContract = async()=>{
    try {
        const web3Modal = new Web3Modal();
        const connection = await web3Modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetchContract(signer);
        return contract;
    } catch (error) {
        console.log("error");
    }
};

export const converTime = (time) => {
    const newTime = new Date(time.toNumber()); // ✅ added '='

    const realTime =
        newTime.getHours() + // ✅ corrected 'grtHours()' to 'getHours()'
        "/" +
        newTime.getMinutes() +
        "/" +
        newTime.getDate() +
        "/" +
        (newTime.getMonth() + 1) +
        "/" +
        newTime.getFullYear();

    return realTime;
};