import Hero from '../components/home/Hero'
import FeaturedCategories from '../components/home/FeaturedCategories'
import FeaturedProducts from '../components/home/FeaturedProducts'
import NewArrivals from '../components/home/NewArrivals'
import PromoBanner from '../components/home/PromoBanner'
import WhyChooseUs from '../components/home/WhyChooseUs'
import CustomerReviews from '../components/home/CustomerReviews'
import Newsletter from '../components/home/Newsletter'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <FeaturedProducts />
      <NewArrivals />
      <PromoBanner />
      <WhyChooseUs />
      <CustomerReviews />
      <Newsletter />
    </>
  )
}
