import { Outlet, useLocation } from "react-router";
import { Link } from "../../Jacinth/src";

const demoRoutes = [
    {
        label: "Color System",
        iconClass: "fa-regular fa-palette",
        path: "/demos/color-system"
    },
    {
        label: "Responsive Data",
        iconClass: "fa-regular fa-objects-column",
        path: "/demos/responsive-data"
    }
];

export function Demos() {
    const { pathname } = useLocation();

    return (
        <div className="demos-layout">
            <aside className="demos-drawer">
                <nav aria-label="Demonstrations">
                    {demoRoutes.map(({ label, iconClass, path }) => (
                        <Link
                            key={path}
                            href={`#${path}`}
                            variant="royal-air"
                            className="demos-nav-link"
                            aria-current={
                                pathname === path ? "page" : undefined
                            }
                        >
                            <i className={iconClass}></i>
                            {label}
                        </Link>
                    ))}
                </nav>
            </aside>

            <main className="demos-content">
                <Outlet />
            </main>
        </div>
    );
}