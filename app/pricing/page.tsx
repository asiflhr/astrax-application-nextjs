import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/pricing/Section1";
import Section8 from "@/components/sections/home/Section8";
import PageHeader from "@/components/sections/PageHeader";
import Section7 from "@/components/sections/home/Section7";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Pricing Plan" current_page="Pricing Plan" />
                <Section1 />
                <Section7 />
                <Section8 />
            </Layout>
        </>
    );
}
