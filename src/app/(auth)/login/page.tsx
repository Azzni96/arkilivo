import LoginForm from "@/components/LoginForm";
import { getTranslations } from "@/lib/translations";

export default async function LoginPage() {
  const t = await getTranslations();

  return <LoginForm auth={t.auth} />;
}