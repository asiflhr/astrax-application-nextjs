import Breadcrumb from "@/components/elements/Breadcrumb";
interface PageHeaderProps {
    title: string;
    current_page: string;
}

export default function PageHeader({ title, current_page }: PageHeaderProps) {
    return (
        <>
            <section className="application-section-header position-relative z-1 overflow-hidden">
                <div className="pt-250-keep pb-120-keep rounded-bottom-80 bg-linear-4 text-center">
                    <h1 className="ds-1 text-white text-anime-style-2 mb-3">{title}</h1>
                    <Breadcrumb page={current_page} />
                </div>
            </section>
        </>
    );
}
