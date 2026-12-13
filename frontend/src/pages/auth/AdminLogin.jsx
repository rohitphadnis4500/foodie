import AuthLayout from "../../components/auth/AuthLayout";

import LoginForm from "../../components/auth/LoginForm";

export default function AdminLogin() {

  return (

    <AuthLayout admin>

      <LoginForm role="admin" />

    </AuthLayout>

  );

}