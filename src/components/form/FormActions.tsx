
import React, { useContext } from "react";
import { UserContext } from "@/App";
import { Button } from "@/components/ui/button";
import ConnectWallet from "@/components/ConnectWallet";

const FormActions = () => {
  const { userData } = useContext(UserContext);
  
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pt-4">
      <div>
        {!userData.walletConnected && (
          <div className="text-sm text-gray-600">
            Connect wallet to enhance security (optional)
          </div>
        )}
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4">
        {!userData.walletConnected && (
          <ConnectWallet 
            variant="secondary" 
            buttonText="Connect Wallet" 
          />
        )}
        
        <Button 
          type="submit" 
          className="btn-primary min-w-32"
          variant="purple"
        >
          Submit
        </Button>
      </div>
    </div>
  );
};

export default FormActions;
