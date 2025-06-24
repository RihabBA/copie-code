
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { AppLayout } from "@/components/layout/app-layout";

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    
    setIsLoading(true);

    // Simulate password reset API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      toast.success("Password reset instructions sent to your email");
    }, 1500);
  };

  return (
    <AppLayout>
      <div className="container flex items-center justify-center py-12 px-4 md:px-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Reset your password</h1>
            <p className="text-muted-foreground">
              Enter your email to receive password reset instructions
            </p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6 mt-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full blue-gradient"
                disabled={isLoading}
              >
                {isLoading ? "Sending instructions..." : "Reset Password"}
              </Button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Remembered your password?{" "}
                  <Link to="/login" className="text-primary hover:underline">
                    Back to login
                  </Link>
                </p>
              </div>
            </form>
          ) : (
            <div className="mt-8 p-6 border rounded-md bg-muted/30">
              <h2 className="text-lg font-medium mb-2">Check your email</h2>
              <p className="text-muted-foreground mb-4">
                We've sent password reset instructions to <strong>{email}</strong>.
                Please check your inbox and follow the instructions to reset your password.
              </p>
              <Button
                asChild
                variant="outline"
                className="w-full"
              >
                <Link to="/login">Back to login</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default ForgotPassword;
