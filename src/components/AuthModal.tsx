"use client";

import { useMemo, useState } from "react";
import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { useShop } from "@/src/store/shop";

type Mode = "login" | "signup" | "forgot" | "otp";

export function AuthModal({
  open,
  onClose,
  dict,
}: {
  open: boolean;
  onClose: () => void;
  dict: Record<string, string>;
}) {
  const { login } = useShop();
  const [mode, setMode] = useState<Mode>("login");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const title = useMemo(() => {
    if (mode === "signup") return dict["auth.signup"];
    if (mode === "forgot") return dict["auth.forgot"];
    if (mode === "otp") return dict["auth.otp_verify"];
    return dict["auth.login"];
  }, [mode, dict]);

  function reset() {
    setMode("login");
    setPhone("");
    setPassword("");
    setCode("");
  }

  return (
    <Modal
      open={open}
      onClose={() => {
        onClose();
        setTimeout(reset, 150);
      }}
      title={title}
    >
      <div className="flex flex-col gap-3">
        <div className="grid gap-2">
          <label className="text-xs text-ink-700">{dict["auth.phone"]}</label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+970 59..." />
        </div>

        {mode !== "forgot" && mode !== "otp" ? (
          <div className="grid gap-2">
            <label className="text-xs text-ink-700">{dict["auth.password"]}</label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
        ) : null}

        {mode === "otp" ? (
          <div className="grid gap-2">
            <label className="text-xs text-ink-700">{dict["auth.code"]}</label>
            <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="123456" />
            <div className="text-xs text-ink-700/70">
              Mock OTP: اكتب أي رقم 6 خانات للتجربة.
            </div>
          </div>
        ) : null}

        <div className="pt-1 flex flex-col gap-2">
          {mode === "login" || mode === "signup" ? (
            <Button
              onClick={async () => {
                // Mock auth: success if phone exists
                if (!phone.trim()) return;
                login(phone.trim());
                onClose();
              }}
            >
              {mode === "login" ? dict["auth.login"] : dict["auth.signup"]}
            </Button>
          ) : null}

          {mode === "forgot" ? (
            <Button
              onClick={async () => {
                // Mock request OTP
                if (!phone.trim()) return;
                setMode("otp");
              }}
            >
              {dict["auth.otp_request"]}
            </Button>
          ) : null}

          {mode === "otp" ? (
            <Button
              onClick={async () => {
                if (!phone.trim()) return;
                if (code.trim().length < 4) return;
                login(phone.trim());
                onClose();
              }}
            >
              {dict["auth.otp_verify"]}
            </Button>
          ) : null}

          <div className="flex items-center justify-between text-xs">
            {mode !== "signup" ? (
              <button className="underline text-ink-800" onClick={() => setMode("signup")}>
                {dict["auth.signup"]}
              </button>
            ) : (
              <button className="underline text-ink-800" onClick={() => setMode("login")}>
                {dict["auth.login"]}
              </button>
            )}

            <button className="underline text-ink-800" onClick={() => setMode("forgot")}>
              {dict["auth.forgot"]}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
