import { useEffect, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Callback = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { saveToken } = useContext(AuthContext);

  useEffect(() => {
    const code = params.get("code");

    // simulate token exchange
    if (code === "mock_auth_code_123") {
      saveToken("mock_access_token_abc");
      navigate("/");
    }
  }, []);

  return <div>Processing OAuth...</div>;
};

export default Callback;
