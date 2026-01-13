import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      if (isLogin) {
        navigate("/");
      } else {
        setIsLogin(true);
      }
    }, 1500);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">N</div>
          <h1 className="auth-title">
            {isLogin ? "Hoş Geldiniz" : "Hesap Oluştur"}
          </h1>
          <p className="auth-subtitle">
            {isLogin
              ? "Devam etmek için lütfen giriş yapın."
              : "Nosk'a katılmak için formu doldurun."}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="auth-input-group">
              <label className="auth-label">Ad Soyad</label>
              <input
                type="text"
                className="auth-input"
                placeholder="John Doe"
                required
              />
            </div>
          )}

          <div className="auth-input-group">
            <label className="auth-label">Kullanıcı Adı</label>
            <input
              type="text"
              className="auth-input"
              placeholder="username"
              required
            />
          </div>

          {!isLogin && (
            <div className="auth-input-group">
              <label className="auth-label">E-posta</label>
              <input
                type="email"
                className="auth-input"
                placeholder="ornek@mail.com"
                required
              />
            </div>
          )}

          <div className="auth-input-group">
            <label className="auth-label">Şifre</label>
            <input
              type="password"
              className="auth-input"
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="auth-button" disabled={isLoading}>
            {isLoading ? (
              <div className="spinner"></div>
            ) : isLogin ? (
              "Giriş Yap"
            ) : (
              "Kayıt Ol"
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Hesabınız yok mu?" : "Zaten hesabınız var mı?"}{" "}
            <span className="auth-link" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "Kayıt Ol" : "Giriş Yap"}
            </span>
          </p>
          {isLogin && <span className="auth-forgot">Şifremi Unuttum</span>}
        </div>
      </div>
    </div>
  );
}

export default Login;
