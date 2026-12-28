

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GoogleLogin } from "@react-oauth/google";


export default function AuthForm({ mode }) {
  const router = useRouter();
  const isSignup = mode === "signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [step, setStep] = useState("email");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [countdown, setCountdown] = useState(0);

  // Resend OTP countdown
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  // Send OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          ...(isSignup && { name }),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send OTP");
      }

      setStep("otp");
      setCountdown(60);
      setMessage("OTP sent successfully. Please check your email.");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "OTP verification failed");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafaf8] px-5 py-10">
      <div className="w-full max-w-[420px]">
        {/* Logo */}
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c5ed32] font-bold text-black">
            T
          </span>

          <span className="text-2xl font-bold tracking-tight text-[#171717]">
            TraceKit
          </span>
        </Link>

        {/* Form Card */}
        <div className="rounded-2xl border border-[#e9e9e3] bg-white p-8 shadow-sm">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold text-[#171717]">
              {step === "email"
                ? isSignup
                  ? "Create your account"
                  : "Welcome back"
                : "Verify your email"}
            </h1>

            <p className="mt-2 text-sm text-[#777777]">
              {step === "email"
                ? isSignup
                  ? "Start capturing and sharing bugs with TraceKit."
                  : "Enter your email to receive a login code."
                : `We sent a 6-digit code to ${email}`}
            </p>
          </div>
          {step === "email" && (
            <>
              <GoogleLogin
                onSuccess={async (credentialResponse) => {
                  try {
                    setError("");

                    const response = await fetch("/api/auth/google", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        credential: credentialResponse.credential,
                      }),
                    });

                    const data = await response.json();

                    if (!response.ok) {
                      setError(data.message || "Google login failed");
                      return;
                    }

                    router.replace("/dashboard");
                    router.refresh();
                  } catch {
                    setError("Google login failed. Please try again.");
                  }
                }}
                onError={() =>
                  setError("Google login failed. Please try again.")
                }
              />

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#e9e9e3]" />
                <span className="text-xs text-[#999999]">OR</span>
                <div className="h-px flex-1 bg-[#e9e9e3]" />
              </div>
            </>
          )}
          {step === "email" ? (
            <form onSubmit={handleSendOTP} className="space-y-5">
              {isSignup && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#333333]">
                    Full name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-lg border border-[#e5e5df] px-4 py-3 text-sm outline-none focus:border-[#a5cf25]"
                  />
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Email address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-lg border border-[#e5e5df] px-4 py-3 text-sm outline-none focus:border-[#a5cf25]"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-[#c5ed32] py-3 text-sm font-semibold text-[#171717] hover:bg-[#b6df25] disabled:opacity-60"
              >
                {loading ? "Please wait..." : "Continue with email"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Enter verification code
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="000000"
                  required
                  className="w-full rounded-lg border border-[#e5e5df] px-4 py-3 text-center text-xl tracking-[8px] outline-none focus:border-[#a5cf25]"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {message && (
                <p className="text-center text-sm text-green-600">{message}</p>
              )}

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full rounded-lg bg-[#c5ed32] py-3 text-sm font-semibold text-[#171717] hover:bg-[#b6df25] disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify and continue"}
              </button>

              <div className="text-center text-sm text-[#777777]">
                {countdown > 0 ? (
                  <p>Resend code in {countdown}s</p>
                ) : (
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    disabled={loading}
                    className="font-semibold text-[#171717] hover:underline"
                  >
                    Resend code
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setOtp("");
                  setError("");
                  setMessage("");
                }}
                className="w-full text-sm text-[#777777] hover:underline"
              >
                Change email address
              </button>
            </form>
          )}

          {step === "email" && (
            <div className="mt-6 text-center text-sm text-[#777777]">
              {isSignup ? "Already have an account?" : "Don't have an account?"}

              <Link
                href={isSignup ? "/login" : "/signup"}
                className="ml-1 font-semibold text-[#171717] hover:underline"
              >
                {isSignup ? "Log in" : "Sign up"}
              </Link>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-[#999999]">
          © 2026 TraceKit. All rights reserved.
        </p>
      </div>
    </main>
  );
}
