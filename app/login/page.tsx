import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="authPage">
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
