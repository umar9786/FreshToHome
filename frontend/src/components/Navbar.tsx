import { useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '@/components/ui/button';
import { User, LogOut, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import PillNav from '@/components/PillNav';
import logoImg from '@/assets/logo.png';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const isDark = theme === 'dark';

  const handleLogout = () => {
    logout();
  };

  // Build nav items based on user role
  const getNavItems = () => {
    if (!user) {
      return [
        { label: 'Home', href: '/' },
        { label: 'Sign In', href: '/login' },
        { label: 'Sign Up', href: '/register' }
      ];
    }

    if (user.role === 'customer') {
      return [
        { label: 'Shop', href: '/customer-dashboard' },
        { label: 'Cart', href: '/customer-dashboard/cart' },
        { label: 'Orders', href: '/customer-dashboard/orders' }
      ];
    }

    if (user.role === 'farmer') {
      return [
        { label: 'Products', href: '/farmer-dashboard' },
        { label: 'Add Product', href: '/farmer-dashboard/add-product' },
        { label: 'Orders', href: '/farmer-dashboard/orders' }
      ];
    }

    if (user.role === 'admin') {
      return [
        { label: 'Dashboard', href: '/admin-dashboard' },
        { label: 'Users', href: '/admin-dashboard/users' },
        { label: 'Products', href: '/admin-dashboard/products' },
        { label: 'Orders', href: '/admin-dashboard/orders' }
      ];
    }

    return [{ label: 'Home', href: '/' }];
  };

  // Shared pill-button colors matching PillNav items
  const navBase = isDark ? '#0f172a' : '#1a1a2e';
  const navPill = isDark ? '#1e293b' : '#ffffff';
  const navText = isDark ? '#e2e8f0' : '#1a1a2e';

  const pillBtnStyle = {
    background: navBase,
    color: navPill,
  };

  const rightContent = (
    <div
      className="flex items-center rounded-full p-[3px]"
      style={{ background: navBase, gap: '3px' }}
    >
      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="flex items-center justify-center rounded-full h-[36px] w-[36px] text-[14px] font-semibold uppercase transition-opacity hover:opacity-80"
        style={{ background: navPill, color: navText }}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      {user && (
        <>
          {/* Profile */}
          <Link
            to="/profile"
            className="flex items-center rounded-full h-[36px] px-[18px] text-[14px] font-semibold uppercase tracking-[0.2px] whitespace-nowrap no-underline transition-opacity hover:opacity-80"
            style={{ background: navPill, color: navText }}
          >
            <User className="mr-1.5 h-4 w-4" />
            {user.name}
          </Link>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center rounded-full h-[36px] px-[18px] text-[14px] font-semibold uppercase tracking-[0.2px] whitespace-nowrap transition-opacity hover:opacity-80"
            style={{ background: navPill, color: navText }}
          >
            <LogOut className="mr-1.5 h-4 w-4" />
            Logout
          </button>
        </>
      )}
    </div>
  );

  return (
    <PillNav
      logo={logoImg}
      logoText="Fresh To Home"
      logoAlt="Fresh To Home"
      items={getNavItems()}
      activeHref={location.pathname}
      baseColor={isDark ? '#0f172a' : '#1a1a2e'}
      pillColor={isDark ? '#1e293b' : '#ffffff'}
      hoveredPillTextColor="#ffffff"
      pillTextColor={isDark ? '#e2e8f0' : '#1a1a2e'}
      initialLoadAnimation={false}
      rightContent={rightContent}
    />
  );
};
