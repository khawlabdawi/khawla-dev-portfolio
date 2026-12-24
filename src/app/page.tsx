import PageLayout from "@/components/PageLayout";
import Hero from "@/components/Hero";
import Solutions from "@/components/Solutions";
import HomeShowcase from "@/components/HomeShowcase";

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <HomeShowcase />
      <Solutions />
    </PageLayout>
  );
}
