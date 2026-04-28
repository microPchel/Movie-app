import Header from '@/components/header';
import MainSearch from '@/components/main/MainSearch';
import Page from '@/components/Cards/Card';

export default function Main() {
    return (
        <div className="min-h-screen bg-zinc-950">
            <Header />
            <MainSearch />
            <Page />
        </div>
    );
}
