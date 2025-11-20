import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/testimonials/Section1";
import Section8 from "@/components/sections/home/Section8";
import Pagination from "@/components/elements/Pagination";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Testimonials" current_page="Testimonials" />
                <Section1 />
                <Pagination />
                <Section8 />
            </Layout>
        </>
    );
}
