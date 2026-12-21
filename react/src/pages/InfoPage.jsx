import PageLayout from '../components/layout/PageLayout';
import BeforeYouGo from '../components/info/BeforeYouGo';
import PackingTable from '../components/info/PackingTable';
import EtiquetteGrid from '../components/info/EtiquetteGrid';
import SwapInStops from '../components/info/SwapInStops';

export default function InfoPage() {
  return (
    <PageLayout title="Travel Info" tagline="What to sort out before you go, what to pack, and how to be a good guest.">
      <BeforeYouGo />
      <PackingTable />
      <EtiquetteGrid />
      <SwapInStops />
    </PageLayout>
  );
}
