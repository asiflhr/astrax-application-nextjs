import Link from "next/link";

export default function Breadcrumb({ page }: any) {
    return (
        <div className="d-flex justify-content-center flex-wrap align-items-center gap-2 d-inline-flex bg-linear-4 px-3 py-2 border rounded-pill border-white border-opacity-25">
            <Link href="/">
                <span className="text-capitalize text-white fs-24 fw-bold">home</span>
            </Link>
            <i className="fa-solid fa-angle-right text-white fs-7"></i>
            <span>
                <span className="text-capitalize text-white fs-24 fw-bold">{page}</span>
            </span>
        </div>
    );
}
