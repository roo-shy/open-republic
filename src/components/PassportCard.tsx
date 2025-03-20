
import { UserContext } from "@/App";
import { useContext } from "react";
import { motion } from "framer-motion";

interface PassportCardProps {
  className?: string;
}

const PassportCard = ({ className = "" }: PassportCardProps) => {
  const { userData } = useContext(UserContext);
  
  // Format date one year from now for expiry
  const today = new Date();
  const expiryDate = new Date(today.setFullYear(today.getFullYear() + 1));
  const formattedExpiryDate = expiryDate.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const formattedIssueDate = new Date().toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`bg-white rounded-xl p-6 shadow-card-purple border border-purple-100 ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-xs uppercase text-gray-600">ISSUED BY</div>
          <div className="text-sm font-mono text-gray-900 truncate max-w-[220px]">
            {userData.did || "did:ethr:0xe705:0x18a...c77b"}
          </div>
          
          <div className="mt-4 text-xs uppercase text-gray-600">ISSUED ON</div>
          <div className="text-sm text-gray-900">
            {formattedIssueDate}
          </div>
          
          <div className="mt-4 text-xs uppercase text-gray-600">EXPIRES ON</div>
          <div className="text-sm text-gray-900">
            No Expiration
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center mb-4 text-white">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="text-right mt-auto">
            <h3 className="text-xl font-medium text-gray-900">Masca User Credential</h3>
            <div className="mt-4 text-xs uppercase text-gray-600">
              <div className="flex justify-end items-center mt-3">
                <span className="mr-1">MORE </span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PassportCard;
