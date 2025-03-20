
import { useContext } from "react";
import { UserContext } from "@/App";
import { Link } from "react-router-dom";
import { Wallet, LinkIcon } from "lucide-react";
import ConnectWallet from "./ConnectWallet";

const Navbar = () => {
  const { userData } = useContext(UserContext);
  
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-night-900/95 backdrop-blur-md border-b border-white/10 py-3 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="font-bold text-xl text-purple-400">
          Open Republic
        </Link>
        
        <div className="flex items-center gap-3">
          {userData.walletConnected ? (
            <div className="flex items-center bg-purple-600 text-white px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
              <Wallet size={16} className="mr-2" />
              <span>{userData.walletAddress ? `${userData.walletAddress.slice(0, 6)}...${userData.walletAddress.slice(-4)}` : 'Connected'}</span>
            </div>
          ) : (
            <ConnectWallet 
              buttonText="Connect & Install Snap" 
              className="text-sm py-1.5 px-3" 
            />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
