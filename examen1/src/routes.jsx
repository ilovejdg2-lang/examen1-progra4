import {
    createRootRoute,
    createRoute,
    createRouter,
    Outlet,
} from "@tanstack/react-router";

import Home from "./Components/Home";
import CarParts from "./Components/CarParts";
import Footer from "./Components/Footer";
import Navbar from './Components/Navbar';

const rootRoute = createRootRoute({
    component: function RootLayout() {
        return (
            <>
                <Navbar />
              <section id="center">
                <Outlet />
              </section>
                <Footer />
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