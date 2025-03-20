
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { toast } from "sonner";
import { UserContext } from "@/App";
import { motion } from "framer-motion";
import { CalendarIcon, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import ImageUpload from "@/components/ImageUpload";
import ConnectWallet from "@/components/ConnectWallet";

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
        
        <div className="mb-8">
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
        </div>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-peach-900 font-medium">
                      Full Name <span className="text-peach-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" className="bg-white border-peach-200 text-peach-900" {...field} />
                    </FormControl>
                    <FormMessage className="text-peach-500" />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-peach-900 font-medium">
                      Email Address <span className="text-peach-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" className="bg-white border-peach-200 text-peach-900" {...field} />
                    </FormControl>
                    <FormMessage className="text-peach-500" />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="dob"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel className="text-peach-900 font-medium">
                      Date of Birth <span className="text-peach-500">*</span>
                    </FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "bg-white border-peach-200 pl-3 text-left font-normal flex justify-between text-peach-900",
                              !field.value && "text-gray-400"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>dd/mm/yyyy</span>
                            )}
                            <CalendarIcon className="h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-white border border-peach-100" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          initialFocus
                          className="p-3 pointer-events-auto text-peach-900"
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage className="text-peach-500" />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-peach-900 font-medium">
                      Country <span className="text-peach-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="United States" className="bg-white border-peach-200 text-peach-900" {...field} />
                    </FormControl>
                    <FormMessage className="text-peach-500" />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="photo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-peach-900 font-medium">
                    Passport Photo <span className="text-peach-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <ImageUpload 
                      onImageUploaded={handleImageUploaded} 
                      className="mt-2" 
                    />
                  </FormControl>
                  <FormMessage className="text-peach-500" />
                </FormItem>
              )}
            />
            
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
                  variant="peach"
                >
                  Submit
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </motion.div>
    </div>
  );
};

export default KYCForm;
