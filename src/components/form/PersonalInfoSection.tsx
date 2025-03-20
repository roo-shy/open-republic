
import React from "react";
import { useFormContext } from "react-hook-form";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import FieldRow from "./FieldRow";

const PersonalInfoSection = () => {
  const form = useFormContext();
  
  return (
    <FieldRow>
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
    </FieldRow>
  );
};

export default PersonalInfoSection;
