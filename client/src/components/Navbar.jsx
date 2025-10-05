const Navbar = () => {
  const menuItems = [
    { name: "Book", url: "/" },
    { name: "Journals", url: "/journals" },
    { name: "Comics", url: "/comics" },
  ];

  return (
    <nav className="bg-[#fdf6e3] shadow-md border-b-4 border-yellow-800 font-serif sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo + Dropdown for Mobile */}
        <div className="flex items-center space-x-4">
          <div className="dropdown lg:hidden">
            <label tabIndex={0} className="btn btn-ghost p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-yellow-900"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-2 p-3 shadow bg-[#fff8dc] rounded-box w-52 border border-yellow-800"
            >
              {menuItems.map((item, i) => (
                <li key={i}>
                  <a href={item.url} className="text-yellow-900 font-semibold hover:bg-yellow-200 rounded">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a href="/" className="text-2xl font-bold text-yellow-900 hover:text-yellow-800 tracking-wide select-none">
            📚 BookHub
          </a>
        </div>

        {/* Menu for large screens */}
        <ul className="hidden lg:flex space-x-8">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <a
                href={item.url}
                className="text-yellow-900 font-semibold hover:text-yellow-700 transition px-3 py-2 rounded-md hover:bg-yellow-200"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>


      </div>
    </nav>
  );
};

export default Navbar;
