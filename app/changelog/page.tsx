import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/Changelog/Section1";
import Section8 from "@/components/sections/home/Section8";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Changelog" current_page="Changelog" />
                <Section1 />
                <Section8 />
            </Layout>
        </>
    );
}
