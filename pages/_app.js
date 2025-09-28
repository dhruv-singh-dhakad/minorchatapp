import '../styles/globals.css';
import { ChatAppProvider } from '../Components/Context/CHATAPPContext';
import { NavBar } from '../Components/index'; 

const MyApp = ({ Component, pageProps }) => {
  return ( 
    <div>
      <ChatAppProvider>
        <NavBar />
        <Component {...pageProps} /> 
      </ChatAppProvider>
    </div>
  );
};

export default MyApp;