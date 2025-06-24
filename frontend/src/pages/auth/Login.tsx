
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AppLayout } from "@/components/layout/app-layout";
import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/hooks/use-language";

const Login = () => {
  const { login, isLoading } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await login(email, password);
      // The redirection is handled in the login function based on user role
    } catch (error) {
      // Error handling is done in the login function through toast notifications
    }
  };

  return (
    <AppLayout>
      <div className="container flex items-center justify-center py-12 px-4 md:px-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Welcome back to Bookly</h1>
            <p className="text-muted-foreground">
              Sign in to access your books and account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 mt-8">
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium">
                  {t("auth.email")}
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

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium">
                    {t("auth.password")}
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-primary hover:underline"
                  >
                    {t("auth.forgotPassword")}
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full blue-gradient"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : t("auth.signIn")}
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                {t("auth.noAccount")}{" "}
                <Link to="/register" className="text-primary hover:underline">
                  {t("auth.signUp")}
                </Link>
              </p>
            </div>

            <div className="text-xs text-center text-muted-foreground mt-8">
              Demo logins:<br />
              reader@bookly.com (Reader)<br />
              publisher@bookly.com (Publisher)<br />
              admin@bookly.com (Admin)<br />
              Password: password123
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
};

export default Login;
