
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { UserContext } from "@/App";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Form } from "@/components/ui/form";
import FormSection from "@/components/form/FormSection";
import PersonalInfoSection from "@/components/form/PersonalInfoSection";
import PhotoUploadSection from "@/components/form/PhotoUploadSection";
import FormActions from "@/components/form/FormActions";
import { format } from "date-fns";

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  dob: z.date({
    required_error: "Date of birth is required",
  }),
  country: z.string().min(2, "Country is required"),
  photo: z.string().min(1, "Passport photo is required"),
});

const KYCForm = () => {
  const navigate = useNavigate();
  const { userData, setUserData } = useContext(UserContext);
  const [photoUploaded, setPhotoUploaded] = useState<string>("");
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      country: "",
      photo: "",
    },
  });

  const handleImageUploaded = (imageDataUrl: string) => {
    setPhotoUploaded(imageDataUrl);
    form.setValue("photo", imageDataUrl, { shouldValidate: true });
  };

  const generateRandomDID = () => {
    return `did:ethr:0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`;
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      // Simulate processing delay
      toast.loading("Creating your digital passport...");
      
      setTimeout(() => {
        // Update user context with form data
        setUserData({
          ...userData,
          fullName: values.fullName,
          email: values.email,
          dob: format(values.dob, "yyyy-MM-dd"),
          country: values.country,
          photo: values.photo,
          did: userData.walletConnected ? userData.did : generateRandomDID(),
        });
        
        toast.dismiss();
        toast.success("Passport created successfully!");
        
        // Navigate to passport page
        navigate("/passport");
      }, 2000);
    } catch (error) {
      toast.error("There was an error creating your passport");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow-card border border-peach-100"
      >
        <div className="mb-6">
          <button 
            onClick={() => navigate("/")}
            className="text-peach-600 hover:text-peach-800 transition-colors inline-flex items-center gap-1 text-sm"
          >
            <ArrowLeft size={16} />
            Back to home
          </button>
        </div>
        
        <FormSection
          delay={0.1}
        >
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-bold text-peach-900"
          >
            Apply for Global Passport
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600 mt-2"
          >
            Fill out the form below and connect your wallet to create your digital passport.
          </motion.p>
        </FormSection>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormSection title="Personal Information">
              <PersonalInfoSection />
            </FormSection>
            
            <FormSection title="Identity Verification">
              <PhotoUploadSection onImageUploaded={handleImageUploaded} />
            </FormSection>
            
            <FormActions />
          </form>
        </Form>
      </motion.div>
    </div>
  );
};

export default KYCForm;
