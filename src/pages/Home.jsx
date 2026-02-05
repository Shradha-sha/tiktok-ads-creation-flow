import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import OAuthButton from  "../components/OAuthButton" ;
import AdForm from "../components/AdForm";
const Home = () => {
  const { token } = useContext(AuthContext);

  return (
    <div className="p-10">
      {!token ? <OAuthButton /> : <AdForm />}
    </div>
  );
};

export default Home;
