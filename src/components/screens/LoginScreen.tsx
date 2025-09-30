import React, { useRef, useState } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Sparkles } from "lucide-react";

const LoginScreen: React.FC = () => {
  const { login, register } = useAuth();
  const { t, language } = useLanguage();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>();
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleSelectPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoDataUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (isRegister) {
      if (!name || !email || !password) {
        setError(t("auth.error.missingFields"));
        return;
      }
      const result = await register({ name, email, password, photoDataUrl, language });
      if (!result.success) {
        const message = result.error?.toLowerCase().includes("already")
          ? t("auth.error.emailInUse")
          : t("auth.error.generic");
        setError(message);
        return;
      }
      setError(null);
    } else {
      const result = await login(email, password);
      if (!result.success) {
        const message = result.error?.toLowerCase().includes("invalid")
          ? t("auth.error.invalidCredentials")
          : t("auth.error.generic");
        setError(message);
        return;
      }
      setError(null);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ background: "linear-gradient(to bottom, #B7E0C2, #FFF9E0)" }}
    >
      <WellnessCard
        title={isRegister ? t("auth.registerTitle") : t("auth.signInTitle")}
        description={isRegister ? t("auth.registerSubtitle") : t("auth.signInSubtitle")}
        variant="default"
        icon={<Sparkles className="w-5 h-5 text-primary" />}
        titleClassName="text-slate-900"
        descriptionClassName="text-slate-600"
        className="w-full max-w-md bg-white border border-slate-200 shadow-xl"
        hover={false}
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-slate-900">
          {isRegister && (
            <div className="space-y-1">
              <label className="text-sm text-slate-700">{t("auth.nameLabel")}</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("auth.namePlaceholder")} />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-sm text-slate-700">{t("auth.emailLabel")}</label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("auth.emailPlaceholder")} />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-slate-700">{t("auth.passwordLabel")}</label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t("auth.passwordPlaceholder")} />
          </div>
          {isRegister && (
            <div className="space-y-2">
              <label className="text-sm text-slate-700">{t("auth.photoLabel")}</label>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-slate-100 overflow-hidden flex items-center justify-center">
                  {photoDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photoDataUrl} alt="foto" className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-slate-500 text-xs">{t("auth.photoPlaceholder")}</span>
                  )}
                </div>
                <Input ref={fileRef} type="file" accept="image/*" onChange={handleSelectPhoto} />
              </div>
            </div>
          )}
          {error && <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded">{error}</p>}
          <div className="flex gap-2">
            <Button type="submit" className="flex-1">
              {isRegister ? t("auth.registerCta") : t("auth.signInCta")}
            </Button>
            <Button type="button" variant="outline" className="flex-1" onClick={() => setIsRegister((v) => !v)}>
              {isRegister ? t("auth.haveAccount") : t("auth.createAccount")}
            </Button>
          </div>
        </form>
      </WellnessCard>
    </div>
  );
};

export default LoginScreen;
