
import {
    createRootRoute,
    createRoute,
    createRouter,
    Link,
    Outlet,
} from "@tanstack/react-router";

import Home from "./Home";
import CarParts from "./CarParts";
import Navbar from "./Navbar";

const rootRoute = createRootRoute({
    component: function RootLayout() {
        return (
            <>
                <Navbar />
              <section id="center">
                <Outlet />
              </section>
            </>
        )
    },
})
const home = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: Home,
})
const CarPartsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/Carparts",
    component: CarParts,
})
const routeTree= rootRoute.addChildren([
    home,
    CarPartsRoute
])
export const router = createRouter({
    routeTree
})

export const PlaceHolder = router