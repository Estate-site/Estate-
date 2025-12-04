import { Link, useNavigate } from 'react-router-dom';
import { Building2, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (value: boolean) => void;
}

export function Header({ isAdminLoggedIn, setIsAdminLoggedIn }: HeaderProps) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Building2 className="w-6 h-6 md:w-8 md:h-8 text-[#3A57E8]" />
          <span className="text-[#3A57E8] text-sm md:text-base">Real Estate Broker</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-700 hover:text-[#3A57E8] transition-colors">
            Home
          </Link>
          <Link to="/properties" className="text-gray-700 hover:text-[#3A57E8] transition-colors">
            Properties
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-[#3A57E8] transition-colors">
            Contact
          </Link>
          {isAdminLoggedIn ? (
            <>
              <Link to="/admin/dashboard" className="text-gray-700 hover:text-[#3A57E8] transition-colors">
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-700 hover:text-[#3A57E8] transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <Link to="/admin/login" className="text-gray-700 hover:text-[#3A57E8] transition-colors">
              Admin
            </Link>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-700 hover:text-[#3A57E8] transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-2 space-y-1">
            <Link 
              to="/" 
              onClick={closeMobileMenu}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#3A57E8] transition-colors rounded-lg"
            >
              Home
            </Link>
            <Link 
              to="/properties" 
              onClick={closeMobileMenu}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#3A57E8] transition-colors rounded-lg"
            >
              Properties
            </Link>
            <Link 
              to="/contact" 
              onClick={closeMobileMenu}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#3A57E8] transition-colors rounded-lg"
            >
              Contact
            </Link>
            {isAdminLoggedIn ? (
              <>
                <Link 
                  to="/admin/dashboard" 
                  onClick={closeMobileMenu}
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#3A57E8] transition-colors rounded-lg"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#3A57E8] transition-colors rounded-lg"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <Link 
                to="/admin/login" 
                onClick={closeMobileMenu}
                className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#3A57E8] transition-colors rounded-lg"
              >
                Admin
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}