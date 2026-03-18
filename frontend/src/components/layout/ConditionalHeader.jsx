import { useLocation } from "react-router-dom";
import { Header } from "./Header";

export function ConditionalHeader() {
  const location = useLocation();
  const pathname = location.pathname;
  
  const pagesWithNavigation = [
    '/student-dashboard',
    '/directory',
    '/events',
    '/jobs',
    '/mentorship',
    '/alumni-profile'
  ];
  
  const shouldShowNavigation = pagesWithNavigation.some(page => 
    pathname.startsWith(page)
  );
  
  return <Header showNavigation={shouldShowNavigation} />;
}