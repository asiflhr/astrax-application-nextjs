import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section4 from "@/components/sections/home/Section4";
import Section1 from "@/components/sections/how-it-work/Section1";
import Section2 from "@/components/sections/how-it-work/Section2";
import Section8 from "@/components/sections/home/Section8";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="How It Work" current_page="How It Work" />
                <Section4 />
                <Section1 />
                <Section2 />
                <Section8 />
            </Layout>
        </>
    );
}
