"use client";

import { getOrCreateDeviceId, type NSynkDevice } from "@nsynk/api";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

async function post_to_cli(port: string, deviceId: string) {
  const response = await fetch(`http://localhost:${port}/cli/auth`, {
    method: "POST",
    body: JSON.stringify({ deviceId }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    throw new Error("Failed to post to cli");
  }
  const data = (await response.json()) as {
    success: boolean;
    message: string;
  };
  return data;
}

export default function CLIInitPage() {
  const port = useSearchParams().get("port");
  const [device, setDevice] = useState<NSynkDevice | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getOrCreateDeviceId()
      .then((d) => setDevice(d))
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Unknown error");
      });
  }, [getOrCreateDeviceId]);

  const call_post = function (port: string) {
    if (!device) return;
    setIsLoading(true);
    setError(null);
    post_to_cli(port, device.deviceId)
      .then((data) => {
        setSuccess(data.message);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Unknown error");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };
  if (!port) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Configuration Error</h1>
          <p className="text-muted-foreground">No port provided. Please start the CLI authentication process again.</p>
        </div>
      </div>
    );
  }
  
  if (success) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="bg-green-100 text-green-800 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-green-600">
            Authentication Successful!
          </h1>
          <p className="text-muted-foreground mb-6">
            Your CLI has been successfully connected to NSYNK.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-green-800">{success}</p>
          </div>
          <button 
            onClick={() => window.close()}
            className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="bg-red-100 text-red-800 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight text-red-600">
            Authentication Failed
          </h1>
          <p className="text-muted-foreground mb-6">
            There was an error connecting your CLI to NSYNK.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-red-800">{error}</p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="bg-primary text-primary-foreground mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-bold">
            N
          </div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight">
            CLI Authentication
          </h1>
          <p className="text-muted-foreground mb-6">
            Connecting your command line to NSYNK
          </p>
          
          {device && (
            <div className="bg-muted/50 rounded-lg p-4 mb-6 text-sm">
              <p className="font-medium mb-1">Device Information:</p>
              <p className="text-muted-foreground">Device ID: {device.deviceId.slice(0, 8)}...{device.deviceId.slice(-8)}</p>
              <p className="text-muted-foreground">Platform: {device.platform}</p>
            </div>
          )}

          <button
            onClick={() => call_post(port)}
            disabled={isLoading || !device}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Authenticating...
              </span>
            ) : (
              'Authenticate CLI'
            )}
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-muted-foreground text-xs">
            NSYNK CLI Authentication • Secure device-to-device sync
          </p>
        </div>
      </div>
    </div>
  );
}
