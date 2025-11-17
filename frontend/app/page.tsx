import { getHomePage } from "@/lib/strapi";
import HeroSection from "@/components/hero.section";

export async function generateMetadata() {
    const data = await getHomePage();
    return {
        title: data?.title,
        description: data?.description,
    };
}

export default async function Home() {
    const data = await getHomePage();
    const [heroSection] = data?.sections || [];
    return (
        <main className="py-2 px-4">
            <HeroSection data={heroSection} />
        </main>
    );
}
