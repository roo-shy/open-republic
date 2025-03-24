
import { useNavigate } from "react-router-dom";
import ConnectWallet from "@/components/ConnectWallet";
import { motion } from "framer-motion";
import { useContext } from "react";
import { UserContext } from "@/App";

const Index = () => {
  const navigate = useNavigate();
  const { userData } = useContext(UserContext);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-night-900 px-4 py-16">
      <div className="max-w-4xl w-full mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Open Republic <span className="text-purple-400">Of Network State</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/80 leading-relaxed mb-12"
          >
            Secure, portable, and instantly verifiable <span className="text-purple-400 font-medium">Decentralized Identity</span> with one click
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <button 
              onClick={() => navigate("/kyc")}
              className={`btn-primary min-w-36 ${userData.walletConnected ? 'animate-pulse-slow' : 'opacity-50 cursor-not-allowed'}`}
              disabled={!userData.walletConnected}
            >
              Get Your Passport
            </button>
            
            <ConnectWallet 
              variant="secondary" 
              buttonText="Connect Wallet" 
              className="min-w-36"
            />
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8"
        >
          <div className="glass-card p-6 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-purple-900/50 flex items-center justify-center mb-4 mx-auto">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#9B87F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 16V12" stroke="#9B87F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 8H12.01" stroke="#9B87F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-lg font-medium mb-2 text-center text-white">Self-Sovereign</h3>
            <p className="text-sm text-white/70 text-center">
              You own and control your digital identity without relying on any centralized authority.
            </p>
          </div>
          
          <div className="glass-card p-6 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-purple-900/50 flex items-center justify-center mb-4 mx-auto">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#9B87F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16.2399 7.76001L14.1199 14.12L7.75991 16.24L9.87991 9.88001L16.2399 7.76001Z" stroke="#9B87F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-lg font-medium mb-2 text-center text-white">Portable</h3>
            <p className="text-sm text-white/70 text-center">
              Your digital identity seamlessly moves with you across applications and platforms.
            </p>
          </div>
          
          <div className="glass-card p-6 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-purple-900/50 flex items-center justify-center mb-4 mx-auto">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12H18L15 21L9 3L6 12H2" stroke="#9B87F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-lg font-medium mb-2 text-center text-white">Verifiable</h3>
            <p className="text-sm text-white/70 text-center">
              Instantly prove your identity claims with cryptographic security that can't be tampered with.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
