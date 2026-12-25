import RegisterForm from "@/components/RegisterForm";
import { getTranslations } from "@/lib/translations";

export default async function RegisterPage() {
  const t = await getTranslations();

  return <RegisterForm auth={t.auth} />;
}