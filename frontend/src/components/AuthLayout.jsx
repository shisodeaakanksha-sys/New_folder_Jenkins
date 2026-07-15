const AuthLayout = ({ title, children }) => {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://assets.nflxext.com/ffe/siteui/vlv3/9f54f46d-46d8-4e2d-a40d-1d0bb29010f5/web/IN-en-20240115-popsignuptwoweeks-perspective_alpha_website_large.jpg')",
      }}
    >
      <div className="w-full max-w-md rounded-lg bg-black/80 p-10 shadow-lg">
        <h1 className="mb-8 text-center text-4xl font-bold text-white">
          {title}
        </h1>

        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
