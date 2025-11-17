import qs from "qs";

export const BASE_URL = process.env.BASE_URL || "http://localhost:1337"; // Ruta de Strapi
const QUERY_HOME_PAGE = {
    populate: {
        sections: {
            on: {
                "layout.hero-section": {
                    populate: {
                        image: {
                            fields: ["url", "alternativeText"],
                        },
                        link: {
                            populate: true,
                        },
                    },
                },
            },
        },
    },
};

/**
 * Funcion para obtener datos de Strapi
 * El parametro url es la ruta del API  de strapi a la que voy a apuntar
 *
 * Espero a la respuesta del fetch, si la respuesta no es correcta lanzo un error, si la respuesta es correcta recivo el DATA lo formateo a JSON y lo retorno
 * En caso de error lo capturo y muestro en consola
 */

export async function getHomePage() {
    "use cache";
    const query = qs.stringify(QUERY_HOME_PAGE);

    const response = await getStrapiData(`/api/home-page?${query}`);
    return response?.data;
}

export async function getStrapiData(url: string) {
    try {
        const response = await fetch(`${BASE_URL}${url}`);
        if (!response.ok) {
            throw new Error(
                `HTTP request was not ok! Status: ${response.status}`
            );
        }

        const data = response.json();
        return data;
    } catch (error) {
        console.error("Erro Fectching data from Strapi:", error);
        return null;
    }
}

export async function registerUserService(userData: object) {
    const url = `${BASE_URL}/api/auth/local/register`;

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();
        console.log("User registration response data:", data);
        return data
    } catch (error) {
        console.error("Error registering user:", error);
        throw error;
    }
}
