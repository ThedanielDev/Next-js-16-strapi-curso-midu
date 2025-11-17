import { type NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { BASE_URL } from "./lib/strapi";

const protectedRoutes = ["/dashboard"];

function checkIsProtectedRoute(path: string) {
    return protectedRoutes.includes(path);
}

export async function proxy(request: NextRequest) {
    const currentPath = request.nextUrl.pathname;

    const isProtectedRoute = checkIsProtectedRoute(currentPath);

    if (!isProtectedRoute) return NextResponse.next();

    //Si es protegida
    try {
        /**
         * Valida si el usuario tiene el token
         * SI el usuario existe
         * Si el usuario esta activo
         */

        const cookieStore = await cookies();
        const jwt = cookieStore.get("jwt")?.value;

        if (!jwt) {
            return NextResponse.redirect(new URL("/signIn", request.url));
        }

        const response = await fetch(`${BASE_URL}/api/users/me`, {
            headers: {
                authorization: `Bearer ${jwt}`,
                contentType: "application/json",
            },
        });

        const userResponse = await response.json();
        console.log(userResponse);

        if (!userResponse || userResponse?.error) {
            return NextResponse.redirect(new URL("/signIn", request.url));
        }
    } catch (error) {
        console.error("Error verifying authentication:", error);
        return NextResponse.redirect(new URL("/signIn", request.url));
    }
}

export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
        "/dashboard",
        "/dashboard/:path*",
    ],
};
