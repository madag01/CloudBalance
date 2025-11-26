import CloudKeeperLogo from "../assets/CloudKeeper_Logo.jpg";
export const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form className="w-lg">
        
        <div className="max-w-lg rounded-lg shadow-lg bg-white p-8 flex flex-col align-center items-center">
          <div className="mb-4 text-center font-bold text-lg text-shadow-gray-700">
            <img src={CloudKeeperLogo} alt="CK_Logo" className="w-80 h-40" />
          </div>
          <div>
            <label>Email</label>
            <input
              id="email"
              type="email"
              // value=''
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 border-gray-300"
            />
          </div>
          <div>
            <label>Password</label>
            <input
              id="password"
              type="password"
              // value=''
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 border-gray-300"
            />
          </div>
          <button
            type="submit"
            className="cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
          >Login</button>
        </div>
      </form>
    </div>
  );
};
