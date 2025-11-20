import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/features/Section1";
import Section2 from "@/components/sections/features/Section2";
import Section3 from "@/components/sections/features/Section3";
import Section8 from "@/components/sections/home/Section8";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Features" current_page="Features" />
                <Section1 />
                <Section2 />
                <Section3 />
                <Section8 />
            </Layout>
        </>
    );
}
