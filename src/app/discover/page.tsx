import FromDiscover from "@/components/fromDiscover";
import Header from "@/components/header";

type DiscoverPageProps = {
    searchParams: {
        page?: string;
    };
};

export default function Discover({ searchParams }: DiscoverPageProps) {
    const page = Number(searchParams.page ?? '1');

    return (
        <>
            <div>
                <Header />
                <FromDiscover page={page} />
            </div>
        </>
    );
}