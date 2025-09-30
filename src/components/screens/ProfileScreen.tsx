import React, { useEffect, useRef, useState } from "react";
import { WellnessCard } from "../ui/card-wellness";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useAuth } from "@/context/AuthContext";
import { User, LogOut, Camera } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageCode } from "@/types/i18n";

const ProfileScreen: React.FC = () => {
  const { user, updateProfile, logout } = useAuth();
  const { language, availableLanguages, setLanguage, t } = useLanguage();
  const [name, setName] = useState(user?.name ?? "");
  const [photo, setPhoto] = useState<string | undefined>(user?.photoDataUrl);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>(language);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const onPickPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    setSelectedLanguage(language);
  }, [language]);

  const onSave = async () => {
    setLanguage(selectedLanguage);
    try {
      await updateProfile({ name, photoDataUrl: photo });
    } catch (error) {
      console.error("profile: failed to update user", error);
    }
  };

  return (
    <div
      className="min-h-screen pb-20"
      style={{ background: "linear-gradient(to bottom, #B7E0C2, #FFF9E0)" }}
    >
      <div className="p-6 space-y-6 max-w-xl mx-auto">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-foreground">{t("profile.title")}</h1>
          <p className="text-slate-600">{t("profile.subtitle")}</p>
        </div>

        <WellnessCard
          title={t("profile.account.title")}
          description={t("profile.account.subtitle")}
          variant="glow"
          icon={<User className="w-5 h-5" />}
        >
          <div className="space-y-4 text-slate-900">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-muted overflow-hidden flex items-center justify-center">
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt="foto" className="h-full w-full object-cover" />
                ) : (
                  <User className="w-8 h-8 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileRef.current?.click()}
                  className="flex-1"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  {t("profile.account.changePhoto")}
                </Button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPickPhoto} />
                {photo && (
                  <Button type="button" variant="ghost" onClick={() => setPhoto(undefined)}>
                    {t("profile.account.removePhoto")}
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm text-slate-600">{t("profile.account.nameLabel")}</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("profile.account.namePlaceholder")} />
            </div>
            <div className="space-y-1">
              <label className="text-sm text-slate-600">{t("profile.account.emailLabel")}</label>
              <Input value={user?.email ?? ""} disabled />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-slate-600">{t("profile.account.languageLabel")}</label>
              <Select value={selectedLanguage} onValueChange={(value) => setSelectedLanguage(value as LanguageCode)}>
                <SelectTrigger>
                  <SelectValue placeholder={t("profile.account.languagePlaceholder")}>{availableLanguages.find((item) => item.code === selectedLanguage)?.label}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {availableLanguages.map((item) => (
                    <SelectItem key={item.code} value={item.code}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button onClick={onSave} className="flex-1">
                {t("profile.account.save")}
              </Button>
              <Button onClick={logout} variant="outline" className="flex-1">
                <LogOut className="w-4 h-4 mr-2" /> {t("profile.account.signOut")}
              </Button>
            </div>
          </div>
        </WellnessCard>
      </div>
    </div>
  );
};

export default ProfileScreen;
