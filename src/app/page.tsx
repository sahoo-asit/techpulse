import HeroSection from '@/components/sections/HeroSection';
import FeaturedPosts from '@/components/sections/FeaturedPosts';
import LatestPosts from '@/components/sections/LatestPosts';
import Categories from '@/components/sections/Categories';
import Newsletter from '@/components/sections/Newsletter';

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedPosts />
      <Categories />
      <LatestPosts />
      <Newsletter />
    </>
  );
}
