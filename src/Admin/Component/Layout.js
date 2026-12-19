import { Outlet, Link, useLocation } from "react-router-dom";
import { __ } from "@wordpress/i18n";

import Header from "./Dashboard/Header";

const navigation = [
  { name: __("Welcome", "faq-and-answers"), href: "/welcome" },
  { name: __("Blocks", "faq-and-answers"), href: "/blocks" },
  { name: __("Demos", "faq-and-answers"), href: "/demos" },
  { name: __("Pricing", "faq-and-answers"), href: "/pricing" },
  { name: __("Feature Comparison", "faq-and-answers"), href: "/feature-comparison" },
  { name: __("Settings", "faq-and-answers"), href: "/settings" },
];

const Layout = (props) => {
  const location = useLocation();

  return (
    <div className="bPlDashboard">
      <Header {...props}>
        <nav className="bPlDashboardNav">
          {navigation.map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className={`navLink ${
                location.pathname === item.href ? "active" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </Header>

      <main className="bPlDashboardMain">
        <Outlet />
      </main>
    </div>
  );
};
export default Layout;
