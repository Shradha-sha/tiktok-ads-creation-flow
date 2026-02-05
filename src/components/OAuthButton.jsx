const OAuthButton = () => {
  const handleLogin = () => {
    // simulate redirect to TikTok and back with code
    window.location.href = "/callback?code=mock_auth_code_123";
  };

  return (
    <button
      onClick={handleLogin}
      className="bg-black text-white px-6 py-3 rounded"
    >
      Connect TikTok Ads Account
    </button>
  );
};

export default OAuthButton;
