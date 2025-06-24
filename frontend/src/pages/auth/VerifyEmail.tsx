
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { AppLayout } from "@/components/layout/app-layout";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [verificationCode, setVerificationCode] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState("");
  
  useEffect(() => {
    // Extract email from query params
    const params = new URLSearchParams(location.search);
    const emailParam = params.get("email");
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [location]);

  const handleCodeChange = (index: number, value: string) => {
    // Allow only numbers
    if (!/^\d*$/.test(value)) return;
    
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
    
    // Auto-focus next input on entry
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const code = verificationCode.join("");
    if (code.length !== 6) {
      toast.error("Please enter the complete verification code");
      return;
    }
    
    setIsLoading(true);

    // Simulate verification process
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Email verified successfully! You can now sign in.");
      navigate("/login");
    }, 1500);
  };

  const handleResendCode = () => {
    toast.success("A new verification code has been sent to your email");
  };

  return (
    <AppLayout>
      <div className="container flex items-center justify-center py-12 px-4 md:px-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Verify your email</h1>
            <p className="text-muted-foreground">
              We've sent a verification code to {email || "your email"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 mt-8">
            <div className="space-y-4">
              <label htmlFor="verification-code" className="block text-sm font-medium text-center">
                Enter verification code
              </label>
              <div className="flex justify-center gap-2">
                {verificationCode.map((digit, index) => (
                  <Input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className="w-12 h-12 text-center text-lg"
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    autoFocus={index === 0}
                  />
                ))}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full blue-gradient"
              disabled={isLoading}
            >
              {isLoading ? "Verifying..." : "Verify Email"}
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Didn't receive a code?{" "}
                <button 
                  type="button" 
                  onClick={handleResendCode}
                  className="text-primary hover:underline"
                >
                  Resend code
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
};

export default VerifyEmail;
