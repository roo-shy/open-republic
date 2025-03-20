
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { UserContext } from "@/App";
import { useContext } from "react";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";

interface ConnectWalletProps {
  buttonText?: string;
  className?: string;
  variant?: "default" | "secondary";
  isNavButton?: boolean;
}

declare global {
  interface Window {
    ethereum?: any;
  }
}

const ConnectWallet = ({
  buttonText = "Connect Wallet",
  className = "",
  variant = "default",
  isNavButton = false
}: ConnectWalletProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { userData, setUserData } = useContext(UserContext);
  const [hasMetaMask, setHasMetaMask] = useState(false);

  useEffect(() => {
    // Check if MetaMask is installed
    if (window.ethereum) {
      setHasMetaMask(true);
    }
  }, []);

  const handleConnectWallet = async () => {
    if (!window.ethereum) {
      toast.error("MetaMask not detected", {
        description: "Please install MetaMask extension first"
      });
      return;
    }

    try {
      // This will trigger the MetaMask popup
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      if (accounts.length > 0) {
        const walletAddress = accounts[0];
        const displayAddress = `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`;

        toast.success("Wallet connected successfully", {
          description: `Connected to ${displayAddress}`
        });

        setUserData(prev => ({
          ...prev,
          walletConnected: true,
          did: prev.did || generateRandomDID(),
          walletAddress
        }));

        setIsDialogOpen(false);
      }
    } catch (error) {
      console.error("Error connecting to MetaMask", error);
      toast.error("Failed to connect wallet", {
        description: "Please try again or refresh the page"
      });
    }
  };

  const handleInstallSnap = () => {
    window.open("https://masca.io/app", "_blank");
    toast.success("Redirecting to Masca.io", {
      description: "Follow the instructions to install Snap"
    });
  };

  const handleDisconnectWallet = () => {
    setUserData(prev => ({
      ...prev,
      walletConnected: false,
      did: null,
      walletAddress: null
    }));
    toast.success("Wallet disconnected successfully");
  };

  function generateRandomDID() {
    return `did:ethr:0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`;
  }

  // If it's a nav button and wallet is not connected, show just the wallet icon button
  if (isNavButton && !userData.walletConnected) {
    return (
      <>
        <Button
          onClick={() => setIsDialogOpen(true)}
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-purple-500/10"
        >
          <Wallet className="h-[1.2rem] w-[1.2rem] text-purple-400" />
        </Button>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-md glass-card animate-fade-in-up">
            <DialogHeader>
              <DialogTitle className="text-2xl font-semibold text-center mb-2">Sign in</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center gap-6 py-4">
              <p className="text-center text-muted-foreground">
                If you want to use some of the advanced features of the Digital Passport, you need to sign in.
              </p>

              <button
                onClick={handleConnectWallet}
                className="btn-primary w-full flex items-center justify-center gap-2 max-w-xs"
              >
                <svg width="20" height="20" viewBox="0 0 784 784" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M392 784C608.3 784 784 608.3 784 392C784 175.7 608.3 0 392 0C175.7 0 0 175.7 0 392C0 608.3 175.7 784 392 784Z" fill="white" />
                  <path d="M392 156.8L558.5 313.7L392 234.2L392 156.8Z" fill="white" fillOpacity="0.602" />
                  <path d="M392 234.2L558.5 313.7L392 417.6L392 234.2Z" fill="white" />
                  <path d="M225.5 313.7L392 156.8L392 234.2L225.5 313.7Z" fill="white" fillOpacity="0.602" />
                  <path d="M225.5 313.7L392 234.2L392 417.6L225.5 313.7Z" fill="white" />
                  <path d="M392 453.9L558.5 350L392 627.2L392 453.9Z" fill="white" />
                  <path d="M392 627.2L392 453.9L225.5 350L392 627.2Z" fill="white" />
                </svg>
                Sign-In with Ethereum
              </button>

              <button
                onClick={handleInstallSnap}
                className="btn-primary w-full flex items-center justify-center gap-2 max-w-xs bg-purple-600 hover:bg-purple-700"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Connect & Install Snap
              </button>

              {!hasMetaMask && (
                <div className="text-sm text-purple-800 bg-purple-50 p-3 rounded-lg">
                  <p className="font-medium">MetaMask not detected</p>
                  <p className="mt-1">
                    To connect your wallet, please install the{" "}
                    <a
                      href="https://metamask.io/download/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 underline hover:text-purple-800"
                    >
                      MetaMask extension
                    </a>
                  </p>
                </div>
              )}

              <button
                onClick={() => setIsDialogOpen(false)}
                className="text-sm text-night-800/70 hover:text-night-800 transition-colors"
              >
                Cancel
              </button>

              {userData.walletConnected && (
                <button
                  onClick={handleDisconnectWallet}
                  className="btn-secondary w-full flex items-center justify-center gap-2 max-w-xs"
                >
                  Disconnect Wallet
                </button>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  // Regular button for form or other locations
  return (
    <>
      <button
        onClick={() => setIsDialogOpen(true)}
        className={`${variant === "default" ? "btn-primary" : "btn-secondary"} ${className}`}
      >
        {buttonText}
      </button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md glass-card animate-fade-in-up">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold text-center mb-2">Sign in</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-6 py-4">
            <p className="text-center text-muted-foreground">
              If you want to use some of the advanced features of the Digital Passport, you need to sign in.
            </p>

            <button
              onClick={handleConnectWallet}
              className="btn-primary w-full flex items-center justify-center gap-2 max-w-xs"
            >
              <svg width="20" height="20" viewBox="0 0 784 784" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M392 784C608.3 784 784 608.3 784 392C784 175.7 608.3 0 392 0C175.7 0 0 175.7 0 392C0 608.3 175.7 784 392 784Z" fill="white" />
                <path d="M392 156.8L558.5 313.7L392 234.2L392 156.8Z" fill="white" fillOpacity="0.602" />
                <path d="M392 234.2L558.5 313.7L392 417.6L392 234.2Z" fill="white" />
                <path d="M225.5 313.7L392 156.8L392 234.2L225.5 313.7Z" fill="white" fillOpacity="0.602" />
                <path d="M225.5 313.7L392 234.2L392 417.6L225.5 313.7Z" fill="white" />
                <path d="M392 453.9L558.5 350L392 627.2L392 453.9Z" fill="white" />
                <path d="M392 627.2L392 453.9L225.5 350L392 627.2Z" fill="white" />
              </svg>
              Sign-In with Ethereum
            </button>

            <button
              onClick={handleInstallSnap}
              className="btn-primary w-full flex items-center justify-center gap-2 max-w-xs bg-purple-600 hover:bg-purple-700"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Connect & Install Snap
            </button>

            {!hasMetaMask && (
              <div className="text-sm text-purple-800 bg-purple-50 p-3 rounded-lg">
                <p className="font-medium">MetaMask not detected</p>
                <p className="mt-1">
                  To connect your wallet, please install the{" "}
                  <a
                    href="https://metamask.io/download/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 underline hover:text-purple-800"
                  >
                    MetaMask extension
                  </a>
                </p>
              </div>
            )}

            <button
              onClick={() => setIsDialogOpen(false)}
              className="text-sm text-night-800/70 hover:text-night-800 transition-colors"
            >
              Cancel
            </button>

            {userData.walletConnected && (
              <button
                onClick={handleDisconnectWallet}
                className="btn-secondary w-full flex items-center justify-center gap-2 max-w-xs"
              >
                Disconnect Wallet
              </button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ConnectWallet;
