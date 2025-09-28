import React, { useState, useEffect, createContext, use } from "react";
import { useRouter } from "next/router";

import { CheckIfWalletIsConnected, connectWallet } from "../../Utils/apiFeature";


export const ChatAppContext = createContext();


export const ChatAppProvider = ({ children }) => {
    
    const [account ,setaAccount] = useState("");
    const [userName, setUserName] = useState("");
    const [FriendList, setFriendList] = useState([]);
    const [friendMsg, setFriendMsg] = useState([]);
    const [loading, setLoading] = useState(false);
    const [userList, setUserList] = useState([]);
    const [error, setError] = useState("");

    //chat user data 
    const [currenstUserName, setCurrentUserName] = useState("");
    const [currentUserAddress, setCurrentUserAddress] = useState("");
    
    const router = useRouter();

    //fetch data time of page load 
    const fetchData = async()=>{
        try {
            const contract = await connectingWithContract();
            //get account 
            const connectAccount = await connectWallet();
            setaAccount(connectAccount);

            // get  user name
          const userName = await contract.getUserName(connectAccount);
          setUserName(userName);

          // get my friend list
            const friendsLists = await contract.getMyFriendList();
            setFriendList(friendsLists);


            // get all app  user list 
            const userList= await contract.getAllAppUser();     
            setUserLists(userList);
           

        } catch (error) {
            setError("Please  install and connect to wallet");
        }
    };
      useEffect(() => {
        fetchData();
    }, []);

    // read message 
    const readMessage = async(friendAddress) =>{
        try {
        const contract = await connectingWithContract();
        const read = await contract.readMessage(friendAddress);
        setFriendMsg(read);
      
        }
        catch (error) {
            setError(" currently you have no message");
        }      
    };
        // create account 
        const createAccount = async({name, accountAddress})=>{
            try {
                     if(name || accountAddress) return setError("name and account  ,can not be empty ");
                     const contract = await connectingWithContract();
                     const getCreatedUser = await contract.createAccount(name);
                        setLoading(true);
                        await getCreatedUser.wait();
                        setLoading(false);
                        window.location.reload();

            } catch (error) {   
                setError("erroe while creating account please reload browser");
            }
        };

        // add friend 
        const addFriend = async( name ,accountAddress) =>{
            try {
            if(name || accountAddress) return setError("please provide valid name and account address");
            const contract = await connectingWithContract();
            const addFriend = await contract.addFriend(accountAddress,name);
            setLoading(true);
            await addFriend.wait();
            setLoading(false);
            router.push("/");
            window.location.reload();
            
            }
            catch (error) {
            setError(" something went wrong   while adding friend,try again ");
            } 
        };
        // send message function 
        const sendMessage = async(msg, address) =>{

            try { 
                if(msg || address) return setError("plsease type of message and select friend");
                const contract = await connectingWithContract();
                const addMessage = await contract.sendMessage(address,msg);
                setLoading(true);
                await addMessage.wait();
                setLoading(false);
                window.location.reload();
              //  readMessage(address);
            }
            catch (error) {
                setError("error while sending message,try again");
            }
        };
        

        // read info 
        const readuser = async(userAddress) =>{
    
            const contract = await connectingWithContract();
            constuserName = await contract.getUserName(userAddress);
            setCurrentUserName(userName);
            setCurrentUserAddress(userAddress);
           
        };
    
    
            return (
        <ChatAppContext.Provider value={{readMessage,createAccount,addFriend,sendMessage,readuser ,account,userName,FriendList,friendMsg,loading,userList,error,currenstUserName,currentUserAddress}}>
            {children}
        </ChatAppContext.Provider>
    );
};