import { useContext, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { megaMenuContent, topNavItems } from "../../data/mockData";
import languageIcon from "../../assets/language.svg";
import promoImage from "../../assets/imgi_2_navigation-upsell.png";
import logo from "../../assets/logo.svg";
import searchIcon from "../../assets/search.svg";

function MenuLogo() {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f2f5]">
      <img src={logo} alt="Coinbase" className="h-4 w-4" />
    </span>
  );
}

function UtilityIcon({ icon, label }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f5] transition-colors hover:bg-[#e5ebf5]"
    >
      <img src={icon} alt="" className="h-5 w-5" />
    </button>
  );
}

function Navbar() {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileActiveSection, setMobileActiveSection] = useState(null);

  const handleLogout = async () => {
    await logout();
    navigate("/signin");
  };

  const menuContent = useMemo(() => {
    if (!activeMenu) return null;
    const content = megaMenuContent[activeMenu];
    if (!content || !content.groups || content.groups.length === 0 || !content.promo) {
      return null;
    }
    return content;
  }, [activeMenu]);

  const mobileSectionContent = useMemo(() => {
    if (!mobileActiveSection) return null;
    return megaMenuContent[mobileActiveSection] ?? null;
  }, [mobileActiveSection]);

  const hasMobileItems =
    mobileSectionContent?.groups?.some((group) => Array.isArray(group.items) && group.items.length > 0) ?? false;

  const mobileItems = hasMobileItems
    ? mobileSectionContent.groups.flatMap((group) => group.items)
    : [];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileActiveSection(null);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#dfe5ef] bg-white"
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* Demo warning banner */}
      <div className="bg-amber-400 px-4 py-2 text-center text-sm font-semibold text-amber-950">
        ⚠️ This is a student demo project — not the real Coinbase. Do not enter your real password or financial information.
      </div>
      <div className="mx-auto flex w-full max-w-[1580px] items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-6">
          {mobileMenuOpen && mobileActiveSection ? (
            <button
              type="button"
              aria-label="Back"
              onClick={() => setMobileActiveSection(null)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f5] text-2xl text-slate-700 lg:hidden"
            >
              ‹
            </button>
          ) : (
            <Link to="/" className="inline-flex">
              <img src={logo} alt="Coinbase" className="h-8 w-auto" />
            </Link>
          )}

          <nav className="hidden items-center gap-4 text-sm font-semibold lg:flex">
            {topNavItems.map((item) => (
              <button
                key={item}
                type="button"
                onMouseEnter={() => setActiveMenu(item)}
                onFocus={() => setActiveMenu(item)}
                className={`rounded-full px-4 py-2 text-base transition-colors ${
                  activeMenu === item
                    ? "bg-[#f0f2f5] text-slate-900"
                    : "text-slate-900 hover:bg-[#f0f2f5]"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <UtilityIcon icon={searchIcon} label="Search" />
          <UtilityIcon icon={languageIcon} label="Language" />

          {user ? (
            // ── Logged-in state ──
            <>
              <Link
                to="/add-crypto"
                className="hidden rounded-full border border-[#0052ff] px-4 py-2.5 text-base font-semibold text-[#0052ff] transition-colors hover:bg-[#eef3ff] sm:block"
              >
                + Add Crypto
              </Link>
              <Link
                to="/profile"
                className="hidden items-center gap-2 rounded-full bg-[#f0f2f5] px-4 py-2.5 text-base font-semibold text-slate-900 transition-colors hover:bg-[#e5ebf5] sm:flex"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0052ff] text-sm font-bold text-white">
                  {user.name?.charAt(0).toUpperCase()}
                </span>
                <span className="hidden md:inline">{user.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-full bg-[#f0f2f5] px-4 py-2.5 text-base font-semibold text-slate-900 transition-colors hover:bg-[#e5ebf5] sm:px-6"
              >
                Sign out
              </button>
            </>
          ) : (
            // ── Logged-out state ──
            <>
              <Link
                to="/signin"
                className="rounded-full bg-[#f0f2f5] px-4 py-2.5 text-base font-semibold text-slate-900 transition-colors hover:bg-[#e5ebf5] sm:px-6"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-[#0052ff] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#0040cc] sm:px-6"
              >
                Sign up
              </Link>
            </>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f2f5] text-2xl text-slate-700 lg:hidden"
            onClick={() => {
              if (mobileMenuOpen) {
                closeMobileMenu();
              } else {
                setMobileMenuOpen(true);
                setMobileActiveSection(null);
              }
            }}
          >
            {mobileMenuOpen ? "×" : "≡"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#dfe5ef] bg-white lg:hidden">
          <div className="mx-auto w-full max-w-[1580px] px-0 py-4">
            {!mobileActiveSection && (
              <ul className="space-y-1 px-1">
                {/* Mobile auth links */}
                {user ? (
                  <>
                    <li>
                      <Link
                        to="/add-crypto"
                        onClick={closeMobileMenu}
                        className="flex w-full items-center rounded-xl px-3 py-2 text-2xl font-medium text-[#0052ff]"
                      >
                        + Add Crypto
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/profile"
                        onClick={closeMobileMenu}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-2xl font-medium text-slate-900"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0052ff] text-sm font-bold text-white">
                          {user.name?.charAt(0).toUpperCase()}
                        </span>
                        {user.name}
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={() => { handleLogout(); closeMobileMenu(); }}
                        className="flex w-full items-center rounded-xl px-3 py-2 text-2xl font-medium text-rose-600"
                      >
                        Sign out
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link to="/signin" onClick={closeMobileMenu} className="flex w-full items-center rounded-xl px-3 py-2 text-2xl font-medium text-slate-900">
                        Sign in
                      </Link>
                    </li>
                    <li>
                      <Link to="/signup" onClick={closeMobileMenu} className="flex w-full items-center rounded-xl px-3 py-2 text-2xl font-medium text-[#0052ff]">
                        Sign up
                      </Link>
                    </li>
                  </>
                )}

                <li className="my-2 border-t border-[#dfe5ef]" />

                {topNavItems.map((item, index) => {
                  const section = megaMenuContent[item];
                  const hasItems =
                    section?.groups?.some(
                      (group) => Array.isArray(group.items) && group.items.length > 0,
                    ) ?? false;

                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => {
                          if (hasItems) setMobileActiveSection(item);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-4xl font-medium text-slate-900 ${
                          index === 0 ? "bg-[#f4f5f7]" : "bg-transparent"
                        }`}
                      >
                        <span>{item}</span>
                        {hasItems && <span className="text-slate-500">›</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {mobileActiveSection && (
              <div className="px-2 pb-3">
                <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                  {mobileItems.map((item) => (
                    <Link
                      key={`${mobileActiveSection}-${item.title}`}
                      to={item.path === "#" ? "/" : item.path}
                      onClick={closeMobileMenu}
                      className="flex items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-[#f7f9fc]"
                    >
                      <MenuLogo />
                      <span>
                        <span className="block text-[1.85rem] font-semibold leading-tight text-slate-900 sm:text-2xl">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[1.55rem] leading-tight text-slate-500 sm:text-xl">
                          {item.description}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {menuContent && !mobileMenuOpen && (
        <div className="hidden border-t border-[#dfe5ef] bg-white lg:block">
          <div className="mx-auto grid w-full max-w-[1580px] gap-8 px-4 py-10 sm:px-8 xl:grid-cols-[1.35fr_1fr]">
            <div
              className={`grid gap-x-10 gap-y-8 ${
                menuContent.groups.length > 1 ? "md:grid-cols-2" : "md:grid-cols-1"
              }`}
            >
              {menuContent.groups.map((group) => (
                <section key={group.title}>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                    {group.title}
                  </h3>
                  <div className="space-y-2">
                    {group.items.map((item) => (
                      <Link
                        key={item.title}
                        to={item.path === "#" ? "/" : item.path}
                        className="flex items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-[#f7f9fc]"
                      >
                        <MenuLogo />
                        <span>
                          <span className="block text-base font-semibold text-slate-900">
                            {item.title}
                          </span>
                          <span className="block text-base leading-[1.35] text-slate-500">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <aside className="flex items-start gap-5 rounded-2xl bg-[#f8f9fb] p-6">
              <img
                src={promoImage}
                alt="Coinbase promo"
                className="h-36 w-52 rounded-3xl object-cover"
              />
              <div>
                <h3 className="text-4xl font-semibold leading-tight text-slate-900">
                  {menuContent.promo.title}
                </h3>
                <p className="mt-2 text-2xl leading-tight text-slate-600">
                  {menuContent.promo.description}
                </p>
                <Link
                  to={menuContent.promo.ctaPath === "#" ? "/" : menuContent.promo.ctaPath}
                  className="mt-4 inline-block text-xl font-semibold text-slate-900 underline"
                >
                  {menuContent.promo.cta}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
