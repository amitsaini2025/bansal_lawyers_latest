import { redirect } from "next/navigation";
import { sendLoginCodeAction, verifyLoginCodeAction } from "@/lib/admin/actions";
import { homeForRole } from "@/lib/admin/access";
import { currentLoginCode, getCurrentAdmin } from "@/lib/admin/auth";
import { Flash, messageOf } from "@/components/admin/AdminBits";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[]; notice?: string | string[] }>;
}) {
  const admin = await getCurrentAdmin();
  if (admin) redirect(homeForRole(admin.role));
  const params = await searchParams;
  const error = messageOf(params.error);
  const notice = messageOf(params.notice);
  const pending = await currentLoginCode();

  return (
    <main className="admin-login">
      <div className="admin-login__card">
        <h1>Staff sign in</h1>
        <p className="admin-lead">
          {pending
            ? "Enter the six-digit code sent to your email. It expires in 10 minutes."
            : "Enter your staff email. If it can sign in, a six-digit code will be sent."}
        </p>
        <Flash notice={notice} error={error} />
        {pending ? (
          <>
            <form action={verifyLoginCodeAction}>
              <label>
                Sign-in code
                <input
                  className="admin-login__code"
                  name="code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  autoCapitalize="off"
                  spellCheck={false}
                  required
                />
              </label>
              <button type="submit">Sign in</button>
            </form>
            <form action={sendLoginCodeAction}>
              <button className="admin-button--ghost" type="submit">
                Email a new code
              </button>
            </form>
          </>
        ) : (
          <form action={sendLoginCodeAction}>
            <label>
              Staff email
              <input
                type="email"
                name="email"
                autoComplete="username"
                autoCapitalize="off"
                spellCheck={false}
                required
              />
            </label>
            <button type="submit">Email sign-in code</button>
          </form>
        )}
      </div>
    </main>
  );
}
