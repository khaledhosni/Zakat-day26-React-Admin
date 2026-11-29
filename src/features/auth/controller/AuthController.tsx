import { useNavigate } from "react-router-dom";
import { useAuthViewModel } from "../viewmodel/useAuthViewModel";
import { AuthForm } from "../view/AuthForm";
import { useNotice } from "../../../core/errors/error.store";
import { errorMessage } from "../../../core/errors/api-error";
export function LoginController() {
  const { login } = useAuthViewModel();
  const navigate = useNavigate();
  return (
    <AuthForm
      mode="login"
      pending={login.isPending}
      error={login.error ? errorMessage(login.error) : undefined}
      submit={(values) =>
        login.mutate(
          { email: values.email, password: values.password },
          { onSuccess: () => navigate("/dashboard", { replace: true }) },
        )
      }
    />
  );
}
export function RegisterController() {
  const { register } = useAuthViewModel();
  const navigate = useNavigate();
  return (
    <AuthForm
      mode="register"
      pending={register.isPending}
      error={register.error ? errorMessage(register.error) : undefined}
      submit={(values) =>
        register.mutate(values, {
          onSuccess: () => {
            useNotice
              .getState()
              .show({
                severity: "success",
                message:
                  "Customer account created. Admin access requires an administrator account.",
              });
            navigate("/login");
          },
        })
      }
    />
  );
}
