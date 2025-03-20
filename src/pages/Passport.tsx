
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "@/App";
import ConnectWallet from "@/components/ConnectWallet";
import PassportCard from "@/components/PassportCard";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Copy, Wallet, Info } from "lucide-react";
import { toast } from "sonner";

const Passport = () => {
  const navigate = useNavigate();
  const { userData } = useContext(UserContext);

  useEffect(() => {
    // Redirect to KYC form if no data is available
    if (!userData.fullName || !userData.email || !userData.photo) {
      navigate("/kyc");
    }
  }, [userData, navigate]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("DID copied to clipboard");
  };

  if (!userData.fullName || !userData.email || !userData.photo) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate("/")}
            className="text-gray-600 hover:text-gray-800 transition-colors inline-flex items-center gap-1 text-sm"
          >
            <ArrowLeft size={16} />
            Back to home
          </button>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl p-8 shadow-card border border-gray-100"
        >
          <div className="text-center mb-8">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl font-bold text-gray-900 mb-4"
            >
              Your Digital Passport
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-2 rounded-full"
            >
              <Check size={16} className="text-purple-500" />
              <span className="text-sm font-medium">Passport Successfully Created</span>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <PassportCard className="mb-6" />
              
              <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium text-gray-900">Decentralized Identifier (DID)</h3>
                  <button 
                    onClick={() => copyToClipboard(userData.did || "")}
                    className="text-purple-500 hover:text-purple-600 transition-colors"
                    aria-label="Copy DID"
                  >
                    <Copy size={16} />
                  </button>
                </div>
                
                <div className="bg-gray-50 rounded-lg px-3 py-2 flex items-center justify-between">
                  <code className="text-sm font-mono text-gray-700 truncate">
                    {userData.did}
                  </code>
                </div>
                
                <div className="mt-4 text-sm flex items-start gap-2 text-gray-600">
                  <Info size={16} className="mt-0.5 flex-shrink-0" />
                  <p>
                    Your DID is a unique identifier that represents your digital identity on the blockchain. 
                    It can be used to verify your identity across different platforms.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
            >
              <div className="mb-6">
                <h3 className="font-medium text-xl text-gray-900 mb-2">Passport Details</h3>
                <p className="text-gray-600 text-sm">
                  Below are the personal details associated with your digital passport.
                </p>
              </div>
              
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="text-sm text-gray-600">Name:</div>
                  <div className="sm:col-span-2 font-medium text-gray-900">{userData.fullName}</div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="text-sm text-gray-600">Email:</div>
                  <div className="sm:col-span-2 font-medium text-gray-900">{userData.email}</div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="text-sm text-gray-600">Date of Birth:</div>
                  <div className="sm:col-span-2 font-medium text-gray-900">{userData.dob}</div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="text-sm text-gray-600">Country:</div>
                  <div className="sm:col-span-2 font-medium text-gray-900">{userData.country}</div>
                </div>
                
                <div className="pt-4">
                  <div className="border-t border-gray-100 pt-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                      <div className="text-sm text-gray-600">Wallet Status:</div>
                      <div className="sm:col-span-2">
                        {userData.walletConnected ? (
                          <div className="flex items-center text-green-600 gap-2">
                            <Wallet size={16} />
                            <span className="font-medium">Connected</span>
                          </div>
                        ) : (
                          <div>
                            <ConnectWallet 
                              variant="secondary" 
                              buttonText="Connect Wallet" 
                              className="text-sm py-2"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-8 text-center"
          >
            <p className="text-gray-600 mb-4">
              You can now use your digital passport to verify your identity across the network.
            </p>
            
            <button 
              onClick={() => navigate("/")}
              className="btn-primary"
            >
              Return to Home
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Passport;
